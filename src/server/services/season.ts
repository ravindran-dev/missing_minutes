import { CASES, getCase } from '../content/cases';
import { AppError, type Deps } from '../context';
import { addDays, scheduleFor, utcDate } from '../engine/release';
import type { CaseDef } from '../engine/schema';
import { keys } from '../store/keys';

export type Release = {
  caseId: string;
  postId: string | null;
  url: string | null;
};

export const seasonStart = async (d: Deps) => {
  await d.store.set(keys.seasonStart, utcDate(d.now()), { nx: true });
  return (await d.store.get(keys.seasonStart))!;
};

/** The vault lets every authored case be played as a cold case. On by default; moderators can seal it. */
export const vaultOpen = async (d: Deps) =>
  (await d.store.get(keys.vaultOpen)) !== '0';

export const disabledCases = async (d: Deps) =>
  new Set(Object.keys(await d.store.hGetAll(keys.disabled)));

const rotation = async (d: Deps) => {
  const off = await disabledCases(d);
  const list = CASES.filter((c) => !off.has(c.id));
  return list.length ? list : [CASES[0]!];
};

export const getRelease = async (
  d: Deps,
  date: string
): Promise<Release | null> => {
  const raw = await d.store.get(keys.release(date));
  return raw ? (JSON.parse(raw) as Release) : null;
};

export const todaysCase = async (d: Deps) => {
  const date = utcDate(d.now());
  const start = await seasonStart(d);
  const planned = scheduleFor(await rotation(d), start, date);
  const released = await getRelease(d, date);
  // Once a day has been released, its case is fixed even if the rotation is edited.
  const def = (released && getCase(released.caseId)) || planned.item;
  return { date, def, rerun: planned.rerun, release: released };
};

/** caseId -> first release date, for every case released up to today. */
export const releaseDates = async (d: Deps) => {
  const start = await seasonStart(d);
  const today = utcDate(d.now());
  const list = await rotation(d);
  const out = new Map<string, string>();
  for (let i = 0; i < list.length; i++) {
    const date = addDays(start, i);
    if (date > today) break;
    const fixed = await getRelease(d, date);
    out.set(fixed?.caseId ?? list[i]!.id, date);
  }
  const now = await todaysCase(d);
  if (!out.has(now.def.id)) out.set(now.def.id, now.date);
  return out;
};

export const requirePlayable = async (
  d: Deps,
  caseId: string
): Promise<CaseDef> => {
  const def = getCase(caseId);
  if (!def) throw new AppError('No such case file.', 404, 'not_found');
  if ((await disabledCases(d)).has(caseId))
    throw new AppError('That case file has been withdrawn.', 404, 'withdrawn');
  const released = await releaseDates(d);
  const pinned = d.request().postCaseId === caseId;
  if (!released.has(caseId) && !pinned && !(await vaultOpen(d)))
    throw new AppError(
      'That case has not been released yet.',
      403,
      'unreleased'
    );
  return def;
};

const caseTitle = (def: CaseDef, date: string) =>
  `The Missing Minute #${String(def.number).padStart(3, '0')}: ${def.title} (fiction) · ${date}`;

const theoryComment = (def: CaseDef) =>
  [
    `**Theory room for Case #${String(def.number).padStart(3, '0')}**`,
    'This is a fictional mystery. Everything needed to solve it is inside the post; commenting is never required.',
    'Hide anything that gives the game away like this: `>!your theory!<`',
  ].join('\n\n');

/** Idempotent: at most one daily post per UTC date, however often it is called. */
export const releaseDaily = async (
  d: Deps
): Promise<Release & { created: boolean }> => {
  const today = await todaysCase(d);
  if (today.release?.postId) return { ...today.release, created: false };
  const lock = keys.releaseLock(today.date);
  const token = `${d.now()}:${Math.random()}`;
  await d.store.set(lock, token, {
    nx: true,
    expiration: new Date(d.now() + 120_000),
  });
  if ((await d.store.get(lock)) !== token) {
    return { caseId: today.def.id, postId: null, url: null, created: false };
  }
  try {
    const again = await getRelease(d, today.date);
    if (again?.postId) return { ...again, created: false };
    const post = await d.reddit.createCasePost({
      title: caseTitle(today.def, today.date),
      caseId: today.def.id,
      date: today.date,
    });
    const release: Release = {
      caseId: today.def.id,
      postId: post.id,
      url: post.url,
    };
    await d.store.set(keys.release(today.date), JSON.stringify(release));
    await d.store.hSet(keys.posts, { [post.id]: today.def.id });
    try {
      await d.reddit.commentAsApp(post.id, theoryComment(today.def));
    } catch (error) {
      console.error('Theory thread comment failed', error);
    }
    return { ...release, created: true };
  } finally {
    await d.store.del(lock);
  }
};

export const createDemoPost = async (d: Deps, caseId: string) => {
  const def = getCase(caseId);
  if (!def) throw new AppError('No such case file.', 404, 'not_found');
  const date = utcDate(d.now());
  const post = await d.reddit.createCasePost({
    title: `The Missing Minute: ${def.title} (a fictional mystery you can play right here)`,
    caseId,
    date,
  });
  await d.store.hSet(keys.posts, { [post.id]: caseId });
  try {
    await d.reddit.commentAsApp(post.id, theoryComment(def));
  } catch (error) {
    console.error('Theory thread comment failed', error);
  }
  return post;
};

/** Publishes today's fictional bulletin. The same clue is always available inside the game. */
export const releaseDrop = async (d: Deps) => {
  const today = await todaysCase(d);
  const lock = keys.dropLock(today.date);
  const token = `${d.now()}:${Math.random()}`;
  await d.store.set(lock, token, {
    nx: true,
    expiration: new Date(d.now() + 3 * 86_400_000),
  });
  if ((await d.store.get(lock)) !== token) return null;
  const evidence = today.def.evidence.find(
    (e) => e.id === today.def.drop.grants
  )!;
  try {
    return await d.reddit.createTextPost({
      title: `[Fiction] Evidence drop · ${today.def.title}: ${today.def.drop.title}`,
      text: [
        '*A fictional bulletin from The Missing Minute.*',
        `**${evidence.title}**`,
        `> ${evidence.description}`,
        'This clue is optional and also filed inside the game under **Bulletins**. You never need to visit, vote or comment to use it.',
      ].join('\n\n'),
    });
  } catch (error) {
    await d.store.del(lock);
    throw error;
  }
};

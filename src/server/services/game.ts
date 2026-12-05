import type {
  ActionResponse,
  ArchiveEntry,
  CaseAction,
  CaseMode,
  CaseView,
  Home,
  Profile,
  QuickAnswer,
  QuickCase,
  ResultView,
  Weekly,
} from '../../shared/api';
import { CASES, getCase } from '../content/cases';
import { QUICK, quickForDay } from '../content/quick';
import { ARCS, arcOfCase, WEEKLY_SIZE } from '../content/weekly';
import { AppError, type Deps } from '../context';
import {
  applyAction,
  assertSubmittable,
  RuleError,
} from '../engine/investigate';
import { freshProgress, type Progress } from '../engine/progress';
import {
  ACHIEVEMENTS,
  advanceStreak,
  award,
  liveStreak,
  rankFor,
  xpFor,
} from '../engine/progression';
import { nextReleaseAt, utcDate } from '../engine/release';
import { findLink, scramble, timelineFor } from '../engine/rules';
import type { CaseDef } from '../engine/schema';
import { scoreCase, trueOrder } from '../engine/scoring';
import { buildView, caseCard } from '../engine/view';
import { keys } from '../store/keys';
import {
  communityStats,
  detectiveCount,
  forgetPlayer,
  countKeyFor,
  recordFirstResult,
} from './community';
import {
  loadProfile,
  requirePlayer,
  saveProfile,
  withPlayerLock,
  type Player,
} from './players';
import {
  disabledCases,
  releaseDates,
  requirePlayable,
  todaysCase,
  vaultOpen,
} from './season';

const loadProgress = async (d: Deps, userId: string, caseId: string) => {
  const raw = await d.store.get(keys.progress(userId, caseId));
  return raw ? (JSON.parse(raw) as Progress) : null;
};

const saveProgress = (d: Deps, userId: string, p: Progress) =>
  d.store.set(keys.progress(userId, p.caseId), JSON.stringify(p));

const modeOf = async (d: Deps, caseId: string): Promise<CaseMode> =>
  (await todaysCase(d)).def.id === caseId ? 'daily' : 'cold';

const viewFor = async (d: Deps, def: CaseDef, p: Progress): Promise<CaseView> =>
  buildView(
    def,
    p,
    await modeOf(d, def.id),
    p.result ? await communityStats(d, def) : null
  );

const open = async (d: Deps, player: Player, def: CaseDef) => {
  const existing = await loadProgress(d, player.id, def.id);
  if (existing) return existing;
  const p = freshProgress(def.id, d.now());
  await saveProgress(d, player.id, p);
  await d.store.hSet(keys.users, { [player.id]: player.username });
  await d.store.hSet(keys.starters(def.id), { [player.id]: '1' });
  return p;
};

export const getCaseView = async (d: Deps, caseId: string) => {
  const player = await requirePlayer(d);
  const def = await requirePlayable(d, caseId);
  const existing = await loadProgress(d, player.id, def.id);
  const p =
    existing ??
    (await withPlayerLock(d, player.id, () => open(d, player, def)));
  return viewFor(d, def, p);
};

const close = async (d: Deps, player: Player, def: CaseDef, p: Progress) => {
  assertSubmittable(def, p);
  const timeline = timelineFor(def, p);
  p.timeline = timeline;
  const s = scoreCase(def, p, timeline);
  const today = await todaysCase(d);
  const daily = today.def.id === def.id;
  const conclusion = def.conclusions.find((c) => c.id === p.theory.conclusion)!;
  const right = def.conclusions.find((c) => c.correct)!;
  const ending =
    s.verdict === 'solved'
      ? def.solvedEnding
      : s.verdict === 'partial'
        ? {
            title: 'Right culprit, wrong heart',
            text: 'Your finger points the right way, but the reason you give would not survive a cup of tea with anyone involved.',
          }
        : { title: 'The file stays open', text: conclusion.ending ?? '' };

  const result: ResultView = {
    total: s.total,
    lines: s.lines,
    hintPenalty: s.hintPenalty,
    verdict: s.verdict,
    ending,
    truth: {
      conclusion: right.text,
      motive: def.motives.find((c) => c.correct)!.text,
      explanation: def.explanation,
    },
    replay: trueOrder(def).map((id) => {
      const e = def.events.find((x) => x.id === id)!;
      return { second: e.second, text: e.text, truth: e.truth, x: e.x, y: e.y };
    }),
    firstAttempt: false,
    xpGained: 0,
    newAchievements: [],
  };
  p.result = result;

  const profile = await loadProfile(d, player.id);
  const first = await recordFirstResult(d, def, player.id, p);
  result.firstAttempt = first;
  if (daily) advanceStreak(profile, today.date);
  if (first) {
    const solved = s.verdict !== 'unsolved';
    profile.cases[def.id] = { score: s.total, solved, date: today.date, daily };
    const facts = {
      total: s.total,
      solved,
      hints: p.hints,
      allEvidence: def.evidence
        .filter((e) => !e.bonus)
        .every((e) => p.evidence.includes(e.id)),
      timelinePerfect: s.timelinePerfect,
      bonusFound: def.evidence.some(
        (e) => e.bonus && p.evidence.includes(e.id)
      ),
    };
    const contradictions = p.links.filter((k) => {
      const [a, b] = k.split('|') as [string, string];
      return findLink(def, a, b)?.kind === 'contradicts';
    }).length;
    result.xpGained = xpFor({ ...facts, contradictions, daily });
    profile.xp += result.xpGained;
    result.newAchievements = award(profile, facts).map(
      (id) => ACHIEVEMENTS.find((a) => a.id === id)!.title
    );
  } else if (daily) {
    award(profile, {
      total: 0,
      solved: false,
      hints: 1,
      allEvidence: false,
      timelinePerfect: false,
      bonusFound: false,
    });
  }
  await saveProfile(d, player.id, profile);
};

export const act = async (
  d: Deps,
  caseId: string,
  action: CaseAction
): Promise<ActionResponse> => {
  const player = await requirePlayer(d);
  const def = await requirePlayable(d, caseId);
  return withPlayerLock(d, player.id, async () => {
    let p = await open(d, player, def);
    let feedback = null;
    try {
      if (action.type === 'submit') {
        await close(d, player, def, p);
      } else if (action.type === 'replayCase') {
        if (!p.result)
          throw new RuleError('Close the file before reopening it.');
        p = freshProgress(def.id, d.now(), true);
      } else {
        feedback = applyAction(def, p, action);
      }
    } catch (error) {
      if (error instanceof RuleError)
        throw new AppError(error.message, 400, 'rule');
      throw error;
    }
    await saveProgress(d, player.id, p);
    return { view: await viewFor(d, def, p), feedback };
  });
};

export const getHome = async (d: Deps): Promise<Home> => {
  const req = d.request();
  const today = await todaysCase(d);
  const mapped = req.postId
    ? await d.store.hGet(keys.posts, req.postId)
    : undefined;
  const disabled = await disabledCases(d);
  const wanted = getCase(req.postCaseId ?? mapped ?? '');
  const postDef = wanted && !disabled.has(wanted.id) ? wanted : today.def;
  const username = req.userId ? await d.reddit.username() : undefined;
  const signedIn = !!(req.userId && username);
  const profile = signedIn ? await loadProfile(d, req.userId!) : null;
  const progress = signedIn
    ? await loadProgress(d, req.userId!, postDef.id)
    : null;
  const closedBefore = !!profile?.cases[postDef.id];
  return {
    signedIn,
    moderator: signedIn
      ? await d.reddit.isModerator(username!).catch(() => false)
      : false,
    today: { date: today.date, card: caseCard(today.def), rerun: today.rerun },
    postCase: caseCard(postDef),
    postIsToday: postDef.id === today.def.id,
    postStatus:
      progress?.result || (closedBefore && !progress)
        ? 'closed'
        : progress
          ? 'open'
          : 'new',
    postProgress: {
      found: progress
        ? progress.evidence.filter(
            (id) => !postDef.evidence.find((e) => e.id === id)?.bonus
          ).length
        : 0,
      total: postDef.evidence.filter((e) => !e.bonus).length,
    },
    nextReleaseAt: nextReleaseAt(d.now()),
    streak: profile ? liveStreak(profile, today.date) : 0,
    rank: rankFor(profile?.xp ?? 0).name,
    solved: profile
      ? Object.values(profile.cases).filter((c) => c.solved).length
      : 0,
    detectives: await detectiveCount(d, postDef.id),
    permalink: req.postId ? d.reddit.postUrl(req.postId) : null,
    subreddit: req.subredditName ?? null,
  };
};

/** Joins the current subreddit. Called only when the player presses the button. */
export const subscribe = async (d: Deps): Promise<void> => {
  await requirePlayer(d);
  await d.reddit.subscribe();
};

export const getArchive = async (d: Deps): Promise<ArchiveEntry[]> => {
  const player = await requirePlayer(d);
  const released = await releaseDates(d);
  const vault = await vaultOpen(d);
  const disabled = await disabledCases(d);
  const today = await todaysCase(d);
  const profile = await loadProfile(d, player.id);
  const out: ArchiveEntry[] = [];
  for (const def of CASES) {
    if (disabled.has(def.id) || (!vault && !released.has(def.id))) continue;
    const progress = await loadProgress(d, player.id, def.id);
    const record = profile.cases[def.id];
    out.push({
      card: caseCard(def),
      status: record ? 'closed' : progress ? 'open' : 'new',
      score: record?.score ?? null,
      isToday: def.id === today.def.id,
      releasedOn: released.get(def.id) ?? null,
    });
  }
  return out;
};

export const getProfile = async (d: Deps): Promise<Profile> => {
  const player = await requirePlayer(d);
  const p = await loadProfile(d, player.id);
  const rank = rankFor(p.xp);
  const records = Object.entries(p.cases);
  return {
    username: player.username,
    snoovatar:
      (await d.reddit.snoovatar(player.username).catch(() => undefined)) ??
      null,
    xp: p.xp,
    rank: rank.name,
    rankIndex: rank.index,
    rankFloor: rank.floor,
    nextRank: rank.next ? { name: rank.next.name, at: rank.next.at } : null,
    streak: liveStreak(p, utcDate(d.now())),
    bestStreak: p.bestStreak,
    solved: records.filter(([, c]) => c.solved).length,
    closed: records.length,
    achievements: ACHIEVEMENTS.map((a) => ({
      ...a,
      earned: p.achievements.includes(a.id),
    })),
    history: records
      .flatMap(([caseId, c]) => {
        const def = getCase(caseId);
        return def
          ? [
              {
                caseId,
                title: def.title,
                number: def.number,
                score: c.score,
                solved: c.solved,
                date: c.date,
              },
            ]
          : [];
      })
      .sort((a, b) => b.date.localeCompare(a.date) || b.number - a.number),
  };
};

export const eraseUser = async (d: Deps, userId: string) => {
  for (const def of CASES) {
    await forgetPlayer(d, def.id, userId);
    await d.store.del(
      keys.progress(userId, def.id),
      `mm:verdict:${userId}:${def.id}`
    );
  }
  await d.store.del(keys.profile(userId));
  await d.store.hDel(keys.users, [userId]);
  await d.store.hDel(keys.sweepMissing, [userId]);
};

export const eraseMe = async (d: Deps) => {
  const player = await requirePlayer(d);
  await withPlayerLock(d, player.id, () => eraseUser(d, player.id));
};

export const resetTestData = async (d: Deps, season: boolean) => {
  const users = Object.keys(await d.store.hGetAll(keys.users));
  for (const id of users) await eraseUser(d, id);
  for (const def of CASES)
    await d.store.del(
      keys.tallies(def.id),
      keys.starters(def.id),
      keys.board(def.id),
      countKeyFor(def.id)
    );
  if (season) {
    const today = utcDate(d.now());
    await d.store.del(
      keys.seasonStart,
      keys.release(today),
      keys.dropLock(today)
    );
  }
  return users.length;
};

export const getQuick = async (d: Deps): Promise<QuickCase[]> => {
  const player = await requirePlayer(d);
  const profile = await loadProfile(d, player.id);
  const today = quickForDay(utcDate(d.now()));
  return QUICK.map((q) => ({
    id: q.id,
    kind: q.kind,
    title: q.title,
    prompt: q.prompt,
    lines:
      q.kind === 'order'
        ? scramble(
            q.lines.map((l, i) => ({ id: String(i), l })),
            q.id
          ).map((x) => x.l)
        : q.lines,
    options: q.options,
    solved: profile.quick.includes(q.id),
    today: today.includes(q.id),
  })).sort((a, b) => Number(b.today) - Number(a.today));
};

export const answerQuick = async (
  d: Deps,
  id: string,
  answer: string
): Promise<QuickAnswer> => {
  const player = await requirePlayer(d);
  const q = QUICK.find((x) => x.id === id);
  if (!q) throw new AppError('No such quick case.', 404, 'not_found');
  return withPlayerLock(d, player.id, async () => {
    if (answer !== q.answer)
      return { correct: false, explanation: null, xpGained: 0 };
    const profile = await loadProfile(d, player.id);
    let xpGained = 0;
    if (!profile.quick.includes(q.id)) {
      profile.quick.push(q.id);
      xpGained = 20;
      profile.xp += xpGained;
      award(profile, {
        total: 0,
        solved: false,
        hints: 1,
        allEvidence: false,
        timelinePerfect: false,
        bonusFound: false,
      });
      await d.store.hSet(keys.users, { [player.id]: player.username });
      await saveProfile(d, player.id, profile);
    }
    return { correct: true, explanation: q.explanation, xpGained };
  });
};

export const getWeekly = async (d: Deps, wanted?: number): Promise<Weekly> => {
  const player = await requirePlayer(d);
  const released = await releaseDates(d);
  const vault = await vaultOpen(d);
  const profile = await loadProfile(d, player.id);
  const current = arcOfCase((await todaysCase(d)).def.number);
  const open = ARCS.filter(
    (a) =>
      vault ||
      CASES.some((c) => arcOfCase(c.number) === a.arc && released.has(c.id))
  );
  const arc =
    open.find((a) => a.arc === wanted) ??
    open.find((a) => a.arc === current) ??
    ARCS[0]!;
  const fragments = CASES.filter(
    (c) => arcOfCase(c.number) === arc.arc && (vault || released.has(c.id))
  ).map((c) => ({
    caseNumber: c.number,
    caseTitle: c.title,
    numeral: c.weekly.numeral,
    text: c.weekly.text,
  }));
  const solved = profile.weekly.includes(arc.arc);
  return {
    arc: arc.arc,
    arcs: open.map((a) => ({ arc: a.arc, title: a.title })),
    title: arc.title,
    intro: arc.intro,
    fragments,
    totalFragments: WEEKLY_SIZE,
    question: arc.question,
    options: [...arc.options],
    solved,
    epilogue: solved ? [...arc.epilogue] : null,
  };
};

export const answerWeekly = async (d: Deps, wanted: number, answer: string) => {
  const player = await requirePlayer(d);
  const weekly = await getWeekly(d, wanted);
  const arc = ARCS.find((a) => a.arc === wanted);
  if (
    !arc ||
    weekly.arc !== wanted ||
    weekly.fragments.length < weekly.totalFragments
  )
    throw new AppError('Not every token has surfaced yet.', 403, 'unreleased');
  if (answer !== arc.answer) return { correct: false, weekly };
  await withPlayerLock(d, player.id, async () => {
    const profile = await loadProfile(d, player.id);
    if (!profile.weekly.includes(arc.arc)) {
      profile.weekly.push(arc.arc);
      profile.xp += 150;
      await d.store.hSet(keys.users, { [player.id]: player.username });
      await saveProfile(d, player.id, profile);
    }
  });
  return { correct: true, weekly: await getWeekly(d, wanted) };
};

/** The exact comment a player may choose to post. Theory stays behind Reddit spoiler marks. */
export const verdictText = async (d: Deps, caseId: string) => {
  const player = await requirePlayer(d);
  const def = await requirePlayable(d, caseId);
  const p = await loadProgress(d, player.id, def.id);
  if (!p?.result) throw new AppError('Close the case first.', 409, 'open_case');
  const theory = def.conclusions.find(
    (c) => c.id === p.theory.conclusion
  )!.text;
  const text = [
    `Case #${String(def.number).padStart(3, '0')}, ${def.title}: ${p.result.total}/1000.`,
    `My theory (spoiler): >!${theory}!<`,
  ].join('\n\n');
  return { player, def, text };
};

export const postVerdict = async (d: Deps, caseId: string) => {
  const { player, def, text } = await verdictText(d, caseId);
  const { postId } = d.request();
  const mapped = postId
    ? (d.request().postCaseId ?? (await d.store.hGet(keys.posts, postId)))
    : null;
  if (!postId || mapped !== def.id)
    throw new AppError(
      'Open this case from its own post to comment there.',
      409,
      'wrong_post'
    );
  return withPlayerLock(d, player.id, async () => {
    const key = `mm:verdict:${player.id}:${def.id}`;
    if (await d.store.get(key))
      throw new AppError('You already posted this verdict.', 409, 'duplicate');
    await d.reddit.commentAsUser(postId, text);
    await d.store.set(key, '1');
  });
};

export const wearRankFlair = async (d: Deps) => {
  const player = await requirePlayer(d);
  await withPlayerLock(d, player.id, async () => {
    const profile = await loadProfile(d, player.id);
    await d.reddit.setUserFlair(player.username, rankFor(profile.xp).name);
  });
};

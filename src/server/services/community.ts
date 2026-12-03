import type { CommunityStats, Leader } from '../../shared/api';
import type { Deps } from '../context';
import type { CaseDef } from '../engine/schema';
import type { Progress } from '../engine/progress';
import { keys } from '../store/keys';

/** Below this many closed files we show only the honest head count. */
export const STATS_MIN = 5;

export type Tally = {
  conclusion: string;
  solved: boolean;
  found: string[];
  score: number;
};

const countKey = (caseId: string) => `mm:case:${caseId}:counts`;

const bump = async (d: Deps, caseId: string, t: Tally, by: 1 | -1) => {
  const key = countKey(caseId);
  await d.store.hIncrBy(key, 'closed', by);
  if (t.solved) await d.store.hIncrBy(key, 'solved', by);
  await d.store.hIncrBy(key, `c:${t.conclusion}`, by);
  for (const e of t.found) await d.store.hIncrBy(key, `e:${e}`, by);
};

export const countKeyFor = countKey;

/** Records a player's first result exactly once. Returns false for every later attempt. */
export const recordFirstResult = async (
  d: Deps,
  def: CaseDef,
  userId: string,
  p: Progress
): Promise<boolean> => {
  const r = p.result!;
  const tally: Tally = {
    conclusion: p.theory.conclusion!,
    solved: r.verdict !== 'unsolved',
    found: p.evidence,
    score: r.total,
  };
  const first = await d.store.hSetNX(
    keys.tallies(def.id),
    userId,
    JSON.stringify(tally)
  );
  if (!first) return false;
  await bump(d, def.id, tally, 1);
  await d.store.zAdd(keys.board(def.id), { member: userId, score: r.total });
  return true;
};

export const forgetPlayer = async (d: Deps, caseId: string, userId: string) => {
  const raw = await d.store.hGet(keys.tallies(caseId), userId);
  if (raw) await bump(d, caseId, JSON.parse(raw) as Tally, -1);
  await d.store.hDel(keys.tallies(caseId), [userId]);
  await d.store.hDel(keys.starters(caseId), [userId]);
  await d.store.zRem(keys.board(caseId), [userId]);
};

export const detectiveCount = async (d: Deps, caseId: string) =>
  Object.keys(await d.store.hGetAll(keys.starters(caseId))).length;

export const communityStats = async (
  d: Deps,
  def: CaseDef
): Promise<CommunityStats> => {
  const counts = await d.store.hGetAll(countKey(def.id));
  const closed = Number(counts.closed ?? 0);
  const detectives = await detectiveCount(d, def.id);
  if (closed < STATS_MIN)
    return { available: false, detectives, needed: STATS_MIN - closed };
  const pct = (n: number) => Math.round((100 * n) / closed);
  const theories = def.conclusions
    .map((c) => ({
      text: c.text,
      count: Number(counts[`c:${c.id}`] ?? 0),
      correct: !!c.correct,
    }))
    .sort((a, b) => b.count - a.count);
  const missed = def.evidence
    .filter((e) => !e.bonus)
    .map((e) => ({
      title: e.title,
      missedPct: 100 - pct(Number(counts[`e:${e.id}`] ?? 0)),
    }))
    .sort((a, b) => b.missedPct - a.missedPct)[0];
  return {
    available: true,
    detectives,
    solvedPct: pct(Number(counts.solved ?? 0)),
    theories,
    overlooked: missed && missed.missedPct > 0 ? missed : null,
  };
};

export const leaderboard = async (
  d: Deps,
  caseId: string,
  userId?: string
): Promise<Leader[]> => {
  const top = await d.store.zRange(keys.board(caseId), 0, 9, {
    by: 'rank',
    reverse: true,
  });
  const names = await d.store.hGetAll(keys.users);
  return top.map((e, i) => ({
    rank: i + 1,
    username: names[e.member] ?? 'a detective',
    score: e.score,
    you: e.member === userId,
  }));
};

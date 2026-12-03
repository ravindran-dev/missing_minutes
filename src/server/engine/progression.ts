import type { Achievement } from '../../shared/api';
import { dayNumber } from './release';

export const RANKS = [
  { name: 'Rookie Detective', at: 0 },
  { name: 'Junior Investigator', at: 150 },
  { name: 'Evidence Specialist', at: 450 },
  { name: 'Crime Scene Analyst', at: 900 },
  { name: 'Senior Detective', at: 1500 },
  { name: 'Master Investigator', at: 2300 },
  { name: 'Legendary Detective', at: 3200 },
] as const;

export const rankFor = (xp: number) => {
  let index = 0;
  RANKS.forEach((r, i) => {
    if (xp >= r.at) index = i;
  });
  return {
    index,
    name: RANKS[index]!.name,
    floor: RANKS[index]!.at,
    next: RANKS[index + 1] ?? null,
  };
};

export type CaseRecord = {
  score: number;
  solved: boolean;
  date: string;
  daily: boolean;
};

export type StoredProfile = {
  xp: number;
  streak: number;
  bestStreak: number;
  lastDay: string | null;
  /** Day number when the rest day was last spent. */
  restUsed: number | null;
  cases: Record<string, CaseRecord>;
  quick: string[];
  /** Weekly arcs already solved. */
  weekly: number[];
  achievements: string[];
};

export const freshProfile = (): StoredProfile => ({
  xp: 0,
  streak: 0,
  bestStreak: 0,
  lastDay: null,
  restUsed: null,
  cases: {},
  quick: [],
  weekly: [],
  achievements: [],
});

/** One missed day per week is forgiven so a streak is encouragement, not a threat. */
export const advanceStreak = (p: StoredProfile, date: string) => {
  const today = dayNumber(date);
  if (p.lastDay === date) return;
  const gap = p.lastDay ? today - dayNumber(p.lastDay) : null;
  const canRest = p.restUsed === null || today - p.restUsed >= 7;
  if (gap === 1) p.streak++;
  else if (gap === 2 && canRest) {
    p.streak++;
    p.restUsed = today;
  } else p.streak = 1;
  p.lastDay = date;
  p.bestStreak = Math.max(p.bestStreak, p.streak);
};

/** Streak as it should be displayed today (0 once it has truly lapsed). */
export const liveStreak = (p: StoredProfile, date: string) => {
  if (!p.lastDay) return 0;
  const gap = dayNumber(date) - dayNumber(p.lastDay);
  const canRest = p.restUsed === null || dayNumber(date) - p.restUsed >= 7;
  return gap <= 1 || (gap === 2 && canRest) ? p.streak : 0;
};

export const ACHIEVEMENTS: Omit<Achievement, 'earned'>[] = [
  {
    id: 'first',
    title: 'First Case Closed',
    description: 'Solve your first mystery.',
  },
  {
    id: 'perfect',
    title: 'Perfect Deduction',
    description: 'Score the full 1,000 points.',
  },
  {
    id: 'nohint',
    title: 'No Hints Needed',
    description: 'Solve a case without a hint.',
  },
  {
    id: 'sharp',
    title: 'Sharp Eyes',
    description: 'File every piece of standard evidence in a case.',
  },
  {
    id: 'timeline',
    title: 'Timeline Master',
    description: 'Rebuild a missing minute exactly.',
  },
  {
    id: 'ten',
    title: 'Ten Cases Solved',
    description: 'Solve ten cases, daily, archive or quick.',
  },
  {
    id: 'week',
    title: 'Seven-Day Detective',
    description: 'Reach a seven-day daily streak.',
  },
  {
    id: 'cold',
    title: 'Cold Case Specialist',
    description: 'Solve three archive cases.',
  },
  {
    id: 'unmissable',
    title: 'The Unmissable Clue',
    description: 'Uncover a bonus clue.',
  },
];

export type CloseFacts = {
  total: number;
  solved: boolean;
  hints: number;
  allEvidence: boolean;
  timelinePerfect: boolean;
  bonusFound: boolean;
};

export const solvedCount = (p: StoredProfile) =>
  Object.values(p.cases).filter((c) => c.solved).length + p.quick.length;

export const award = (p: StoredProfile, f: CloseFacts): string[] => {
  const cold = Object.values(p.cases).filter(
    (c) => c.solved && !c.daily
  ).length;
  const checks: Record<string, boolean> = {
    first: f.solved,
    perfect: f.total === 1000,
    nohint: f.solved && f.hints === 0,
    sharp: f.allEvidence,
    timeline: f.timelinePerfect,
    ten: solvedCount(p) >= 10,
    week: p.bestStreak >= 7,
    cold: cold >= 3,
    unmissable: f.bonusFound,
  };
  const fresh = Object.keys(checks).filter(
    (id) => checks[id] && !p.achievements.includes(id)
  );
  p.achievements.push(...fresh);
  return fresh;
};

export const xpFor = (
  f: CloseFacts & { contradictions: number; daily: boolean }
) =>
  40 +
  (f.solved ? 120 : 0) +
  Math.round(f.total / 20) +
  (f.allEvidence ? 30 : 0) +
  (f.timelinePerfect ? 40 : 0) +
  f.contradictions * 15 +
  (f.bonusFound ? 20 : 0) +
  (f.daily ? 25 : 0);

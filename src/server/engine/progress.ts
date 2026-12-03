import type { ResultView, TheoryDraft } from '../../shared/api';

export type Progress = {
  v: 1;
  caseId: string;
  startedAt: number;
  inspected: string[];
  deepened: string[];
  evidence: string[];
  unseen: string[];
  asked: string[];
  presented: string[];
  links: string[];
  pins: string[];
  notes: Record<string, string>;
  timeline: string[];
  theory: TheoryDraft;
  hints: number;
  puzzleSolved: boolean;
  result: ResultView | null;
  practice: boolean;
};

export const emptyTheory = (): TheoryDraft => ({
  conclusion: null,
  motive: null,
  proof: [],
});

export const freshProgress = (
  caseId: string,
  now: number,
  practice = false
): Progress => ({
  v: 1,
  caseId,
  startedAt: now,
  inspected: [],
  deepened: [],
  evidence: [],
  unseen: [],
  asked: [],
  presented: [],
  links: [],
  pins: [],
  notes: {},
  timeline: [],
  theory: emptyTheory(),
  hints: 0,
  puzzleSolved: false,
  result: null,
  practice,
});

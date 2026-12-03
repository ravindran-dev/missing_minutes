import type { ScoreLine } from '../../shared/api';
import type { CaseDef } from './schema';
import type { Progress } from './progress';

export const POINTS = {
  conclusion: 350,
  motive: 200,
  timeline: 250,
  evidence: 200,
} as const;
export const HINT_COST = 40;
export const MAX_HINTS = 3;

export const trueOrder = (def: CaseDef) =>
  [...def.events].sort((a, b) => a.second - b.second).map((e) => e.id);

/** Share of event pairs the player placed in the right relative order (0..1). */
export const pairAccuracy = (truth: string[], guess: string[]) => {
  let right = 0;
  let total = 0;
  for (let i = 0; i < truth.length; i++) {
    for (let j = i + 1; j < truth.length; j++) {
      total++;
      const a = guess.indexOf(truth[i]!);
      const b = guess.indexOf(truth[j]!);
      if (a >= 0 && b >= 0 && a < b) right++;
    }
  }
  return total === 0 ? 0 : right / total;
};

/** A coin-flip ordering gets half the pairs right, so only the better half earns points. */
export const timelinePoints = (truth: string[], guess: string[]) =>
  Math.round(POINTS.timeline * Math.max(0, pairAccuracy(truth, guess) * 2 - 1));

export const proofCovered = (def: CaseDef, chosen: string[]) => {
  // Each attached item can satisfy only one group.
  const used = new Set<string>();
  let covered = 0;
  const groups = [...def.proof].sort((a, b) => a.anyOf.length - b.anyOf.length);
  for (const g of groups) {
    const hit = g.anyOf.find((e) => chosen.includes(e) && !used.has(e));
    if (hit) {
      used.add(hit);
      covered++;
    }
  }
  return covered;
};

export const scoreCase = (def: CaseDef, p: Progress, timeline: string[]) => {
  const conclusionOk = !!def.conclusions.find(
    (c) => c.id === p.theory.conclusion
  )?.correct;
  const motiveOk = !!def.motives.find((c) => c.id === p.theory.motive)?.correct;
  const truth = trueOrder(def);
  const time = timelinePoints(truth, timeline);
  const covered = proofCovered(def, p.theory.proof.slice(0, def.proof.length));
  const evidence = Math.round((POINTS.evidence * covered) / def.proof.length);
  const exact = truth.filter((id, i) => timeline[i] === id).length;

  const lines: ScoreLine[] = [
    {
      label: 'Conclusion',
      points: conclusionOk ? POINTS.conclusion : 0,
      max: POINTS.conclusion,
      detail: conclusionOk ? 'You named it.' : 'Not what happened.',
    },
    {
      label: 'Motive',
      points: motiveOk ? POINTS.motive : 0,
      max: POINTS.motive,
      detail: motiveOk ? 'You understood why.' : 'The reason was different.',
    },
    {
      label: 'The missing minute',
      points: time,
      max: POINTS.timeline,
      detail: `${exact} of ${truth.length} moments in their exact place.`,
    },
    {
      label: 'Supporting evidence',
      points: evidence,
      max: POINTS.evidence,
      detail: `${covered} of ${def.proof.length} lines of proof established.`,
    },
  ];
  const hintPenalty = Math.min(p.hints, MAX_HINTS) * HINT_COST;
  const total = Math.max(
    0,
    lines.reduce((s, l) => s + l.points, 0) - hintPenalty
  );
  const verdict: 'solved' | 'partial' | 'unsolved' = conclusionOk
    ? motiveOk
      ? 'solved'
      : 'partial'
    : 'unsolved';
  return {
    total,
    lines,
    hintPenalty,
    verdict,
    timelinePerfect: exact === truth.length,
    covered,
  };
};

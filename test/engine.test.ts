import { describe, expect, it } from 'vitest';
import { vanishingDiamond as def } from '../src/server/content/cases/c001';
import { applyAction, RuleError } from '../src/server/engine/investigate';
import { freshProgress } from '../src/server/engine/progress';
import {
  advanceStreak,
  freshProfile,
  liveStreak,
  rankFor,
} from '../src/server/engine/progression';
import { scheduleFor } from '../src/server/engine/release';
import {
  pairAccuracy,
  proofCovered,
  scoreCase,
  timelinePoints,
  trueOrder,
} from '../src/server/engine/scoring';
import { hasUniqueOrder, validateCase } from '../src/server/engine/validate';

const p = () => freshProgress(def.id, 0);

describe('evidence dependencies and dialogue', () => {
  it('keeps a follow-up question locked until its requirement is met', () => {
    const s = p();
    expect(() =>
      applyAction(def, s, { type: 'ask', suspect: 'theo', question: 'record' })
    ).toThrow(RuleError);
    applyAction(def, s, { type: 'ask', suspect: 'theo', question: 'heard' });
    applyAction(def, s, { type: 'ask', suspect: 'theo', question: 'record' });
    expect(s.evidence).toContain('radio');
  });

  it('requires looking before looking closer', () => {
    expect(() =>
      applyAction(def, p(), { type: 'deeper', hotspot: 'case' })
    ).toThrow(RuleError);
  });

  it('answers differently to a telling item and an irrelevant one', () => {
    const s = p();
    applyAction(def, s, { type: 'inspect', hotspot: 'floor' });
    applyAction(def, s, { type: 'inspect', hotspot: 'window' });
    expect(
      applyAction(def, s, { type: 'present', suspect: 'vane', evidence: 'wax' })
        ?.tone
    ).toBe('good');
    expect(
      applyAction(def, s, {
        type: 'present',
        suspect: 'vane',
        evidence: 'boot',
      })?.tone
    ).toBe('miss');
  });

  it('refuses evidence the player does not hold', () => {
    expect(() =>
      applyAction(def, p(), {
        type: 'present',
        suspect: 'vane',
        evidence: 'wax',
      })
    ).toThrow(RuleError);
  });

  it('validates threads against the evidence graph', () => {
    const s = p();
    applyAction(def, s, { type: 'inspect', hotspot: 'floor' });
    applyAction(def, s, { type: 'inspect', hotspot: 'window' });
    applyAction(def, s, { type: 'ask', suspect: 'vane', question: 'where' });
    expect(
      applyAction(def, s, { type: 'link', a: 'wax', b: 'boot' })?.tone
    ).toBe('miss');
    expect(
      applyAction(def, s, { type: 'link', a: 'wax', b: 'still' })?.tone
    ).toBe('good');
    expect(s.links).toEqual(['still|wax']);
  });

  it('caps hints at three', () => {
    const s = p();
    for (let i = 0; i < 6; i++) applyAction(def, s, { type: 'hint' });
    expect(s.hints).toBe(3);
  });
});

describe('timeline and scoring', () => {
  const truth = trueOrder(def);

  it('gives full marks for the true order and none for a reversed or empty one', () => {
    expect(timelinePoints(truth, truth)).toBe(250);
    expect(timelinePoints(truth, [...truth].reverse())).toBe(0);
    expect(timelinePoints(truth, [])).toBe(0);
  });

  it('degrades gently for one swapped pair', () => {
    const g = [...truth];
    [g[0], g[1]] = [g[1]!, g[0]!];
    expect(pairAccuracy(truth, g)).toBeCloseTo(20 / 21);
    expect(timelinePoints(truth, g)).toBeGreaterThan(200);
  });

  it('never lets one attachment satisfy two lines of proof', () => {
    expect(proofCovered(def, ['wax', 'wax', 'wax'])).toBe(1);
    expect(proofCovered(def, ['wax', 'receipt', 'cane'])).toBe(3);
  });

  it('totals 1000 for a perfect file and charges at most 120 for hints', () => {
    const s = p();
    s.theory = {
      conclusion: 'vane',
      motive: 'insurance',
      proof: ['wax', 'receipt', 'loan'],
    };
    expect(scoreCase(def, s, truth).total).toBe(1000);
    s.hints = 3;
    expect(scoreCase(def, s, truth).total).toBe(880);
  });
});

describe('validator catches broken cases', () => {
  const clone = () => structuredClone(def);

  it('flags circular locks', () => {
    const bad = clone();
    bad.suspects[0]!.questions[0]!.requires = { evidence: ['radio'] };
    expect(validateCase(bad).join()).toMatch(/cannot be discovered/);
  });

  it('flags an ambiguous timeline', () => {
    const bad = clone();
    bad.order.splice(2, 1);
    expect(validateCase(bad).join()).toMatch(/ambiguous/);
  });

  it('flags two accepted conclusions', () => {
    const bad = clone();
    bad.conclusions[1]!.correct = true;
    expect(validateCase(bad).join()).toMatch(/exactly one/);
  });

  it('recognises a unique order', () => {
    expect(hasUniqueOrder(['a', 'b'], [])).toBe(false);
    expect(hasUniqueOrder(['a', 'b'], [{ before: 'a', after: 'b' }])).toBe(
      true
    );
  });
});

describe('streaks, ranks and schedule', () => {
  it('counts consecutive days, forgives one rest day a week, then lapses', () => {
    const s = freshProfile();
    advanceStreak(s, '2026-12-01');
    advanceStreak(s, '2026-12-01');
    advanceStreak(s, '2026-12-02');
    expect(s.streak).toBe(2);
    advanceStreak(s, '2026-12-04');
    expect(s.streak).toBe(3);
    advanceStreak(s, '2026-12-06');
    expect(s.streak).toBe(1);
    expect(s.bestStreak).toBe(3);
    expect(liveStreak(s, '2026-12-20')).toBe(0);
  });

  it('maps experience to ranks', () => {
    expect(rankFor(0).name).toBe('Rookie Detective');
    expect(rankFor(99999).name).toBe('Legendary Detective');
    expect(rankFor(99999).next).toBeNull();
  });

  it('rotates and marks reruns', () => {
    const cases = ['a', 'b'];
    expect(scheduleFor(cases, '2026-12-01', '2026-12-02')).toMatchObject({
      item: 'b',
      rerun: false,
    });
    expect(scheduleFor(cases, '2026-12-01', '2026-12-03')).toMatchObject({
      item: 'a',
      rerun: true,
    });
  });
});

import { describe, expect, it } from 'vitest';
import { markOf, shareText } from '../src/client/share';
import { CASES } from '../src/server/content/cases';
import { investigate, world } from './harness';

describe('markOf', () => {
  it('classifies lines by points against max', () => {
    expect(markOf({ points: 200, max: 200 })).toBe('full');
    expect(markOf({ points: 100, max: 200 })).toBe('part');
    expect(markOf({ points: 0, max: 200 })).toBe('none');
  });
});

describe('shareText', () => {
  const base = {
    number: 7,
    total: 720,
    lines: [
      { points: 350, max: 350 },
      { points: 100, max: 200 },
      { points: 0, max: 250 },
    ],
    hints: 0,
    streak: 0,
  };
  it('is squares and numbers only', () => {
    expect(shareText(base)).toBe(
      'The Missing Minute · Case #007\n720/1000\n🟩🟨⬛\nNo spoilers.'
    );
  });
  it('adds hints and streak only when present', () => {
    const t = shareText({ ...base, hints: 2, streak: 3 });
    expect(t).toContain('🟩🟨⬛ 💡×2');
    expect(t).toContain('Streak 3');
    expect(shareText(base)).not.toMatch(/Streak|💡/);
  });
  it.each(CASES.map((c) => [c.id] as const))(
    '%s never leaks the case in its share text',
    async (id) => {
      const def = CASES.find((c) => c.id === id)!;
      const w = world();
      await investigate(w, id, { correct: false });
      const { view } = await w.act(id, { type: 'submit' });
      const r = view.result!;
      const text = shareText({
        number: view.card.number,
        total: r.total,
        lines: r.lines,
        hints: 0,
        streak: 1,
      });
      const secrets = [
        view.card.title,
        r.ending.title,
        r.truth.conclusion,
        r.truth.motive,
        ...r.truth.explanation,
        ...def.suspects.map((s) => s.name),
      ];
      for (const s of secrets) expect(text).not.toContain(s);
      expect(text).toMatch(/^The Missing Minute · Case #\d{3}\n\d+\/1000\n/);
    }
  );
});

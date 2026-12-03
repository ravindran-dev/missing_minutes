import { describe, expect, it } from 'vitest';
import { CASES } from '../src/server/content/cases';
import { validateCase } from '../src/server/engine/validate';

describe('authored cases', () => {
  it('ships fourteen numbered cases', () => {
    expect(CASES.map((c) => c.number)).toEqual(
      Array.from({ length: 14 }, (_, i) => i + 1)
    );
    expect(new Set(CASES.map((c) => c.id)).size).toBe(14);
  });

  it.each(CASES.map((c) => [c.title, c] as const))(
    '%s is internally consistent',
    (_t, def) => {
      expect(validateCase(def)).toEqual([]);
    }
  );
});

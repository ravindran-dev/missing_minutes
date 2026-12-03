import { describe, expect, it } from 'vitest';
import { CASES } from '../src/server/content/cases';
import { validateCase } from '../src/server/engine/validate';

describe('authored cases', () => {
  it('ships seven numbered cases', () => {
    expect(CASES.map((c) => c.number)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(new Set(CASES.map((c) => c.id)).size).toBe(7);
  });

  it.each(CASES.map((c) => [c.title, c] as const))(
    '%s is internally consistent',
    (_t, def) => {
      expect(validateCase(def)).toEqual([]);
    }
  );
});

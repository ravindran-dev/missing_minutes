import { describe, expect, it } from 'vitest';
import { CASES } from '../src/server/content/cases';
import { investigate, world } from './harness';

const FIRST = CASES[0]!.id;
const sweep = (w: ReturnType<typeof world>) =>
  w.call('/internal/scheduler/account-sweep', {});

const closedFile = async () => {
  const w = world();
  await investigate(w, FIRST);
  await w.act(FIRST, { type: 'submit' });
  return w;
};
const stored = (w: ReturnType<typeof world>) => w.store.hGetAll('mm:users');

describe('deleted accounts', () => {
  it('erases an account only after repeated misses across the grace period', async () => {
    const w = await closedFile();
    w.gone.add('ada');
    for (let day = 0; day < 14; day++) {
      await sweep(w);
      expect(Object.keys(await stored(w))).toEqual(['t2_ada']);
      w.advanceDays(1);
    }
    await sweep(w);
    expect(await stored(w)).toEqual({});
    expect(await w.store.get('mm:u:t2_ada:profile')).toBeUndefined();
    expect(await w.store.get(`mm:u:t2_ada:case:${FIRST}`)).toBeUndefined();
    expect((await w.call(`/api/case/${FIRST}/leaders`)).data).toEqual([]);
  });

  it('does not erase on one old miss, many same-day runs, or a returning account', async () => {
    const w = await closedFile();
    w.gone.add('ada');
    for (let i = 0; i < 10; i++) await sweep(w);
    w.advanceDays(30);
    await sweep(w);
    expect(Object.keys(await stored(w))).toHaveLength(1);
    w.gone.delete('ada');
    await sweep(w);
    expect(await w.store.hGetAll('mm:sweep:missing')).toEqual({});
  });

  it('treats a failed lookup as unknown, never as deleted', async () => {
    const w = await closedFile();
    w.setOutage(true);
    for (let day = 0; day < 30; day++) {
      await sweep(w);
      w.advanceDays(1);
    }
    expect(Object.keys(await stored(w))).toHaveLength(1);
  });
});

import { describe, expect, it } from 'vitest';
import { CASES } from '../src/server/content/cases';
import { QUICK } from '../src/server/content/quick';
import type {
  ArchiveEntry,
  CaseView,
  Home,
  Profile,
  QuickAnswer,
  Weekly,
} from '../src/shared/api';
import { investigate, world } from './harness';

const FIRST = CASES[0]!.id;

describe('the whole player journey', () => {
  it.each(CASES.map((c) => c.id))(
    '%s can be solved for 1000 without ever touching Reddit',
    async (id) => {
      const w = world();
      await investigate(w, id);
      const { view } = await w.act(id, { type: 'submit' });
      expect(view.result?.total).toBe(1000);
      expect(view.result?.verdict).toBe('solved');
      expect(view.result?.replay.length).toBeGreaterThanOrEqual(5);
      expect(w.log.userComments).toEqual([]);
      expect(w.log.casePosts).toEqual([]);
    }
  );

  it('keeps the answer key off the wire until the file is closed', async () => {
    const w = world();
    const { def } = await investigate(w, FIRST);
    const { data } = await w.call<CaseView>(`/api/case/${FIRST}`);
    const wire = JSON.stringify(data);
    expect(wire).not.toContain('"correct"');
    expect(wire).not.toContain('anyOf');
    for (const e of def.events) expect(wire).not.toContain(e.truth);
    for (const line of def.explanation) expect(wire).not.toContain(line);
    for (const c of def.conclusions)
      if (c.ending) expect(wire).not.toContain(c.ending);
    expect(data.result).toBeNull();
    expect(data.community).toBeNull();
  });

  it('shows nothing undiscovered on a fresh file', async () => {
    const w = world();
    const { data } = await w.call<CaseView>(`/api/case/${FIRST}`);
    expect(data.evidence).toEqual([]);
    expect(data.events).toEqual([]);
    expect(JSON.stringify(data)).not.toContain('hollow');
  });

  it('resumes where the player left off', async () => {
    const w = world();
    await w.call(`/api/case/${FIRST}`);
    await w.act(FIRST, { type: 'inspect', hotspot: 'fuse' });
    await w.act(FIRST, { type: 'note', evidence: 'timer', text: 'who?' });
    const { data } = await w.call<CaseView>(`/api/case/${FIRST}`);
    expect(data.evidence[0]).toMatchObject({ id: 'timer', note: 'who?' });
  });

  it('blocks an early submission with a reason', async () => {
    const w = world();
    const r = await w.call<{ error: string }>(`/api/case/${FIRST}/action`, {
      type: 'submit',
    });
    expect(r.status).toBe(400);
    expect(r.data.error).toMatch(/unaccounted/);
  });

  it('explains a wrong theory with its own ending', async () => {
    const w = world();
    await investigate(w, FIRST, { correct: false });
    const { view } = await w.act(FIRST, { type: 'submit' });
    expect(view.result?.verdict).toBe('unsolved');
    expect(view.result?.ending.text).toBeTruthy();
    expect(view.result!.total).toBeLessThanOrEqual(200);
  });
});

describe('integrity', () => {
  it('scores once: duplicates are refused and practice earns nothing', async () => {
    const w = world();
    await investigate(w, FIRST, { correct: false });
    const first = (await w.act(FIRST, { type: 'submit' })).view.result!;
    const dup = await w.call(`/api/case/${FIRST}/action`, { type: 'submit' });
    expect(dup.status).toBe(400);
    const xp = (await w.call<Profile>('/api/profile')).data.xp;
    await w.act(FIRST, { type: 'replayCase' });
    await investigate(w, FIRST);
    const again = (await w.act(FIRST, { type: 'submit' })).view.result!;
    expect(again).toMatchObject({
      total: 1000,
      firstAttempt: false,
      xpGained: 0,
    });
    const profile = (await w.call<Profile>('/api/profile')).data;
    expect(profile.xp).toBe(xp);
    expect(profile.history[0]!.score).toBe(first.total);
    const leaders = (
      await w.call<{ score: number }[]>(`/api/case/${FIRST}/leaders`)
    ).data;
    expect(leaders.map((l) => l.score)).toEqual([first.total]);
  });

  it('survives parallel submissions', async () => {
    const w = world();
    await investigate(w, FIRST);
    const results = await Promise.all(
      [1, 2, 3].map(() =>
        w.call(`/api/case/${FIRST}/action`, { type: 'submit' })
      )
    );
    expect(results.filter((r) => r.status === 200)).toHaveLength(1);
  });

  it('rejects malformed and forged input', async () => {
    const w = world();
    for (const body of [
      null,
      { type: 'win' },
      { type: 'inspect' },
      { type: 'timeline', order: ['nope'] },
    ]) {
      const r = await w.call(`/api/case/${FIRST}/action`, body);
      expect(r.status).toBe(400);
    }
    await w.act(FIRST, {
      type: 'inspect',
      hotspot: 'fuse',
      score: 1000,
    } as never);
  });

  it('rate limits a flood', async () => {
    const w = world();
    let limited = false;
    for (let i = 0; i < 140; i++) {
      const r = await w.call(`/api/case/${FIRST}/action`, { type: 'seen' });
      if (r.status === 429) limited = true;
    }
    expect(limited).toBe(true);
  });

  it('asks anonymous visitors to sign in but still shows the cover', async () => {
    const w = world();
    w.as(undefined);
    expect((await w.call<Home>('/api/home')).data.signedIn).toBe(false);
    expect((await w.call(`/api/case/${FIRST}`)).status).toBe(401);
  });

  it('keeps players separate and reveals community figures only at five real files', async () => {
    const w = world();
    let last: CaseView | undefined;
    for (const [i, name] of ['a', 'b', 'c', 'd', 'e'].entries()) {
      w.as(name);
      await investigate(w, FIRST, { correct: i !== 0 });
      last = (await w.act(FIRST, { type: 'submit' })).view;
      if (i < 4)
        expect(last.community).toMatchObject({
          available: false,
          detectives: i + 1,
        });
    }
    expect(last!.community).toMatchObject({
      available: true,
      detectives: 5,
      solvedPct: 80,
    });
  });

  it('erases a player completely', async () => {
    const w = world();
    await investigate(w, FIRST);
    await w.act(FIRST, { type: 'submit' });
    expect((await w.call('/api/profile/erase', {})).status).toBe(400);
    expect((await w.call('/api/profile/erase', { confirm: true })).status).toBe(
      200
    );
    expect((await w.call<Profile>('/api/profile')).data).toMatchObject({
      xp: 0,
      closed: 0,
    });
    expect((await w.call(`/api/case/${FIRST}/leaders`)).data).toEqual([]);
  });
});

describe('modes', () => {
  it('advances the streak for daily files only', async () => {
    const w = world();
    await investigate(w, FIRST);
    await w.act(FIRST, { type: 'submit' });
    await investigate(w, CASES[3]!.id);
    await w.act(CASES[3]!.id, { type: 'submit' });
    expect((await w.call<Profile>('/api/profile')).data.streak).toBe(1);
    w.advanceDays(1);
    await investigate(w, CASES[1]!.id);
    const { view } = await w.act(CASES[1]!.id, { type: 'submit' });
    expect(view.mode).toBe('daily');
    expect((await w.call<Profile>('/api/profile')).data.streak).toBe(2);
  });

  it('opens every case from the vault on day one', async () => {
    const w = world();
    const { data } = await w.call<ArchiveEntry[]>('/api/archive');
    expect(data).toHaveLength(CASES.length);
    expect(data.filter((d) => d.isToday).map((d) => d.card.number)).toEqual([
      1,
    ]);
  });

  it('pays quick-case experience once and hides the answer until correct', async () => {
    const w = world();
    const list = await w.call('/api/quick');
    expect(JSON.stringify(list.data)).not.toContain('explanation');
    const q = QUICK[0]!;
    expect(
      (await w.call<QuickAnswer>(`/api/quick/${q.id}`, { answer: 'zzz' })).data
        .explanation
    ).toBeNull();
    expect(
      (await w.call<QuickAnswer>(`/api/quick/${q.id}`, { answer: q.answer }))
        .data.xpGained
    ).toBe(20);
    expect(
      (await w.call<QuickAnswer>(`/api/quick/${q.id}`, { answer: q.answer }))
        .data.xpGained
    ).toBe(0);
  });

  it.each([
    [1, 'harriet'],
    [2, 'freddie'],
  ])(
    'closes weekly arc %i from its archived tokens alone',
    async (arc, answer) => {
      const w = world();
      const before = (await w.call<Weekly>(`/api/weekly?arc=${arc}`)).data;
      expect(before.fragments).toHaveLength(7);
      expect(new Set(before.fragments.map((f) => f.numeral)).size).toBe(7);
      expect(before.epilogue).toBeNull();
      const solved = (
        await w.call<{ correct: boolean; weekly: Weekly }>('/api/weekly', {
          arc,
          answer,
        })
      ).data;
      expect(solved.correct).toBe(true);
      expect(solved.weekly.epilogue?.length).toBeGreaterThan(0);
    }
  );

  it('runs fourteen different dailies before repeating', async () => {
    const w = world();
    const seen: string[] = [];
    for (let day = 0; day < 15; day++) {
      const { data } = await w.call<Home>('/api/home');
      seen.push(data.today.card.id);
      expect(data.today.rerun).toBe(day >= 14);
      w.advanceDays(1);
    }
    expect(new Set(seen.slice(0, 14)).size).toBe(14);
    expect(seen[14]).toBe(seen[0]);
  });
});

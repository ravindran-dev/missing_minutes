import { describe, expect, it } from 'vitest';
import { CASES } from '../src/server/content/cases';
import type { Home } from '../src/shared/api';
import { investigate, world } from './harness';

const FIRST = CASES[0]!.id;
const menu = '/internal/menu';

describe('scheduling', () => {
  it('creates one daily post however often the job fires, even concurrently', async () => {
    const w = world();
    await Promise.all(
      [1, 2, 3, 4].map(() => w.call('/internal/scheduler/daily-release', {}))
    );
    await w.call('/internal/triggers/on-app-install', {});
    expect(w.log.casePosts).toHaveLength(1);
    expect(w.log.appComments).toHaveLength(1);
    w.advanceDays(1);
    await w.call('/internal/scheduler/daily-release', {});
    expect(w.log.casePosts.map((p) => p.caseId)).toEqual([
      CASES[0]!.id,
      CASES[1]!.id,
    ]);
  });

  it('publishes one evidence drop a day', async () => {
    const w = world();
    await w.call('/internal/scheduler/evidence-drop', {});
    await w.call('/internal/scheduler/evidence-drop', {});
    expect(w.log.textPosts).toHaveLength(1);
    expect(w.log.textPosts[0]).toMatch(/^\[Fiction\]/);
  });

  it('serves the case a post was made for, even days later', async () => {
    const w = world();
    w.onPost('t3_demo', CASES[4]!.id);
    w.advanceDays(2);
    const { data } = await w.call<Home>('/api/home');
    expect(data.postCase.id).toBe(CASES[4]!.id);
    expect(data.postIsToday).toBe(false);
  });
});

describe('authorisation', () => {
  it('refuses moderator tools to players', async () => {
    const w = world();
    for (const path of [
      'daily-post',
      'demo-post',
      'reset',
      'manage',
      'preview',
    ]) {
      const r = await w.call<{ showToast: string }>(`${menu}/${path}`, {});
      expect(r.data.showToast).toBe('Moderators only.');
    }
    await w.call('/internal/form/reset', { confirm: 'RESET' });
    expect(w.log.casePosts).toHaveLength(0);
  });

  it('lets moderators reset only with the typed confirmation', async () => {
    const w = world();
    await investigate(w, FIRST);
    await w.act(FIRST, { type: 'submit' });
    w.as('mod');
    const no = await w.call<{ showToast: string }>('/internal/form/reset', {
      confirm: 'yes',
    });
    expect(no.data.showToast).toMatch(/Nothing/);
    const yes = await w.call<{ showToast: string }>('/internal/form/reset', {
      confirm: 'RESET',
    });
    expect(yes.data.showToast).toMatch(/1 player/);
    expect((await w.call(`/api/case/${FIRST}/leaders`)).data).toEqual([]);
  });

  it('respects a sealed vault and withdrawn cases', async () => {
    const w = world();
    w.as('mod');
    await w.call('/internal/form/manage', {
      vault: false,
      disabled: [CASES[2]!.id],
    });
    w.as('ada');
    w.onPost(undefined);
    expect((await w.call(`/api/case/${CASES[4]!.id}`)).status).toBe(403);
    expect((await w.call(`/api/case/${CASES[2]!.id}`)).status).toBe(404);
    expect((await w.call(`/api/case/${FIRST}`)).status).toBe(200);
  });
});

describe('Reddit participation rules', () => {
  it('never posts as a user without an explicit confirmation, hides spoilers, and pays nothing', async () => {
    const w = world();
    w.onPost('t3_case', FIRST);
    await investigate(w, FIRST);
    await w.act(FIRST, { type: 'submit' });
    const xp = (await w.call<{ xp: number }>('/api/profile')).data.xp;
    expect(w.log.userComments).toHaveLength(0);
    expect((await w.call(`/api/case/${FIRST}/verdict`, {})).status).toBe(400);
    const preview = (
      await w.call<{ text: string }>(`/api/case/${FIRST}/verdict`)
    ).data.text;
    expect(
      (await w.call(`/api/case/${FIRST}/verdict`, { confirm: true })).status
    ).toBe(200);
    expect(w.log.userComments).toEqual([{ postId: 't3_case', text: preview }]);
    expect(preview).toMatch(/>!.*!</);
    expect(
      (await w.call(`/api/case/${FIRST}/verdict`, { confirm: true })).status
    ).toBe(409);
    expect((await w.call<{ xp: number }>('/api/profile')).data.xp).toBe(xp);
  });

  it('only queues case ideas for human review and drops deleted comments', async () => {
    const w = world();
    w.as('mod');
    await w.call(`${menu}/nominate`, { targetId: 't1_idea' });
    expect(await w.store.hGetAll('mm:ideas:queue')).toEqual({
      t1_idea: 'pending',
    });
    await w.call('/internal/triggers/on-comment-delete', {
      commentId: 't1_idea',
    });
    expect(await w.store.hGetAll('mm:ideas:queue')).toEqual({});
  });
});

describe('joining the subreddit', () => {
  it('subscribes only when a signed-in player presses the button', async () => {
    const w = world();
    const home = await w.call<Home>('/api/home');
    expect(home.data.subreddit).toBe('TheMissingMinute');
    expect(w.log.subscribed).toBe(0);
    expect((await w.call('/api/subscribe', {})).status).toBe(200);
    expect(w.log.subscribed).toBe(1);
  });

  it('refuses anonymous visitors', async () => {
    const w = world();
    w.as(undefined);
    expect((await w.call('/api/subscribe', {})).status).toBe(401);
    expect(w.log.subscribed).toBe(0);
  });
});

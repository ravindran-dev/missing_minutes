import { createApp } from '../src/server/app';
import { getCase } from '../src/server/content/cases';
import type { RedditGateway } from '../src/server/services/reddit';
import { memoryStore } from '../src/server/store/memory';
import type { ActionResponse, CaseAction, CaseView } from '../src/shared/api';
import { reachable } from '../src/server/engine/validate';

export const world = (start = '2026-12-03T12:00:00Z') => {
  let clock = Date.parse(start);
  let user: string | undefined = 't2_ada';
  let postCaseId: string | undefined;
  let postId: string | undefined = 't3_post1';
  let posts = 0;
  const log = {
    casePosts: [] as { id: string; caseId: string }[],
    textPosts: [] as string[],
    appComments: [] as string[],
    userComments: [] as { postId: string; text: string }[],
    flair: [] as string[],
    subscribed: 0,
  };
  const gone = new Set<string>();
  let outage = false;
  const reddit: RedditGateway = {
    accountExists: async (n) => {
      if (outage) throw new Error('503');
      return !gone.has(n);
    },
    username: async () => user?.replace('t2_', ''),
    snoovatar: async () => undefined,
    isModerator: async (n) => n === 'mod',
    async createCasePost({ caseId }) {
      const id = `t3_post${++posts}`;
      await Promise.resolve();
      log.casePosts.push({ id, caseId });
      return { id, url: `https://reddit.test/${id}` };
    },
    async createTextPost({ title }) {
      log.textPosts.push(title);
      return { id: `t3_text${++posts}`, url: 'https://reddit.test/t' };
    },
    async commentAsApp(_p, text) {
      log.appComments.push(text);
    },
    async commentAsUser(p, text) {
      log.userComments.push({ postId: p, text });
    },
    async setUserFlair(_u, text) {
      log.flair.push(text);
    },
    commentBody: async () => 'A lighthouse keeper whose lamp skips a beat.',
    postUrl: (id) => `https://reddit.test/${id}`,
    async subscribe() {
      log.subscribed += 1;
    },
  };
  const store = memoryStore(() => clock);
  const app = createApp({
    store,
    reddit,
    now: () => clock,
    request: () => ({
      userId: user,
      postId,
      subredditName: 'TheMissingMinute',
      postCaseId,
    }),
  });

  const call = async <T>(path: string, body?: unknown) => {
    const res = await app.request(
      path,
      body === undefined
        ? undefined
        : {
            method: 'POST',
            body: JSON.stringify(body),
            headers: { 'content-type': 'application/json' },
          }
    );
    return { status: res.status, data: (await res.json()) as T };
  };

  const act = async (caseId: string, action: CaseAction) => {
    const r = await call<ActionResponse>(`/api/case/${caseId}/action`, action);
    if (r.status !== 200)
      throw new Error(`${action.type}: ${JSON.stringify(r.data)}`);
    return r.data;
  };

  return {
    log,
    store,
    gone,
    setOutage(on: boolean) {
      outage = on;
    },
    call,
    act,
    as(name: string | undefined) {
      user = name ? `t2_${name}` : undefined;
    },
    onPost(id: string | undefined, caseId?: string) {
      postId = id;
      postCaseId = caseId;
    },
    advanceDays(n: number) {
      clock += n * 86_400_000;
    },
    advanceMs(n: number) {
      clock += n;
    },
  };
};

export type World = ReturnType<typeof world>;

/** Plays a case to completion using only in-game moves: no posting, commenting, voting or subscribing. */
export const investigate = async (
  w: World,
  caseId: string,
  options: { correct?: boolean } = {}
) => {
  const def = getCase(caseId)!;
  await w.call<CaseView>(`/api/case/${caseId}`);
  let progressed = true;
  const done = new Set<string>();
  while (progressed) {
    progressed = false;
    const { data: v } = await w.call<CaseView>(`/api/case/${caseId}`);
    const moves: CaseAction[] = [
      ...v.hotspots
        .filter((h) => !h.inspected)
        .map((h) => ({ type: 'inspect' as const, hotspot: h.id })),
      ...v.hotspots
        .filter((h) => h.deeper && !h.deeper.done && !h.stuck)
        .map((h) => ({ type: 'deeper' as const, hotspot: h.id })),
      ...v.suspects.flatMap((s) =>
        s.questions
          .filter((q) => !q.answer)
          .map((q) => ({ type: 'ask' as const, suspect: s.id, question: q.id }))
      ),
    ];
    for (const m of moves) {
      const key = JSON.stringify(m);
      if (done.has(key)) continue;
      done.add(key);
      await w.act(caseId, m);
      progressed = true;
    }
    for (const s of def.suspects)
      for (const c of s.challenges) {
        const key = `${s.id}/${c.evidence}`;
        if (done.has(key) || !v.evidence.some((e) => e.id === c.evidence))
          continue;
        done.add(key);
        await w.act(caseId, {
          type: 'present',
          suspect: s.id,
          evidence: c.evidence,
        });
        progressed = true;
      }
  }
  const order = [...def.events]
    .sort((a, b) => a.second - b.second)
    .map((e) => e.id);
  await w.act(caseId, {
    type: 'timeline',
    order: options.correct === false ? [...order].reverse() : order,
  });
  const conclusion = def.conclusions.find(
    (c) => !!c.correct === (options.correct !== false)
  )!;
  const motive = def.motives.find(
    (c) => !!c.correct === (options.correct !== false)
  )!;
  await w.act(caseId, {
    type: 'theory',
    theory: {
      conclusion: conclusion.id,
      motive: motive.id,
      proof: def.proof.map((g) => g.anyOf[0]!),
    },
  });
  return { def, reach: reachable(def) };
};

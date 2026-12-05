import { Hono } from 'hono';
import type { CaseAction, TheoryDraft } from '../../shared/api';
import { AppError, type Deps } from '../context';
import { leaderboard } from '../services/community';
import * as game from '../services/game';

const text = (v: unknown, max = 80): string => {
  if (typeof v !== 'string' || v.length > max)
    throw new AppError('Malformed request.');
  return v;
};
const list = (v: unknown, max = 16): string[] => {
  if (!Array.isArray(v) || v.length > max)
    throw new AppError('Malformed request.');
  return v.map((x) => text(x));
};
const maybe = (v: unknown) => (v === null ? null : text(v));

/** Rebuilds the action from untrusted JSON so only known fields ever reach the engine. */
export const parseAction = (body: unknown): CaseAction => {
  if (!body || typeof body !== 'object')
    throw new AppError('Malformed request.');
  const b = body as Record<string, unknown>;
  switch (b.type) {
    case 'inspect':
    case 'deeper':
      return { type: b.type, hotspot: text(b.hotspot) };
    case 'ask':
      return {
        type: 'ask',
        suspect: text(b.suspect),
        question: text(b.question),
      };
    case 'present':
      return {
        type: 'present',
        suspect: text(b.suspect),
        evidence: text(b.evidence),
      };
    case 'link':
      return { type: 'link', a: text(b.a), b: text(b.b) };
    case 'pin':
      return {
        type: 'pin',
        evidence: text(b.evidence),
        pinned: b.pinned === true,
      };
    case 'note':
      return {
        type: 'note',
        evidence: text(b.evidence),
        text: text(b.text, 240),
      };
    case 'timeline':
      return { type: 'timeline', order: list(b.order) };
    case 'theory': {
      const t = (b.theory ?? {}) as Record<string, unknown>;
      const theory: TheoryDraft = {
        conclusion: maybe(t.conclusion),
        motive: maybe(t.motive),
        proof: list(t.proof, 6),
      };
      return { type: 'theory', theory };
    }
    case 'puzzle':
      return { type: 'puzzle', answer: text(b.answer, 40) };
    case 'seen':
    case 'hint':
    case 'bulletin':
    case 'submit':
    case 'replayCase':
      return { type: b.type };
    default:
      throw new AppError('Unknown move.');
  }
};

export const apiRoutes = (d: Deps) => {
  const api = new Hono();
  const body = async (req: { json(): Promise<unknown> }) =>
    ((await req.json().catch(() => null)) ?? {}) as Record<string, unknown>;

  api.get('/home', async (c) => c.json(await game.getHome(d)));
  api.get('/case/:id', async (c) =>
    c.json(await game.getCaseView(d, c.req.param('id')))
  );
  api.post('/case/:id/action', async (c) =>
    c.json(await game.act(d, c.req.param('id'), parseAction(await body(c.req))))
  );
  api.get('/case/:id/leaders', async (c) =>
    c.json(await leaderboard(d, c.req.param('id'), d.request().userId))
  );
  api.get('/case/:id/verdict', async (c) =>
    c.json({ text: (await game.verdictText(d, c.req.param('id'))).text })
  );
  api.post('/case/:id/verdict', async (c) => {
    if ((await body(c.req)).confirm !== true)
      throw new AppError('Posting needs your confirmation.');
    await game.postVerdict(d, c.req.param('id'));
    return c.json({ ok: true });
  });
  api.post('/subscribe', async (c) => {
    await game.subscribe(d);
    return c.json({ ok: true });
  });
  api.get('/archive', async (c) => c.json(await game.getArchive(d)));
  api.get('/profile', async (c) => c.json(await game.getProfile(d)));
  api.post('/profile/erase', async (c) => {
    if ((await body(c.req)).confirm !== true)
      throw new AppError('Erasing needs your confirmation.');
    await game.eraseMe(d);
    return c.json({ ok: true });
  });
  api.post('/profile/flair', async (c) => {
    if ((await body(c.req)).confirm !== true)
      throw new AppError('Flair needs your confirmation.');
    await game.wearRankFlair(d);
    return c.json({ ok: true });
  });
  api.get('/quick', async (c) => c.json(await game.getQuick(d)));
  api.post('/quick/:id', async (c) =>
    c.json(
      await game.answerQuick(
        d,
        c.req.param('id'),
        text((await body(c.req)).answer)
      )
    )
  );
  api.get('/weekly', async (c) =>
    c.json(await game.getWeekly(d, Number(c.req.query('arc')) || undefined))
  );
  api.post('/weekly', async (c) => {
    const b = await body(c.req);
    return c.json(
      await game.answerWeekly(d, Number(b.arc) || 1, text(b.answer))
    );
  });
  return api;
};

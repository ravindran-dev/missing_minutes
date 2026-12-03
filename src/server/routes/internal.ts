// Called by the Devvit platform only: web views can reach /api/* and nothing else.
// Menu and form handlers still re-check that the caller moderates this subreddit.
import { Hono } from 'hono';
import type { UiResponse } from '@devvit/web/shared';
import { CASES, getCase } from '../content/cases';
import { AppError, type Deps } from '../context';
import { addDays, scheduleFor, utcDate } from '../engine/release';
import { resetTestData } from '../services/game';
import {
  createDemoPost,
  disabledCases,
  releaseDaily,
  releaseDrop,
  seasonStart,
  vaultOpen,
} from '../services/season';
import { sweepDeletedAccounts } from '../services/retention';
import { keys } from '../store/keys';

const requireModerator = async (d: Deps) => {
  const name = d.request().userId ? await d.reddit.username() : undefined;
  if (!name || !(await d.reddit.isModerator(name)))
    throw new AppError('Moderators only.', 403, 'forbidden');
};

const first = (v: unknown) => (Array.isArray(v) ? v[0] : v);
const caseOptions = () =>
  CASES.map((c) => ({ label: `#${c.number} ${c.title}`, value: c.id }));

export const internalRoutes = (d: Deps) => {
  const app = new Hono();
  const ui = (r: UiResponse) => r;

  app.use('/menu/*', async (_c, next) => {
    await requireModerator(d);
    await next();
  });
  app.use('/form/*', async (_c, next) => {
    await requireModerator(d);
    await next();
  });

  app.post('/menu/daily-post', async (c) => {
    const r = await releaseDaily(d);
    if (!r.url)
      return c.json(
        ui({
          showToast:
            "Today's post was removed or is still being created. Use 'post a demo case' if you need another.",
        })
      );
    return c.json(
      ui({
        navigateTo: r.url,
        showToast: r.created
          ? "Today's case is live."
          : "Today's case already exists.",
      })
    );
  });

  app.post('/menu/demo-post', (c) =>
    c.json(
      ui({
        showForm: {
          name: 'demoPost',
          form: {
            title: 'Post a demo case',
            fields: [
              {
                type: 'select',
                name: 'caseId',
                label: 'Case',
                options: caseOptions(),
                defaultValue: [CASES[0]!.id],
                required: true,
              },
            ],
            acceptLabel: 'Create post',
          },
        },
      })
    )
  );

  app.post('/form/demo-post', async (c) => {
    const values = await c.req.json<{ caseId?: unknown }>();
    const post = await createDemoPost(d, String(first(values.caseId) ?? ''));
    return c.json(ui({ navigateTo: post.url }));
  });

  app.post('/menu/preview', async (c) => {
    const start = await seasonStart(d);
    const off = await disabledCases(d);
    const list = CASES.filter((x) => !off.has(x.id));
    const today = utcDate(d.now());
    const lines = Array.from({ length: 7 }, (_, i) => {
      const date = addDays(today, i);
      const { item, rerun } = scheduleFor(
        list.length ? list : CASES,
        start,
        date
      );
      return `${date}  #${item.number} ${item.title}${rerun ? ' (rerun)' : ''}`;
    });
    return c.json(
      ui({
        showForm: {
          name: 'preview',
          form: {
            title: 'Next seven releases (UTC)',
            fields: [
              {
                type: 'paragraph',
                name: 'preview',
                label: 'Schedule',
                defaultValue: lines.join('\n'),
                lineHeight: 8,
              },
            ],
            acceptLabel: 'Done',
          },
        },
      })
    );
  });

  app.post('/form/preview', (c) => c.json(ui({})));

  app.post('/menu/evidence-drop', async (c) => {
    const post = await releaseDrop(d);
    return c.json(
      ui(
        post
          ? { navigateTo: post.url }
          : { showToast: "Today's evidence drop is already out." }
      )
    );
  });

  app.post('/menu/manage', async (c) => {
    const off = await disabledCases(d);
    return c.json(
      ui({
        showForm: {
          name: 'manage',
          form: {
            title: 'Manage cases',
            fields: [
              {
                type: 'boolean',
                name: 'vault',
                label: 'Open vault (all cases playable as cold cases)',
                defaultValue: await vaultOpen(d),
              },
              {
                type: 'select',
                name: 'disabled',
                label: 'Withdrawn cases',
                options: caseOptions(),
                multiSelect: true,
                defaultValue: [...off],
              },
            ],
            acceptLabel: 'Save',
          },
        },
      })
    );
  });

  app.post('/form/manage', async (c) => {
    const v = await c.req.json<{ vault?: boolean; disabled?: unknown }>();
    const off = (Array.isArray(v.disabled) ? v.disabled : [])
      .map(String)
      .filter((id) => getCase(id));
    if (off.length >= CASES.length)
      return c.json(
        ui({ showToast: 'At least one case must stay available.' })
      );
    await d.store.set(keys.vaultOpen, v.vault ? '1' : '0');
    await d.store.del(keys.disabled);
    if (off.length)
      await d.store.hSet(
        keys.disabled,
        Object.fromEntries(off.map((id) => [id, '1']))
      );
    return c.json(ui({ showToast: 'Case availability saved.' }));
  });

  app.post('/menu/ideas-thread', async (c) => {
    const post = await d.reddit.createTextPost({
      title: 'The Missing Minute: case ideas desk (optional, fiction only)',
      text: [
        'Got a witness, a side mystery, or an odd piece of evidence? Leave an **original, fictional** idea as a comment.',
        'Posting is entirely optional and earns nothing in the game. Moderators may nominate ideas for authors to adapt by hand; nothing is ever published automatically.',
        'Please do not include real people or personal information. Delete your comment any time and it leaves the review queue.',
      ].join('\n\n'),
    });
    await d.store.set(keys.ideasThread, post.id);
    return c.json(ui({ navigateTo: post.url }));
  });

  app.post('/menu/nominate', async (c) => {
    const { targetId } = await c.req.json<{ targetId?: string }>();
    if (!targetId?.startsWith('t1_'))
      return c.json(ui({ showToast: 'Choose a comment.' }));
    await d.store.hSet(keys.ideas, { [targetId]: 'pending' });
    return c.json(ui({ showToast: 'Added to the review queue.' }));
  });

  app.post('/menu/ideas-review', async (c) => {
    const queue = Object.entries(await d.store.hGetAll(keys.ideas)).filter(
      ([, s]) => s === 'pending'
    );
    if (!queue.length)
      return c.json(ui({ showToast: 'No ideas waiting for review.' }));
    const options = [];
    for (const [id] of queue.slice(0, 20)) {
      const text = await d.reddit.commentBody(id).catch(() => undefined);
      if (text) options.push({ label: text.slice(0, 90), value: id });
    }
    if (!options.length)
      return c.json(
        ui({ showToast: 'Queued comments are no longer available.' })
      );
    return c.json(
      ui({
        showForm: {
          name: 'ideasReview',
          form: {
            title: 'Review case ideas',
            fields: [
              {
                type: 'select',
                name: 'approve',
                label: 'Shortlist for authoring',
                options,
                multiSelect: true,
              },
              {
                type: 'select',
                name: 'reject',
                label: 'Dismiss',
                options,
                multiSelect: true,
              },
            ],
            acceptLabel: 'Save',
          },
        },
      })
    );
  });

  app.post('/form/ideas-review', async (c) => {
    const v = await c.req.json<{ approve?: string[]; reject?: string[] }>();
    for (const id of v.approve ?? [])
      await d.store.hSet(keys.ideas, { [id]: 'shortlisted' });
    if (v.reject?.length) await d.store.hDel(keys.ideas, v.reject);
    return c.json(
      ui({ showToast: 'Done. Nothing is published automatically.' })
    );
  });

  app.post('/menu/reset', (c) =>
    c.json(
      ui({
        showForm: {
          name: 'reset',
          form: {
            title: 'Reset test data',
            description:
              'Permanently deletes every player file, score and statistic in this subreddit. Posts stay.',
            fields: [
              {
                type: 'string',
                name: 'confirm',
                label: 'Type RESET to confirm',
                required: true,
              },
              {
                type: 'boolean',
                name: 'season',
                label: 'Also restart the season from today',
                defaultValue: false,
              },
            ],
            acceptLabel: 'Reset',
          },
        },
      })
    )
  );

  app.post('/form/reset', async (c) => {
    const v = await c.req.json<{ confirm?: string; season?: boolean }>();
    if (v.confirm !== 'RESET')
      return c.json(ui({ showToast: 'Nothing was deleted.' }));
    const n = await resetTestData(d, v.season === true);
    return c.json(
      ui({ showToast: `Reset complete: ${n} player file(s) removed.` })
    );
  });

  app.post('/triggers/on-app-install', async (c) => {
    await seasonStart(d);
    await releaseDaily(d);
    return c.json({ status: 'success' });
  });

  app.post('/triggers/on-post-delete', async (c) => {
    const { postId } = await c.req.json<{ postId?: string }>();
    if (postId) {
      await d.store.hDel(keys.posts, [postId]);
      if ((await d.store.get(keys.ideasThread)) === postId)
        await d.store.del(keys.ideasThread);
      const date = utcDate(d.now());
      const raw = await d.store.get(keys.release(date));
      if (raw && (JSON.parse(raw) as { postId: string }).postId === postId)
        // Keep the day marked as released so the scheduler does not resurrect a removed post.
        await d.store.set(
          keys.release(date),
          JSON.stringify({ ...JSON.parse(raw), url: null })
        );
    }
    return c.json({ status: 'success' });
  });

  app.post('/triggers/on-comment-delete', async (c) => {
    const { commentId } = await c.req.json<{ commentId?: string }>();
    if (commentId) await d.store.hDel(keys.ideas, [commentId]);
    return c.json({ status: 'success' });
  });

  app.post('/scheduler/account-sweep', async (c) => {
    await sweepDeletedAccounts(d);
    return c.json({ status: 'ok' });
  });

  app.post('/scheduler/daily-release', async (c) => {
    await releaseDaily(d);
    return c.json({ status: 'ok' });
  });

  app.post('/scheduler/evidence-drop', async (c) => {
    await releaseDrop(d);
    return c.json({ status: 'ok' });
  });

  return app;
};

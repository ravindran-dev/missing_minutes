import { serve } from '@hono/node-server';
import {
  context,
  createServer,
  getServerPort,
  redis,
} from '@devvit/web/server';
import { createApp } from './app';
import { devvitReddit } from './services/devvitReddit';

const app = createApp({
  store: redis,
  reddit: devvitReddit,
  now: () => Date.now(),
  request: () => {
    const caseId = context.postData?.caseId;
    return {
      userId: context.userId,
      postId: context.postId,
      subredditName: context.subredditName,
      postCaseId: typeof caseId === 'string' ? caseId : undefined,
    };
  },
});

serve({ fetch: app.fetch, createServer, port: getServerPort() });

// LOCAL PREVIEW ONLY: in-memory data and a fake Reddit. Nothing here ships to Devvit.
import { createApp } from '../../src/server/app';
import type { RedditGateway } from '../../src/server/services/reddit';
import { memoryStore } from '../../src/server/store/memory';

const reddit: RedditGateway = {
  username: async () => 'local_detective',
  accountExists: async () => true,
  snoovatar: async () => undefined,
  isModerator: async () => true,
  createCasePost: async () => ({ id: 't3_preview', url: '/' }),
  createTextPost: async () => ({ id: 't3_text', url: '/' }),
  commentAsApp: async () => {},
  commentAsUser: async (_id, text) =>
    console.log('[preview] user comment:', text),
  setUserFlair: async () => {},
  commentBody: async () => 'preview idea',
  postUrl: () => 'https://www.reddit.com/',
  subscribe: async () => {},
};

export const app = createApp({
  store: memoryStore(),
  reddit,
  now: () => Date.now(),
  request: () => ({
    userId: 't2_local',
    postId: 't3_preview',
    subredditName: 'preview',
    postCaseId: undefined,
  }),
});

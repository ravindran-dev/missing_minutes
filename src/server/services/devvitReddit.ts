import { context, reddit } from '@devvit/web/server';
import type { T1, T3 } from '@devvit/web/shared';
import type { RedditGateway } from './reddit';

const absolute = (permalink: string) => `https://www.reddit.com${permalink}`;

export const devvitReddit: RedditGateway = {
  username: () => reddit.getCurrentUsername(),
  accountExists: async (name) =>
    (await reddit.getUserByUsername(name)) !== undefined,
  snoovatar: (name) => reddit.getSnoovatarUrl(name),
  async isModerator(username) {
    const mods = await reddit
      .getModerators({ subredditName: context.subredditName, username })
      .all();
    return mods.some(
      (m) => m.username.toLowerCase() === username.toLowerCase()
    );
  },
  async createCasePost({ title, caseId, date }) {
    const post = await reddit.submitCustomPost({
      title,
      entry: 'default',
      postData: { caseId, date },
      textFallback: {
        text: 'A fictional daily detective mystery. Open this post on new Reddit or in the app to play.',
      },
    });
    return { id: post.id, url: absolute(post.permalink) };
  },
  async createTextPost({ title, text }) {
    const post = await reddit.submitPost({
      subredditName: context.subredditName,
      title,
      text,
    });
    return { id: post.id, url: absolute(post.permalink) };
  },
  async commentAsApp(postId, text) {
    const comment = await reddit.submitComment({ id: postId as T3, text });
    await comment.distinguish(true);
  },
  async commentAsUser(postId, text) {
    await reddit.submitComment({ id: postId as T3, text, runAs: 'USER' });
  },
  async setUserFlair(username, text) {
    await reddit.setUserFlair({
      subredditName: context.subredditName,
      username,
      text,
    });
  },
  async commentBody(commentId) {
    return (await reddit.getCommentById(commentId as T1)).body;
  },
  subscribe: () => reddit.subscribeToCurrentSubreddit(),
  postUrl: (postId) =>
    `https://www.reddit.com/r/${context.subredditName}/comments/${postId.replace(/^t3_/, '')}`,
};

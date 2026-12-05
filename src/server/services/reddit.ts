/** Everything the app asks of Reddit. Implemented by devvitReddit; faked in tests. */
export type RedditGateway = {
  username(): Promise<string | undefined>;
  /** False when Reddit says there is no such account. Throws if it cannot say. */
  accountExists(username: string): Promise<boolean>;
  snoovatar(username: string): Promise<string | undefined>;
  isModerator(username: string): Promise<boolean>;
  createCasePost(opts: {
    title: string;
    caseId: string;
    date: string;
  }): Promise<{ id: string; url: string }>;
  createTextPost(opts: {
    title: string;
    text: string;
  }): Promise<{ id: string; url: string }>;
  commentAsApp(postId: string, text: string): Promise<void>;
  /** Only ever called after an explicit confirmation by that user. */
  commentAsUser(postId: string, text: string): Promise<void>;
  setUserFlair(username: string, text: string): Promise<void>;
  commentBody(commentId: string): Promise<string | undefined>;
  postUrl(postId: string): string;
  /** Subscribes the current user to the current subreddit. Only on their press. */
  subscribe(): Promise<void>;
};

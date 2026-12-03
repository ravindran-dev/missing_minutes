import type { RedditGateway } from './services/reddit';
import type { Store } from './store/store';

export type RequestContext = {
  userId: string | undefined;
  postId: string | undefined;
  subredditName: string | undefined;
  /** caseId carried by the post's postData, if any. */
  postCaseId: string | undefined;
};

export type Deps = {
  store: Store;
  reddit: RedditGateway;
  request: () => RequestContext;
  now: () => number;
};

export class AppError extends Error {
  constructor(
    message: string,
    readonly status: 400 | 401 | 403 | 404 | 409 | 429 = 400,
    readonly code = 'bad_request'
  ) {
    super(message);
  }
}

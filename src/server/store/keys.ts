// Devvit Redis is already scoped to one installation (one subreddit). Every key is prefixed mm:.
export const keys = {
  seasonStart: 'mm:season:start',
  vaultOpen: 'mm:season:vault',
  disabled: 'mm:cases:disabled', // hash caseId -> '1'
  release: (date: string) => `mm:release:${date}`, // JSON { caseId, postId }
  releaseLock: (date: string) => `mm:lock:release:${date}`,
  dropLock: (date: string) => `mm:lock:drop:${date}`,
  posts: 'mm:posts', // hash postId -> caseId
  ideasThread: 'mm:ideas:thread',
  ideas: 'mm:ideas:queue', // hash commentId -> status
  sweepCursor: 'mm:sweep:cursor',
  sweepMissing: 'mm:sweep:missing', // hash userId -> JSON
  users: 'mm:users', // hash userId -> username (index for erase and reset)
  profile: (user: string) => `mm:u:${user}:profile`,
  progress: (user: string, caseId: string) => `mm:u:${user}:case:${caseId}`,
  userLock: (user: string) => `mm:lock:user:${user}`,
  rate: (user: string, minute: number) => `mm:rate:${user}:${minute}`,
  starters: (caseId: string) => `mm:case:${caseId}:starters`, // hash userId -> 1
  tallies: (caseId: string) => `mm:case:${caseId}:tallies`, // hash userId -> JSON first result
  board: (caseId: string) => `mm:case:${caseId}:board`, // zset userId by first score
};

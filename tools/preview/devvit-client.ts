// LOCAL PREVIEW ONLY: stands in for @devvit/web/client in an ordinary browser tab.
export const context = { postId: 't3_preview' as const };
export const requestExpandedMode = () =>
  location.assign(`/game.html${location.search}`);
export const navigateTo = (url: string) =>
  console.log('[preview] navigateTo', url);
export const showShareSheet = async (opts: unknown) =>
  console.log('[preview] share', opts);
export const showLoginPrompt = () => console.log('[preview] login prompt');

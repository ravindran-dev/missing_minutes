import { defineConfig } from 'vitest/config';

// Browser suite: needs a local Google Chrome. Run with `npm run test:e2e`.
// Set E2E_CHANNEL=bundled (with PLAYWRIGHT_BROWSERS_PATH) to use Playwright's headless shell instead.
export default defineConfig({
  test: {
    include: ['test/e2e/**/*.e2e.ts'],
    testTimeout: 180_000,
    hookTimeout: 60_000,
    fileParallelism: false,
  },
});

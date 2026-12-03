import { chromium, type Browser } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { CASES } from '../../src/server/content/cases';
import { openCase, solve, startPreview } from './driver';

let browser: Browser;
beforeAll(async () => {
  browser = await chromium.launch({ channel: 'chrome' });
});
afterAll(() => browser.close());

describe('every case through the real interface on a phone', () => {
  it.each(CASES.map((c) => [c.number, c.title, c] as const))(
    '#%i %s',
    async (_n, _t, def) => {
      const preview = await startPreview();
      const context = await browser.newContext({
        viewport: { width: 360, height: 640 },
        hasTouch: true,
        reducedMotion: 'reduce',
      });
      const page = await context.newPage();
      page.setDefaultTimeout(8_000);
      const errors: string[] = [];
      page.on('pageerror', (e) => errors.push(e.message));
      const overflow: string[] = [];
      try {
        await openCase(page, preview.url, def);
        await solve(page, def, async (screen) => {
          const wide = await page.evaluate(() => {
            const b = document.querySelector('.body')!;
            return b.scrollWidth - b.clientWidth;
          });
          if (wide > 2) overflow.push(screen);
        });
        expect(await page.locator('.score b').innerText()).toBe('1000');
        // Step through the whole reconstruction.
        const next = page.getByRole('button', { name: 'Next', exact: true });
        while (await next.isEnabled()) await next.click();
        expect(await page.locator('.replay .kicker').innerText()).toContain(
          `${def.events.length} OF ${def.events.length}`
        );
        expect(errors).toEqual([]);
        expect(overflow).toEqual([]);
      } finally {
        await context.close();
        await preview.close();
      }
    }
  );
});

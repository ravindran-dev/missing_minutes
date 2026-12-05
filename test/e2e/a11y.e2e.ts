import { type Browser, type Locator, type Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { CASES } from '../../src/server/content/cases';
import {
  audit,
  closeSheet,
  launchBrowser,
  move,
  openCase,
  solve,
  startPreview,
  tab,
  type Violation,
} from './driver';

const first = CASES[0]!;
let browser: Browser;
beforeAll(async () => {
  browser = await launchBrowser();
});
afterAll(() => browser.close());

const withPage = async (run: (page: Page, url: string) => Promise<void>) => {
  const preview = await startPreview();
  const context = await browser.newContext({
    viewport: { width: 360, height: 640 },
  });
  const page = await context.newPage();
  page.setDefaultTimeout(8_000);
  try {
    await run(page, preview.url);
  } finally {
    await context.close();
    await preview.close();
  }
};

const report = (v: Violation[]) =>
  v.map(
    (x) => `${x.screen}: [${x.impact}] ${x.id} -> ${x.targets.join(' | ')}`
  );

describe('axe audit (WCAG 2.1 A and AA, plus best practices)', () => {
  it('cover, every investigation screen, verdict and desk', () =>
    withPage(async (page, url) => {
      const found: Violation[] = [];
      const check = async (n: string) => found.push(...(await audit(page, n)));
      await page.goto(`${url}/splash.html`);
      await page.locator('.folder .stats').waitFor();
      await check('cover');
      await openCase(page, url, first);
      await page.locator('[aria-label="Hints"]').click();
      await check('hints');
      await closeSheet(page);
      await solve(page, first, check);
      await check('verdict');
      await page.locator('[aria-label^="Open the detective desk"]').click();
      for (const p of ['Cases', 'Quick', 'Weekly', 'Community', 'Profile']) {
        await page.locator('.desk-nav button', { hasText: p }).click();
        await check(`desk-${p}`);
      }
      expect(report(found)).toEqual([]);
    }));

  it('the first-run how-to sheet', () =>
    withPage(async (page, url) => {
      await page.goto(`${url}/game.html`);
      const sheet = page.locator('dialog[open][aria-label="How to play"]');
      await sheet.waitFor();
      expect(await sheet.locator('.howto-count').innerText()).toBe('1 of 3');
      expect(report(await audit(page, 'how-to'))).toEqual([]);
      await page.keyboard.press('Escape');
      await sheet.waitFor({ state: 'detached' });
      await expect
        .poll(() => page.evaluate(() => document.activeElement?.tagName))
        .toBe('MAIN');
      await page.locator('[aria-label="Hints"]').click();
      await page.locator('dialog[open]').waitFor();
      await page.reload();
      await page.locator('.spot').first().waitFor();
      expect(await page.locator('[aria-label="How to play"]').count()).toBe(0);
    }));

  it('the scene of every case', () =>
    withPage(async (page, url) => {
      const found: Violation[] = [];
      for (const def of CASES) {
        await openCase(page, url, def);
        found.push(...(await audit(page, def.id)));
        await page.locator('.spot').first().click();
        await page.locator('dialog[open] .typed').first().waitFor();
        found.push(...(await audit(page, `${def.id}-inspect`)));
        await closeSheet(page);
        await tab(page, 'People');
        found.push(...(await audit(page, `${def.id}-people`)));
      }
      expect(report(found)).toEqual([]);
    }));
});

/** Moves focus with Tab alone, the way a keyboard user would. */
const tabTo = async (page: Page, target: Locator) => {
  await target.waitFor();
  for (let i = 0; i < 150; i++) {
    if (await target.evaluate((el) => el === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error(`Keyboard cannot reach ${target}`);
};
const press = async (page: Page, target: Locator, key = 'Enter') => {
  await tabTo(page, target);
  await page.keyboard.press(key);
};
const focused = (page: Page) =>
  page.evaluate(() => document.activeElement?.textContent ?? '');

describe('keyboard only', () => {
  it('inspects, keeps its place, interviews and reorders the timeline', () =>
    withPage(async (page, url) => {
      await openCase(page, url, first);
      const door = page.locator('.room-list li button').nth(1);
      await move(page, () => press(page, door));
      await page.locator('dialog[open]').waitFor();
      await page.keyboard.press('Escape');
      await page.locator('dialog[open]').waitFor({ state: 'detached' });
      // Focus returns to what opened the sheet.
      expect(await focused(page)).toContain('service cupboard');

      await press(page, page.locator('.tabbar button', { hasText: 'People' }));
      const question = page.locator('.questions .question').first();
      await move(page, () => press(page, question));
      // Focus stays inside the interview after the asked question disappears.
      expect(
        await page.evaluate(
          () => !!document.activeElement?.closest('.interview')
        )
      ).toBe(true);

      await press(page, page.locator('.tabbar button', { hasText: 'Minute' }));
      const cards = page.locator('.moment');
      expect(await cards.count()).toBeGreaterThan(1);
      const moving = await cards.nth(0).innerText();
      await tabTo(page, cards.nth(0));
      await move(page, () => page.keyboard.press('ArrowDown'));
      expect(await cards.nth(1).innerText()).toBe(moving);
      expect(await focused(page)).toContain(moving.split('\n')[0]);
    }));
});

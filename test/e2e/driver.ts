import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { chromium, type Browser, type Locator, type Page } from 'playwright';
import { createServer } from 'vite';
import type { CaseDef } from '../../src/server/engine/schema';

const root = path.resolve(import.meta.dirname, '../..');
const axeSource = readFileSync(
  createRequire(import.meta.url).resolve('axe-core/axe.min.js'),
  'utf8'
);

/** Launch Chromium. E2E_CHANNEL picks the channel ('bundled' = Playwright's own build); default is Chrome. */
export const launchBrowser = (
  options: Parameters<typeof chromium.launch>[0] = {}
): Promise<Browser> => {
  const channel = process.env.E2E_CHANNEL ?? 'chrome';
  return chromium.launch(
    channel === 'bundled' ? options : { ...options, channel }
  );
};

/** A fresh preview server: new in-memory data every time. */
export const startPreview = async (port = 5197) => {
  const server = await createServer({
    configFile: path.join(root, 'tools/preview.vite.config.ts'),
    server: { port, strictPort: false },
    logLevel: 'error',
  });
  await server.listen();
  return {
    url: server.resolvedUrls!.local[0]!.replace(/\/$/, ''),
    close: () => server.close(),
  };
};

export type Violation = {
  screen: string;
  id: string;
  impact: string;
  targets: string[];
};

export const audit = async (
  page: Page,
  screen: string
): Promise<Violation[]> => {
  // Let entrance animations finish so contrast is measured on settled pixels.
  await page.waitForTimeout(700);
  if (!(await page.evaluate(() => 'axe' in window)))
    await page.addScriptTag({ content: axeSource });
  return page.evaluate(async (name) => {
    const axe = (
      window as unknown as {
        axe: {
          run: (
            c: Document,
            o: object
          ) => Promise<{
            violations: {
              id: string;
              impact: string;
              nodes: { target: string[] }[];
            }[];
          }>;
        };
      }
    ).axe;
    const r = await axe.run(document, {
      runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'],
    });
    return r.violations.map((v) => ({
      screen: name,
      id: v.id,
      impact: v.impact,
      targets: v.nodes.slice(0, 4).map((n) => n.target.join(' ')),
    }));
  }, screen);
};

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export const exactly = (s: string) => new RegExp(`^${escape(s)}$`);
const titled = (page: Page, scope: string, title: string) =>
  page
    .locator(scope)
    .filter({ has: page.locator('strong, span', { hasText: exactly(title) }) })
    .first();

export const move = async (page: Page, run: () => Promise<unknown>) => {
  await Promise.all([
    page.waitForResponse((r) => r.url().includes('/action')),
    run(),
  ]);
  await page.waitForTimeout(40);
};

export const tab = (page: Page, label: string) =>
  page.locator('.tabbar button', { hasText: label }).click();

export const closeSheet = (page: Page) =>
  page.locator('dialog[open] [aria-label="Close"]').click();

export const openCase = async (page: Page, url: string, def: CaseDef) => {
  await page.addInitScript(() => localStorage.setItem('mm-howto', 'seen'));
  await page.goto(`${url}/game.html`);
  await page.addStyleTag({ content: '.toast{pointer-events:none!important}' });
  await page.locator('.spot').first().waitFor();
  if ((await page.locator('.topbar h1').innerText()) === def.title) return;
  await page.locator('[aria-label^="Open the detective desk"]').click();
  await page.locator('.shelf button').filter({ hasText: def.title }).click();
  await page.locator('.topbar h1', { hasText: def.title }).waitFor();
};

const searchRoom = async (page: Page, def: CaseDef) => {
  await tab(page, 'Scene');
  for (const h of def.hotspots) {
    const item: Locator = page
      .locator('.room-list li button')
      .filter({ has: page.locator('span', { hasText: exactly(h.label) }) });
    const fresh = (await item.getAttribute('data-done')) !== 'true';
    if (fresh) await move(page, () => item.click());
    else await item.click();
    const deeper = page.locator('dialog[open] .sheet-body > .btn');
    if (await deeper.count()) await move(page, () => deeper.click());
    await closeSheet(page);
  }
};

const interview = async (page: Page, def: CaseDef) => {
  await tab(page, 'People');
  for (const [i] of def.suspects.entries()) {
    await page.locator('.lineup button').nth(i).click();
    const open = page.locator('.questions .question');
    while (await open.count()) await move(page, () => open.first().click());
  }
};

/** Plays a whole case to a perfect verdict using only what a player can click. */
export const solve = async (
  page: Page,
  def: CaseDef,
  onScreen?: (name: string) => Promise<void>
) => {
  const shot = async (n: string) => onScreen?.(n);
  await shot('scene');
  for (let round = 0; round < 3; round++) {
    await searchRoom(page, def);
    await interview(page, def);
  }
  await shot('people');
  for (const [i, s] of def.suspects.entries()) {
    await page.locator('.lineup button').nth(i).click();
    for (const c of s.challenges) {
      await page.getByRole('button', { name: 'Present evidence' }).click();
      const title = def.evidence.find((e) => e.id === c.evidence)!.title;
      await move(page, () => titled(page, 'dialog[open] .card', title).click());
    }
  }
  // Challenges and late questions may reveal more.
  await searchRoom(page, def);
  await interview(page, def);

  await tab(page, 'Evidence');
  await shot('evidence');
  await page.locator('.files-tab .card').first().click();
  await shot('exhibit');
  await closeSheet(page);

  await tab(page, 'Wall');
  for (const l of def.links) {
    const card = (id: string) =>
      titled(page, '.polaroid', def.evidence.find((e) => e.id === id)!.title);
    await card(l.a).click();
    await move(page, () => card(l.b).click());
  }
  await shot('wall');

  await tab(page, 'Minute');
  const truth = [...def.events].sort((a, b) => a.second - b.second);
  for (const [i, e] of truth.entries()) {
    const texts = await page
      .locator('.moment > span:first-child')
      .allInnerTexts();
    for (let at = texts.findIndex((t) => t.endsWith(e.text)); at > i; at--)
      await move(page, () =>
        page
          .locator('.reel li')
          .nth(at)
          .locator('.nudge button')
          .first()
          .click()
      );
  }
  await shot('minute');

  await tab(page, 'Theory');
  const pick = (text: string) =>
    move(page, () => page.locator('.choice').filter({ hasText: text }).click());
  await pick(def.conclusions.find((c) => c.correct)!.text);
  await pick(def.motives.find((c) => c.correct)!.text);
  for (const g of def.proof) {
    const title = def.evidence.find((e) => e.id === g.anyOf[0])!.title;
    await move(page, () => titled(page, '.theory-tab .card', title).click());
  }
  await shot('theory');
  await page.getByRole('button', { name: 'Submit theory' }).click();
  await move(page, () =>
    page.getByRole('button', { name: 'Confirm: close the case' }).click()
  );
  await page.locator('.verdict').waitFor();
};

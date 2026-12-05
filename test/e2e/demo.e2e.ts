// Records the demo video from the LOCAL PREVIEW. Run with `npm run record:demo` (needs Chrome and ffmpeg).
import { execFileSync } from 'node:child_process';
import {
  mkdirSync,
  mkdtempSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { type Locator, type Page } from 'playwright';
import { describe, expect, it } from 'vitest';
import { CASES } from '../../src/server/content/cases';
import {
  closeSheet,
  exactly,
  launchBrowser,
  move,
  startPreview,
  tab,
} from './driver';

const def = CASES[0]!;
const title = (id: string) => def.evidence.find((e) => e.id === id)!.title;
const out = path.resolve(
  import.meta.dirname,
  '../../demo/missing-minute-demo.mp4'
);

const clock = (s: number) => {
  const cs = Math.round(s * 100);
  const p = (n: number) => String(n).padStart(2, '0');
  return `0:${p(Math.floor(cs / 6000))}:${p(Math.floor(cs / 100) % 60)}.${p(cs % 100)}`;
};

describe.runIf(process.env.RECORD_DEMO)('demo video', () => {
  it(
    'records a captioned walkthrough of Case #001',
    { timeout: 600_000 },
    async () => {
      const work = mkdtempSync(path.join(tmpdir(), 'mm-demo-'));
      const preview = await startPreview(5196);
      const browser = await launchBrowser();
      const context = await browser.newContext({
        viewport: { width: 360, height: 640 },
        deviceScaleFactor: 2,
        hasTouch: true,
      });
      const page = await context.newPage();
      const frames: { file: string; at: number }[] = [];
      const captions: { at: number; text: string }[] = [];
      let n = 0;
      const cdp = await context.newCDPSession(page);
      cdp.on('Page.screencastFrame', (f) => {
        const file = path.join(work, `f${String(n++).padStart(5, '0')}.jpg`);
        writeFileSync(file, Buffer.from(f.data, 'base64'));
        frames.push({ file, at: f.metadata.timestamp! });
        void cdp
          .send('Page.screencastFrameAck', { sessionId: f.sessionId })
          .catch(() => {});
      });
      const now = () => Date.now() / 1000;
      const say = (text: string) => captions.push({ at: now(), text });
      const hold = (ms = 1600) => page.waitForTimeout(ms);
      const card = (scope: string, id: string): Locator =>
        page
          .locator(scope)
          .filter({
            has: page.locator('strong, span', { hasText: exactly(title(id)) }),
          })
          .first();

      const gather = async (p: Page) => {
        await tab(p, 'Scene');
        for (const h of def.hotspots) {
          const item = p
            .locator('.room-list li button')
            .filter({ hasText: h.label });
          if ((await item.getAttribute('data-done')) === 'true')
            await item.click();
          else await move(p, () => item.click());
          await hold(450);
          const deeper = p.locator('dialog[open] .sheet-body > .btn');
          if (await deeper.count()) await move(p, () => deeper.click());
          await closeSheet(p);
        }
        await tab(p, 'People');
        for (const [i] of def.suspects.entries()) {
          await p.locator('.lineup button').nth(i).click();
          const open = p.locator('.questions .question');
          while (await open.count()) {
            await move(p, () => open.first().click());
            await hold(350);
          }
        }
      };

      try {
        await page.goto(`${preview.url}/splash.html`);
        await page.locator('.folder .stats').waitFor();
        await cdp.send('Page.startScreencast', {
          format: 'jpeg',
          quality: 90,
          maxWidth: 720,
          maxHeight: 1280,
        });
        const start = now();
        say(
          'At 11:59 PM the museum lights went out.\\NSixty seconds later, the diamond was gone.'
        );
        await hold(5000);
        await page.locator('.open').click();
        await page.locator('.spot').first().waitFor();
        await page.addStyleTag({
          content: '.toast{pointer-events:none!important}',
        });
        say('One button, and you are in the room.');
        await hold(2000);
        // The first-run guide appears once: walk through it.
        await page.locator('dialog[aria-label="How to play"]').waitFor();
        say('Three quick steps, then you are on your own.');
        await hold(2500);
        await page.getByRole('button', { name: 'Next' }).click();
        await hold(2200);
        await page.getByRole('button', { name: 'Next' }).click();
        await hold(2500);
        await page.getByRole('button', { name: 'Start investigating' }).click();
        await hold(1200);
        say('That is no blown fuse. It is a timer.');
        await move(page, () => page.locator('.spot').nth(1).click());
        await hold(4200);
        await closeSheet(page);
        say('Examine the scene and question everyone.');
        await gather(page);
        await gather(page);
        await page.locator('.lineup button').nth(2).click();
        say('Cassius Vane says he never moved an inch.');
        await page.locator('.transcript li').nth(1).scrollIntoViewIfNeeded();
        await hold(3500);
        say('So show him the floor.');
        await page.getByRole('button', { name: 'Present evidence' }).click();
        await hold(1000);
        await move(page, () => card('dialog[open] .card', 'wax').click());
        await page.locator('li[data-broke="true"]').scrollIntoViewIfNeeded();
        await hold(3500);
        await gather(page);
        await tab(page, 'Wall');
        say('Thread the contradictions on your wall.');
        await hold(1200);
        for (const l of def.links) {
          await card('.polaroid', l.a).click();
          await hold(350);
          await move(page, () => card('.polaroid', l.b).click());
          await hold(1100);
        }
        await tab(page, 'Minute');
        say(
          'Now rebuild the missing minute.\\NYour own deductions flag your mistakes.'
        );
        await hold(3500);
        const truth = [...def.events].sort((a, b) => a.second - b.second);
        for (const [i, e] of truth.entries()) {
          const texts = await page
            .locator('.moment > span:first-child')
            .allInnerTexts();
          for (
            let at = texts.findIndex((t) => t.endsWith(e.text));
            at > i;
            at--
          ) {
            await move(page, () =>
              page
                .locator('.reel li')
                .nth(at)
                .locator('.nudge button')
                .first()
                .click()
            );
            await hold(250);
          }
        }
        await hold(2000);
        await tab(page, 'Theory');
        say('Name who did it, why, and your proof.');
        const pick = async (target: Locator) => {
          await target.scrollIntoViewIfNeeded();
          await hold(600);
          await move(page, () => target.click());
          await hold(500);
        };
        await pick(
          page
            .locator('.choice')
            .filter({ hasText: def.conclusions.find((c) => c.correct)!.text })
        );
        await pick(
          page
            .locator('.choice')
            .filter({ hasText: def.motives.find((c) => c.correct)!.text })
        );
        for (const g of def.proof)
          await pick(card('.theory-tab .card', g.anyOf[0]!));
        await page.getByRole('button', { name: 'Submit theory' }).click();
        await hold(900);
        await move(page, () =>
          page.getByRole('button', { name: 'Confirm: close the case' }).click()
        );
        await page.locator('.verdict').waitFor();
        say('Case closed.');
        await hold(4000);
        await page
          .locator('.replay')
          .evaluate((el) => el.scrollIntoView({ block: 'center' }));
        say('Then watch what really happened.');
        // Restart so every beat is on camera.
        for (let i = 0; i < 8; i++) {
          const back = page.getByRole('button', { name: 'Back', exact: true });
          if (await back.isEnabled()) await back.click();
        }
        await page.locator('.replay .row .btn:not(.ghost)').click();
        await hold(def.events.length * 3400);
        await page.locator('.fold > summary').first().click();
        await page.locator('.marks').scrollIntoViewIfNeeded();
        say('Every point explained.');
        await hold(3500);
        await page.locator('[aria-label^="Open the detective desk"]').click();
        say(
          'Fourteen daily cases, quick cases,\\Nand a mystery that spans the week.'
        );
        await hold(3500);
        await page.locator('.desk-nav button', { hasText: 'Weekly' }).click();
        await hold(3500);
        say('The Missing Minute.\\NEvery minute has a story.');
        await page.locator('.desk-nav button', { hasText: 'Profile' }).click();
        await hold(4000);
        await closeSheet(page);
        await page.locator('main.body').evaluate((el) => el.scrollTo(0, 0));
        say('One result card. One next step.');
        await hold(5000);
        const end = now();
        await cdp.send('Page.stopScreencast');

        const list = frames.map(
          (f, i) =>
            `file '${f.file}'\nduration ${Math.max(0.001, (frames[i + 1]?.at ?? end) - f.at).toFixed(3)}`
        );
        writeFileSync(
          path.join(work, 'list.txt'),
          `${list.join('\n')}\nfile '${frames.at(-1)!.file}'\n`
        );
        const origin = frames[0]!.at;
        const lines = captions.map(
          (c, i) =>
            `Dialogue: 0,${clock(Math.max(0, c.at - origin))},${clock((captions[i + 1]?.at ?? end) - origin)},C,,0,0,0,,${c.text}`
        );
        lines.push(
          `Dialogue: 0,${clock(0)},${clock(end - start + 1)},T,,0,0,0,,Local preview · contains the solution to Case #001`
        );
        writeFileSync(
          path.join(work, 'caps.ass'),
          [
            '[Script Info]',
            'ScriptType: v4.00+',
            'PlayResX: 720',
            'PlayResY: 1440',
            '',
            '[V4+ Styles]',
            'Format: Name, Fontname, Fontsize, PrimaryColour, OutlineColour, BackColour, Bold, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV',
            'Style: C,Serif,34,&H00E3EFF5,&H00131310,&H00000000,0,1,0,0,2,30,30,62',
            'Style: T,Monospace,19,&H006AA6C7,&H00131310,&H00000000,0,1,0,0,2,20,20,14',
            '',
            '[Events]',
            'Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text',
            ...lines,
          ].join('\n')
        );
        mkdirSync(path.dirname(out), { recursive: true });
        execFileSync(
          'ffmpeg',
          [
            '-y',
            '-loglevel',
            'error',
            '-f',
            'concat',
            '-safe',
            '0',
            '-i',
            'list.txt',
            '-vf',
            'fps=25,scale=720:1280,pad=720:1440:0:0:color=0x101313,ass=caps.ass,format=yuv420p',
            '-c:v',
            'libx264',
            '-crf',
            '27',
            '-preset',
            'slow',
            '-movflags',
            '+faststart',
            out,
          ],
          { cwd: work }
        );
        expect(statSync(out).size).toBeGreaterThan(200_000);
      } finally {
        await browser.close();
        await preview.close();
        rmSync(work, { recursive: true, force: true });
      }
    }
  );
});

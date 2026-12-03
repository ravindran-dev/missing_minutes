import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { world } from './harness';

type Config = {
  menu: { items: { endpoint: string }[] };
  forms: Record<string, string>;
  triggers: Record<string, string>;
  scheduler: { tasks: Record<string, { endpoint: string }> };
};

const config = JSON.parse(
  readFileSync(new URL('../devvit.json', import.meta.url), 'utf8')
) as Config;

describe('devvit.json', () => {
  const endpoints = [
    ...config.menu.items.map((i) => i.endpoint),
    ...Object.values(config.forms),
    ...Object.values(config.triggers),
    ...Object.values(config.scheduler.tasks).map((t) => t.endpoint),
  ];

  it.each(endpoints)('%s is handled by the server', async (endpoint) => {
    const w = world();
    w.as('mod');
    const r = await w.call(endpoint, {}).catch(() => ({ status: 500 }));
    expect(r.status).not.toBe(404);
  });
});

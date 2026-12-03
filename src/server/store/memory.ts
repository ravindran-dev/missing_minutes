import type { Store } from './store';

/** In-memory Store used by tests and the local preview. Never used on Reddit. */
export const memoryStore = (now: () => number = Date.now): Store => {
  const strings = new Map<string, { v: string; until?: number }>();
  const hashes = new Map<string, Map<string, string>>();
  const zsets = new Map<string, Map<string, number>>();
  const live = (key: string) => {
    const e = strings.get(key);
    if (e?.until !== undefined && e.until <= now()) {
      strings.delete(key);
      return undefined;
    }
    return e;
  };
  const hash = (key: string) => {
    let h = hashes.get(key);
    if (!h) hashes.set(key, (h = new Map()));
    return h;
  };
  return {
    async get(k) {
      return live(k)?.v;
    },
    async set(k, v, o) {
      if (o?.nx && live(k)) return '';
      strings.set(k, {
        v,
        ...(o?.expiration ? { until: o.expiration.getTime() } : {}),
      });
      return 'OK';
    },
    async del(...keys) {
      for (const k of keys) {
        strings.delete(k);
        hashes.delete(k);
        zsets.delete(k);
      }
    },
    async incrBy(k, n) {
      const e = live(k);
      const next = Number(e?.v ?? 0) + n;
      strings.set(k, { ...e, v: String(next) });
      return next;
    },
    async expire(k, seconds) {
      const e = live(k);
      if (e) e.until = now() + seconds * 1000;
    },
    async hGet(k, f) {
      return hashes.get(k)?.get(f);
    },
    async hSet(k, values) {
      for (const [f, v] of Object.entries(values)) hash(k).set(f, v);
    },
    async hSetNX(k, f, v) {
      if (hash(k).has(f)) return 0;
      hash(k).set(f, v);
      return 1;
    },
    async hGetAll(k) {
      return Object.fromEntries(hashes.get(k) ?? []);
    },
    async hDel(k, fields) {
      fields.forEach((f) => hashes.get(k)?.delete(f));
    },
    async hIncrBy(k, f, n) {
      const next = Number(hash(k).get(f) ?? 0) + n;
      hash(k).set(f, String(next));
      return next;
    },
    async zAdd(k, ...members) {
      let z = zsets.get(k);
      if (!z) zsets.set(k, (z = new Map()));
      for (const m of members) z.set(m.member, m.score);
    },
    async zRange(k, start, stop, o) {
      const all = [...(zsets.get(k) ?? [])]
        .map(([member, score]) => ({ member, score }))
        .sort((a, b) => a.score - b.score || a.member.localeCompare(b.member));
      if (o?.reverse) all.reverse();
      return all.slice(start, stop === -1 ? undefined : stop + 1);
    },
    async zRem(k, members) {
      members.forEach((m) => zsets.get(k)?.delete(m));
    },
  };
};

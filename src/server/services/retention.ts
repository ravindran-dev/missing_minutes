// Devvit gives no "account deleted" trigger, so we check periodically and forget accounts that are gone.
import type { Deps } from '../context';
import { dayNumber, utcDate } from '../engine/release';
import { keys } from '../store/keys';
import { eraseUser } from './game';

export const SWEEP_BATCH = 40;
/** Suspended accounts look identical to deleted ones, so wait before erasing. */
export const GRACE_DAYS = 14;
export const MIN_MISSES = 3;

type Miss = { since: string; day: string; count: number };

export const sweepDeletedAccounts = async (d: Deps) => {
  const users = await d.store.hGetAll(keys.users);
  const ids = Object.keys(users).sort();
  const today = utcDate(d.now());
  const cursor = (await d.store.get(keys.sweepCursor)) ?? '';
  const after = ids.filter((id) => id > cursor);
  const batch = (after.length ? after : ids).slice(0, SWEEP_BATCH);
  let erased = 0;

  for (const id of batch) {
    let exists: boolean;
    try {
      exists = await d.reddit.accountExists(users[id]!);
    } catch (error) {
      // An outage or rate limit says nothing about the account.
      console.error('Account check failed', error);
      continue;
    }
    if (exists) {
      await d.store.hDel(keys.sweepMissing, [id]);
      continue;
    }
    const raw = await d.store.hGet(keys.sweepMissing, id);
    const miss: Miss = raw
      ? (JSON.parse(raw) as Miss)
      : { since: today, day: '', count: 0 };
    // At most one miss counts per day.
    if (miss.day !== today) {
      miss.day = today;
      miss.count++;
    }
    if (
      miss.count >= MIN_MISSES &&
      dayNumber(today) - dayNumber(miss.since) >= GRACE_DAYS
    ) {
      await eraseUser(d, id);
      erased++;
    } else {
      await d.store.hSet(keys.sweepMissing, { [id]: JSON.stringify(miss) });
    }
  }
  const last = batch[batch.length - 1];
  if (last) await d.store.set(keys.sweepCursor, last);
  return { checked: batch.length, erased };
};

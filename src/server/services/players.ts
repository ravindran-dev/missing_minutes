import { AppError, type Deps } from '../context';
import { freshProfile, type StoredProfile } from '../engine/progression';
import { keys } from '../store/keys';

export type Player = { id: string; username: string };

export const requirePlayer = async (d: Deps): Promise<Player> => {
  const { userId } = d.request();
  const username = userId ? await d.reddit.username() : undefined;
  if (!userId || !username)
    throw new AppError(
      'Sign in to Reddit to open a case file.',
      401,
      'signed_out'
    );
  return { id: userId, username };
};

export const loadProfile = async (
  d: Deps,
  userId: string
): Promise<StoredProfile> => {
  const raw = await d.store.get(keys.profile(userId));
  return raw
    ? { ...freshProfile(), ...(JSON.parse(raw) as StoredProfile) }
    : freshProfile();
};

export const saveProfile = (d: Deps, userId: string, p: StoredProfile) =>
  d.store.set(keys.profile(userId), JSON.stringify(p));

const RATE_LIMIT = 120;

/** Serialises one player's writes so double taps and parallel requests cannot double-score. */
export const withPlayerLock = async <T>(
  d: Deps,
  userId: string,
  run: () => Promise<T>
) => {
  const minute = Math.floor(d.now() / 60_000);
  const rate = keys.rate(userId, minute);
  const count = await d.store.incrBy(rate, 1);
  if (count === 1) await d.store.expire(rate, 120);
  if (count > RATE_LIMIT)
    throw new AppError('Slow down a moment, detective.', 429, 'rate_limited');

  const lock = keys.userLock(userId);
  const token = `${d.now()}:${Math.random()}`;
  await d.store.set(lock, token, {
    nx: true,
    expiration: new Date(d.now() + 8_000),
  });
  if ((await d.store.get(lock)) !== token)
    throw new AppError('Still filing your last move.', 409, 'busy');
  try {
    return await run();
  } finally {
    if ((await d.store.get(lock)) === token) await d.store.del(lock);
  }
};

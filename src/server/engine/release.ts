const DAY = 86_400_000;

export const utcDate = (now: number) =>
  new Date(now).toISOString().slice(0, 10);
export const dayNumber = (date: string) =>
  Math.floor(Date.parse(`${date}T00:00:00Z`) / DAY);
export const nextReleaseAt = (now: number) => (Math.floor(now / DAY) + 1) * DAY;
export const addDays = (date: string, n: number) =>
  utcDate((dayNumber(date) + n) * DAY);

/** Deterministic rotation from the season's first day. Cycles after the last case. */
export const scheduleFor = <T>(
  cases: readonly T[],
  seasonStart: string,
  date: string
) => {
  const offset = Math.max(0, dayNumber(date) - dayNumber(seasonStart));
  return {
    item: cases[offset % cases.length]!,
    rerun: offset >= cases.length,
    offset,
  };
};

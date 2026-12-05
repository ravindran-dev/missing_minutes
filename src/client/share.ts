export type Mark = 'full' | 'part' | 'none';

export const markOf = (line: { points: number; max: number }): Mark =>
  line.points >= line.max ? 'full' : line.points > 0 ? 'part' : 'none';

const SQUARE: Record<Mark, string> = { full: '🟩', part: '🟨', none: '⬛' };

/** Spoiler-free result text: squares and numbers only, never case words. */
export const shareText = (r: {
  number: number;
  total: number;
  lines: { points: number; max: number }[];
  hints: number;
  streak: number;
}): string =>
  [
    `The Missing Minute · Case #${String(r.number).padStart(3, '0')}`,
    `${r.total}/1000`,
    r.lines.map((l) => SQUARE[markOf(l)]).join('') +
      (r.hints > 0 ? ` 💡×${r.hints}` : ''),
    ...(r.streak > 0 ? [`Streak ${r.streak}`] : []),
    'No spoilers.',
  ].join('\n');

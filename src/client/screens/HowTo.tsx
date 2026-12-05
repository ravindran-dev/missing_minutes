import { useState } from 'react';
import { Sheet } from '../ui';

const STEPS = [
  {
    title: 'Search and question',
    lines: [
      'Search the room. Tap the numbered marks and the list below the scene.',
      'Then question people. Press them when their story slips.',
    ],
  },
  {
    title: 'Thread the contradictions',
    lines: [
      'On the wall, pin evidence that clashes with a story.',
      'Then put the missing minute in order, one moment at a time.',
    ],
  },
  {
    title: 'Name your theory',
    lines: [
      'Say who, why, and what proves it. The file is scored out of 1,000.',
      'Your first submission counts. Hints cost points. Sound is off until you switch it on.',
    ],
  },
];

/** First-run guide: three short steps in a sheet. */
export const HowTo = ({ onClose }: { onClose: () => void }) => {
  const [i, setI] = useState(0);
  const step = STEPS[i]!;
  const last = i === STEPS.length - 1;
  return (
    <Sheet title="How to play" kicker="Before you start" onClose={onClose}>
      <p className="howto-count" aria-live="polite">
        {i + 1} of {STEPS.length}
      </p>
      <h3 className="howto-title">{step.title}</h3>
      {step.lines.map((l) => (
        <p key={l} className="typed">
          {l}
        </p>
      ))}
      <div className="howto-nav">
        {!last && (
          <button className="link howto-skip" onClick={onClose}>
            Skip
          </button>
        )}
        <button
          className="btn ghost"
          disabled={i === 0}
          onClick={() => setI(i - 1)}
        >
          Back
        </button>
        <button className="btn" onClick={last ? onClose : () => setI(i + 1)}>
          {last ? 'Start investigating' : 'Next'}
        </button>
      </div>
    </Sheet>
  );
};

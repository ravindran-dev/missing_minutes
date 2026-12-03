import { useEffect, useState } from 'react';
import type { ReplayBeat } from '../../shared/api';
import { Icon } from '../art/Icon';
import { Scene } from '../art/Scene';
import { play } from '../sound';

const reduced = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** The payoff: a lamp walks the scene through the sixty seconds. */
export const Replay = ({
  beats,
  art,
}: {
  beats: ReplayBeat[];
  art: string;
}) => {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(() => !reduced());
  const [second, setSecond] = useState(0);
  const beat = beats[i]!;
  const last = i === beats.length - 1;

  useEffect(() => {
    if (!playing || last) return;
    const t = setTimeout(() => {
      play('tick');
      setI((n) => n + 1);
    }, 3400);
    return () => clearTimeout(t);
  }, [playing, i, last]);

  useEffect(() => {
    if (second === beat.second) return;
    const t = setTimeout(
      () =>
        setSecond((s) =>
          reduced() ? beat.second : s + Math.sign(beat.second - s)
        ),
      28
    );
    return () => clearTimeout(t);
  }, [second, beat.second]);

  const go = (n: number) => {
    setPlaying(false);
    setI(Math.max(0, Math.min(beats.length - 1, n)));
  };

  return (
    <figure className="replay">
      <div className="scene">
        <Scene art={art} />
        <div
          className="spotlight"
          style={{ left: `${beat.x / 4}%`, top: `${beat.y / 3}%` }}
        />
        <div className="timecode mono" aria-hidden="true">
          00:{String(second).padStart(2, '0')}
        </div>
      </div>
      <progress max={60} value={second} aria-label="Seconds replayed" />
      <figcaption aria-live="polite">
        <p className="kicker">
          Second {beat.second} · {i + 1} of {beats.length}
        </p>
        <p className="typed" key={i}>
          {beat.truth}
        </p>
      </figcaption>
      <div className="row center">
        <button
          className="btn ghost"
          onClick={() => go(i - 1)}
          disabled={i === 0}
        >
          Back
        </button>
        <button
          className="btn"
          onClick={() => {
            if (last) {
              setI(0);
              setSecond(0);
              setPlaying(true);
            } else setPlaying((p) => !p);
          }}
        >
          <Icon name={playing && !last ? 'pause' : 'play'} size={16} />
          {last ? 'Replay' : playing ? 'Pause' : 'Play'}
        </button>
        <button className="btn ghost" onClick={() => go(i + 1)} disabled={last}>
          Next
        </button>
      </div>
    </figure>
  );
};

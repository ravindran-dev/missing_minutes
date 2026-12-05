import { useEffect, useState } from 'react';

export const Countdown = ({ at }: { at: number }) => {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(t);
  }, []);
  const left = Math.max(0, at - now);
  const h = Math.floor(left / 3_600_000);
  const m = Math.floor((left % 3_600_000) / 60_000);
  const local = new Date(at).toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
  });
  return (
    <p className="countdown">
      {left ? (
        <>
          New file in{' '}
          <span className="time-figure">
            {h}h {m}m
          </span>
          , at <span className="time-figure">{local}</span> your time
        </>
      ) : (
        'A new file has arrived. Reopen the post'
      )}
    </p>
  );
};

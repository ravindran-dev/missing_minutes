import { useMemo, useRef, useState, type CSSProperties } from 'react';
import { Icon } from '../art/Icon';
import { Scene } from '../art/Scene';
import { useTorch } from '../torch';
import { exhibit, Sheet } from '../ui';
import type { CaseProps } from './types';

export const SceneTab = ({ view, send, busy }: CaseProps) => {
  const [open, setOpen] = useState<string | null>(null);
  const spot = view.hotspots.find((h) => h.id === open);
  const closed = !!view.result;
  const frame = useRef<HTMLDivElement>(null);
  const first = view.hotspots[0];
  const torch = useTorch(frame, {
    rest: first ? [first.x / 400, first.y / 300] : [0.5, 0.5],
    radius: 0.3,
  });
  const light = (x: number, y: number) => torch.current.moveTo(x / 400, y / 300);
  // The room remembers what you have looked at: a small permanent lit circle.
  const memory = useMemo(
    () =>
      view.hotspots
        .filter((h) => h.inspected)
        .map(
          (h) =>
            `radial-gradient(circle at ${h.x / 4}% ${h.y / 3}%, transparent 0, transparent 12px, #000 44px)`
        )
        .join(','),
    [view.hotspots]
  );

  const inspect = (id: string) => {
    setOpen(id);
    const h = view.hotspots.find((x) => x.id === id);
    if (h && !h.inspected && !closed)
      void send({ type: 'inspect', hotspot: id });
  };

  const deeper = async (hotspot: string) => {
    await send({ type: 'deeper', hotspot });
    requestAnimationFrame(() =>
      document.querySelector<HTMLElement>('[data-deeper]')?.focus()
    );
  };

  return (
    <section className="tab scene-tab" aria-label="Crime scene">
      <div className="scene-frame">
        <div className="scene" ref={frame}>
          <Scene art={view.card.art} title={view.sceneNote} />
          <div
            className="dark"
            aria-hidden="true"
            style={memory ? ({ '--mem': memory } as CSSProperties) : undefined}
          />
          {view.hotspots.map((h, i) => (
            <button
              key={h.id}
              className="spot"
              data-done={h.inspected}
              style={{ left: `${h.x / 4}%`, top: `${h.y / 3}%` }}
              onClick={() => inspect(h.id)}
              onFocus={() => light(h.x, h.y)}
              aria-label={`${i + 1}: ${h.inspected ? 'examined' : 'examine'} ${h.label}`}
            >
              <span>
                {h.inspected ? <Icon name="check" size={14} /> : i + 1}
              </span>
            </button>
          ))}
        </div>
        <p className="museum-label">{view.sceneNote}</p>
      </div>
      <div className="room-list">
        <h2>Search the room</h2>
        <ul>
          {view.hotspots.map((h, i) => (
            <li key={h.id}>
              <button
                data-done={h.inspected}
                onClick={() => inspect(h.id)}
                onFocus={() => light(h.x, h.y)}
              >
                <b>{i + 1}</b>
                <span>{h.label}</span>
                {h.deeper && !h.deeper.done && !h.stuck && (
                  <em className="tag new">Look closer</em>
                )}
              </button>
            </li>
          ))}
        </ul>
        <details>
          <summary>The briefing</summary>
          <p>{view.synopsis}</p>
          <p className="fine">A work of fiction</p>
        </details>
      </div>
      {spot && (
        <Sheet
          title={spot.label}
          kicker="Inspection"
          onClose={() => setOpen(null)}
        >
          <div className="magnifier" aria-hidden="true">
            <div>
              <Scene
                art={view.card.art}
                focus={{ x: spot.x, y: spot.y, zoom: 2.6 }}
              />
            </div>
          </div>
          <p className="typed">
            {spot.look ?? (closed ? 'You did not examine this.' : 'Looking…')}
          </p>
          {spot.evidence.map((id) => {
            const e = view.evidence.find((x) => x.id === id);
            return e ? (
              <article key={id} className="filed">
                <p className="kicker filed-meta">
                  <Icon name={e.kind} size={16} />
                  {exhibit(e)} · Filed as evidence
                </p>
                <strong>{e.title}</strong>
                <p>{e.description}</p>
              </article>
            ) : null;
          })}
          {spot.deeper &&
            (spot.deeper.done ? (
              <p className="typed" data-deeper tabIndex={-1}>
                {spot.deeper.text}
              </p>
            ) : spot.stuck ? (
              <p className="fine">{spot.stuck}</p>
            ) : (
              !closed && (
                <button
                  className="btn"
                  aria-busy={busy}
                  onClick={() => void deeper(spot.id)}
                >
                  {spot.deeper.prompt}
                </button>
              )
            ))}
        </Sheet>
      )}
    </section>
  );
};

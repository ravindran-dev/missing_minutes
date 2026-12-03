import { useState } from 'react';
import { Icon } from '../art/Icon';
import { play } from '../sound';
import { Empty } from '../ui';
import type { CaseProps } from './types';

const stamp = (s: number) => `:${String(s).padStart(2, '0')}`;

export const TimelineTab = ({ view, send, go }: CaseProps) => {
  const [held, setHeld] = useState<string | null>(null);
  const [local, setLocal] = useState<string[] | null>(null);
  const order = local ?? view.timeline;
  const closed = !!view.result;
  const hidden = view.eventTotal - view.events.length;
  const conflicts = view.proven.filter((p) => {
    const a = order.indexOf(p.before);
    const b = order.indexOf(p.after);
    return a >= 0 && b >= 0 && a > b;
  });

  const save = async (next: string[]) => {
    play('tick');
    setLocal(next);
    try {
      await send({ type: 'timeline', order: next });
    } finally {
      setLocal(null);
    }
  };
  const move = (id: string, to: number) => {
    if (to < 0 || to >= order.length) return;
    const next = order.filter((x) => x !== id);
    next.splice(to, 0, id);
    void save(next);
  };

  return (
    <section className="tab timeline-tab" aria-label="Timeline">
      <header className="tab-head">
        <h2>The missing minute</h2>
        <p className="count">
          {view.events.length}/{view.eventTotal} moments
        </p>
      </header>
      {view.events.length === 0 ? (
        <Empty>
          No moments yet. Evidence puts them on the table.{' '}
          <button className="link" onClick={() => go('scene')}>
            Search the scene
          </button>
          .
        </Empty>
      ) : (
        <>
          <p className="fine">
            {closed
              ? 'Your final reconstruction.'
              : 'Order them first to last. Tap a card, then tap where it belongs; or use the arrows.'}
          </p>
          {conflicts.map((c) => (
            <p key={`${c.before}${c.after}`} className="conflict" role="alert">
              <b>✕ Conflicts with your own thread.</b> {c.because}
            </p>
          ))}
          <ol className="reel">
            {order.map((id, i) => {
              const e = view.events.find((x) => x.id === id);
              if (!e) return null;
              const bad = conflicts.some(
                (c) => c.before === id || c.after === id
              );
              return (
                <li key={id} data-held={held === id} data-bad={bad}>
                  <span
                    className="second"
                    aria-label={
                      hidden ? undefined : `Slot at second ${view.slots[i]}`
                    }
                  >
                    {hidden ? '??' : stamp(view.slots[i]!)}
                  </span>
                  <button
                    className="moment"
                    disabled={closed}
                    aria-pressed={held === id}
                    draggable={!closed}
                    onDragStart={(ev) =>
                      ev.dataTransfer.setData('text/plain', id)
                    }
                    onDragOver={(ev) => ev.preventDefault()}
                    onDrop={(ev) => {
                      ev.preventDefault();
                      const from = ev.dataTransfer.getData('text/plain');
                      if (order.includes(from)) move(from, i);
                    }}
                    onKeyDown={(ev) => {
                      if (ev.key !== 'ArrowUp' && ev.key !== 'ArrowDown')
                        return;
                      ev.preventDefault();
                      move(id, i + (ev.key === 'ArrowUp' ? -1 : 1));
                    }}
                    onClick={() => {
                      if (!held) return setHeld(id);
                      if (held !== id) move(held, i);
                      setHeld(null);
                    }}
                  >
                    <span>{e.text}</span>
                    <small>
                      {e.refs
                        .map(
                          (r) => view.evidence.find((x) => x.id === r)?.title
                        )
                        .join(' · ')}
                    </small>
                  </button>
                  {!closed && (
                    <span className="nudge">
                      <button
                        className="icon-btn"
                        disabled={i === 0}
                        onClick={() => move(id, i - 1)}
                        aria-label={`Move earlier: ${e.text}`}
                      >
                        <Icon name="up" size={16} />
                      </button>
                      <button
                        className="icon-btn"
                        disabled={i === order.length - 1}
                        onClick={() => move(id, i + 1)}
                        aria-label={`Move later: ${e.text}`}
                      >
                        <Icon name="down" size={16} />
                      </button>
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
          {hidden > 0 && (
            <p className="fine">
              {hidden} moment{hidden > 1 ? 's' : ''} still hidden. Timestamps
              appear once every moment is on the table.
            </p>
          )}
          {!closed && hidden === 0 && (
            <button className="btn wide" onClick={() => go('theory')}>
              This is how it happened
            </button>
          )}
        </>
      )}
    </section>
  );
};

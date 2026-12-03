import { useLayoutEffect, useRef, useState } from 'react';
import { Icon } from '../art/Icon';
import { play } from '../sound';
import { Empty, exhibit } from '../ui';
import type { CaseProps } from './types';

type Line = {
  key: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  kind: string;
};

export const BoardTab = ({ view, send, busy, go }: CaseProps) => {
  const [first, setFirst] = useState<string | null>(null);
  const [lines, setLines] = useState<Line[]>([]);
  const wall = useRef<HTMLDivElement>(null);
  const nodes = useRef(new Map<string, HTMLElement>());
  const items = [...view.evidence].sort(
    (a, b) => Number(b.pinned) - Number(a.pinned) || a.no - b.no
  );
  const signature = `${items.map((e) => e.id).join()}#${view.links.length}`;

  useLayoutEffect(() => {
    const measure = () =>
      setLines(
        view.links.flatMap((l) => {
          const a = nodes.current.get(l.a);
          const b = nodes.current.get(l.b);
          if (!a || !b) return [];
          return [
            {
              key: `${l.a}|${l.b}`,
              kind: l.kind,
              x1: a.offsetLeft + a.offsetWidth / 2,
              y1: a.offsetTop + 8,
              x2: b.offsetLeft + b.offsetWidth / 2,
              y2: b.offsetTop + 8,
            },
          ];
        })
      );
    measure();
    const observer = new ResizeObserver(measure);
    if (wall.current) observer.observe(wall.current);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signature]);

  const thread = async (a: string, b: string) => {
    setFirst(null);
    if (a === b || view.result) return;
    const f = await send({ type: 'link', a, b });
    play(f?.tone === 'good' ? 'thread' : 'miss');
  };
  const pick = (id: string) =>
    first === null ? setFirst(id) : void thread(first, id);
  const name = (id: string) =>
    view.evidence.find((e) => e.id === id)?.title ?? id;

  return (
    <section className="tab board-tab" aria-label="Deduction board">
      <header className="tab-head">
        <h2>The wall</h2>
        <p className="count">
          {view.links.length}/{view.linkTotal} threads
        </p>
      </header>
      {items.length < 2 ? (
        <Empty>
          The wall needs at least two exhibits.{' '}
          <button className="link" onClick={() => go('scene')}>
            Find more
          </button>
          .
        </Empty>
      ) : (
        <>
          <p className="fine" aria-live="polite">
            {view.result
              ? 'The file is closed.'
              : first
                ? `Now tap what “${name(first)}” connects to or contradicts.`
                : 'Tap two exhibits that speak to each other (or drag one onto another).'}
          </p>
          <div className="wall" ref={wall}>
            <svg className="threads" aria-hidden="true">
              {lines.map((l) => (
                <path
                  key={l.key}
                  data-kind={l.kind}
                  d={`M${l.x1} ${l.y1}Q${(l.x1 + l.x2) / 2} ${Math.max(l.y1, l.y2) + 34} ${l.x2} ${l.y2}`}
                  pathLength={1}
                />
              ))}
            </svg>
            {items.map((e) => (
              <button
                key={e.id}
                ref={(node) => {
                  if (node) nodes.current.set(e.id, node);
                  else nodes.current.delete(e.id);
                }}
                className="polaroid"
                aria-pressed={first === e.id}
                disabled={busy || !!view.result}
                draggable={!view.result}
                onDragStart={(ev) =>
                  ev.dataTransfer.setData('text/plain', e.id)
                }
                onDragOver={(ev) => ev.preventDefault()}
                onDrop={(ev) => {
                  ev.preventDefault();
                  const from = ev.dataTransfer.getData('text/plain');
                  if (view.evidence.some((x) => x.id === from))
                    void thread(from, e.id);
                }}
                onClick={() => (first === e.id ? setFirst(null) : pick(e.id))}
              >
                <i className="tack" />
                <Icon name={e.kind} size={22} />
                <small>
                  {exhibit(e)}
                  {e.pinned ? ' ★' : ''}
                </small>
                <span>{e.title}</span>
              </button>
            ))}
          </div>
        </>
      )}
      {view.links.length > 0 && (
        <ul className="deductions">
          {view.links.map((l) => (
            <li key={`${l.a}${l.b}`} data-kind={l.kind}>
              <p className="kicker">
                {l.kind === 'contradicts'
                  ? '✕ Contradiction'
                  : l.kind === 'supports'
                    ? '＋ Corroboration'
                    : '↔ Connection'}
              </p>
              <p className="mono">
                {name(l.a)} · {name(l.b)}
              </p>
              <p>{l.insight}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

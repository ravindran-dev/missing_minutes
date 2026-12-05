import { useEffect, useRef, useState } from 'react';
import { Icon } from '../art/Icon';
import { Empty, EvidenceCard, exhibit, Sheet } from '../ui';
import type { CaseProps } from './types';

export const FilesTab = ({ view, send, busy, go }: CaseProps) => {
  const [open, setOpen] = useState<string | null>(null);
  const [answer, setAnswer] = useState('');
  const [draft, setDraft] = useState('');
  const [bulletin, setBulletin] = useState(false);
  const [miss, setMiss] = useState<string | null>(null);
  const answerBox = useRef<HTMLInputElement>(null);
  // Tags stay for this visit even after the badge clears.
  const [fresh] = useState(
    () => new Set(view.evidence.filter((x) => x.isNew).map((x) => x.id))
  );
  const e = view.evidence.find((x) => x.id === open);
  const required = view.evidence.filter((x) => !x.bonus).length;
  const hasNew = view.evidence.some((x) => x.isNew);
  const bulletinRead = view.evidence.some(
    (x) => x.source === 'Evidence bulletin'
  );

  // The badge clears after a moment of looking, or on leaving if still unseen.
  const unseen = useRef(hasNew);
  const sent = useRef(false);
  const sendRef = useRef(send);
  useEffect(() => {
    unseen.current = hasNew;
    sendRef.current = send;
  });
  useEffect(() => {
    if (!hasNew) {
      sent.current = false;
      return;
    }
    const t = setTimeout(() => {
      sent.current = true;
      void sendRef.current({ type: 'seen' });
    }, 1500);
    return () => clearTimeout(t);
  }, [hasNew]);
  useEffect(
    () => () => {
      if (unseen.current && !sent.current)
        void sendRef.current({ type: 'seen' });
    },
    []
  );

  return (
    <section className="tab files-tab" aria-label="Evidence">
      <header className="tab-head">
        <h2>Case file</h2>
        <p className="count">
          {required}/{view.card.evidenceCount} evidence
        </p>
      </header>
      {view.evidence.length === 0 ? (
        <Empty>
          Nothing filed yet.{' '}
          <button className="link" onClick={() => go('scene')}>
            Search the scene
          </button>
          .
        </Empty>
      ) : (
        <div className="grid">
          {[...view.evidence]
            .sort((a, b) => Number(b.pinned) - Number(a.pinned) || a.no - b.no)
            .map((x) => (
              <EvidenceCard
                key={x.id}
                e={x}
                showNew={fresh.has(x.id) || x.isNew}
                onClick={() => {
                  setOpen(x.id);
                  setDraft(x.note);
                }}
              />
            ))}
        </div>
      )}

      <div className="extras">
        <h3>Side investigations</h3>
        <p className="fine">
          Optional. Bonus clues are never needed to solve the case.
        </p>
        <article className="envelope">
          <p className="kicker">Surprise puzzle</p>
          <strong>{view.puzzle.title}</strong>
          <p className="typed">{view.puzzle.prompt}</p>
          {view.puzzle.solved ? (
            <p className="tag bonus">Solved</p>
          ) : view.result ? (
            <p className="fine">The file is closed.</p>
          ) : (
            <form
              onSubmit={(ev) => {
                ev.preventDefault();
                if (!answer.trim()) return;
                void (async () => {
                  const fb = await send({ type: 'puzzle', answer });
                  if (fb?.tone === 'miss') {
                    setMiss(fb.text);
                    answerBox.current?.focus();
                    answerBox.current?.select();
                  }
                })();
              }}
            >
              <input
                ref={answerBox}
                value={answer}
                maxLength={40}
                aria-describedby={miss ? 'puzzle-miss' : undefined}
                onChange={(ev) => {
                  setAnswer(ev.target.value);
                  setMiss(null);
                }}
                aria-label="Your answer"
                placeholder="Your answer"
                autoCapitalize="characters"
              />
              <button className="btn" disabled={busy || !answer.trim()}>
                Try it
              </button>
            </form>
          )}
          {miss && (
            <p className="puzzle-miss" id="puzzle-miss" role="alert">
              <Icon name="close" size={16} />
              {miss}
            </p>
          )}
        </article>
        <article className="envelope">
          <p className="kicker">Evidence bulletin</p>
          <strong>{view.bulletin.title}</strong>
          <p>{view.bulletin.body}</p>
          <button
            className="btn ghost"
            disabled={busy || (!!view.result && !bulletinRead)}
            onClick={() => {
              setBulletin(true);
              if (!bulletinRead && !view.result)
                void send({ type: 'bulletin' });
            }}
          >
            Open bulletin
          </button>
          {bulletin &&
            view.evidence
              .filter((x) => x.source === 'Evidence bulletin')
              .map((x) => (
                <p key={x.id} className="typed">
                  {x.description}
                </p>
              ))}
        </article>
      </div>

      {e && (
        <Sheet
          title={e.title}
          kicker={exhibit(e)}
          onClose={() => setOpen(null)}
        >
          <div className="exhibit-icon" data-kind={e.kind}>
            <Icon name={e.kind} size={44} />
          </div>
          <h3>Observed facts</h3>
          <p>{e.description}</p>
          <dl>
            <dt>Found</dt>
            <dd>{e.source}</dd>
            {e.time && (
              <>
                <dt>Timestamp</dt>
                <dd className="mono">{e.time}</dd>
              </>
            )}
            {e.suspects.length > 0 && (
              <>
                <dt>Concerns</dt>
                <dd>
                  {e.suspects
                    .map((id) => view.suspects.find((s) => s.id === id)?.name)
                    .join(', ')}
                </dd>
              </>
            )}
          </dl>
          <label className="notes">
            <span>Your interpretation (private)</span>
            <textarea
              value={draft}
              maxLength={240}
              rows={3}
              onChange={(ev) => setDraft(ev.target.value)}
            />
          </label>
          <div className="row">
            <button
              className="btn"
              disabled={busy || draft === e.note}
              onClick={() =>
                void send({ type: 'note', evidence: e.id, text: draft })
              }
            >
              Save note
            </button>
            <button
              className="btn ghost"

              onClick={() =>
                void send({ type: 'pin', evidence: e.id, pinned: !e.pinned })
              }
            >
              <Icon name="pin" size={16} /> {e.pinned ? 'Unpin' : 'Pin'}
            </button>
          </div>
        </Sheet>
      )}
    </section>
  );
};

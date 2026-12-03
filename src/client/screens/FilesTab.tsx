import { useEffect, useState } from 'react';
import { Icon } from '../art/Icon';
import { Empty, EvidenceCard, exhibit, Sheet } from '../ui';
import type { CaseProps } from './types';

export const FilesTab = ({ view, send, busy, go }: CaseProps) => {
  const [open, setOpen] = useState<string | null>(null);
  const [answer, setAnswer] = useState('');
  const [draft, setDraft] = useState('');
  const [bulletin, setBulletin] = useState(false);
  const e = view.evidence.find((x) => x.id === open);
  const required = view.evidence.filter((x) => !x.bonus).length;
  const hasNew = view.evidence.some((x) => x.isNew);
  const bulletinRead = view.evidence.some(
    (x) => x.source === 'Evidence bulletin'
  );

  // Badges stay while the player is looking and clear when they leave.
  useEffect(
    () => () => {
      if (hasNew) void send({ type: 'seen' });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [hasNew]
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
                if (answer.trim()) void send({ type: 'puzzle', answer });
              }}
            >
              <input
                value={answer}
                maxLength={40}
                onChange={(ev) => setAnswer(ev.target.value)}
                aria-label="Your answer"
                placeholder="Your answer"
                autoCapitalize="characters"
              />
              <button className="btn" disabled={busy || !answer.trim()}>
                Try it
              </button>
            </form>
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
          <h4>Observed facts</h4>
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
              disabled={busy}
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

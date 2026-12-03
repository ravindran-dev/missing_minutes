import { useState } from 'react';
import { Portrait } from '../art/Portrait';
import { EvidenceCard, Sheet } from '../ui';
import type { CaseProps } from './types';

export const PeopleTab = ({ view, send, busy }: CaseProps) => {
  const [who, setWho] = useState(view.suspects[0]!.id);
  const [presenting, setPresenting] = useState(false);
  const s = view.suspects.find((x) => x.id === who) ?? view.suspects[0]!;
  const closed = !!view.result;
  // The question's button disappears once asked, so move focus to the reply.
  const ask = async (question: string) => {
    const key = `${s.id}.${question}`;
    await send({ type: 'ask', suspect: s.id, question });
    requestAnimationFrame(() =>
      document.querySelector<HTMLElement>(`[data-answer="${key}"]`)?.focus()
    );
  };
  const title = (id: string) =>
    view.evidence.find((e) => e.id === id)?.title ?? 'an item';

  return (
    <section className="tab people-tab" aria-label="Interviews">
      <div className="lineup" role="tablist" aria-label="People">
        {view.suspects.map((p) => {
          const fresh = p.questions.some((q) => !q.answer);
          return (
            <button
              key={p.id}
              role="tab"
              aria-selected={p.id === s.id}
              onClick={() => setWho(p.id)}
            >
              <Portrait spec={p.portrait} name={p.name} />
              <span>{p.name.replace(/^(Dr\.|Cmdr\.) /, '').split(' ')[0]}</span>
              {fresh && !closed && (
                <i className="dot" aria-label="has unasked questions" />
              )}
            </button>
          );
        })}
      </div>
      <div className="interview" role="tabpanel">
        <header>
          <Portrait spec={s.portrait} name={s.name} />
          <div>
            <h2>{s.name}</h2>
            <p className="kicker">{s.role}</p>
            <p>{s.personality}</p>
            <p className="fine">Alibi: {s.alibi}</p>
          </div>
        </header>
        <ol className="transcript" aria-live="polite">
          <li className="say">“{s.statement}”</li>
          {s.questions
            .filter((q) => q.answer)
            .map((q) => (
              <li key={q.id} data-answer={`${s.id}.${q.id}`} tabIndex={-1}>
                <p className="ask">{q.text}</p>
                <p className="say">{q.answer}</p>
              </li>
            ))}
          {s.exchanges.map((x) => (
            <li key={x.evidenceId} data-broke={x.broke}>
              <p className="ask">
                You present: <b>{title(x.evidenceId)}</b>
                {x.broke && <em className="tag bonus">Struck a nerve</em>}
              </p>
              <p className="say">{x.response}</p>
            </li>
          ))}
        </ol>
        {!closed && (
          <div className="questions">
            {s.questions
              .filter((q) => !q.answer)
              .map((q) => (
                <button
                  key={q.id}
                  className="question"
                  aria-busy={busy}
                  onClick={() => void ask(q.id)}
                >
                  {q.text}
                  {q.isNew && <em className="tag new">New</em>}
                </button>
              ))}
            <button
              className="btn ghost"
              disabled={view.evidence.length === 0}
              onClick={() => setPresenting(true)}
            >
              {view.evidence.length
                ? 'Present evidence'
                : 'Collect evidence to present'}
            </button>
            {s.lockedQuestions > 0 && (
              <p className="fine">
                {s.lockedQuestions} more question
                {s.lockedQuestions > 1 ? 's' : ''} may open as you learn more.
              </p>
            )}
          </div>
        )}
      </div>
      {presenting && (
        <Sheet
          title={`Show ${s.name}`}
          kicker="Present evidence"
          onClose={() => setPresenting(false)}
        >
          <div className="grid">
            {view.evidence.map((e) => (
              <EvidenceCard
                key={e.id}
                e={e}
                onClick={() => {
                  setPresenting(false);
                  if (!s.exchanges.some((x) => x.evidenceId === e.id))
                    void send({
                      type: 'present',
                      suspect: s.id,
                      evidence: e.id,
                    });
                }}
              />
            ))}
          </div>
        </Sheet>
      )}
    </section>
  );
};

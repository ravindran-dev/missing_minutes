import { useState } from 'react';
import type { Option, TheoryDraft } from '../../shared/api';
import { EvidenceCard } from '../ui';
import type { CaseProps } from './types';

const Choice = ({
  legend,
  options,
  value,
  onPick,
}: {
  legend: string;
  options: Option[];
  value: string | null;
  onPick: (id: string) => void;
}) => (
  <fieldset>
    <legend>{legend}</legend>
    {options.map((o) => (
      <label key={o.id} className="choice">
        <input
          type="radio"
          name={legend}
          checked={value === o.id}
          onChange={() => onPick(o.id)}
        />
        <span>{o.text}</span>
      </label>
    ))}
  </fieldset>
);

export const TheoryTab = ({ view, send, busy, go }: CaseProps) => {
  const [confirm, setConfirm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [local, setLocal] = useState<TheoryDraft | null>(null);
  const t = local ?? view.theory;

  const save = async (next: TheoryDraft) => {
    setConfirm(false);
    setLocal(next);
    try {
      await send({ type: 'theory', theory: next });
    } finally {
      setLocal(null);
    }
  };

  return (
    <section className="tab theory-tab" aria-label="Final deduction">
      <header className="tab-head">
        <h2>Your theory</h2>
        <p className="count">1,000 pts</p>
      </header>
      <details className="fine">
        <summary>How you are scored</summary>
        <p>
          Conclusion 350 · motive 200 · timeline 250 (for pairs of moments in
          the right order, beyond what a shuffle would get) · evidence 200. Each
          hint costs {view.hintCost}, at most {view.hintCost * view.hintsTotal}.
          Time is never scored. Your first submission is the one that counts.
        </p>
      </details>
      <Choice
        legend="What happened, and who or what was responsible?"
        options={view.conclusions}
        value={t.conclusion}
        onPick={(conclusion) => void save({ ...t, conclusion })}
      />
      <Choice
        legend="Why did it happen?"
        options={view.motives}
        value={t.motive}
        onPick={(motive) => void save({ ...t, motive })}
      />
      <fieldset>
        <legend>
          Attach your proof ({t.proof.length}/{view.proofSlots})
        </legend>
        <div className="grid compact">
          {view.evidence.map((e) => {
            const on = t.proof.includes(e.id);
            return (
              <EvidenceCard
                key={e.id}
                e={e}
                selected={on}
                onClick={() => {
                  if (on)
                    void save({
                      ...t,
                      proof: t.proof.filter((x) => x !== e.id),
                    });
                  else if (t.proof.length < view.proofSlots)
                    void save({ ...t, proof: [...t.proof, e.id] });
                }}
              />
            );
          })}
        </div>
      </fieldset>
      <fieldset>
        <legend>Your timeline</legend>
        <ol className="mini">
          {view.timeline.map((id) => (
            <li key={id}>{view.events.find((e) => e.id === id)?.text}</li>
          ))}
        </ol>
        <button className="link" onClick={() => go('timeline')}>
          Revise the timeline
        </button>
      </fieldset>
      {view.blockers.length > 0 && (
        <ul className="blockers">
          {view.blockers.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      )}
      <button
        className="btn wide red"
        disabled={busy || submitting || !view.readyToSubmit}
        aria-busy={submitting || undefined}
        onClick={async () => {
          if (!confirm) return setConfirm(true);
          setSubmitting(true);
          try {
            await send({ type: 'submit' });
          } finally {
            setSubmitting(false);
          }
        }}
      >
        {submitting
          ? 'Sealing the file…'
          : confirm
            ? 'Confirm: close the case'
            : 'Submit theory'}
      </button>
    </section>
  );
};

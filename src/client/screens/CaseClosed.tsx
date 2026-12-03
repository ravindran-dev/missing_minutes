import { context, navigateTo, showShareSheet } from '@devvit/web/client';
import { useEffect, useState } from 'react';
import { message, request } from '../api';
import { play } from '../sound';
import { caseNo, Sheet } from '../ui';
import { Countdown } from '../Countdown';
import { Replay } from './Replay';
import type { CaseProps } from './types';

type Props = CaseProps & {
  nextReleaseAt: number;
  permalink: string | null;
  onThisPost: boolean;
  openDesk: (page: 'archive' | 'profile') => void;
  notify: (text: string) => void;
};

export const CaseClosed = ({
  view,
  send,
  busy,
  go,
  nextReleaseAt,
  permalink,
  onThisPost,
  openDesk,
  notify,
}: Props) => {
  const [verdict, setVerdict] = useState<string | null>(null);
  const [posting, setPosting] = useState(false);
  const r = view.result!;
  const c = view.community;

  useEffect(() => {
    play('stamp');
  }, []);

  const share = async () => {
    try {
      await showShareSheet({
        title: `The Missing Minute, ${caseNo(view.card.number)}`,
        text: `I scored ${r.total}/1000 on “${view.card.title}”. No spoilers.`,
        ...(context.postId ? { post: context.postId } : {}),
      });
    } catch {
      notify('Sharing is not available here.');
    }
  };
  const preview = async () => {
    try {
      setVerdict(
        (await request<{ text: string }>(`/api/case/${view.card.id}/verdict`))
          .text
      );
    } catch (e) {
      notify(message(e));
    }
  };
  const post = async () => {
    setPosting(true);
    try {
      await request(`/api/case/${view.card.id}/verdict`, { confirm: true });
      notify('Your comment is posted.');
      setVerdict(null);
    } catch (e) {
      notify(message(e));
    } finally {
      setPosting(false);
    }
  };

  return (
    <section className="tab closed-tab" aria-label="Case closed">
      <div className="verdict">
        <p className="kicker">
          {caseNo(view.card.number)} · {view.card.title}
        </p>
        <p className="stamp" data-verdict={r.verdict}>
          {r.verdict === 'solved'
            ? 'Case closed'
            : r.verdict === 'partial'
              ? 'Half solved'
              : 'Unsolved'}
        </p>
        <p className="score">
          <b>{r.total}</b> / 1000
        </p>
        <h2>{r.ending.title}</h2>
        <p>{r.ending.text}</p>
        <p className="fine">
          {r.firstAttempt
            ? `+${r.xpGained} detective experience`
            : 'Practice run: your first score stands.'}
        </p>
        {r.newAchievements.map((a) => (
          <p key={a} className="achievement">
            ★ {a}
          </p>
        ))}
      </div>

      <h3>What really happened</h3>
      <Replay beats={r.replay} art={view.card.art} />
      <div className="truth">
        <p>
          <b>{r.truth.conclusion}</b> {r.truth.motive}
        </p>
        {r.truth.explanation.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      <h3>Your marks</h3>
      <table className="marks">
        <tbody>
          {r.lines.map((l) => (
            <tr key={l.label}>
              <th scope="row">
                {l.label}
                <small>{l.detail}</small>
              </th>
              <td>
                {l.points}/{l.max}
              </td>
            </tr>
          ))}
          {r.hintPenalty > 0 && (
            <tr>
              <th scope="row">Hints</th>
              <td>−{r.hintPenalty}</td>
            </tr>
          )}
        </tbody>
      </table>

      <h3>Other detectives</h3>
      {c?.available ? (
        <div className="community">
          <p>
            <b>{c.detectives}</b> opened this file · <b>{c.solvedPct}%</b> named
            the culprit
          </p>
          <ul className="bars">
            {c.theories.map((t) => (
              <li key={t.text}>
                <span>
                  {t.correct ? '✓ ' : ''}
                  {t.text}
                </span>
                <meter
                  min={0}
                  max={Math.max(...c.theories.map((x) => x.count), 1)}
                  value={t.count}
                />
                <b>{t.count}</b>
              </li>
            ))}
          </ul>
          {c.overlooked && (
            <p className="fine">
              Most overlooked: “{c.overlooked.title}” ({c.overlooked.missedPct}%
              closed the file without it).
            </p>
          )}
        </div>
      ) : (
        <p className="fine">
          {c
            ? `${c.detectives} detective${c.detectives === 1 ? ' has' : 's have'} opened this file. Theory figures appear after ${c.needed} more close it; we never invent numbers.`
            : ''}
        </p>
      )}

      <div className="next">
        <p className="kicker">Next case</p>
        <Countdown at={nextReleaseAt} />
        <button className="btn wide" onClick={() => openDesk('archive')}>
          Open another cold case
        </button>
        <div className="row center">
          {permalink && onThisPost && (
            <button className="btn ghost" onClick={() => navigateTo(permalink)}>
              Read the theory thread
            </button>
          )}
          <button className="btn ghost" onClick={() => void share()}>
            Share
          </button>
          <button className="btn ghost" onClick={() => openDesk('profile')}>
            My record
          </button>
        </div>
        {onThisPost && (
          <button className="link" onClick={() => void preview()}>
            Post my verdict as a comment…
          </button>
        )}
        <p className="fine">
          Discussing and sharing are entirely optional and earn nothing. Use
          spoiler tags: &gt;!like this!&lt;
        </p>
        <div className="row center">
          <button className="link" onClick={() => go('board')}>
            Review the wall
          </button>
          <button
            className="link"
            disabled={busy}
            onClick={() => void send({ type: 'replayCase' })}
          >
            Reopen as practice
          </button>
        </div>
      </div>

      {verdict && (
        <Sheet
          title="Post this comment?"
          kicker="Posted from your account"
          onClose={() => setVerdict(null)}
        >
          <pre className="preview">{verdict}</pre>
          <p className="fine">
            This is exactly what will appear. The text between the marks is
            hidden behind a spoiler.
          </p>
          <div className="row">
            <button
              className="btn"
              disabled={posting}
              onClick={() => void post()}
            >
              Yes, post it
            </button>
            <button className="btn ghost" onClick={() => setVerdict(null)}>
              Cancel
            </button>
          </div>
        </Sheet>
      )}
    </section>
  );
};

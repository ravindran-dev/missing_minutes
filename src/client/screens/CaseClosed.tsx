import { context, navigateTo, showShareSheet } from '@devvit/web/client';
import { useEffect, useRef, useState } from 'react';
import { message, request } from '../api';
import { markOf, shareText } from '../share';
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
  streak: number;
  subreddit: string | null;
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
  streak,
  subreddit,
}: Props) => {
  const [verdict, setVerdict] = useState<string | null>(null);
  const [posting, setPosting] = useState(false);
  const r = view.result!;
  const c = view.community;
  const sharpen = r.lines.filter((l) => l.points < l.max).map((l) => l.detail);

  const stamp = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    play('stamp');
    stamp.current?.focus({ preventScroll: true });
  }, []);

  const [joined, setJoined] = useState<'idle' | 'joined' | 'failed'>('idle');
  const join = async () => {
    try {
      await request('/api/subscribe', {});
      setJoined('joined');
    } catch {
      setJoined('failed');
    }
  };
  const share = async () => {
    const text = shareText({
      number: view.card.number,
      total: r.total,
      lines: r.lines,
      hints: view.hints.length,
      streak,
    });
    try {
      await showShareSheet({
        title: `The Missing Minute, ${caseNo(view.card.number)}`,
        text,
        ...(context.postId ? { post: context.postId } : {}),
      });
    } catch {
      try {
        if (!navigator.clipboard) throw new Error('no clipboard');
        await navigator.clipboard.writeText(text);
        notify('Result copied.');
      } catch {
        notify('Sharing is not available here.');
      }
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
        <p className="stamp" ref={stamp} tabIndex={-1} data-verdict={r.verdict}>
          <span className="stamp-mark" aria-hidden="true">
            {{ solved: '✓', partial: '◐', unsolved: '✕' }[r.verdict]}
          </span>
          {r.verdict === 'solved'
            ? 'Case closed'
            : r.verdict === 'partial'
              ? 'Half solved'
              : 'Unsolved'}
        </p>
        <p className="verdict-time">
          <span className="time-figure">00:60</span>{' '}
          {r.verdict === 'solved'
            ? 'accounted for'
            : r.verdict === 'partial'
              ? 'partly accounted for'
              : 'still missing'}
        </p>
        <p className="score">
          <b>{r.total}</b> / 1000
        </p>
        <h2>{r.ending.title}</h2>
        <p>{r.ending.text}</p>
        {streak > 0 && <p className="streak">Streak {streak}</p>}
        {sharpen.length > 0 && (
          <p className="fine sharpen">
            To sharpen next time: {sharpen.join(' · ')}
          </p>
        )}
        <p className="fine">
          {r.firstAttempt
            ? `+${r.xpGained} detective experience`
            : 'Practice run: your first score stands.'}
        </p>
        <div className="verdict-actions">
          {onThisPost && (
            <button className="btn" onClick={() => void preview()}>
              Post my verdict as a comment
            </button>
          )}
          <button className="btn ghost" onClick={() => void share()}>
            Share
          </button>
          {joined !== 'failed' && (
            <button
              className="btn ghost"
              disabled={joined === 'joined'}
              onClick={() => void join()}
            >
              {joined === 'joined'
                ? 'Joined'
                : subreddit
                  ? `Join r/${subreddit}`
                  : 'Join this community'}
            </button>
          )}
          {permalink && onThisPost && (
            <button className="link" onClick={() => navigateTo(permalink)}>
              Read the theory thread
            </button>
          )}
        </div>
        {r.newAchievements.length > 0 && (
          <ul className="chips" aria-label="New achievements">
            {r.newAchievements.map((a) => (
              <li key={a}>★ {a}</li>
            ))}
          </ul>
        )}
        <p className="fine">
          Discussing and sharing are optional and earn nothing. Use spoiler
          tags: &gt;!like this!&lt;
        </p>
      </div>

      <div className="next">
        <p className="kicker">Next case</p>
        <Countdown at={nextReleaseAt} />
        <button
          className="btn wide ghost"
          onClick={() => openDesk('archive')}
        >
          Open another cold case
        </button>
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

      <details className="fold">
        <summary>Your marks · {r.total}/1000</summary>
        <table className="marks">
          <tbody>
            {r.lines.map((l) => (
              <tr key={l.label}>
                <th scope="row">
                  <span className="mark" aria-hidden="true">
                    {{ full: '✓', part: '◐', none: '✕' }[markOf(l)]}
                  </span>
                  <span className="vh">
                    {
                      {
                        full: 'full marks',
                        part: 'part marks',
                        none: 'no marks',
                      }[markOf(l)]
                    }
                    :{' '}
                  </span>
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
      </details>

      <details className="fold">
        <summary>
          Other detectives{c ? ` · ${c.detectives} opened this file` : ''}
        </summary>
        {c?.available ? (
          <div className="community">
            <p>
              <b>{c.detectives}</b> opened this file · <b>{c.solvedPct}%</b>{' '}
              named the culprit
            </p>
            <ul className="bars">
              {c.theories.map((t) => (
                <li key={t.text} data-correct={t.correct || undefined}>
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
                Most overlooked: “{c.overlooked.title}” (
                {c.overlooked.missedPct}% closed the file without it).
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
      </details>

      <div className="row center closed-foot">
        <button className="link" onClick={() => go('board')}>
          Review the wall
        </button>
        <button className="link" onClick={() => openDesk('profile')}>
          My record
        </button>
        <button
          className="link"
          disabled={busy}
          onClick={() => void send({ type: 'replayCase' })}
        >
          Reopen as practice
        </button>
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

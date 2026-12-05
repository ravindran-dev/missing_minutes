import './fonts';
import './styles/app.css';

import { showLoginPrompt } from '@devvit/web/client';
import { StrictMode, useCallback, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import type { ActionResponse, CaseAction, CaseView, Home } from '../shared/api';
import { message, request, RequestFailed } from './api';
import { Icon, type IconName } from './art/Icon';
import { BoardTab } from './screens/BoardTab';
import { CaseClosed } from './screens/CaseClosed';
import { Desk, type DeskPage } from './screens/Desk';
import { HowTo } from './screens/HowTo';
import { FilesTab } from './screens/FilesTab';
import { PeopleTab } from './screens/PeopleTab';
import { SceneTab } from './screens/SceneTab';
import { TheoryTab } from './screens/TheoryTab';
import { TimelineTab } from './screens/TimelineTab';
import type { Tab } from './screens/types';
import { play } from './sound';
import { caseNo, Sheet } from './ui';

const TABS: { id: Tab; label: string; icon: IconName }[] = [
  { id: 'scene', label: 'Scene', icon: 'scene' },
  { id: 'people', label: 'People', icon: 'people' },
  { id: 'files', label: 'Evidence', icon: 'files' },
  { id: 'board', label: 'Wall', icon: 'board' },
  { id: 'timeline', label: 'Minute', icon: 'timeline' },
  { id: 'theory', label: 'Theory', icon: 'theory' },
];

/** One contextual nudge at a time instead of a wall of instructions. */
const nextLead = (v: CaseView): { text: string; tab: Tab } | null => {
  if (v.result) return null;
  const looked = v.hotspots.filter((h) => h.inspected).length;
  const asked = v.suspects.some((s) => s.questions.some((q) => q.answer));
  if (looked === 0)
    return { text: 'Tap a numbered marker to examine the room.', tab: 'scene' };
  if (!asked)
    return {
      text: 'Now question someone. Ask what happened in the dark minute.',
      tab: 'people',
    };
  if (v.links.length === 0 && v.evidence.length >= 4)
    return {
      text: 'Something here contradicts something else. Thread them on the wall.',
      tab: 'board',
    };
  if (v.events.length < v.eventTotal)
    return {
      text: `${v.eventTotal - v.events.length} moments are still missing. Search and ask.`,
      tab: looked < v.hotspots.length ? 'scene' : 'people',
    };
  if (!v.theory.conclusion)
    return {
      text: 'Every moment is on the table. Order the minute, then name your theory.',
      tab: 'timeline',
    };
  return null;
};

const App = () => {
  const [home, setHome] = useState<Home | null>(null);
  const [view, setView] = useState<CaseView | null>(null);
  const [tab, setTab] = useState<Tab>('scene');
  const [desk, setDesk] = useState<DeskPage | null>(null);
  const [hints, setHints] = useState(false);
  const [howTo, setHowTo] = useState(() => {
    try {
      return localStorage.getItem('mm-howto') !== 'seen';
    } catch {
      return false;
    }
  });
  const [toast, setToast] = useState<{
    text: string;
    tone: string;
    n: number;
  } | null>(null);
  const [fatal, setFatal] = useState<{ text: string; code: string } | null>(
    null
  );
  const [pending, setPending] = useState(0);
  const queue = useRef<Promise<unknown>>(Promise.resolve());
  const body = useRef<HTMLElement>(null);

  const notify = useCallback(
    (text: string, tone = 'info') =>
      setToast((prev) => {
        const n = Date.now();
        const tag = 'Filed: ';
        // One toast at a time: fold consecutive "Filed:" notes into one list.
        if (
          prev &&
          prev.tone === tone &&
          prev.text.includes(tag) &&
          text.includes(tag)
        )
          return {
            text: `${prev.text}, ${text.slice(text.indexOf(tag) + tag.length)}`,
            tone,
            n,
          };
        return { text, tone, n };
      }),
    []
  );

  const openCase = useCallback(async (id: string) => {
    const v = await request<CaseView>(`/api/case/${id}`);
    setView(v);
    setTab(v.result ? 'theory' : 'scene');
    setDesk(null);
  }, []);

  const boot = useCallback(async () => {
    try {
      const h = await request<Home>('/api/home');
      setHome(h);
      if (!h.signedIn)
        return setFatal({
          text: 'Sign in to Reddit and your case file will be waiting.',
          code: 'signed_out',
        });
      await openCase(h.postCase.id);
    } catch (e) {
      setFatal({
        text: message(e),
        code: e instanceof RequestFailed ? e.code : 'server',
      });
    }
  }, [openCase]);

  useEffect(() => {
    const t = setTimeout(() => void boot(), 0);
    return () => clearTimeout(t);
  }, [boot]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(
      () => setToast(null),
      Math.min(9000, 2600 + toast.text.length * 40)
    );
    // Keep a focused field in view above the toast.
    const active = document.activeElement;
    if (active && body.current?.contains(active))
      active.scrollIntoView({ block: 'nearest' });
    return () => clearTimeout(t);
  }, [toast]);

  const closeHowTo = useCallback(() => {
    setHowTo(false);
    // First run has no opener: park focus on the page body.
    setTimeout(() => {
      if (document.activeElement === document.body) body.current?.focus();
    }, 0);
    try {
      localStorage.setItem('mm-howto', 'seen');
    } catch {
      /* ignore */
    }
  }, []);

  const closed = !!view?.result;
  useEffect(() => {
    // Braces matter: newer browsers return a promise from scrollTo.
    void body.current?.scrollTo(0, 0);
  }, [tab, view?.card.id, closed]);

  const caseId = view?.card.id;
  // Moves are sent one at a time, in order.
  const send = useCallback(
    (action: CaseAction) => {
      const run = async () => {
        setPending((n) => n + 1);
        try {
          const r = await request<ActionResponse>(
            `/api/case/${caseId}/action`,
            action
          );
          setView(r.view);
          if (action.type === 'submit')
            void request<Home>('/api/home').then(setHome, () => undefined);
          if (action.type === 'submit' || action.type === 'replayCase')
            setTab(action.type === 'submit' ? 'theory' : 'scene');
          if (
            r.feedback &&
            action.type !== 'hint' &&
            !(action.type === 'puzzle' && r.feedback.tone === 'miss')
          ) {
            notify(r.feedback.text, r.feedback.tone);
            play(r.feedback.tone === 'miss' ? 'miss' : 'file');
          }
          return r.feedback;
        } catch (e) {
          notify(message(e), 'miss');
          return undefined;
        } finally {
          setPending((n) => n - 1);
        }
      };
      const next = queue.current.then(run);
      queue.current = next;
      return next;
    },
    [caseId, notify]
  );

  if (fatal || !home || !view) {
    return (
      <main className="gate">
        <p className="kicker">The Missing Minute</p>
        <h1>{fatal ? 'The file would not open' : 'Unsealing the file…'}</h1>
        {fatal && (
          <>
            <p>{fatal.text}</p>
            {fatal.code === 'signed_out' ? (
              <button className="btn" onClick={() => showLoginPrompt()}>
                Sign in
              </button>
            ) : (
              <button
                className="btn"
                onClick={() => {
                  setFatal(null);
                  void boot();
                }}
              >
                Try again
              </button>
            )}
          </>
        )}
      </main>
    );
  }

  const lead = nextLead(view);
  const props = { view, send, busy: pending > 0, go: setTab };
  const unread = view.evidence.filter((e) => e.isNew).length;

  return (
    <div className="app" data-toast={toast ? 'true' : undefined}>
      <header className="topbar">
        <button
          className="icon-btn"
          onClick={() => setDesk('archive')}
          aria-label="Open the detective desk: cases, weekly mystery, profile"
        >
          <Icon name="menu" />
        </button>
        <div className="title">
          <p className="kicker">
            {caseNo(view.card.number)} ·{' '}
            {view.mode === 'daily' ? 'Today' : 'Cold case'}
          </p>
          <h1 title={view.card.title}>{view.card.title}</h1>
        </div>
        <span
          className="clock mono"
          aria-label={`Incident at ${view.card.clock}`}
        >
          {view.card.clock}
        </span>
        <button
          className="icon-btn"
          onClick={() => setHints(true)}
          aria-label="Hints"
        >
          <Icon name="hint" />
        </button>
      </header>
      {lead && (
        <button
          className="lead"
          title={`Lead: ${lead.text}`}
          aria-label={`Lead: ${lead.text}`}
          onClick={() => setTab(lead.tab)}
        >
          <Icon name="lamp" size={16} />
          <span>{lead.text}</span>
        </button>
      )}
      <main className="body" ref={body} tabIndex={-1} data-busy={pending > 0}>
        {tab === 'scene' && <SceneTab {...props} />}
        {tab === 'people' && <PeopleTab {...props} key={view.card.id} />}
        {tab === 'files' && <FilesTab {...props} key={view.card.id} />}
        {tab === 'board' && <BoardTab {...props} />}
        {tab === 'timeline' && <TimelineTab {...props} />}
        {tab === 'theory' &&
          (view.result ? (
            <CaseClosed
              {...props}
              nextReleaseAt={home.nextReleaseAt}
              permalink={home.permalink}
              onThisPost={view.card.id === home.postCase.id}
              openDesk={setDesk}
              notify={notify}
              streak={home.streak}
              subreddit={home.subreddit}
            />
          ) : (
            <TheoryTab {...props} />
          ))}
      </main>
      <nav className="tabbar" aria-label="Investigation">
        {TABS.map((t) => (
          <button
            key={t.id}
            aria-current={tab === t.id ? 'page' : undefined}
            onClick={() => {
              setToast(null);
              setTab(t.id);
            }}
          >
            <Icon name={t.icon} />
            <span>
              {t.id === 'theory' && view.result ? 'Verdict' : t.label}
            </span>
            {t.id === 'files' && unread > 0 && (
              <i
                className="badge-count"
                role="img"
                aria-label={`${unread} unread exhibits`}
              >
                {unread > 9 ? '9+' : unread}
              </i>
            )}
          </button>
        ))}
      </nav>
      <div className="toast-slot" role="status" aria-live="polite">
        {toast && (
          <button
            key={toast.n}
            className="toast"
            data-tone={toast.tone}
            aria-label={toast.text}
            onClick={() => setToast(null)}
          >
            <Icon
              name={
                toast.tone === 'good'
                  ? 'check'
                  : toast.tone === 'miss'
                    ? 'close'
                    : 'hint'
              }
              size={18}
            />
            <span className="toast-text">{toast.text}</span>
          </button>
        )}
      </div>
      {hints && (
        <Sheet
          title="A quiet word"
          kicker="Hints"
          onClose={() => setHints(false)}
        >
          {view.hints.map((h, i) => (
            <p key={h} className="typed">
              {i + 1}. {h}
            </p>
          ))}
          {!view.result && view.hints.length < view.hintsTotal ? (
            <button
              className="btn"
              disabled={pending > 0}
              onClick={() => void send({ type: 'hint' })}
            >
              Take hint {view.hints.length + 1} (−{view.hintCost} points)
            </button>
          ) : (
            <p className="fine">
              {view.result ? 'The file is closed.' : 'That is every hint.'}
            </p>
          )}
          <p className="fine">
            <button
              className="link"
              onClick={() => {
                setHints(false);
                setHowTo(true);
              }}
            >
              How to play
            </button>
          </p>
          <p className="fine">
            Hints cost at most {view.hintCost * view.hintsTotal} points in
            total.
          </p>
        </Sheet>
      )}
      {desk && (
        <Sheet title="Detective desk" onClose={() => setDesk(null)}>
          <Desk
            page={desk}
            setPage={setDesk}
            onHowTo={() => {
              setDesk(null);
              setHowTo(true);
            }}
            home={home}
            current={view.card.id}
            notify={notify}
            onOpen={(id) =>
              void openCase(id).catch((e: unknown) =>
                notify(message(e), 'miss')
              )
            }
            onErased={() => {
              setDesk(null);
              void boot();
            }}
          />
        </Sheet>
      )}
      {howTo && <HowTo onClose={closeHowTo} />}
    </div>
  );
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

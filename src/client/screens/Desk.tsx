import { navigateTo } from '@devvit/web/client';
import { useCallback, useEffect, useState, type ReactNode } from 'react';
import type {
  ArchiveEntry,
  Home,
  Leader,
  Profile,
  QuickAnswer,
  QuickCase,
  Weekly,
} from '../../shared/api';
import { message, request } from '../api';
import { Scene } from '../art/Scene';
import { play, setSound, soundOn } from '../sound';
import { caseNo, Empty, Stars } from '../ui';

export type DeskPage = 'archive' | 'quick' | 'weekly' | 'community' | 'profile';

const PAGES: { id: DeskPage; label: string }[] = [
  { id: 'archive', label: 'Cases' },
  { id: 'quick', label: 'Quick' },
  { id: 'weekly', label: 'Weekly' },
  { id: 'community', label: 'Community' },
  { id: 'profile', label: 'Profile' },
];

/** Fetch with loading and retry states shared by every desk page. */
const useLoad = <T,>(path: string) => {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    let live = true;
    request<T>(path).then(
      (d) => {
        if (live) {
          setData(d);
          setError(null);
        }
      },
      (e: unknown) => live && setError(message(e))
    );
    return () => {
      live = false;
    };
  }, [path, n]);
  const reload = useCallback(() => setN((x) => x + 1), []);
  return { data, error, reload, setData };
};

const Loaded = <T,>({
  s,
  children,
}: {
  s: ReturnType<typeof useLoad<T>>;
  children: (data: T) => ReactNode;
}) => {
  if (s.data !== null) return <>{children(s.data)}</>;
  if (s.error)
    return (
      <Empty>
        {s.error}{' '}
        <button className="link" onClick={s.reload}>
          Retry
        </button>
      </Empty>
    );
  return <Empty>Pulling the file…</Empty>;
};

const Archive = ({
  onOpen,
  current,
}: {
  onOpen: (id: string) => void;
  current: string;
}) => {
  const s = useLoad<ArchiveEntry[]>('/api/archive');
  return (
    <Loaded s={s}>
      {(list) => (
        <>
          <p className="fine">
            Cold cases earn experience once. Only today’s file feeds your
            streak.
          </p>
          <ul className="shelf">
            {list.map((a) => (
              <li key={a.card.id}>
                <button
                  onClick={() => onOpen(a.card.id)}
                  aria-current={a.card.id === current}
                >
                  <div className="thumb">
                    <Scene art={a.card.art} />
                  </div>
                  <span className="kicker">
                    {caseNo(a.card.number)} · {a.card.theme}
                  </span>
                  <strong>{a.card.title}</strong>
                  <span className="shelf-meta">
                    <Stars n={a.card.difficulty} />
                    <em className={`tag ${a.isToday ? 'new' : ''}`}>
                      {a.isToday
                        ? 'Today'
                        : a.status === 'closed'
                          ? `${a.score}/1000`
                          : a.status === 'open'
                            ? 'In progress'
                            : 'Cold'}
                    </em>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </Loaded>
  );
};

const QuickItem = ({ q, onSolved }: { q: QuickCase; onSolved: () => void }) => {
  const [picked, setPicked] = useState<string[]>([]);
  const [outcome, setOutcome] = useState<QuickAnswer | null>(null);
  const [error, setError] = useState<string | null>(null);
  const submit = async (answer: string) => {
    try {
      const r = await request<QuickAnswer>(`/api/quick/${q.id}`, { answer });
      setOutcome(r);
      setError(null);
      play(r.correct ? 'file' : 'miss');
      if (r.correct) onSolved();
      else setPicked([]);
    } catch (e) {
      setError(message(e));
    }
  };
  const tap = (id: string) => {
    if (q.kind !== 'order') return void submit(id);
    const next = picked.includes(id)
      ? picked.filter((x) => x !== id)
      : [...picked, id];
    setPicked(next);
    if (next.length === q.options.length) void submit(next.join(','));
  };
  return (
    <div className="quick-body">
      <p>{q.prompt}</p>
      {q.lines.length > 0 && (
        <ul className="typed">
          {q.lines.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      )}
      {q.kind === 'order' && <p className="fine">Tap them first to last.</p>}
      <div className="options">
        {q.options.map((o) => (
          <button
            key={o.id}
            className="question"
            aria-pressed={picked.includes(o.id)}
            onClick={() => tap(o.id)}
          >
            {picked.includes(o.id) && <b>{picked.indexOf(o.id) + 1}. </b>}
            {o.text}
          </button>
        ))}
      </div>
      <p
        aria-live="polite"
        className={outcome?.correct ? 'good' : 'conflict-text'}
      >
        {error ??
          (outcome
            ? outcome.correct
              ? `Correct. ${outcome.explanation}${outcome.xpGained ? ` +${outcome.xpGained} XP` : ''}`
              : 'Not that. Try again.'
            : '')}
      </p>
    </div>
  );
};

const Quick = () => {
  const s = useLoad<QuickCase[]>('/api/quick');
  return (
    <Loaded s={s}>
      {(list) => (
        <>
          <p className="fine">
            Thirty to ninety seconds each. Three are featured today.
          </p>
          {list.map((q) => (
            <details key={q.id} className="envelope">
              <summary>
                <span>{q.title}</span>
                <em className={`tag ${q.today && !q.solved ? 'new' : ''}`}>
                  {q.solved ? 'Solved' : q.today ? 'Today' : q.kind}
                </em>
              </summary>
              <QuickItem
                q={q}
                onSolved={() =>
                  s.setData(
                    list.map((x) =>
                      x.id === q.id ? { ...x, solved: true } : x
                    )
                  )
                }
              />
            </details>
          ))}
        </>
      )}
    </Loaded>
  );
};

const WeeklyPage = () => {
  const [arc, setArc] = useState<number | null>(null);
  const s = useLoad<Weekly>(arc ? `/api/weekly?arc=${arc}` : '/api/weekly');
  const [miss, setMiss] = useState<string | null>(null);
  const answer = async (week: number, id: string) => {
    try {
      const r = await request<{ correct: boolean; weekly: Weekly }>(
        '/api/weekly',
        { arc: week, answer: id }
      );
      s.setData(r.weekly);
      setMiss(
        r.correct
          ? null
          : 'The tokens do not support that. Read them in numeral order.'
      );
      play(r.correct ? 'stamp' : 'miss');
    } catch (e) {
      setMiss(message(e));
    }
  };
  return (
    <Loaded s={s}>
      {(w) => (
        <>
          <p className="kicker">Weekly mega mystery</p>
          {w.arcs.length > 1 && (
            <div className="row" role="group" aria-label="Weeks">
              {w.arcs.map((a) => (
                <button
                  key={a.arc}
                  className="btn ghost"
                  aria-pressed={a.arc === w.arc}
                  onClick={() => {
                    setMiss(null);
                    setArc(a.arc);
                  }}
                >
                  Week {a.arc}
                </button>
              ))}
            </div>
          )}
          <h3>{w.title}</h3>
          <p>{w.intro}</p>
          <ul className="tokens">
            {w.fragments.map((f) => (
              <li key={f.caseNumber}>
                <p className="kicker">
                  {caseNo(f.caseNumber)} · {f.caseTitle}
                </p>
                <p className="typed">{f.text}</p>
              </li>
            ))}
          </ul>
          {w.fragments.length < w.totalFragments ? (
            <p className="fine">
              {w.fragments.length} of {w.totalFragments} tokens have surfaced.
              The finale opens when all are released.
            </p>
          ) : w.epilogue ? (
            <div className="truth">
              {w.epilogue.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          ) : (
            <>
              <h3>{w.question}</h3>
              {w.options.map((o) => (
                <button
                  key={o.id}
                  className="question"
                  onClick={() => void answer(w.arc, o.id)}
                >
                  {o.text}
                </button>
              ))}
              <p className="conflict-text" aria-live="polite">
                {miss}
              </p>
            </>
          )}
        </>
      )}
    </Loaded>
  );
};

const Community = ({ home, caseId }: { home: Home; caseId: string }) => {
  const s = useLoad<Leader[]>(`/api/case/${caseId}/leaders`);
  return (
    <>
      <p>
        <b>{home.detectives}</b> detective
        {home.detectives === 1 ? ' has' : 's have'} opened the case on this
        post.
      </p>
      <h3>First-attempt scores</h3>
      <Loaded s={s}>
        {(list) =>
          list.length ? (
            <ol className="leaders">
              {list.map((l) => (
                <li key={l.rank} data-you={l.you}>
                  <span>{l.rank}</span>
                  <span>u/{l.username}</span>
                  <b>{l.score}</b>
                </li>
              ))}
            </ol>
          ) : (
            <Empty>No closed files yet. Yours could be the first.</Empty>
          )
        }
      </Loaded>
      <h3>Theory room</h3>
      <p>
        Compare readings of the evidence in the comments. Hide spoilers
        &gt;!like this!&lt;. Nothing in the game depends on posting, voting or
        subscribing.
      </p>
      {home.permalink && (
        <button
          className="btn ghost"
          onClick={() => navigateTo(home.permalink!)}
        >
          Open the comments
        </button>
      )}
      <h3>Evidence drops &amp; case ideas</h3>
      <p className="fine">
        Fictional bulletins may appear as posts during the day; each is also
        filed in your case under Evidence. Moderators may keep a case ideas desk
        in the community; nothing is published without being rewritten and
        reviewed by hand.
      </p>
    </>
  );
};

const ProfilePage = ({
  onErased,
  notify,
}: {
  onErased: () => void;
  notify: (t: string) => void;
}) => {
  const s = useLoad<Profile>('/api/profile');
  const [sound, setS] = useState(soundOn);
  const [erasing, setErasing] = useState(false);
  const post = async (path: string, done: string) => {
    try {
      await request(path, { confirm: true });
      notify(done);
      return true;
    } catch (e) {
      notify(message(e));
      return false;
    }
  };
  return (
    <Loaded s={s}>
      {(p) => (
        <>
          <div className="badge">
            {p.snoovatar && <img src={p.snoovatar} alt="" />}
            <div>
              <p className="kicker">u/{p.username}</p>
              <h3>{p.rank}</h3>
              <progress
                max={(p.nextRank?.at ?? p.xp) - p.rankFloor || 1}
                value={p.nextRank ? p.xp - p.rankFloor : 1}
                aria-label="Progress to next rank"
              />
              <p className="fine">
                {p.xp} XP
                {p.nextRank
                  ? ` · ${p.nextRank.at - p.xp} to ${p.nextRank.name}`
                  : ''}
              </p>
            </div>
          </div>
          <dl className="stats">
            <div>
              <dt>Streak</dt>
              <dd>{p.streak}</dd>
            </div>
            <div>
              <dt>Best</dt>
              <dd>{p.bestStreak}</dd>
            </div>
            <div>
              <dt>Solved</dt>
              <dd>
                {p.solved}/{p.closed}
              </dd>
            </div>
          </dl>
          <p className="fine">One rest day a week never breaks your streak.</p>
          <h3>Commendations</h3>
          <ul className="awards">
            {p.achievements.map((a) => (
              <li key={a.id} data-earned={a.earned}>
                <b>
                  {a.earned ? '★' : '☆'} {a.title}
                </b>
                <small>{a.description}</small>
              </li>
            ))}
          </ul>
          <h3>History</h3>
          {p.history.length === 0 ? (
            <Empty>No closed files yet.</Empty>
          ) : (
            <ul className="history">
              {p.history.map((h) => (
                <li key={h.caseId}>
                  <span>
                    {caseNo(h.number)} {h.title}
                  </span>
                  <b>
                    {h.solved ? '✓' : '✕'} {h.score}
                  </b>
                </li>
              ))}
            </ul>
          )}
          <h3>Settings</h3>
          <label className="toggle">
            <input
              type="checkbox"
              checked={sound}
              onChange={(e) => {
                setSound(e.target.checked);
                setS(e.target.checked);
              }}
            />
            Sound effects
          </label>
          <button
            className="btn ghost"
            onClick={() =>
              void post(
                '/api/profile/flair',
                'Your rank is now your flair here.'
              )
            }
          >
            Wear my rank as subreddit flair
          </button>
          <button
            className="link danger"
            onClick={async () => {
              if (!erasing) return setErasing(true);
              if (
                await post('/api/profile/erase', 'Your record has been erased.')
              )
                onErased();
              setErasing(false);
            }}
          >
            {erasing
              ? 'Tap again to permanently erase everything'
              : 'Erase my data'}
          </button>
          <p className="fine">
            We keep only your Reddit ID, username and game progress for this
            community.
          </p>
        </>
      )}
    </Loaded>
  );
};

type DeskProps = {
  page: DeskPage;
  setPage: (p: DeskPage) => void;
  home: Home;
  current: string;
  onOpen: (id: string) => void;
  onErased: () => void;
  notify: (t: string) => void;
  onHowTo?: () => void;
};

export const Desk = ({
  page,
  setPage,
  home,
  current,
  onOpen,
  onErased,
  notify,
  onHowTo,
}: DeskProps) => (
  <>
    <nav className="desk-nav" aria-label="Detective desk">
      {PAGES.map((p) => (
        <button
          key={p.id}
          aria-current={p.id === page ? 'page' : undefined}
          onClick={() => setPage(p.id)}
        >
          {p.label}
        </button>
      ))}
    </nav>
    {page === 'archive' && <Archive onOpen={onOpen} current={current} />}
    {page === 'quick' && <Quick />}
    {page === 'weekly' && <WeeklyPage />}
    {page === 'community' && <Community home={home} caseId={current} />}
    {page === 'profile' && <ProfilePage onErased={onErased} notify={notify} />}
    {onHowTo && (
      <p className="fine">
        <button className="link" onClick={onHowTo}>
          How to play
        </button>
      </p>
    )}
  </>
);

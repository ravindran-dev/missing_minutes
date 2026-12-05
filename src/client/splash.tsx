import './fonts';
import './styles/app.css';

import { requestExpandedMode } from '@devvit/web/client';
import { StrictMode, useCallback, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import type { Home } from '../shared/api';
import { request } from './api';
import { Scene } from './art/Scene';
import { useTorch } from './torch';
import { caseNo, Stars } from './ui';

const LEVEL = { 1: 'Easy', 2: 'Medium', 3: 'Hard' } as const;

/** "2026-12-05" as "5 Dec" in the player's locale. */
const shortDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  });

const Splash = () => {
  const [home, setHome] = useState<Home | null>(null);
  const [failed, setFailed] = useState(false);
  const load = useCallback(() => {
    request<Home>('/api/home').then(
      (h) => {
        setHome(h);
        setFailed(false);
      },
      () => setFailed(true)
    );
  }, []);
  useEffect(load, [load]);

  const cover = useRef<HTMLElement>(null);
  useTorch(cover, {
    rest: [0.5, 0.56],
    sweep: [
      [0.5, 0.56],
      [0.4, 0.8],
      [0.72, 0.3],
    ],
    radius: 0.28,
  });

  const card = home?.postCase;
  const status = home?.postStatus ?? 'new';

  return (
    <main className="cover" ref={cover}>
      <div className="cover-photo">
        <div className="cover-frame">
          <Scene art={card?.art ?? 'gallery'} />
        </div>
        <div className="dark" aria-hidden="true" />
      </div>
      <div className="folder">
        <header className="cover-head">
          <p className="cover-top">
            <span>
              <span className="conf">Confidential · </span>
              {card ? caseNo(card.number) : 'Case file'}
              {home &&
                ` · ${
                  home.postIsToday
                    ? `Today · ${shortDate(home.today.date)}${home.today.rerun ? ' · from the vault' : ''}`
                    : 'Cold case'
                }`}
            </span>
            <span className="mini-stamp" data-status={status}>
              {status === 'closed'
                ? 'Closed'
                : status === 'open'
                  ? 'Open'
                  : 'Unsolved'}
            </span>
          </p>
          <div className="cover-title">
            <h1>The Missing Minute</h1>
            <span className="timecode mono">{card?.clock ?? '--:--'}</span>
          </div>
        </header>
        <div className="cover-base">
          <h2>
            {card?.title ?? (failed ? 'The file is stuck' : 'Unsealing…')}
          </h2>
          <p className="teaser">
            {card?.teaser ?? (failed ? 'We could not reach the archive.' : '')}
          </p>
          {home && card && (
            <dl className="stats">
              <div>
                <dt>Missing</dt>
                <dd>60s</dd>
              </div>
              <div>
                <dt>Evidence</dt>
                <dd>
                  {home.postProgress.found}/{home.postProgress.total}
                </dd>
              </div>
              <div>
                <dt>People</dt>
                <dd>{card.suspectCount}</dd>
              </div>
              {home.streak > 0 && (
                <div>
                  <dt>Streak</dt>
                  <dd>{home.streak}</dd>
                </div>
              )}
            </dl>
          )}
          <button
            className="btn wide red open"
            onClick={(e) =>
              failed ? load() : requestExpandedMode(e.nativeEvent, 'game')
            }
          >
            {failed
              ? 'Try again'
              : status === 'open'
                ? 'Continue the investigation'
                : status === 'closed'
                  ? 'Review the verdict'
                  : 'Open case file'}
          </button>
          <p className="cover-foot">
            {card && <Stars n={card.difficulty} />}
            <span>
              Fiction · 3–5 min{card && ` · ${LEVEL[card.difficulty]}`}
            </span>
          </p>
        </div>
      </div>
    </main>
  );
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Splash />
  </StrictMode>
);

import './fonts';
import './styles/app.css';

import { requestExpandedMode } from '@devvit/web/client';
import { StrictMode, useCallback, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import type { Home } from '../shared/api';
import { request } from './api';
import { Scene } from './art/Scene';
import { caseNo, Stars } from './ui';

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

  const card = home?.postCase;
  const status = home?.postStatus ?? 'new';

  return (
    <main className="cover">
      <div className="folder">
        <p className="cover-top">
          <span>Confidential · {card ? caseNo(card.number) : 'Case file'}</span>
          <span className="mini-stamp" data-status={status}>
            {status === 'closed'
              ? 'Closed'
              : status === 'open'
                ? 'Open'
                : 'Unsolved'}
          </span>
        </p>
        <h1>The Missing Minute</h1>
        <div className="cover-photo">
          <Scene art={card?.art ?? 'gallery'} />
          <span className="timecode mono">{card?.clock ?? '--:--'}</span>
        </div>
        <h2>{card?.title ?? (failed ? 'The file is stuck' : 'Unsealing…')}</h2>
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
            {home?.postIsToday
              ? `Today’s case · ${home.today.date}${home.today.rerun ? ' · from the vault' : ''}`
              : 'A cold case'}
            {' · 3–5 min · Fiction'}
          </span>
        </p>
      </div>
    </main>
  );
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Splash />
  </StrictMode>
);

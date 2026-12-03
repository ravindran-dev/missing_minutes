# Architecture

```
Reddit post ──► splash.html (cover) ──requestExpandedMode──► game.html
                      │                                        │
                      └──────────── fetch /api/* ──────────────┘
                                        │
                         Hono app (src/server/app.ts)
                   routes ─► services ─► engine ─► content (private)
                                │
                     Store (Devvit Redis) · RedditGateway · Scheduler
```

## Boundaries

| Concern | Where |
|---|---|
| Case data (answers) | `server/content` |
| Rules, dialogue unlocks, evidence graph | `server/engine/investigate.ts`, `rules.ts` |
| Public projection | `server/engine/view.ts` (the only road from a case to the browser) |
| Scoring / progression / schedule | `engine/scoring.ts`, `progression.ts`, `release.ts` |
| Validation | `engine/validate.ts` |
| Persistence | `server/store` (a `Store` interface that Devvit Redis satisfies; in-memory twin for tests) |
| Reddit | `server/services/reddit.ts` (interface), `devvitReddit.ts` (implementation) |
| Platform entry points | `routes/internal.ts` (menu, forms, triggers, scheduler) |

`createApp(deps)` receives store, Reddit, clock and request context, so tests exercise the real routes without Reddit.

## Integrity

- Identity comes from Devvit's server context; the browser never sends a user id, score or time.
- Every move is rebuilt field by field (`parseAction`) and checked against the case.
- The view contains only what the player has discovered. Truth, endings and solution appear after submission.
- Writes are serialised per player with an expiring `SET NX` lock; the first result per player per case is claimed with `HSETNX`, so scores, XP and statistics are recorded once.
- 120 writes per player per minute.

## Redis keys (scoped to one installation)

| Key | Type | Holds |
|---|---|---|
| `mm:season:start`, `mm:season:vault` | string | first release date, archive switch |
| `mm:cases:disabled` | hash | withdrawn cases |
| `mm:release:{date}` | string | case and post for that UTC day |
| `mm:lock:*`, `mm:rate:*` | string | expiring locks and counters |
| `mm:posts` | hash | post id → case id |
| `mm:sweep:cursor`, `mm:sweep:missing` | string, hash | deleted-account checks |
| `mm:users` | hash | user id → username (leaderboard, erase, reset) |
| `mm:u:{user}:profile`, `mm:u:{user}:case:{case}` | string | JSON |
| `mm:case:{case}:starters\|tallies` | hash | per-player first result |
| `mm:case:{case}:counts` | hash | anonymous aggregates |
| `mm:case:{case}:board` | zset | first-attempt scores |
| `mm:verdict:{user}:{case}` | string | stops duplicate comments |
| `mm:ideas:thread`, `mm:ideas:queue` | string, hash | idea desk; nominated comment ids only |

## Scheduling

`daily-release` (00:01 UTC) and `evidence-drop` (14:00 UTC) are idempotent. `account-sweep` (hourly) forgets deleted accounts. The day's case is `(days since season start) mod (available cases)`; after fourteen days the rotation repeats and is labelled "from the vault". Add cases to extend it.

## Known limits

- Board threads are made by selecting or dragging one card onto another; cards cannot be freely positioned. Pinning orders them.
- Suspects are linked to evidence through exhibit metadata, not as separate board nodes.
- Community-inspired cases are a manual pipeline: nominate, review, then author by hand.
- Time spent is stored (`startedAt`) but not displayed or scored.

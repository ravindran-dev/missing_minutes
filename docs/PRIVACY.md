# Privacy and data handling

## Stored (in this subreddit's Devvit Redis only)

- Reddit user id and username.
- Game progress: what you examined, asked, linked, noted, ordered and submitted; scores, XP, streak, achievements.
- Private notes you type on exhibits (240 characters each), visible only to you.
- Anonymous counts per case (how many chose each theory, found each exhibit).
- For the optional case ideas desk: ids of comments a moderator nominated. Text is read live from Reddit and not copied.

Nothing is sent to any third party. The app makes no external HTTP requests.

## Your controls

- **Profile → Erase my data** removes your profile, progress, notes, leaderboard entry and contribution to statistics.
- "Join" subscribes you to the subreddit only when you press it, and stores nothing.
- Comments are posted only when you press confirm on a preview of the exact text. Flair changes only when you ask.

## Deletions

`onPostDelete` forgets deleted posts. `onCommentDelete` removes deleted comments from the idea queue.

## Deleted accounts

Devvit offers no account-deletion trigger, so an hourly job (`account-sweep`) looks up stored usernames, 40 per run. An account Reddit reports as missing on at least three separate days spanning 14 days has all of its data erased. The wait exists because suspended accounts look the same as deleted ones. Failed lookups are ignored. With more than about 13,000 stored players a full cycle exceeds two weeks: raise the batch size before then. Review current Reddit data rules before a public launch, in case a shorter window is required.

## Participation

No posting, commenting, voting, subscribing or karma is ever required or rewarded.

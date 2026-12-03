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
- Comments are posted only when you press confirm on a preview of the exact text. Flair changes only when you ask.

## Deletions

`onPostDelete` forgets deleted posts. `onCommentDelete` removes deleted comments from the idea queue.

**Gap:** Devvit does not provide this app with an account-deletion trigger in the config schema used here. Moderators can clear all player data with "reset test data"; before a public launch, review current Reddit data rules for per-account deletion obligations.

## Participation

No posting, commenting, voting, subscribing or karma is ever required or rewarded.

# Deployment checklist

Nothing has been uploaded yet: the CLI on the build machine was not logged in.

## Steps

1. `npm install && npm run check`
2. `npm run login`
3. `npm run deploy` — uploads privately. The first upload registers the app. If `missing-minute` is taken, choose another name (3–20 chars, lowercase) and update `name` in `devvit.json`. If the CLI asks you to initialise first, run `npx devvit init` inside this folder.
4. Create a small public subreddit you moderate (suggested `r/TheMissingMinute`, subject to availability; unpublished apps need fewer than 200 members).
5. `npx devvit playtest r/<yoursubreddit>` — installs the app. Installing creates today's case post.
6. In the subreddit menu choose **Missing Minute: post a demo case → #1 The Vanishing Diamond**. Pin that post.
7. Do **not** run `devvit publish`.

## The two submission links

- **App listing:** `https://developers.reddit.com/apps/<app-name>` (the CLI prints it after upload).
- **Demo post:** open the pinned post and copy its URL (`https://www.reddit.com/r/<sub>/comments/<id>/…`). Check it in a signed-in window that is not a moderator.

## Verify on Reddit (cannot be confirmed locally)

- [ ] Cover fits the inline post on mobile app, mobile web and desktop
- [ ] "Open case file" enters expanded mode
- [ ] Progress survives closing and reopening
- [ ] Theory comment is created and stickied on new posts
- [ ] Menu forms open and submit (schedule preview, manage cases, reset)
- [ ] Scheduler fires at 00:01 and 14:00 UTC, and `account-sweep` hourly without errors (`npx devvit logs <sub>`)
- [ ] "Post my verdict as a comment" works from a second account. Posting as the user may be restricted for unapproved apps; if it fails the player sees a message and nothing else is affected. Confirm against the current userActions documentation, and remove the button if it cannot work for judges
- [ ] "Wear my rank as flair" works (user flair must be enabled in the subreddit)
- [ ] "Join r/..." on the verdict card subscribes the signed-in user (`reddit.subscribeToCurrentSubreddit`, runs as the user) and then shows "Joined"; on failure the button disappears and nothing else is affected
- [ ] Share sheet opens; snoovatar shows on Profile
- [ ] Re-read the current Devvit Rules

## Note on verification

developers.reddit.com refused automated fetching while this was built. APIs and `devvit.json` were checked against the installed `@devvit/*` 0.15.6 type definitions and config schema, and Reddit's official React template.

# Deployment checklist

Devvit version 0.0.1 was uploaded as a private build and installed in the public playtest subreddit. Case #001 is pinned as the submission demo. The subreddit description is “A new 60-second mystery every day.” User flair is enabled.

## Future uploads

1. `npm install && npm run check`
2. `npm run login`
3. `npm run deploy` uploads a private version to the registered app, `the-missing-minute`.
4. To update the existing playtest installation, run `npx devvit install r/the_missing_minut_dev` after uploading. Verify the existing demo post from a non-moderator account.
5. The hackathon asks entrants to wait until after the event for publishing review. [Hackathon guidance](https://redditgameofday2026.devpost.com/)

## The two submission links

- **App listing** [The Missing Minute on Devvit](https://developers.reddit.com/apps/the-missing-minute)
- **Demo post** [Case #001: The Vanishing Diamond](https://www.reddit.com/r/the_missing_minut_dev/comments/1ye2kx2/the_missing_minute_001_the_vanishing_diamond/)

## Verify on Reddit (cannot be confirmed locally)

- [ ] Cover fits the inline post on mobile app, mobile web and desktop
- [ ] "Open case file" enters expanded mode
- [ ] Progress survives closing and reopening
- [ ] Theory comment is created and stickied on new posts
- [ ] Menu forms open and submit (schedule preview, manage cases, reset)
- [x] The scheduled 14:00 UTC evidence drop appeared on December 6, 2026.
- [ ] Verify the 00:01 UTC daily case and the `account-sweep` job on Reddit (`npx devvit logs r/the_missing_minut_dev`).
- [ ] "Post my verdict as a comment" works from a second account. Posting as the user may be restricted for unapproved apps; if it fails the player sees a message and nothing else is affected. Confirm against the current userActions documentation, and remove the button if it cannot work for judges
- [ ] "Wear my rank as flair" works (user flair must be enabled in the subreddit)
- [ ] "Join r/..." on the verdict card subscribes the signed-in user (`reddit.subscribeToCurrentSubreddit`, runs as the user) and then shows "Joined"; on failure the button disappears and nothing else is affected
- [ ] Share sheet opens; snoovatar shows on Profile
- [ ] Re-read the current Devvit Rules

## Note on verification

developers.reddit.com refused automated fetching while this was built. APIs and `devvit.json` were checked against the installed `@devvit/*` 0.15.6 type definitions and config schema, and Reddit's official React template.

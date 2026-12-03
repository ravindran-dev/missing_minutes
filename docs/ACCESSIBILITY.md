# Accessibility

## Automated checks (`npm run test:e2e`)

- axe-core (WCAG 2.1 A/AA and best-practice rules): cover, hints, every investigation tab, exhibit sheet, verdict, all desk pages for Case #001, plus scene, inspection and interview for all 14 cases. No violations at the last run.
- Keyboard only: open an object, close it with Escape and land back where you were, ask a question and keep focus in the interview, reorder the timeline with arrow keys.

## Built in

Every hotspot is also a named list item; drag has tap and keyboard equivalents; sheets are native modal dialogs; contradictions use symbols and line styles as well as colour; reduced motion is respected; sound is off by default.

## Not tested

- **No screen reader has been used.** axe checks markup, not what the experience is like. Test with TalkBack (Android) and VoiceOver (iOS) inside the Reddit app: scene markers, the wall (threads are listed as text below it), timeline moves and the replay.
- 200% browser zoom and Windows high-contrast mode.
- Full keyboard completion of a whole case (the test covers the main interaction types).

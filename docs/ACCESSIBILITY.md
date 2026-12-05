# Accessibility

## Automated checks (`npm run test:e2e`)

- axe-core (WCAG 2.1 A/AA and best-practice rules): cover, hints, every investigation tab, exhibit sheet, verdict, all desk pages for Case #001, plus scene, inspection and interview for all 14 cases. No violations at the last run.
- Keyboard only: open an object, close it with Escape and land back where you were, ask a question and keep focus in the interview, reorder the timeline with arrow keys.

## Built in

Every hotspot is also a named list item; drag has tap and keyboard equivalents; sheets are native modal dialogs; contradictions use symbols and line styles as well as colour; reduced motion is respected; sound is off by default.

## Onboarding, focus and feedback

- **How to play:** a three-step guide opens once on first load in a native modal sheet, with a visible "1 of 3" counter and Back, Next and Skip. It can be reopened from the detective desk and the hints sheet. An axe test covers it, including Escape.
- **Focus return:** closing a sheet returns focus to the control that opened it. After the first-run guide focus goes to the page body. After the verdict arrives, focus moves to the stamp and the page scrolls to the top of the result.
- **Inline puzzle feedback:** a wrong puzzle answer shows a message next to the field (`role="alert"`, linked with `aria-describedby`), keeps focus in the field and selects the text, instead of a toast that covers the controls.
- **Toasts:** one at a time, with a glyph for good, miss and info as well as colour; the page keeps bottom padding so controls stay reachable.
- **Result marks:** each scoring row carries a symbol (full, part, none) plus visually hidden text, as well as colour. Share text uses squares and numbers only.
- **Tab bar:** labels are 0.78rem serif; press and focus states are consistent (gold ring on dark, ink ring on paper).

## Not tested

- **No screen reader has been used.** axe checks markup, not what the experience is like. Test with TalkBack (Android) and VoiceOver (iOS) inside the Reddit app: scene markers, the wall (threads are listed as text below it), timeline moves and the replay.
- 200% browser zoom and Windows high-contrast mode.
- Full keyboard completion of a whole case (the test covers the main interaction types).

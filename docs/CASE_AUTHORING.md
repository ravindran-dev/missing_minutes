# Writing a case

1. Copy a file in `src/server/content/cases/`, give it a new `id` and `number`, and add it to `index.ts`.
2. Draw a scene in `src/client/art/Scene.tsx` (400×300) and set `art` to its name.
3. Run `npm run validate:cases` until it is clean.

## Shape

See `src/server/engine/schema.ts`. The parts that make a case fair:

- **Hotspots** grant evidence. Centres must be 28 units inside the frame and 50 apart. Every hotspot is also listed by name under the scene.
- **Evidence** states observable facts only. `bonus: true` evidence can never be required.
- **Suspects**: questions may `require` evidence or earlier questions; challenges are responses to presented evidence; `deflect` lines cover everything else.
- **Events** are the cards for the sixty seconds. Write `text` neutrally (it is visible before the reveal) and put the answer in `truth`.
- **Order rules** each cite the evidence that justifies them. Together they must allow exactly one order.
- **Links** are the evidence graph. Include at least one contradiction. `proves` makes a solved thread flag a timeline that disagrees with it.
- **Conclusions and motives**: exactly one correct each; every wrong conclusion needs its own ending.
- **Proof groups**: each is satisfied by any one listed exhibit. This is how multiple valid evidence combinations are accepted.

## What the validator cannot check

It proves reachability and uniqueness, not good writing. Read each order rule's evidence and ask: would a stranger draw that conclusion? Playtest with someone who has not seen the answer.

## Ground rules

Fiction only, no real people, nothing copied from other works. Vary the logic: a new case should turn on a mechanism the others do not.

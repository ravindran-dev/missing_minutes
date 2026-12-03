import type { CaseAction, Feedback } from '../../shared/api';
import type { CaseDef } from './schema';
import type { Progress } from './progress';
import {
  askedKey,
  findLink,
  meets,
  pairKey,
  presentKey,
  submitBlockers,
  timelineFor,
} from './rules';
import { MAX_HINTS } from './scoring';

export class RuleError extends Error {}

const need = <T>(value: T | undefined, what: string): T => {
  if (value === undefined) throw new RuleError(`Unknown ${what}.`);
  return value;
};

const grant = (p: Progress, ids: string[] | undefined): string[] => {
  const fresh = (ids ?? []).filter((id) => !p.evidence.includes(id));
  p.evidence.push(...fresh);
  p.unseen.push(...fresh);
  return fresh;
};

const note = (
  tone: Feedback['tone'],
  text: string,
  newEvidence: string[] = []
): Feedback => ({
  tone,
  text,
  newEvidence,
});

const found = (def: CaseDef, ids: string[]) =>
  ids
    .map((id) => def.evidence.find((e) => e.id === id)?.title ?? id)
    .join(', ');

const filed = (def: CaseDef, ids: string[]) =>
  ids.length ? note('good', `Filed: ${found(def, ids)}`, ids) : null;

export const normaliseAnswer = (s: string) =>
  s.toUpperCase().replace(/[^A-Z0-9]/g, '');

const OPEN_AFTER_CLOSE = new Set(['pin', 'note', 'seen']);

/** Applies one investigation move. Mutates `p`. Submission is handled separately. */
export const applyAction = (
  def: CaseDef,
  p: Progress,
  action: Exclude<CaseAction, { type: 'submit' } | { type: 'replayCase' }>
): Feedback | null => {
  if (p.result && !OPEN_AFTER_CLOSE.has(action.type))
    throw new RuleError(
      'This case file is closed. Reopen it as practice to investigate again.'
    );

  switch (action.type) {
    case 'inspect': {
      const h = need(
        def.hotspots.find((x) => x.id === action.hotspot),
        'object'
      );
      if (!p.inspected.includes(h.id)) p.inspected.push(h.id);
      return filed(def, grant(p, h.grants));
    }
    case 'deeper': {
      const h = need(
        def.hotspots.find((x) => x.id === action.hotspot),
        'object'
      );
      const d = need(h.deeper, 'closer look');
      if (!p.inspected.includes(h.id)) throw new RuleError('Look at it first.');
      if (!meets(d.requires, p))
        throw new RuleError('You do not know what to look for yet.');
      if (!p.deepened.includes(h.id)) p.deepened.push(h.id);
      return filed(def, grant(p, d.grants));
    }
    case 'ask': {
      const s = need(
        def.suspects.find((x) => x.id === action.suspect),
        'person'
      );
      const q = need(
        s.questions.find((x) => x.id === action.question),
        'question'
      );
      if (!meets(q.requires, p))
        throw new RuleError('That question is not open yet.');
      const key = askedKey(s.id, q.id);
      if (!p.asked.includes(key)) p.asked.push(key);
      return filed(def, grant(p, q.grants));
    }
    case 'present': {
      const s = need(
        def.suspects.find((x) => x.id === action.suspect),
        'person'
      );
      if (!p.evidence.includes(action.evidence))
        throw new RuleError('You have not collected that.');
      const key = presentKey(s.id, action.evidence);
      if (!p.presented.includes(key)) p.presented.push(key);
      const c = s.challenges.find((x) => x.evidence === action.evidence);
      if (!c) return note('miss', `${s.name} is unmoved.`);
      const ids = grant(p, c.grants);
      return note(
        'good',
        ids.length ? `That landed. Filed: ${found(def, ids)}` : 'That landed.',
        ids
      );
    }
    case 'link': {
      if (action.a === action.b)
        throw new RuleError('Choose two different items.');
      for (const id of [action.a, action.b])
        if (!p.evidence.includes(id))
          throw new RuleError('You have not collected that.');
      const link = findLink(def, action.a, action.b);
      if (!link)
        return note(
          'miss',
          'The thread will not hold. These two do not speak to each other.'
        );
      const key = pairKey(action.a, action.b);
      if (p.links.includes(key))
        return note('info', 'Those are already threaded.');
      p.links.push(key);
      return note('good', link.insight);
    }
    case 'pin': {
      if (!p.evidence.includes(action.evidence))
        throw new RuleError('You have not collected that.');
      p.pins = p.pins.filter((x) => x !== action.evidence);
      if (action.pinned) p.pins.push(action.evidence);
      return null;
    }
    case 'note': {
      if (!p.evidence.includes(action.evidence))
        throw new RuleError('You have not collected that.');
      const text = action.text.slice(0, 240).trim();
      if (text) p.notes[action.evidence] = text;
      else delete p.notes[action.evidence];
      return null;
    }
    case 'seen':
      p.unseen = [];
      return null;
    case 'timeline': {
      const open = new Set(timelineFor(def, p));
      const order = action.order;
      if (
        order.length !== new Set(order).size ||
        order.some((id) => !open.has(id))
      )
        throw new RuleError('That timeline contains an unknown moment.');
      p.timeline = [...order];
      return null;
    }
    case 'theory': {
      const t = action.theory;
      if (t.conclusion && !def.conclusions.some((c) => c.id === t.conclusion))
        throw new RuleError('Unknown conclusion.');
      if (t.motive && !def.motives.some((c) => c.id === t.motive))
        throw new RuleError('Unknown motive.');
      const proof = [...new Set(t.proof)];
      if (
        proof.length > def.proof.length ||
        proof.some((e) => !p.evidence.includes(e))
      )
        throw new RuleError('Attach only collected evidence.');
      p.theory = { conclusion: t.conclusion, motive: t.motive, proof };
      return null;
    }
    case 'hint': {
      if (p.hints >= MAX_HINTS) return note('info', 'You have had every hint.');
      p.hints++;
      return note('info', def.hints[p.hints - 1]!);
    }
    case 'puzzle': {
      if (p.puzzleSolved) return note('info', 'Already solved.');
      const ok = def.puzzle.answers
        .map(normaliseAnswer)
        .includes(normaliseAnswer(action.answer));
      if (!ok)
        return note('miss', 'Not quite. Try again — there is no penalty.');
      p.puzzleSolved = true;
      const ids = grant(p, [def.puzzle.grants]);
      return note(
        'good',
        `Solved. Filed: ${found(def, [def.puzzle.grants])}`,
        ids
      );
    }
    case 'bulletin': {
      const ids = grant(p, [def.drop.grants]);
      return filed(def, ids) ?? note('info', 'Already in your file.');
    }
  }
};

export const assertSubmittable = (def: CaseDef, p: Progress) => {
  if (p.result) throw new RuleError('This case file is already closed.');
  const blockers = submitBlockers(def, p);
  if (blockers.length) throw new RuleError(blockers[0]!);
};

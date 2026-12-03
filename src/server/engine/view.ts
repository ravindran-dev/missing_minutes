import type {
  CaseCard,
  CaseMode,
  CaseView,
  CommunityStats,
} from '../../shared/api';
import type { CaseDef } from './schema';
import type { Progress } from './progress';
import {
  askedKey,
  meets,
  pairKey,
  presentKey,
  scramble,
  submitBlockers,
  timelineFor,
  unlockedEvents,
} from './rules';
import { HINT_COST, MAX_HINTS, trueOrder } from './scoring';

export const caseCard = (def: CaseDef): CaseCard => ({
  id: def.id,
  number: def.number,
  title: def.title,
  theme: def.theme,
  difficulty: def.difficulty,
  teaser: def.teaser,
  clock: def.clock,
  suspectCount: def.suspects.length,
  evidenceCount: def.evidence.filter((e) => !e.bonus).length,
  art: def.art,
});

/** The only path from a private case definition to the browser. */
export const buildView = (
  def: CaseDef,
  p: Progress,
  mode: CaseMode,
  community: CommunityStats | null
): CaseView => {
  const has = new Set(p.evidence);
  const evidence = p.evidence.flatMap((id) => {
    const i = def.evidence.findIndex((e) => e.id === id);
    const e = def.evidence[i];
    if (!e) return [];
    return [
      {
        id: e.id,
        no: i + 1,
        title: e.title,
        kind: e.kind,
        description: e.description,
        source: e.source,
        ...(e.time ? { time: e.time } : {}),
        suspects: e.suspects ?? [],
        bonus: !!e.bonus,
        note: p.notes[e.id] ?? '',
        pinned: p.pins.includes(e.id),
        isNew: p.unseen.includes(e.id),
      },
    ];
  });

  const links = def.links.filter((l) => p.links.includes(pairKey(l.a, l.b)));
  const blockers = submitBlockers(def, p);
  const events = scramble(unlockedEvents(def, p), def.id);

  return {
    card: caseCard(def),
    mode,
    synopsis: def.synopsis,
    sceneNote: def.sceneNote,
    hotspots: def.hotspots.map((h) => {
      const inspected = p.inspected.includes(h.id);
      const done = p.deepened.includes(h.id);
      return {
        id: h.id,
        label: h.label,
        x: h.x,
        y: h.y,
        inspected,
        ...(inspected ? { look: h.look } : {}),
        evidence: inspected
          ? [
              ...(h.grants ?? []),
              ...(done ? (h.deeper?.grants ?? []) : []),
            ].filter((e) => has.has(e))
          : [],
        ...(inspected && h.deeper
          ? {
              deeper: {
                prompt: h.deeper.prompt,
                done,
                ...(done ? { text: h.deeper.text } : {}),
              },
            }
          : {}),
        ...(inspected && h.deeper && !done && !meets(h.deeper.requires, p)
          ? {
              stuck:
                'Something here deserves a second look, once you know more.',
            }
          : {}),
      };
    }),
    evidence,
    suspects: def.suspects.map((s) => {
      const open = s.questions.filter((q) => meets(q.requires, p));
      return {
        id: s.id,
        name: s.name,
        role: s.role,
        personality: s.personality,
        portrait: s.portrait,
        statement: s.statement,
        alibi: s.alibi,
        questions: open.map((q) => {
          const asked = p.asked.includes(askedKey(s.id, q.id));
          return {
            id: q.id,
            text: q.text,
            ...(asked ? { answer: q.answer } : {}),
            isNew: !asked && !!q.requires,
          };
        }),
        exchanges: p.presented
          .filter((k) => k.startsWith(`${s.id}|`))
          .map((k, n) => {
            const evidenceId = k.slice(s.id.length + 1);
            const c = s.challenges.find(
              (x) => presentKey(s.id, x.evidence) === k
            );
            return {
              evidenceId,
              response: c ? c.response : s.deflect[n % s.deflect.length]!,
              broke: !!c,
            };
          }),
        lockedQuestions: s.questions.length - open.length,
      };
    }),
    links: links.map((l) => ({
      a: l.a,
      b: l.b,
      kind: l.kind,
      insight: l.insight,
    })),
    linkTotal: def.links.length,
    events: events.map((e) => ({
      id: e.id,
      text: e.text,
      refs: e.refs.filter((r) => has.has(r)),
    })),
    eventTotal: def.events.length,
    slots: trueOrder(def).map(
      (id) => def.events.find((e) => e.id === id)!.second
    ),
    timeline: timelineFor(def, p),
    proven: links.flatMap((l) =>
      l.proves
        ? [{ before: l.proves[0], after: l.proves[1], because: l.insight }]
        : []
    ),
    conclusions: def.conclusions.map((c) => ({ id: c.id, text: c.text })),
    motives: def.motives.map((c) => ({ id: c.id, text: c.text })),
    proofSlots: def.proof.length,
    theory: p.theory,
    hints: def.hints.slice(0, p.hints),
    hintsTotal: MAX_HINTS,
    hintCost: HINT_COST,
    puzzle: {
      title: def.puzzle.title,
      prompt: def.puzzle.prompt,
      solved: p.puzzleSolved,
    },
    bulletin: { title: def.drop.title, body: def.drop.body },
    readyToSubmit: !p.result && blockers.length === 0,
    blockers: p.result ? [] : blockers,
    result: p.result,
    community: p.result ? community : null,
  };
};

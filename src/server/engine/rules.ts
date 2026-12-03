import type { CaseDef, LinkDef, Requirement } from './schema';
import type { Progress } from './progress';

export const askedKey = (suspect: string, question: string) =>
  `${suspect}.${question}`;
export const pairKey = (a: string, b: string) => [a, b].sort().join('|');
export const presentKey = (suspect: string, evidence: string) =>
  `${suspect}|${evidence}`;

export const meets = (
  req: Requirement | undefined,
  p: Pick<Progress, 'evidence' | 'asked'>
) =>
  !req ||
  ((req.evidence ?? []).every((e) => p.evidence.includes(e)) &&
    (req.asked ?? []).every((q) => p.asked.includes(q)));

export const findLink = (
  def: CaseDef,
  a: string,
  b: string
): LinkDef | undefined =>
  def.links.find((l) => pairKey(l.a, l.b) === pairKey(a, b));

export const unlockedEvents = (def: CaseDef, p: Progress) =>
  def.events.filter((e) => e.refs.some((r) => p.evidence.includes(r)));

/** Stable, answer-independent ordering so card position never leaks the solution. */
export const scramble = <T extends { id: string }>(
  items: T[],
  salt: string
): T[] => {
  const hash = (s: string) => {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++)
      h = Math.imul(h ^ s.charCodeAt(i), 16777619);
    return h >>> 0;
  };
  return [...items].sort((x, y) => hash(salt + x.id) - hash(salt + y.id));
};

export const timelineFor = (def: CaseDef, p: Progress): string[] => {
  const open = scramble(unlockedEvents(def, p), def.id).map((e) => e.id);
  const kept = p.timeline.filter((id) => open.includes(id));
  return [...kept, ...open.filter((id) => !kept.includes(id))];
};

export const submitBlockers = (def: CaseDef, p: Progress): string[] => {
  const out: string[] = [];
  const missing = def.events.length - unlockedEvents(def, p).length;
  if (missing > 0)
    out.push(
      `${missing} moment${missing === 1 ? ' is' : 's are'} still unaccounted for. Keep searching.`
    );
  if (!p.theory.conclusion) out.push('Name who or what is responsible.');
  if (!p.theory.motive) out.push('Choose why it happened.');
  if (p.theory.proof.length === 0)
    out.push('Attach at least one piece of evidence.');
  return out;
};

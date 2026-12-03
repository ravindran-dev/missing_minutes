import type { CaseDef } from './schema';
import { askedKey, meets } from './rules';

/** Everything a player can reach using only in-game actions, excluding the optional puzzle and bulletin. */
export const reachable = (def: CaseDef) => {
  const p = { evidence: [] as string[], asked: [] as string[] };
  const deeper = new Set<string>();
  const challenged = new Set<string>();
  let changed = true;
  const add = (list: string[], id: string) => {
    if (!list.includes(id)) {
      list.push(id);
      changed = true;
    }
  };
  while (changed) {
    changed = false;
    for (const h of def.hotspots) {
      h.grants?.forEach((e) => add(p.evidence, e));
      if (h.deeper && meets(h.deeper.requires, p)) {
        deeper.add(h.id);
        h.deeper.grants?.forEach((e) => add(p.evidence, e));
      }
    }
    for (const s of def.suspects) {
      for (const q of s.questions) {
        if (!meets(q.requires, p)) continue;
        add(p.asked, askedKey(s.id, q.id));
        q.grants?.forEach((e) => add(p.evidence, e));
      }
      for (const c of s.challenges) {
        if (!p.evidence.includes(c.evidence)) continue;
        challenged.add(`${s.id}|${c.evidence}`);
        c.grants?.forEach((e) => add(p.evidence, e));
      }
    }
  }
  return { ...p, deeper, challenged };
};

/** True when the ordering rules leave exactly one valid sequence. */
export const hasUniqueOrder = (
  ids: string[],
  rules: { before: string; after: string }[]
) => {
  const left = new Set(ids);
  while (left.size) {
    const ready = [...left].filter(
      (id) => !rules.some((r) => r.after === id && left.has(r.before))
    );
    if (ready.length !== 1) return false;
    left.delete(ready[0]!);
  }
  return true;
};

export const validateCase = (def: CaseDef): string[] => {
  const errors: string[] = [];
  const bad = (m: string) => errors.push(`${def.id}: ${m}`);
  const unique = (what: string, ids: string[]) => {
    const dup = ids.find((id, i) => ids.indexOf(id) !== i);
    if (dup) bad(`duplicate ${what} id "${dup}"`);
  };
  const evidenceIds = new Set(def.evidence.map((e) => e.id));
  const eventIds = new Set(def.events.map((e) => e.id));
  const ev = (id: string, where: string) => {
    if (!evidenceIds.has(id))
      bad(`${where} references missing evidence "${id}"`);
  };

  unique(
    'evidence',
    def.evidence.map((e) => e.id)
  );
  unique(
    'hotspot',
    def.hotspots.map((e) => e.id)
  );
  unique(
    'suspect',
    def.suspects.map((e) => e.id)
  );
  unique(
    'event',
    def.events.map((e) => e.id)
  );
  unique(
    'conclusion',
    def.conclusions.map((e) => e.id)
  );
  unique(
    'motive',
    def.motives.map((e) => e.id)
  );
  def.suspects.forEach((s) =>
    unique(
      `question (${s.id})`,
      s.questions.map((q) => q.id)
    )
  );

  if (def.suspects.length < 3 || def.suspects.length > 5)
    bad('needs 3 to 5 suspects or witnesses');
  if (def.hotspots.length < 5) bad('needs at least 5 hotspots');
  for (const h of def.hotspots) {
    if (h.x < 28 || h.x > 372 || h.y < 28 || h.y > 272)
      bad(`hotspot "${h.id}" is clipped`);
    for (const o of def.hotspots)
      if (o.id < h.id && Math.hypot(o.x - h.x, o.y - h.y) < 50)
        bad(`hotspots "${o.id}" and "${h.id}" overlap on small screens`);
    [
      ...(h.grants ?? []),
      ...(h.deeper?.grants ?? []),
      ...(h.deeper?.requires?.evidence ?? []),
    ].forEach((e) => ev(e, `hotspot ${h.id}`));
  }
  const askedIds = new Set(
    def.suspects.flatMap((s) => s.questions.map((q) => askedKey(s.id, q.id)))
  );
  for (const s of def.suspects) {
    if (!s.deflect.length) bad(`${s.id} needs deflection lines`);
    for (const q of s.questions) {
      [...(q.grants ?? []), ...(q.requires?.evidence ?? [])].forEach((e) =>
        ev(e, `${s.id}.${q.id}`)
      );
      q.requires?.asked?.forEach((a) => {
        if (!askedIds.has(a))
          bad(`${s.id}.${q.id} requires unknown question "${a}"`);
      });
    }
    for (const c of s.challenges)
      [c.evidence, ...(c.grants ?? [])].forEach((e) =>
        ev(e, `${s.id} challenge`)
      );
  }
  def.evidence.forEach((e) =>
    e.suspects?.forEach((s) => {
      if (!def.suspects.some((x) => x.id === s))
        bad(`evidence ${e.id} names unknown suspect ${s}`);
    })
  );

  const r = reachable(def);
  const required = def.evidence.filter((e) => !e.bonus);
  required.forEach((e) => {
    if (!r.evidence.includes(e.id))
      bad(`required evidence "${e.id}" cannot be discovered`);
  });
  askedIds.forEach((q) => {
    if (!r.asked.includes(q)) bad(`question "${q}" can never be unlocked`);
  });
  def.hotspots.forEach((h) => {
    if (h.deeper && !r.deeper.has(h.id))
      bad(`closer look at "${h.id}" can never be unlocked`);
  });
  def.suspects.forEach((s) =>
    s.challenges.forEach((c) => {
      if (!r.challenged.has(`${s.id}|${c.evidence}`))
        bad(`challenge ${s.id}/${c.evidence} unreachable`);
    })
  );
  for (const g of [def.puzzle.grants, def.drop.grants]) {
    ev(g, 'optional clue');
    if (!def.evidence.find((e) => e.id === g)?.bonus)
      bad(`optional clue "${g}" must be marked bonus`);
  }
  def.evidence
    .filter((e) => e.bonus)
    .forEach((e) => {
      if (
        ![def.puzzle.grants, def.drop.grants].includes(e.id) &&
        !r.evidence.includes(e.id)
      )
        bad(`bonus evidence "${e.id}" has no source`);
    });

  const mustHave = (id: string, where: string) => {
    ev(id, where);
    if (def.evidence.find((e) => e.id === id)?.bonus)
      bad(`${where} depends on bonus evidence "${id}"`);
  };

  // Timeline
  const seconds = def.events.map((e) => e.second);
  if (new Set(seconds).size !== seconds.length)
    bad('two events share a second');
  if (seconds.some((s) => s < 0 || s > 60))
    bad('event outside the sixty seconds');
  if (def.events.length < 5) bad('timeline needs at least 5 events');
  def.events.forEach((e) => {
    if (!e.refs.length) bad(`event ${e.id} has no evidence`);
    e.refs.forEach((x) => mustHave(x, `event ${e.id}`));
  });
  const second = (id: string) =>
    def.events.find((e) => e.id === id)?.second ?? -1;
  for (const o of def.order) {
    if (!eventIds.has(o.before) || !eventIds.has(o.after))
      bad(`order rule uses unknown event`);
    else if (second(o.before) >= second(o.after))
      bad(`order rule ${o.before}<${o.after} contradicts seconds`);
    mustHave(o.clue, `order rule ${o.before}<${o.after}`);
  }
  if (!hasUniqueOrder([...eventIds], def.order))
    bad('timeline is ambiguous: clues allow more than one order');

  // Evidence graph
  def.links.forEach((l) => {
    mustHave(l.a, 'link');
    mustHave(l.b, 'link');
    if (
      l.proves &&
      !(second(l.proves[0]) >= 0 && second(l.proves[0]) < second(l.proves[1]))
    )
      bad(`link ${l.a}/${l.b} proves an impossible order`);
  });
  if (!def.links.some((l) => l.kind === 'contradicts'))
    bad('no contradiction to find');

  // Conclusion
  for (const [name, list] of [
    ['conclusion', def.conclusions],
    ['motive', def.motives],
  ] as const) {
    if (list.length < 3) bad(`${name} needs at least 3 choices`);
    if (list.filter((c) => c.correct).length !== 1)
      bad(`${name} must have exactly one correct choice`);
    if (new Set(list.map((c) => c.text)).size !== list.length)
      bad(`${name} choices repeat`);
  }
  def.conclusions.forEach((c) => {
    if (!c.correct && !c.ending)
      bad(`wrong conclusion "${c.id}" needs its own ending`);
  });
  if (def.proof.length < 2) bad('needs at least two lines of proof');
  const proofUse = def.proof.flatMap((g) => g.anyOf);
  proofUse.forEach((e) => mustHave(e, 'proof'));
  unique('proof evidence', proofUse);
  def.proof.forEach((g) => {
    if (!g.anyOf.length) bad(`proof "${g.label}" is empty`);
  });
  if (!def.explanation.length) bad('missing solution explanation');
  if (def.hints.some((h) => !h)) bad('needs three hints');
  return errors;
};

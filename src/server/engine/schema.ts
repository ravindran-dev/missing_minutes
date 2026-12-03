// PRIVATE case definition. Lives under src/server so it never reaches the browser bundle.
import type { EvidenceKind, PortraitSpec } from '../../shared/api';

export type Requirement = { evidence?: string[]; asked?: string[] };

export type EvidenceDef = {
  id: string;
  title: string;
  kind: EvidenceKind;
  description: string;
  source: string;
  time?: string;
  suspects?: string[];
  /** Optional flavour/extra evidence. Never required to solve. */
  bonus?: boolean;
};

export type HotspotDef = {
  id: string;
  label: string;
  /** Centre point in the 400x300 scene. */
  x: number;
  y: number;
  look: string;
  grants?: string[];
  deeper?: {
    prompt: string;
    text: string;
    grants?: string[];
    requires?: Requirement;
  };
};

export type QuestionDef = {
  id: string;
  text: string;
  answer: string;
  grants?: string[];
  requires?: Requirement;
};

export type ChallengeDef = {
  evidence: string;
  response: string;
  grants?: string[];
};

export type SuspectDef = {
  id: string;
  name: string;
  role: string;
  personality: string;
  portrait: PortraitSpec;
  statement: string;
  alibi: string;
  questions: QuestionDef[];
  challenges: ChallengeDef[];
  deflect: string[];
};

export type LinkDef = {
  a: string;
  b: string;
  kind: 'contradicts' | 'supports' | 'connects';
  insight: string;
  /** Timeline ordering this deduction proves: [earlier event, later event]. */
  proves?: [string, string];
};

export type EventDef = {
  id: string;
  second: number;
  /** Neutral wording shown on the card before the reveal. */
  text: string;
  /** What really happened, shown only in the replay. */
  truth: string;
  /** Evidence that puts this card on the table (any one of them). */
  refs: string[];
  x: number;
  y: number;
};

export type OrderRule = { before: string; after: string; clue: string };

export type ChoiceDef = {
  id: string;
  text: string;
  correct?: boolean;
  /** Epilogue shown when the player commits to this wrong answer. */
  ending?: string;
};

export type CaseDef = {
  id: string;
  number: number;
  title: string;
  theme: string;
  difficulty: 1 | 2 | 3;
  teaser: string;
  synopsis: string;
  clock: string;
  art: string;
  sceneNote: string;
  hotspots: HotspotDef[];
  evidence: EvidenceDef[];
  suspects: SuspectDef[];
  links: LinkDef[];
  events: EventDef[];
  order: OrderRule[];
  conclusions: ChoiceDef[];
  motives: ChoiceDef[];
  /** Each group is satisfied by presenting any one of its evidence ids. */
  proof: { label: string; anyOf: string[] }[];
  hints: [string, string, string];
  explanation: string[];
  solvedEnding: { title: string; text: string };
  puzzle: { title: string; prompt: string; answers: string[]; grants: string };
  drop: { title: string; body: string; grants: string };
  weekly: { numeral: string; text: string };
};

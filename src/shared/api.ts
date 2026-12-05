// Contracts shared by client and server. Nothing in here may carry an answer key.

export type EvidenceKind =
  'object' | 'photo' | 'log' | 'note' | 'audio' | 'testimony' | 'document';

export type CaseMode = 'daily' | 'cold';

export type CaseCard = {
  id: string;
  number: number;
  title: string;
  theme: string;
  difficulty: 1 | 2 | 3;
  teaser: string;
  clock: string;
  suspectCount: number;
  evidenceCount: number;
  art: string;
};

export type PortraitSpec = {
  skin: string;
  hair: string;
  hairStyle: 'crop' | 'bob' | 'bun' | 'curls' | 'bald' | 'long' | 'cap';
  coat: string;
  accessory?:
    'glasses' | 'monocle' | 'moustache' | 'earrings' | 'headset' | 'scarf';
  creature?: 'dog' | 'machine';
};

export type EvidenceView = {
  id: string;
  no: number;
  title: string;
  kind: EvidenceKind;
  description: string;
  source: string;
  time?: string;
  suspects: string[];
  bonus: boolean;
  note: string;
  pinned: boolean;
  isNew: boolean;
};

export type HotspotView = {
  id: string;
  label: string;
  x: number;
  y: number;
  inspected: boolean;
  look?: string;
  evidence: string[];
  deeper?: { prompt: string; done: boolean; text?: string };
  /** True when a closer look is waiting on something else. */
  stuck?: string;
};

export type QuestionView = {
  id: string;
  text: string;
  answer?: string;
  isNew: boolean;
};

export type ExchangeView = {
  evidenceId: string;
  response: string;
  broke: boolean;
};

export type SuspectView = {
  id: string;
  name: string;
  role: string;
  personality: string;
  portrait: PortraitSpec;
  statement: string;
  alibi: string;
  questions: QuestionView[];
  exchanges: ExchangeView[];
  lockedQuestions: number;
};

export type LinkView = {
  a: string;
  b: string;
  kind: 'contradicts' | 'supports' | 'connects';
  insight: string;
};

export type EventView = { id: string; text: string; refs: string[] };

export type ProvenOrder = { before: string; after: string; because: string };

export type Option = { id: string; text: string };

export type TheoryDraft = {
  conclusion: string | null;
  motive: string | null;
  proof: string[];
};

export type ScoreLine = {
  label: string;
  points: number;
  max: number;
  detail: string;
};

export type ReplayBeat = {
  second: number;
  text: string;
  truth: string;
  x: number;
  y: number;
};

export type CommunityStats =
  | { available: false; detectives: number; needed: number }
  | {
      available: true;
      detectives: number;
      solvedPct: number;
      theories: { text: string; count: number; correct: boolean }[];
      overlooked: { title: string; missedPct: number } | null;
    };

export type ResultView = {
  total: number;
  lines: ScoreLine[];
  hintPenalty: number;
  verdict: 'solved' | 'partial' | 'unsolved';
  ending: { title: string; text: string };
  truth: { conclusion: string; motive: string; explanation: string[] };
  replay: ReplayBeat[];
  firstAttempt: boolean;
  xpGained: number;
  newAchievements: string[];
};

export type CaseView = {
  card: CaseCard;
  mode: CaseMode;
  synopsis: string;
  sceneNote: string;
  hotspots: HotspotView[];
  evidence: EvidenceView[];
  suspects: SuspectView[];
  links: LinkView[];
  linkTotal: number;
  events: EventView[];
  eventTotal: number;
  slots: number[];
  timeline: string[];
  proven: ProvenOrder[];
  conclusions: Option[];
  motives: Option[];
  proofSlots: number;
  theory: TheoryDraft;
  hints: string[];
  hintsTotal: number;
  hintCost: number;
  puzzle: { title: string; prompt: string; solved: boolean };
  bulletin: { title: string; body: string };
  readyToSubmit: boolean;
  blockers: string[];
  result: ResultView | null;
  community: CommunityStats | null;
};

export type CaseAction =
  | { type: 'inspect'; hotspot: string }
  | { type: 'deeper'; hotspot: string }
  | { type: 'ask'; suspect: string; question: string }
  | { type: 'present'; suspect: string; evidence: string }
  | { type: 'link'; a: string; b: string }
  | { type: 'pin'; evidence: string; pinned: boolean }
  | { type: 'note'; evidence: string; text: string }
  | { type: 'seen' }
  | { type: 'timeline'; order: string[] }
  | { type: 'theory'; theory: TheoryDraft }
  | { type: 'hint' }
  | { type: 'puzzle'; answer: string }
  | { type: 'bulletin' }
  | { type: 'submit' }
  | { type: 'replayCase' };

export type Feedback = {
  tone: 'good' | 'info' | 'miss';
  text: string;
  newEvidence: string[];
};

export type ActionResponse = { view: CaseView; feedback: Feedback | null };

export type Achievement = {
  id: string;
  title: string;
  description: string;
  earned: boolean;
};

export type Profile = {
  username: string;
  snoovatar: string | null;
  xp: number;
  rank: string;
  rankIndex: number;
  nextRank: { name: string; at: number } | null;
  rankFloor: number;
  streak: number;
  bestStreak: number;
  solved: number;
  closed: number;
  achievements: Achievement[];
  history: {
    caseId: string;
    title: string;
    number: number;
    score: number;
    solved: boolean;
    date: string;
  }[];
};

export type ArchiveEntry = {
  card: CaseCard;
  status: 'new' | 'open' | 'closed';
  score: number | null;
  isToday: boolean;
  releasedOn: string | null;
};

export type Leader = {
  rank: number;
  username: string;
  score: number;
  you: boolean;
};

export type Home = {
  signedIn: boolean;
  moderator: boolean;
  today: { date: string; card: CaseCard; rerun: boolean };
  /** Case this post was created for. */
  postCase: CaseCard;
  postIsToday: boolean;
  postStatus: 'new' | 'open' | 'closed';
  postProgress: { found: number; total: number };
  nextReleaseAt: number;
  streak: number;
  rank: string;
  solved: number;
  detectives: number;
  permalink: string | null;
  /** Subreddit this post lives in, when Reddit says. */
  subreddit: string | null;
};

export type QuickCase = {
  id: string;
  kind: 'contradiction' | 'timestamp' | 'misplaced' | 'cipher' | 'order';
  title: string;
  prompt: string;
  lines: string[];
  options: Option[];
  solved: boolean;
  today: boolean;
};

export type QuickAnswer = {
  correct: boolean;
  explanation: string | null;
  xpGained: number;
};

export type Weekly = {
  arc: number;
  arcs: { arc: number; title: string }[];
  title: string;
  intro: string;
  fragments: {
    caseNumber: number;
    caseTitle: string;
    numeral: string;
    text: string;
  }[];
  totalFragments: number;
  question: string;
  options: Option[];
  solved: boolean;
  epilogue: string[] | null;
};

export type ApiError = { error: string; code: string };

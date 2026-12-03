import type { CaseAction, CaseView, Feedback } from '../../shared/api';

export type Tab =
  'scene' | 'people' | 'files' | 'board' | 'timeline' | 'theory';

export type CaseProps = {
  view: CaseView;
  busy: boolean;
  send: (action: CaseAction) => Promise<Feedback | null | undefined>;
  go: (tab: Tab) => void;
};

import type { CaseDef } from '../../engine/schema';
import { vanishingDiamond } from './c001';
import { missingPassenger } from './c002';
import { birthdayCake } from './c003';
import { signalNowhere } from './c004';
import { backwardsClock } from './c005';
import { silentOrchestra } from './c006';
import { letterTomorrow } from './c007';

export const CASES: readonly CaseDef[] = [
  vanishingDiamond,
  missingPassenger,
  birthdayCake,
  signalNowhere,
  backwardsClock,
  silentOrchestra,
  letterTomorrow,
];

export const getCase = (id: string): CaseDef | undefined =>
  CASES.find((c) => c.id === id);

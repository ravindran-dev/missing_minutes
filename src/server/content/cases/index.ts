import type { CaseDef } from '../../engine/schema';
import { vanishingDiamond } from './c001';
import { missingPassenger } from './c002';
import { birthdayCake } from './c003';
import { signalNowhere } from './c004';
import { backwardsClock } from './c005';
import { silentOrchestra } from './c006';
import { letterTomorrow } from './c007';
import { lighthouse } from './c008';
import { chessCafe } from './c009';
import { orchidFog } from './c010';
import { emptyLift } from './c011';
import { midnightVisitor } from './c012';
import { silentBid } from './c013';
import { casserole } from './c014';

export const CASES: readonly CaseDef[] = [
  vanishingDiamond,
  missingPassenger,
  birthdayCake,
  signalNowhere,
  backwardsClock,
  silentOrchestra,
  letterTomorrow,
  lighthouse,
  chessCafe,
  orchidFog,
  emptyLift,
  midnightVisitor,
  silentBid,
  casserole,
];

export const getCase = (id: string): CaseDef | undefined =>
  CASES.find((c) => c.id === id);

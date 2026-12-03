import type { CaseDef } from '../../engine/schema';

export const emptyLift: CaseDef = {
  id: 'lift-that-arrived-empty',
  number: 11,
  title: 'The Lift That Arrived Empty',
  theme: 'Tower block puzzle',
  difficulty: 2,
  teaser:
    'Old Mr. Quist rode the lift up at 23:40. The doors opened on twelve to nobody.',
  synopsis:
    'The concierge watched Mr. Quist step into the lobby lift. His neighbour on the twelfth floor was waiting for him. Sixty seconds later the doors opened on an empty car.',
  clock: '23:40',
  art: 'lift',
  sceneNote: 'The lift car, held open on twelve.',
  hotspots: [
    {
      id: 'panel',
      label: 'The button panel',
      x: 200,
      y: 150,
      look: 'Only twelve was pressed from inside.',
      grants: ['inside'],
    },
    {
      id: 'ctrl',
      label: 'The lift controller',
      x: 55,
      y: 90,
      look: 'A cupboard with an event printer.',
      grants: ['events'],
    },
    {
      id: 'floor',
      label: 'The car floor',
      x: 200,
      y: 245,
      look: 'A curl of gold ribbon.',
      grants: ['ribbon'],
    },
    {
      id: 'six',
      label: 'The sixth floor landing',
      x: 70,
      y: 220,
      look: 'A parcel-shaped dent in a doormat outside flat 6C.',
      grants: ['mat'],
    },
    {
      id: 'diary',
      label: 'The concierge diary',
      x: 330,
      y: 90,
      look: 'Birthdays are noted in the margins.',
      grants: ['birthday'],
    },
    {
      id: 'bell',
      label: 'A video doorbell',
      x: 340,
      y: 225,
      look: 'Flat 6B records sound on the landing.',
      grants: ['sound'],
    },
    {
      id: 'lobby',
      label: 'The lobby camera',
      x: 130,
      y: 80,
      look: 'It shows him stepping in.',
      grants: ['bag'],
    },
  ],
  evidence: [
    {
      id: 'inside',
      title: 'One button inside',
      kind: 'object',
      source: 'The button panel',
      description: 'Only 12 was lit from inside the car.',
    },
    {
      id: 'events',
      title: 'Lift event print',
      kind: 'log',
      source: 'The controller cupboard',
      time: '23:40',
      description:
        '"Doors closed lobby. Hall call 6. Stop 6, doors open. Doors close. Travel. Arrive 12." The call from six came while the car was still below it.',
    },
    {
      id: 'ribbon',
      title: 'Gold ribbon',
      kind: 'object',
      source: 'The car floor',
      description:
        'A curl of gift ribbon, not there when the car was swept at 23:00.',
    },
    {
      id: 'mat',
      title: 'A mark on the mat',
      kind: 'photo',
      source: 'Sixth floor, 6C',
      description: 'The square dent of something heavy set down outside 6C.',
      suspects: ['chaudhry'],
    },
    {
      id: 'birthday',
      title: 'A date in the margin',
      kind: 'document',
      source: 'The concierge diary',
      description: '"6C, Mrs. Chaudhry, 80 tomorrow."',
      suspects: ['chaudhry'],
    },
    {
      id: 'sound',
      title: 'Doorbell audio',
      kind: 'audio',
      source: 'Flat 6B doorbell',
      description:
        'Lift doors open. Slow steps and the rustle of paper going away down the landing. The lift doors close behind. Later a soft heavy thud, far along, and a lift motor still humming upward.',
    },
    {
      id: 'bag',
      title: 'A bulky carrier bag',
      kind: 'photo',
      source: 'The lobby camera',
      description: 'He carries a square, heavy bag with ribbon showing.',
    },
    {
      id: 'rode',
      title: '"He never got out"',
      kind: 'testimony',
      source: 'Ines Duarte',
      description:
        '"That lift goes where it is told. He pressed twelve. He cannot have got out before."',
      suspects: ['ines'],
    },
    {
      id: 'waiting',
      title: 'The wait on twelve',
      kind: 'testimony',
      source: 'Bram Oyelaran',
      description:
        '"I heard the motor, then the doors. Empty. Not so much as a hat."',
      suspects: ['bram'],
    },
    {
      id: 'card',
      title: 'A half-written card',
      kind: 'note',
      source: 'The ribbon cipher',
      description:
        '"To my neighbour below, from the one who hears your radio."',
      bonus: true,
    },
    {
      id: 'stairs',
      title: 'Stair sensor',
      kind: 'audio',
      source: 'Evidence bulletin',
      description:
        '"Stair light between six and twelve tripped a minute after the lift arrived."',
      bonus: true,
    },
  ],
  suspects: [
    {
      id: 'ines',
      name: 'Ines Duarte',
      role: 'Night concierge',
      personality: 'Certain about machines.',
      portrait: {
        skin: '#c18a66',
        hair: '#241915',
        hairStyle: 'bun',
        coat: '#39434f',
        accessory: 'glasses',
      },
      statement: 'I watched the doors shut on him.',
      alibi: 'At the lobby desk.',
      questions: [
        {
          id: 'how',
          text: 'Could he have left before twelve?',
          answer:
            'That lift goes where it is told. He pressed twelve. He cannot have got out before.',
          grants: ['rode'],
        },
      ],
      challenges: [
        {
          evidence: 'events',
          response:
            'A hall call. From six. I did not think of the button on the other side.',
        },
      ],
      deflect: ['Not on my desk.', 'I only watch doors.'],
    },
    {
      id: 'bram',
      name: 'Bram Oyelaran',
      role: 'Neighbour on twelve',
      personality: 'Worried, in slippers.',
      portrait: {
        skin: '#6f4731',
        hair: '#bdb7ac',
        hairStyle: 'crop',
        coat: '#6c5a3e',
      },
      statement: 'We play cards at midnight on Mondays.',
      alibi: 'Waiting at the lift on twelve.',
      questions: [
        {
          id: 'saw',
          text: 'What did you hear?',
          answer:
            'I heard the motor, then the doors. Empty. Not so much as a hat.',
          grants: ['waiting'],
        },
      ],
      challenges: [
        { evidence: 'bag', response: 'He told me not to ask about the bag.' },
      ],
      deflect: ["Couldn't say.", 'He is eighty-three, hurry.'],
    },
    {
      id: 'chaudhry',
      name: 'Mrs. Chaudhry',
      role: 'Flat 6C',
      personality: 'Sharp-eared, sleepy.',
      portrait: {
        skin: '#a87050',
        hair: '#d9d4cb',
        hairStyle: 'long',
        coat: '#7d4a6b',
        accessory: 'earrings',
      },
      statement: 'I was asleep until the thud.',
      alibi: 'In bed.',
      questions: [
        {
          id: 'call',
          text: 'Did you call the lift?',
          answer:
            'Me? At this hour? My grandson pressed it on his way out and then took the stairs, the impatient thing.',
        },
        {
          id: 'thud',
          text: 'What woke you?',
          answer: 'Something put down very gently by someone who cannot bend.',
          requires: { evidence: ['mat'] },
        },
      ],
      challenges: [
        { evidence: 'birthday', response: 'Eighty. Do not tell the building.' },
      ],
      deflect: ['I was asleep.', 'Come back after my birthday.'],
    },
    {
      id: 'oz',
      name: 'Oz Kerr',
      role: 'Lift technician',
      personality: 'Tired of ghost stories.',
      portrait: {
        skin: '#e3b295',
        hair: '#a3471f',
        hairStyle: 'cap',
        coat: '#b8762c',
      },
      statement: 'Empty lifts are the normal kind.',
      alibi: 'On call, at home.',
      questions: [
        {
          id: 'stop',
          text: 'Would it stop for a button on another floor?',
          answer:
            'Any hall call on the way gets served. Then the doors open whether anyone is there or not.',
        },
      ],
      challenges: [
        {
          evidence: 'inside',
          response: 'Inside buttons are only half the story.',
        },
      ],
      deflect: ['Not mechanical.', 'Not my shaft.'],
    },
  ],
  links: [
    {
      a: 'rode',
      b: 'events',
      kind: 'contradicts',
      insight:
        'He could not get out before twelve, says Ines. The lift opened on six, called from the landing.',
    },
    {
      a: 'bag',
      b: 'ribbon',
      kind: 'connects',
      insight: 'The ribbon in the car came off the parcel he carried in.',
    },
    {
      a: 'mat',
      b: 'birthday',
      kind: 'connects',
      insight:
        'Something heavy was left at 6C on the eve of an eightieth birthday.',
    },
    {
      a: 'sound',
      b: 'events',
      kind: 'supports',
      insight: 'Steps left the car on six before the doors shut behind them.',
      proves: ['out', 'shut'],
    },
    {
      a: 'bag',
      b: 'mat',
      kind: 'supports',
      insight: 'The square bag and the square dent are a pair.',
    },
  ],
  events: [
    {
      id: 'in',
      second: 0,
      text: 'The lobby doors close on one passenger.',
      truth: 'Mr. Quist starts up with a present.',
      refs: ['bag', 'events'],
      x: 130,
      y: 80,
    },
    {
      id: 'call',
      second: 8,
      text: 'Somebody calls the lift from six.',
      truth: 'A grandson presses the button and gives up.',
      refs: ['events'],
      x: 55,
      y: 90,
    },
    {
      id: 'open',
      second: 20,
      text: 'The doors open on six.',
      truth: 'An opportunity Mr. Quist did not plan.',
      refs: ['events', 'sound'],
      x: 70,
      y: 220,
    },
    {
      id: 'out',
      second: 26,
      text: 'Slow steps and rustling paper move away.',
      truth: 'He decides to deliver it now.',
      refs: ['sound', 'ribbon'],
      x: 200,
      y: 245,
    },
    {
      id: 'shut',
      second: 34,
      text: 'The doors close with nobody in the car.',
      truth: 'The lift does not wait for the slow.',
      refs: ['sound', 'events'],
      x: 200,
      y: 150,
    },
    {
      id: 'set',
      second: 46,
      text: 'Something heavy is set down far along the landing.',
      truth: 'The present reaches 6C.',
      refs: ['sound', 'mat'],
      x: 70,
      y: 220,
    },
    {
      id: 'top',
      second: 60,
      text: 'The empty car opens on twelve.',
      truth: 'Bram meets nobody.',
      refs: ['waiting', 'events'],
      x: 200,
      y: 60,
    },
  ],
  order: [
    { before: 'in', after: 'call', clue: 'events' },
    { before: 'call', after: 'open', clue: 'events' },
    { before: 'open', after: 'out', clue: 'sound' },
    { before: 'out', after: 'shut', clue: 'sound' },
    { before: 'shut', after: 'set', clue: 'sound' },
    { before: 'set', after: 'top', clue: 'sound' },
  ],
  conclusions: [
    {
      id: 'six',
      text: 'Mr. Quist stepped out on six when a stray hall call opened the doors.',
      correct: true,
    },
    {
      id: 'roof',
      text: 'He climbed out through the roof hatch.',
      ending:
        'Oz shows you the hatch, painted shut since 1998. Mr. Quist cannot manage a kerb.',
    },
    {
      id: 'never',
      text: 'He never boarded; the concierge saw someone else.',
      ending: 'The camera shows his own unmistakable cardigan stepping in.',
    },
    {
      id: 'taken',
      text: 'Somebody on six pulled him from the car.',
      ending:
        "Police wake the whole landing. The only thing taken was Mrs. Chaudhry's sleep.",
    },
  ],
  motives: [
    {
      id: 'gift',
      text: "To leave a birthday present on a neighbour's doorstep unseen.",
      correct: true,
    },
    { id: 'lost', text: 'He forgot which floor he lived on.' },
    { id: 'avoid', text: 'To dodge a card debt on twelve.' },
    { id: 'row', text: 'To complain to a noisy neighbour.' },
  ],
  proof: [
    { label: 'The car stopped on the way', anyOf: ['events'] },
    { label: 'What he was carrying', anyOf: ['bag', 'ribbon'] },
    { label: 'Why six', anyOf: ['birthday', 'mat'] },
  ],
  hints: [
    'A lift can be told what to do from outside as well as inside.',
    'What was he carrying when he got in?',
    'Check who has a birthday, and which floor.',
  ],
  explanation: [
    'Mr. Quist was riding home with a present for Mrs. Chaudhry, who turns eighty tomorrow.',
    'A call from six, pressed and abandoned, opened the doors on her floor. He took the chance.',
    'The doors shut behind him and the car went on to twelve without him. He took the stairs, slowly.',
  ],
  solvedEnding: {
    title: 'Dealt in at last',
    text: 'He reaches twelve twenty minutes later, short of breath, and insists on dealing.',
  },
  puzzle: {
    title: 'Letters on the ribbon',
    prompt: 'Printed backwards along the ribbon: YADHTRIB',
    answers: ['BIRTHDAY'],
    grants: 'card',
  },
  drop: {
    title: 'Recovered log: stair lights',
    body: 'Another sensor in the building was awake.',
    grants: 'stairs',
  },
  weekly: {
    numeral: 'V',
    text: 'Dropped in the lift track: V · D. "A man took eighty seconds to be kind. Count them all."',
  },
};

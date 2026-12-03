import type { QuickCase } from '../../shared/api';

export type QuickDef = {
  id: string;
  kind: QuickCase['kind'];
  title: string;
  prompt: string;
  lines: string[];
  /** For 'order' puzzles the answer is the option ids joined with commas. */
  options: { id: string; text: string }[];
  answer: string;
  explanation: string;
};

const opts = (...texts: string[]) =>
  texts.map((text, i) => ({ id: 'abcd'[i]!, text }));

export const QUICK: readonly QuickDef[] = [
  {
    id: 'q-umbrella',
    kind: 'contradiction',
    title: 'The dry umbrella',
    prompt: 'One of these statements cannot be true.',
    lines: [
      'It rained without pause from noon.',
      'Mr. Dell walked here at 3 PM.',
      'His umbrella, which he used all the way, is bone dry and tightly furled.',
    ],
    options: opts(
      'It rained without pause',
      'He walked here at 3 PM',
      'The umbrella he used is bone dry'
    ),
    answer: 'c',
    explanation: 'An umbrella used through unbroken rain cannot be bone dry.',
  },
  {
    id: 'q-candle',
    kind: 'timestamp',
    title: 'The patient candle',
    prompt:
      'A new 4-hour candle was lit at 6 PM and never relit. Which entry is wrong?',
    lines: [
      '18:00 candle lit',
      '20:00 candle half height',
      '23:30 candle still burning',
      '23:45 room found dark',
    ],
    options: opts('18:00', '20:00', '23:30', '23:45'),
    answer: 'c',
    explanation: 'A four-hour candle lit at six is gone by ten.',
  },
  {
    id: 'q-study',
    kind: 'misplaced',
    title: 'The 1890 study',
    prompt: 'A film set claims to be a study in 1890. What does not belong?',
    lines: [
      'A quill and inkwell',
      'An oil lamp',
      'A ballpoint pen',
      'A pocket watch',
    ],
    options: opts(
      'Quill and inkwell',
      'Oil lamp',
      'Ballpoint pen',
      'Pocket watch'
    ),
    answer: 'c',
    explanation: 'Practical ballpoint pens arrived decades later.',
  },
  {
    id: 'q-shift',
    kind: 'cipher',
    title: "The gardener's note",
    prompt: 'Every letter has been pushed one step forward: VOEFS UIF SPTF',
    lines: [],
    options: opts(
      'Under the rose',
      'Under the shed',
      'Water the rose',
      'Under the rope'
    ),
    answer: 'a',
    explanation: 'Step each letter back one: UNDER THE ROSE.',
  },
  {
    id: 'q-toast',
    kind: 'order',
    title: 'Breakfast interrupted',
    prompt: 'Put the three moments in order.',
    lines: [
      'The smoke alarm sounded.',
      'Bread went into the toaster.',
      'A window was thrown open to clear the air.',
    ],
    options: opts('Alarm sounds', 'Bread goes in', 'Window opens'),
    answer: 'b,a,c',
    explanation: 'Bread, then smoke, then fresh air.',
  },
  {
    id: 'q-snow',
    kind: 'contradiction',
    title: 'Footprints',
    prompt: 'Snow stopped at 9 PM. Find the impossible claim.',
    lines: [
      '"I left at 10 PM through the front door."',
      '"I arrived at 8 PM."',
      'The snow before the front door has not a single mark.',
    ],
    options: opts(
      'Left at 10 by the front',
      'Arrived at 8',
      'Snow is unmarked'
    ),
    answer: 'a',
    explanation: 'Leaving after the snowfall would have left prints.',
  },
  {
    id: 'q-train',
    kind: 'timestamp',
    title: 'The commuter',
    prompt:
      'The journey takes 40 minutes with no faster route. Which stamp is wrong?',
    lines: [
      '08:00 taps in at Elm',
      '08:15 signs in at the office across town',
      '12:30 buys lunch near the office',
      '17:00 taps out',
    ],
    options: opts('08:00', '08:15', '12:30', '17:00'),
    answer: 'b',
    explanation: 'Fifteen minutes cannot cover a forty minute journey.',
  },
  {
    id: 'q-lab',
    kind: 'misplaced',
    title: 'The sealed greenhouse',
    prompt:
      'A desert greenhouse, untended and dry for a month. What was added recently?',
    lines: [
      'A cracked clay pot',
      'A shrivelled succulent',
      'A fresh cut tulip, still crisp',
      'Dust on the shears',
    ],
    options: opts('Clay pot', 'Succulent', 'Crisp tulip', 'Dusty shears'),
    answer: 'c',
    explanation: 'A cut tulip would not stay crisp for a dry month.',
  },
  {
    id: 'q-mirror',
    kind: 'cipher',
    title: 'Mirror ticket',
    prompt: 'A ticket reflected in a window reads: ETAL TOOHS',
    lines: [],
    options: opts('Late shoot', 'Shoot late', 'Last tooth', 'Salt shoot'),
    answer: 'a',
    explanation: 'Read it from right to left.',
  },
  {
    id: 'q-letter',
    kind: 'order',
    title: 'The posted letter',
    prompt: 'Order the three moments.',
    lines: [
      'The envelope was sealed.',
      'The ink was blotted dry.',
      'A stamp was cancelled at the sorting office.',
    ],
    options: opts('Sealed', 'Blotted', 'Cancelled'),
    answer: 'b,a,c',
    explanation: 'Dry the ink, seal it, then post it.',
  },
  {
    id: 'q-twins',
    kind: 'contradiction',
    title: 'The only child',
    prompt: 'Which statement breaks the others?',
    lines: [
      '"I am an only child."',
      '"My niece is my brother\'s daughter."',
      '"I babysit on Fridays."',
    ],
    options: opts('Only child', "Brother's daughter", 'Babysits Fridays'),
    answer: 'a',
    explanation: 'A brother makes you not an only child.',
  },
  {
    id: 'q-ice',
    kind: 'timestamp',
    title: 'The cold alibi',
    prompt: 'A glass of ice water sat in a warm room. Which note is doubtful?',
    lines: [
      '14:00 poured, full of ice',
      '14:05 glass beading with moisture',
      '19:00 "ice still in solid cubes, untouched"',
      '19:05 glass collected',
    ],
    options: opts('14:00', '14:05', '19:00', '19:05'),
    answer: 'c',
    explanation: 'Five hours in a warm room leaves no solid cubes.',
  },
  {
    id: 'q-moon',
    kind: 'contradiction',
    title: 'The bright night',
    prompt: 'Astronomers confirm there was a new moon. Who is mistaken?',
    lines: [
      '"I used a torch to find my keys."',
      '"The full moon lit his face clearly."',
      '"Streetlights were on."',
    ],
    options: opts('Used a torch', 'Full moon lit his face', 'Streetlights on'),
    answer: 'b',
    explanation: 'A new moon gives no moonlight.',
  },
  {
    id: 'q-paint',
    kind: 'order',
    title: 'Wet paint',
    prompt: 'Order the three moments.',
    lines: [
      'A blue handprint appeared on the door.',
      'The bench was painted blue.',
      'Someone sat down heavily and pushed themselves up.',
    ],
    options: opts('Handprint', 'Bench painted', 'Someone sits'),
    answer: 'b,c,a',
    explanation: 'Paint, sit, then touch the door.',
  },
];

const DAY = 86_400_000;

export const quickForDay = (date: string): string[] => {
  const n = Math.floor(Date.parse(`${date}T00:00:00Z`) / DAY);
  return [0, 1, 2].map((i) => QUICK[(n * 3 + i) % QUICK.length]!.id);
};

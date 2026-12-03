import type { CaseDef } from '../../engine/schema';

export const lighthouse: CaseDef = {
  id: 'lighthouse-blinked-twice',
  number: 8,
  title: 'The Lighthouse That Blinked Twice',
  theme: 'Coastal mystery',
  difficulty: 2,
  teaser:
    'The Cray Point beam went dark for most of a minute, then came back stuttering.',
  synopsis:
    'At 01:12 the automatic lamp at Cray Point stopped turning out its light. A trawler skipper radioed in alarm. Before the minute was over the beam returned with two quick flashes nobody recognised.',
  clock: '01:12',
  art: 'lighthouse',
  sceneNote: 'The lamp room of Cray Point, salt on every pane.',
  hotspots: [
    {
      id: 'sensor',
      label: 'The light sensor',
      x: 200,
      y: 150,
      look: 'A thumb-sized eye beside the lamp that tells the controller whether it is day or night.',
      grants: ['aim'],
    },
    {
      id: 'panel',
      label: 'The controller panel',
      x: 55,
      y: 90,
      look: "A small screen still holding the night's entries.",
      grants: ['log'],
    },
    {
      id: 'manual',
      label: 'The lamp manual',
      x: 70,
      y: 220,
      look: 'Swollen with damp, one page flagged.',
      grants: ['manual'],
    },
    {
      id: 'glass',
      label: 'The gallery glass',
      x: 330,
      y: 90,
      look: 'Outside, clinging to the pane, is the largest moth you have ever seen.',
      grants: ['moth'],
    },
    {
      id: 'mic',
      label: 'The weather microphone',
      x: 340,
      y: 225,
      look: 'It records a minute whenever the wind gauge jumps.',
      grants: ['buzz'],
    },
    {
      id: 'radio',
      label: 'The radio log',
      x: 200,
      y: 245,
      look: 'Pencil entries in a tired hand.',
      grants: ['call'],
    },
    {
      id: 'rail',
      label: 'The gallery rail',
      x: 130,
      y: 80,
      look: 'A fresh white scuff, and a snapped sliver of orange plastic.',
      grants: ['blade'],
    },
  ],
  evidence: [
    {
      id: 'aim',
      title: 'A sensor that trusts any glare',
      kind: 'object',
      source: 'The light sensor',
      description:
        'It faces the gallery rail. Any strong light close by would look to it exactly like sunrise.',
    },
    {
      id: 'log',
      title: 'Controller entries',
      kind: 'log',
      source: 'The controller panel',
      time: '01:12:08 – 01:12:49',
      description:
        '"01:12:08 DAYLIGHT detected." "01:12:11 Lamp off." "01:12:49 Restart self-test."',
    },
    {
      id: 'manual',
      title: 'Manual, page 12',
      kind: 'document',
      source: 'The lamp manual',
      description:
        '"Lamp off follows a daylight reading by three seconds. When darkness is read again, the lamp restarts with TWO test flashes, then resumes its normal rhythm."',
    },
    {
      id: 'moth',
      title: 'A rare visitor',
      kind: 'photo',
      source: 'The gallery glass',
      description: "A death's-head hawk moth, far from where it ought to be.",
      suspects: ['jory'],
    },
    {
      id: 'buzz',
      title: 'The wind recording',
      kind: 'audio',
      source: 'The weather microphone',
      description:
        'A thin electric buzz climbs past the gallery and holds there. A voice on the radio. Boots on iron stairs. The buzz sinks away while the boots are still climbing.',
    },
    {
      id: 'call',
      title: 'Radio entry',
      kind: 'log',
      source: 'The radio log',
      time: '01:12',
      description:
        '"Ada, trawler Kittiwake: Cray, where is your light?" Logged while the lamp was out.',
      suspects: ['ada'],
    },
    {
      id: 'blade',
      title: 'A sliver of propeller',
      kind: 'object',
      source: 'The gallery rail',
      description: 'Orange plastic, the tip of a small drone propeller.',
      suspects: ['jory'],
    },
    {
      id: 'stairs',
      title: 'The keeper on the stairs',
      kind: 'testimony',
      source: 'Morwen Tregear',
      description:
        '"Ada\'s shouting woke me and only then did I start up. There was a whine outside as I set foot on the stairs. It had gone before I reached the top. Next came two little flashes."',
      suspects: ['morwen'],
    },
    {
      id: 'asleep',
      title: '"Grounded all night"',
      kind: 'testimony',
      source: 'Jory Tregear',
      description: '"My drone never left its box. I was in bed by eleven."',
      suspects: ['jory'],
    },
    {
      id: 'drone',
      title: 'A drone with a floodlamp',
      kind: 'object',
      source: 'Jory Tregear',
      description:
        'One orange propeller is short at the tip. A powerful photo lamp is taped underneath.',
      suspects: ['jory'],
    },
    {
      id: 'club',
      title: 'Moth club flyer',
      kind: 'document',
      source: 'Torn envelope cipher',
      description:
        '"First photograph of a death\'s-head at Cray earns a place on the county record."',
      bonus: true,
      suspects: ['jory'],
    },
    {
      id: 'coast',
      title: 'Coastguard note',
      kind: 'audio',
      source: 'Evidence bulletin',
      description:
        '"Skipper reports a second small light beside yours just before it failed."',
      bonus: true,
    },
  ],
  suspects: [
    {
      id: 'morwen',
      name: 'Morwen Tregear',
      role: 'Retired keeper',
      personality: 'Salt-dry, proud of ninety clean years of light.',
      portrait: {
        skin: '#e0b79b',
        hair: '#d7d3cb',
        hairStyle: 'bun',
        coat: '#2f4550',
        accessory: 'scarf',
      },
      statement: 'That lamp has not blinked wrong in my lifetime.',
      alibi: 'Asleep in the cottage below.',
      questions: [
        {
          id: 'night',
          text: 'What did you do when it failed?',
          answer:
            "Ada's shouting woke me and only then did I start up. There was a whine outside as I set foot on the stairs. It had gone before I reached the top. Next came two little flashes.",
          grants: ['stairs'],
        },
        {
          id: 'twice',
          text: 'Is a double flash normal?',
          answer: 'It is no signal of ours. Read page twelve.',
        },
      ],
      challenges: [
        {
          evidence: 'blade',
          response: 'Orange. I know a boy with orange on his contraption.',
        },
      ],
      deflect: ['Not my tide.', 'Ask me about the lamp.'],
    },
    {
      id: 'jory',
      name: 'Jory Tregear',
      role: 'Her grandson',
      personality: 'Restless, kind, terrible at lying.',
      portrait: {
        skin: '#d9a888',
        hair: '#5a3a28',
        hairStyle: 'curls',
        coat: '#566b58',
      },
      statement: 'I only just got up.',
      alibi: 'In bed.',
      questions: [
        {
          id: 'drone',
          text: 'Did you fly tonight?',
          answer: 'My drone never left its box. I was in bed by eleven.',
          grants: ['asleep'],
        },
        {
          id: 'show',
          text: 'May I see the drone?',
          answer: "(A long sigh.) Fine. Mind the lamp, it's only taped.",
          grants: ['drone'],
          requires: { evidence: ['blade'] },
        },
      ],
      challenges: [
        {
          evidence: 'moth',
          response:
            "Isn't she incredible? I mean. Probably. If someone had seen her.",
        },
        {
          evidence: 'drone',
          response: 'I was thirty seconds from the best picture of my life.',
        },
      ],
      deflect: ['Dunno.', 'Can I go?'],
    },
    {
      id: 'ada',
      name: 'Ada Roskilly',
      role: 'Skipper of the Kittiwake',
      personality: 'Blunt, still cold from the deck.',
      portrait: {
        skin: '#b57d5c',
        hair: '#201815',
        hairStyle: 'cap',
        coat: '#b88a2c',
      },
      statement: 'I was steering by that light.',
      alibi: 'At the wheel, a mile out.',
      questions: [
        {
          id: 'saw',
          text: 'What did you see from the water?',
          answer:
            'The beam stopped. I got on the radio sharpish. Later it winked twice and carried on.',
        },
      ],
      challenges: [
        {
          evidence: 'log',
          response: "So it thought it was morning. At one o'clock.",
        },
      ],
      deflect: ["Wouldn't know from a boat.", 'Tide waits for no questions.'],
    },
    {
      id: 'bligh',
      name: 'Sam Bligh',
      role: 'Maintenance engineer',
      personality: 'Defensive about his last visit.',
      portrait: {
        skin: '#8a5c42',
        hair: '#1a1311',
        hairStyle: 'bald',
        coat: '#55524a',
        accessory: 'glasses',
      },
      statement: 'I serviced it Monday. It was perfect.',
      alibi: 'Home, twenty miles inland.',
      questions: [
        {
          id: 'fault',
          text: 'Could the controller have failed?',
          answer:
            "It logged a reason. Failures don't usually explain themselves.",
        },
      ],
      challenges: [
        {
          evidence: 'aim',
          response:
            'The mounting is by the book. The book did not expect visitors.',
        },
      ],
      deflect: ['Not on my job sheet.', "I'd have to bill for that."],
    },
  ],
  links: [
    {
      a: 'asleep',
      b: 'drone',
      kind: 'contradicts',
      insight:
        'Grounded all night, yet the propeller is freshly broken and the floodlamp is still taped on.',
    },
    {
      a: 'blade',
      b: 'drone',
      kind: 'connects',
      insight: 'The sliver on the rail fits the short propeller.',
    },
    {
      a: 'aim',
      b: 'log',
      kind: 'supports',
      insight:
        'A glare beside the rail would read as daylight, and daylight switches the lamp off.',
      proves: ['glare', 'dark'],
    },
    {
      a: 'buzz',
      b: 'stairs',
      kind: 'supports',
      insight:
        'The whine was still there as the keeper began to climb, and gone before the top.',
      proves: ['climb', 'fade'],
    },
    {
      a: 'manual',
      b: 'log',
      kind: 'connects',
      insight: 'Two flashes are only the restart test: darkness had returned.',
      proves: ['fade', 'twice'],
    },
  ],
  events: [
    {
      id: 'rise',
      second: 0,
      text: 'A thin buzz climbs past the gallery.',
      truth: 'Jory flies his drone up to the moth.',
      refs: ['buzz'],
      x: 330,
      y: 90,
    },
    {
      id: 'glare',
      second: 8,
      text: 'The controller reads daylight.',
      truth: 'The photo lamp shines straight into the sensor.',
      refs: ['log'],
      x: 200,
      y: 150,
    },
    {
      id: 'dark',
      second: 11,
      text: 'The great lamp goes out.',
      truth: 'Three seconds later the controller bids the night good morning.',
      refs: ['log', 'manual'],
      x: 200,
      y: 110,
    },
    {
      id: 'hail',
      second: 19,
      text: 'A skipper calls to ask where the light is.',
      truth: 'Ada is on the radio at once.',
      refs: ['call'],
      x: 200,
      y: 245,
    },
    {
      id: 'climb',
      second: 30,
      text: 'Boots start up the iron stairs.',
      truth: 'Morwen is awake and not pleased.',
      refs: ['stairs', 'buzz'],
      x: 70,
      y: 220,
    },
    {
      id: 'fade',
      second: 42,
      text: 'The buzz sinks away.',
      truth: 'Jory hears boots and brings it down, clipping the rail.',
      refs: ['buzz', 'blade'],
      x: 130,
      y: 80,
    },
    {
      id: 'twice',
      second: 49,
      text: 'Two quick test flashes.',
      truth: 'The sensor sees night again.',
      refs: ['log', 'manual'],
      x: 200,
      y: 150,
    },
    {
      id: 'steady',
      second: 60,
      text: 'The beam resumes its old rhythm.',
      truth: 'Cray Point is itself again.',
      refs: ['manual'],
      x: 200,
      y: 80,
    },
  ],
  order: [
    { before: 'rise', after: 'glare', clue: 'buzz' },
    { before: 'glare', after: 'dark', clue: 'manual' },
    { before: 'dark', after: 'hail', clue: 'call' },
    { before: 'hail', after: 'climb', clue: 'stairs' },
    { before: 'climb', after: 'fade', clue: 'buzz' },
    { before: 'fade', after: 'twice', clue: 'stairs' },
    { before: 'twice', after: 'steady', clue: 'manual' },
  ],
  conclusions: [
    {
      id: 'drone',
      text: "Jory's drone floodlamp fooled the sensor into reading daylight.",
      correct: true,
    },
    {
      id: 'fault',
      text: 'The engineer left a fault in the controller on Monday.',
      ending:
        'Bligh replaces a perfectly good controller and sends an invoice. The log had told you why all along.',
    },
    {
      id: 'wreck',
      text: 'Someone darkened the light on purpose to endanger the Kittiwake.',
      ending:
        'You accuse half the harbour of wrecking. Nobody will sell you a pasty for a month.',
    },
    {
      id: 'moth',
      text: 'The giant moth itself covered the sensor.',
      ending:
        'Covering the sensor would only make it darker, which is what the lamp likes best. The moth is cleared.',
    },
  ],
  motives: [
    {
      id: 'photo',
      text: 'To photograph a rare moth, without thinking about the sensor.',
      correct: true,
    },
    { id: 'prank', text: 'To frighten his grandmother as a joke.' },
    { id: 'harm', text: 'To put a boat on the rocks for salvage.' },
    { id: 'blame', text: 'To get the engineer dismissed.' },
  ],
  proof: [
    { label: 'Why the lamp went out', anyOf: ['log', 'aim'] },
    { label: 'What was outside', anyOf: ['blade', 'drone', 'buzz'] },
    { label: 'Why it was there', anyOf: ['moth'] },
  ],
  hints: [
    'The controller did not fail. It made a decision. Find out what it believed.',
    'Something was flying outside. Check the rail.',
    'Who would take a bright light up to a gallery at one in the morning, and what was sitting on the glass?',
  ],
  explanation: [
    "A death's-head hawk moth settled on the gallery glass, and Jory could not resist.",
    "His drone's photo lamp shone into the day sensor. The controller read sunrise and put the beam out.",
    'Hearing boots on the stairs, he pulled away, clipping the rail. Darkness returned, and the lamp ran its two-flash restart.',
  ],
  solvedEnding: {
    title: 'On the county record',
    text: 'Morwen confiscates the drone until spring. The photograph, she admits, is very good.',
  },
  puzzle: {
    title: 'Torn envelope',
    prompt: "On a scrap in Jory's pocket, written backwards: HTOM",
    answers: ['MOTH'],
    grants: 'club',
  },
  drop: {
    title: 'Witness statement: coastguard',
    body: 'The skipper has remembered a detail.',
    grants: 'coast',
  },
  weekly: {
    numeral: 'IV',
    text: 'Wedged in the lamp room hatch: a new brass token, brighter than the others, IV · D. "Gran missed this one. I did not."',
  },
};

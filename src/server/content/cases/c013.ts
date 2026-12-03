import type { CaseDef } from '../../engine/schema';

export const silentBid: CaseDef = {
  id: 'sold-to-nobody',
  number: 13,
  title: 'Sold to Nobody',
  theme: 'Auction room riddle',
  difficulty: 3,
  teaser: 'The gavel fell, a painting was sold, and not one person saw a bid.',
  synopsis:
    'Lot 41, a small harbour painting, was about to go to a wealthy collector on the telephone. Sixty seconds later the auctioneer brought down the gavel to a bidder nobody in the room noticed.',
  clock: '19:41',
  art: 'auction',
  sceneNote: 'The saleroom at Penrose & Daughters.',
  hotspots: [
    {
      id: 'rostrum',
      label: 'The rostrum',
      x: 200,
      y: 150,
      look: "The auctioneer's book is open at lot 41.",
      grants: ['book'],
    },
    {
      id: 'back',
      label: 'The back row',
      x: 70,
      y: 220,
      look: 'A catalogue, one corner softened from tapping.',
      grants: ['catalogue'],
    },
    {
      id: 'frame',
      label: 'The painting',
      x: 330,
      y: 90,
      look: "On the back of the canvas, a child's handprint and an inscription.",
      grants: ['inscribed'],
    },
    {
      id: 'phone',
      label: 'The telephone desk',
      x: 55,
      y: 90,
      look: "The clerk's line log.",
      grants: ['line'],
    },
    {
      id: 'tape',
      label: 'The sale recording',
      x: 340,
      y: 225,
      look: 'Every sale is taped.',
      grants: ['tape'],
    },
    {
      id: 'form',
      label: 'The registration desk',
      x: 130,
      y: 80,
      look: 'Paddle forms in a wire tray.',
      grants: ['form'],
    },
    {
      id: 'floor',
      label: 'The aisle',
      x: 200,
      y: 245,
      look: 'A hearing loop sign, recently switched off.',
      grants: ['loop'],
    },
  ],
  evidence: [
    {
      id: 'book',
      title: "Auctioneer's margin",
      kind: 'document',
      source: 'The rostrum',
      description:
        '"Lot 41: Paddle 7 bids by catalogue tap. Eyes only. Do not call it out."',
      suspects: ['thorne', 'linnet'],
    },
    {
      id: 'catalogue',
      title: 'A tapped catalogue',
      kind: 'object',
      source: 'The back row',
      description: 'The corner of page 41 is worn soft.',
      suspects: ['linnet'],
    },
    {
      id: 'inscribed',
      title: 'Writing on the canvas',
      kind: 'photo',
      source: 'The painting',
      description: '"For my Wren, aged four, who held the brush." Signed: Dad.',
      suspects: ['linnet'],
    },
    {
      id: 'line',
      title: 'Telephone line log',
      kind: 'log',
      source: 'The telephone desk',
      time: '19:41',
      description:
        'Phone bidder at the limit. "Caller shakes out" is logged before fair warning is given.',
      suspects: ['rui', 'vasquez'],
    },
    {
      id: 'tape',
      title: 'The sale tape',
      kind: 'audio',
      source: 'The sale recording',
      description:
        '"Lot forty-one." A pause. Two soft taps. The clerk: "Phone bids." Two more taps. Clerk: "Phone is out." One last tap. "Fair warning." Gavel. A rising murmur.',
    },
    {
      id: 'form',
      title: 'Paddle 7 registration',
      kind: 'document',
      source: 'The registration desk',
      description: 'W. Linnet. "Deaf: please face me." Paddle declined.',
      suspects: ['linnet'],
    },
    {
      id: 'loop',
      title: 'The loop switched off',
      kind: 'object',
      source: 'The aisle',
      description:
        'The hearing loop was off, so one bidder had to follow faces, not sound.',
    },
    {
      id: 'nobid',
      title: '"The room was silent"',
      kind: 'testimony',
      source: 'Marco Vasquez',
      description:
        '"Nobody in that room bid. I watched every paddle. It is a fix."',
      suspects: ['vasquez'],
    },
    {
      id: 'looked',
      title: 'Where the auctioneer looked',
      kind: 'testimony',
      source: 'Rui Santos',
      description:
        '"Right after announcing the lot, Thorne looked to the back row and stayed there. Then my caller bid."',
      suspects: ['rui'],
    },
    {
      id: 'letter',
      title: 'An old letter',
      kind: 'note',
      source: 'The lot cipher',
      description:
        '"We had to sell it the winter I lost my hearing. I will find it again."',
      bonus: true,
      suspects: ['linnet'],
    },
    {
      id: 'porter',
      title: "A porter's remark",
      kind: 'audio',
      source: 'Evidence bulletin',
      description: '"Lady asked me which way the auctioneer would be facing."',
      bonus: true,
      suspects: ['linnet'],
    },
  ],
  suspects: [
    {
      id: 'thorne',
      name: 'Beatrice Thorne',
      role: 'Auctioneer',
      personality: 'Precise, discreet.',
      portrait: {
        skin: '#e9c4aa',
        hair: '#4c3a30',
        hairStyle: 'bun',
        coat: '#232a33',
        accessory: 'glasses',
      },
      statement: 'The hammer fell to a valid bid.',
      alibi: 'On the rostrum.',
      questions: [
        {
          id: 'who',
          text: 'Who bought lot 41?',
          answer:
            'A registered bidder who asked for discretion, which I honour until shown cause.',
        },
        {
          id: 'signal',
          text: 'Did you agree a private signal?',
          answer: 'You have read my margin. Then you know I did.',
          requires: { evidence: ['book'] },
        },
      ],
      challenges: [
        { evidence: 'form', response: 'Please face her when you speak of it.' },
      ],
      deflect: ['I could not comment.', 'Next lot.'],
    },
    {
      id: 'vasquez',
      name: 'Marco Vasquez',
      role: 'Collector',
      personality: 'Outraged, rich.',
      portrait: {
        skin: '#c6916c',
        hair: '#14100e',
        hairStyle: 'crop',
        coat: '#5a2f35',
        accessory: 'moustache',
      },
      statement: 'That painting was mine.',
      alibi: 'In the front row, on his own phone line.',
      questions: [
        {
          id: 'fix',
          text: 'Why do you call it a fix?',
          answer:
            'Nobody in that room bid. I watched every paddle. It is a fix.',
          grants: ['nobid'],
        },
      ],
      challenges: [
        {
          evidence: 'line',
          response:
            'My man reached my limit. That was my decision, regrettably.',
        },
      ],
      deflect: ['Beneath me.', 'Ask the house.'],
    },
    {
      id: 'rui',
      name: 'Rui Santos',
      role: 'Telephone clerk',
      personality: 'Observant, careful.',
      portrait: {
        skin: '#ad7856',
        hair: '#2d211a',
        hairStyle: 'curls',
        coat: '#3d5048',
        accessory: 'headset',
      },
      statement: 'My caller stopped. Somebody else did not.',
      alibi: 'At the phone desk.',
      questions: [
        {
          id: 'eyes',
          text: 'Where was the auctioneer looking?',
          answer:
            'Right after announcing the lot, Thorne looked to the back row and stayed there. Then my caller bid.',
          grants: ['looked'],
        },
      ],
      challenges: [
        {
          evidence: 'tape',
          response: 'Those taps. I thought it was the radiator.',
        },
      ],
      deflect: ['I had a headset on.', 'Not my line.'],
    },
    {
      id: 'linnet',
      name: 'Wren Linnet',
      role: 'Quiet visitor',
      personality: 'Still, attentive, watches your mouth.',
      portrait: {
        skin: '#efcfba',
        hair: '#b8a78a',
        hairStyle: 'long',
        coat: '#6a7a8a',
        accessory: 'scarf',
      },
      statement: '(She waits until you face her.) It is a lovely painting.',
      alibi: 'Back row.',
      questions: [
        {
          id: 'why',
          text: 'Did you come for this lot?',
          answer: 'I came a long way to look at the back of it.',
        },
      ],
      challenges: [
        {
          evidence: 'catalogue',
          response: 'I tap when I am nervous. And when I mean it.',
        },
        {
          evidence: 'inscribed',
          response: 'I was four. I got more paint on him than the canvas.',
        },
      ],
      deflect: [
        '(A polite shake of the head.)',
        'Could you say that again, facing me?',
      ],
    },
  ],
  links: [
    {
      a: 'nobid',
      b: 'book',
      kind: 'contradicts',
      insight:
        "No bid in the room, says the collector. The auctioneer's book records a silent one, agreed in advance.",
    },
    {
      a: 'catalogue',
      b: 'tape',
      kind: 'connects',
      insight: 'The soft taps on the tape came from the worn page.',
    },
    {
      a: 'inscribed',
      b: 'form',
      kind: 'connects',
      insight:
        'A painting made for a child called Wren, and a bidder registered as W. Linnet.',
    },
    {
      a: 'loop',
      b: 'form',
      kind: 'supports',
      insight:
        "With the loop off, she could only follow the auctioneer's face.",
    },
    {
      a: 'line',
      b: 'tape',
      kind: 'supports',
      insight: 'The telephone drops out before fair warning is called.',
      proves: ['out', 'warn'],
    },
  ],
  events: [
    {
      id: 'call',
      second: 0,
      text: '"Lot forty-one" is announced.',
      truth: 'The harbour painting goes up.',
      refs: ['tape'],
      x: 200,
      y: 150,
    },
    {
      id: 'tap1',
      second: 10,
      text: 'Two soft taps in the quiet.',
      truth: 'Wren opens the bidding.',
      refs: ['tape', 'catalogue'],
      x: 70,
      y: 220,
    },
    {
      id: 'phone',
      second: 19,
      text: 'The clerk calls a telephone bid.',
      truth: "Vasquez's man answers.",
      refs: ['tape', 'line'],
      x: 55,
      y: 90,
    },
    {
      id: 'tap2',
      second: 28,
      text: 'Two more taps.',
      truth: 'She does not hesitate.',
      refs: ['tape', 'catalogue'],
      x: 70,
      y: 220,
    },
    {
      id: 'out',
      second: 37,
      text: 'The telephone drops out.',
      truth: 'Vasquez reaches his limit.',
      refs: ['line', 'tape'],
      x: 55,
      y: 90,
    },
    {
      id: 'tap3',
      second: 44,
      text: 'One last small tap.',
      truth: 'She confirms, to be sure.',
      refs: ['tape'],
      x: 70,
      y: 220,
    },
    {
      id: 'warn',
      second: 51,
      text: '"Fair warning."',
      truth: 'Thorne looks round the room.',
      refs: ['tape'],
      x: 200,
      y: 150,
    },
    {
      id: 'gavel',
      second: 60,
      text: 'The gavel falls.',
      truth: 'Sold, quietly, to the girl who held the brush.',
      refs: ['tape', 'book'],
      x: 200,
      y: 110,
    },
  ],
  order: [
    { before: 'call', after: 'tap1', clue: 'tape' },
    { before: 'tap1', after: 'phone', clue: 'tape' },
    { before: 'phone', after: 'tap2', clue: 'tape' },
    { before: 'tap2', after: 'out', clue: 'tape' },
    { before: 'out', after: 'tap3', clue: 'tape' },
    { before: 'tap3', after: 'warn', clue: 'tape' },
    { before: 'warn', after: 'gavel', clue: 'tape' },
  ],
  conclusions: [
    {
      id: 'wren',
      text: 'Wren Linnet bought it, bidding by an agreed tap on her catalogue.',
      correct: true,
    },
    {
      id: 'fix',
      text: 'The auctioneer invented a bid to deny the collector.',
      ending:
        "Penrose & Daughters sue. Thorne's margin note was written before the doors opened.",
    },
    {
      id: 'clerk',
      text: 'The telephone clerk bought it for himself.',
      ending:
        "Rui's bank balance is produced in evidence. Everyone feels dreadful.",
    },
    {
      id: 'vas',
      text: 'Vasquez secretly bought it twice over to raise its value.',
      ending:
        'Vasquez would have to be very clever and also not furious. He is only one of these.',
    },
  ],
  motives: [
    {
      id: 'home',
      text: 'To bring home a painting her father made with her, without a scene.',
      correct: true,
    },
    { id: 'invest', text: 'To resell it at a profit.' },
    { id: 'spite', text: 'To spite a rival collector.' },
    { id: 'launder', text: 'To hide money from the tax office.' },
  ],
  proof: [
    { label: 'A bid was made without a voice', anyOf: ['book', 'tape'] },
    { label: 'Who made it', anyOf: ['catalogue', 'form'] },
    { label: 'Why this painting', anyOf: ['inscribed'] },
  ],
  hints: [
    'Listen for what is not speech.',
    'The auctioneer knew. Read her own book.',
    'Turn the painting over.',
  ],
  explanation: [
    'Wren Linnet registered without a paddle and agreed a silent signal: a tap on her catalogue.',
    "With the hearing loop off, she followed the auctioneer's face and tapped until the telephone gave up.",
    'On the back of the canvas is her own four-year-old handprint.',
  ],
  solvedEnding: {
    title: 'Held the brush',
    text: 'She turns the frame over and lays her hand on the print. It no longer fits, and she laughs.',
  },
  puzzle: {
    title: 'Pencil on the lot tag',
    prompt: 'Each letter three places on: ZUHQ',
    answers: ['WREN'],
    grants: 'letter',
  },
  drop: {
    title: 'Witness statement: the porter',
    body: 'A porter recalls an unusual question.',
    grants: 'porter',
  },
  weekly: {
    numeral: 'II',
    text: 'Tucked in the frame: II · R. "Some bids are made by people who have waited sixty years."',
  },
};

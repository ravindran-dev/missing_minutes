import type { CaseDef } from '../../engine/schema';

export const missingPassenger: CaseDef = {
  id: 'missing-passenger',
  number: 2,
  title: 'The Passenger Who Never Arrived',
  theme: 'Railway mystery',
  difficulty: 2,
  teaser:
    'Her coat, her case and a warm cup of tea are at seat 14. Nobody remembers her boarding.',
  synopsis:
    'The night train north halts at the Calder signal at 02:14 and the carriage camera drops out for sixty seconds. When it wakes, seat 14 belongs to the actress Nell Ardent: coat, suitcase, tea. Nell herself is nowhere, and her manager wants the train searched.',
  clock: '02:14',
  art: 'train',
  sceneNote: 'Carriage three, stopped in the dark outside Calder.',
  hotspots: [
    {
      id: 'ticket',
      label: 'A ticket on seat 14',
      x: 168,
      y: 214,
      look: 'A first-class single in the name of N. Ardent, tucked neatly against the armrest.',
      grants: ['ticket'],
    },
    {
      id: 'coat',
      label: 'The grey coat',
      x: 96,
      y: 130,
      look: 'Hung with great care on the hook beside the seat.',
      grants: ['coat'],
    },
    {
      id: 'case',
      label: 'The suitcase on the rack',
      x: 190,
      y: 56,
      look: 'A leather case with a paper luggage tag tied on by string.',
      grants: ['knot'],
    },
    {
      id: 'cup',
      label: 'A cup of tea',
      x: 240,
      y: 196,
      look: 'Still faintly warm, and marked.',
      grants: ['cup'],
    },
    {
      id: 'log',
      label: "The conductor's board",
      x: 352,
      y: 120,
      look: 'A clipboard of head counts, station by station.',
      grants: ['count'],
    },
    {
      id: 'tote',
      label: 'A canvas tote across the aisle',
      x: 322,
      y: 232,
      look: 'It sits under seat 15. The strap has been mended with string.',
      grants: ['tote'],
      deeper: {
        prompt: 'Look at what is poking out',
        text: 'A folded harbour timetable, heavily thumbed. One sailing has been ringed twice.',
        grants: ['ferry'],
        requires: { evidence: ['knot'] },
      },
    },
    {
      id: 'window',
      label: 'The fogged window',
      x: 276,
      y: 112,
      look: 'Someone has drawn a small star in the condensation, then half wiped it away. Outside: only the red signal.',
    },
  ],
  evidence: [
    {
      id: 'ticket',
      title: 'An unclipped ticket',
      kind: 'document',
      source: 'Seat 14',
      description:
        'Never punched, never scanned. Every other ticket in the carriage has a clip mark.',
    },
    {
      id: 'coat',
      title: 'A very dry coat',
      kind: 'object',
      source: 'The coat hook',
      description:
        'Bone dry, though it has rained at every platform tonight. Its hem rests OVER the suitcase strap that dangles from the rack, so it was hung after the case went up.',
    },
    {
      id: 'knot',
      title: 'The luggage tag knot',
      kind: 'object',
      source: 'The suitcase',
      description:
        'Tied with an unusual double loop, the kind riggers use backstage.',
    },
    {
      id: 'cup',
      title: 'Tea with a plum print',
      kind: 'object',
      source: 'Seat 14 table',
      description:
        'A plum-coloured lip print. The saucer pins down the cuff of the hanging coat, so the cup was set down after the coat.',
      suspects: ['bea'],
    },
    {
      id: 'count',
      title: 'Head count board',
      kind: 'log',
      source: "The conductor's board",
      description:
        'Carriage three: nine travellers leaving Port Ambrose, nine after Calder. Never ten. "Camera fault while stopped at signal."',
      suspects: ['rufus'],
    },
    {
      id: 'tote',
      title: 'A mended tote strap',
      kind: 'photo',
      source: 'Under seat 15',
      description:
        "Mended with the same unusual double loop. The tote is Bea Lindqvist's.",
      suspects: ['bea'],
    },
    {
      id: 'ferry',
      title: 'A ringed sailing',
      kind: 'document',
      source: 'The tote',
      description:
        'The 23:40 SOUTHBOUND ferry from Port Ambrose, ringed twice, with "go, I\'ll do the rest" beside it.',
      suspects: ['bea'],
    },
    {
      id: 'urn',
      title: "The tea attendant's minute",
      kind: 'testimony',
      source: 'Dot Halloran',
      description:
        '"Once we\'d stopped, off I went for hot water. Rack over fourteen was bare as I left. Came back to find all her things and a cup already steaming. I\'d just set the urn down when we lurched off."',
      suspects: ['dot'],
    },
    {
      id: 'stranger',
      title: '"Never touched her things"',
      kind: 'testimony',
      source: 'Bea Lindqvist',
      description:
        '"Nell who? I\'ve never met the woman, and I certainly never touched her things."',
      suspects: ['bea'],
    },
    {
      id: 'lipstick',
      title: 'A lipstick tube',
      kind: 'object',
      source: 'Bea Lindqvist',
      description: 'She touches up while you talk. The shade is called Damson.',
      suspects: ['bea'],
    },
    {
      id: 'contract',
      title: "Pike's contract clause",
      kind: 'document',
      source: 'Orson Pike',
      description:
        'Nell forfeits a year\'s pay if she leaves the company before opening night, "for any reason whatsoever". Opening night is tomorrow.',
      suspects: ['pike'],
    },
    {
      id: 'postcard',
      title: 'A hospital appointment card',
      kind: 'note',
      source: 'The star on the window',
      description:
        "Mrs. R. Ardent, surgery 08:00 tomorrow, Southsea Infirmary. A daughter's number is written on the back.",
      bonus: true,
    },
    {
      id: 'harbour',
      title: 'The ticket office note',
      kind: 'audio',
      source: 'Evidence bulletin',
      description:
        '"Sold one foot-passenger fare for the 23:40 to a woman in a borrowed-looking mac. She kept asking if mums are allowed visitors early."',
      bonus: true,
    },
  ],
  suspects: [
    {
      id: 'rufus',
      name: 'Rufus Bell',
      role: 'Conductor',
      personality:
        'Gentle, precise about numbers, vague about everything else.',
      portrait: {
        skin: '#d7a883',
        hair: '#5b4636',
        hairStyle: 'cap',
        coat: '#2f3a4a',
        accessory: 'moustache',
      },
      statement: 'I count them on and I count them off.',
      alibi: 'In the guard van phoning the signal box.',
      questions: [
        {
          id: 'board',
          text: 'Did anyone board at Port Ambrose for seat 14?',
          answer: 'Not that I clipped. And I clip everybody.',
        },
        {
          id: 'stop',
          text: 'Could someone get off at Calder?',
          answer: 'Doors stay locked at a signal stop. Nobody on, nobody off.',
          requires: { evidence: ['count'] },
        },
      ],
      challenges: [
        {
          evidence: 'ticket',
          response:
            'Virgin paper. Whoever holds that never showed it to a soul.',
        },
      ],
      deflect: [
        'Not on my board.',
        "Couldn't say, and I only say what I count.",
      ],
    },
    {
      id: 'dot',
      name: 'Dot Halloran',
      role: 'Tea attendant',
      personality: 'Warm, chatty, notices cups before faces.',
      portrait: {
        skin: '#c98e6b',
        hair: '#7b2f24',
        hairStyle: 'curls',
        coat: '#4c5f52',
        accessory: 'earrings',
      },
      statement: 'I never forget a cup. Faces, now...',
      alibi: 'Walking to the galley and back with the urn.',
      questions: [
        {
          id: 'minute',
          text: 'What did you see while we were stopped?',
          answer:
            "Once we'd stopped I went for hot water. Rack over fourteen was bare as I left. I came back and there's all her things, and a cup already steaming. I'd just set the urn down when we lurched off.",
          grants: ['urn'],
        },
        {
          id: 'cup',
          text: 'Did you pour that cup?',
          answer: 'Not me. Somebody used the flask kind of tea. Smell it.',
          requires: { evidence: ['cup'] },
        },
      ],
      challenges: [
        {
          evidence: 'cup',
          response:
            "Plum lipstick. I don't wear it, love, but the lady opposite fourteen was forever topping hers up.",
        },
      ],
      deflect: ["Doesn't ring a bell, or a teaspoon.", 'I just do the drinks.'],
    },
    {
      id: 'bea',
      name: 'Bea Lindqvist',
      role: 'Passenger, seat 15',
      personality: 'Quick, amused, a little too ready with answers.',
      portrait: {
        skin: '#efd0b8',
        hair: '#2a2320',
        hairStyle: 'bob',
        coat: '#7a3f4a',
        accessory: 'scarf',
      },
      statement: 'I was asleep until the shouting.',
      alibi: 'Dozing in seat 15.',
      questions: [
        {
          id: 'know',
          text: 'Do you know Nell Ardent?',
          answer:
            "Nell who? I've never met the woman, and I certainly never touched her things.",
          grants: ['stranger'],
        },
        {
          id: 'work',
          text: 'What do you do for work?',
          answer: 'Theatre. Backstage. Ropes and flats. Why?',
        },
        {
          id: 'colour',
          text: "That's a distinctive shade you wear.",
          answer: 'Damson. You may admire it from there.',
          grants: ['lipstick'],
          requires: { evidence: ['cup'] },
        },
      ],
      challenges: [
        {
          evidence: 'tote',
          response: 'Lots of people tie knots. ... Not that one, no.',
        },
        {
          evidence: 'ferry',
          response:
            '(She is quiet for a long moment.) Some people are owed one night.',
        },
      ],
      deflect: ['No idea.', 'Is that meant to frighten me?'],
    },
    {
      id: 'pike',
      name: 'Orson Pike',
      role: "Nell's manager",
      personality: 'Loud, anxious, counts money while he worries.',
      portrait: {
        skin: '#e5b99b',
        hair: '#6e6259',
        hairStyle: 'bald',
        coat: '#4a4038',
        accessory: 'glasses',
      },
      statement: 'She is on this train. She has to be.',
      alibi: 'In the vestibule trying to get a phone signal.',
      questions: [
        {
          id: 'why',
          text: 'Why are you following her?',
          answer:
            "Following? Protecting. Read clause nine and tell me I shouldn't be nervous.",
          grants: ['contract'],
        },
        {
          id: 'seen',
          text: 'Did you see her tonight?',
          answer:
            "I saw her coat. From behind, at the barrier, walking onto the platform. Somebody's coat, anyway.",
        },
      ],
      challenges: [
        {
          evidence: 'coat',
          response:
            "That's hers. But she'd never hang it that tidily. Nell throws things.",
        },
      ],
      deflect: [
        'Irrelevant. Find her.',
        'Do you know what a cancelled opening costs?',
      ],
    },
  ],
  links: [
    {
      a: 'ticket',
      b: 'count',
      kind: 'supports',
      insight:
        'An unclipped ticket and a count that never reaches ten: seat 14 never had a body in it.',
    },
    {
      a: 'stranger',
      b: 'tote',
      kind: 'contradicts',
      insight:
        'She says she never touched the luggage. The tag is tied with her own backstage knot.',
      proves: ['case', 'coat'],
    },
    {
      a: 'cup',
      b: 'lipstick',
      kind: 'connects',
      insight: 'Damson on the tube, plum on the rim.',
    },
    {
      a: 'ferry',
      b: 'contract',
      kind: 'connects',
      insight:
        'A secret sailing south the night before an opening she is forbidden to leave.',
    },
    {
      a: 'coat',
      b: 'count',
      kind: 'contradicts',
      insight:
        'A coat that never crossed a wet platform, in a carriage nobody new entered. It came aboard inside something.',
    },
  ],
  events: [
    {
      id: 'halt',
      second: 0,
      text: 'The train brakes to a halt and the camera cuts out.',
      truth: 'The Calder signal turns red and the camera loses power.',
      refs: ['count'],
      x: 352,
      y: 120,
    },
    {
      id: 'leave',
      second: 9,
      text: 'The tea attendant leaves the carriage.',
      truth: 'Dot goes for hot water. Bea has been waiting for exactly this.',
      refs: ['urn'],
      x: 360,
      y: 200,
    },
    {
      id: 'case',
      second: 18,
      text: 'A suitcase goes up onto the rack.',
      truth: "Bea swings Nell's case above fourteen and ties on the tag.",
      refs: ['knot'],
      x: 190,
      y: 56,
    },
    {
      id: 'coat',
      second: 29,
      text: 'A grey coat is hung beside the seat.',
      truth: "Out of her tote, dry as paper, comes Nell's coat.",
      refs: ['coat'],
      x: 96,
      y: 130,
    },
    {
      id: 'tea',
      second: 41,
      text: 'A cup of tea is set down and sipped from.',
      truth:
        'Flask tea, one careful sip, and a print she forgot she would leave.',
      refs: ['cup'],
      x: 240,
      y: 196,
    },
    {
      id: 'back',
      second: 50,
      text: 'The attendant returns with a full urn.',
      truth: 'Dot walks back into a seat that now looks lived in.',
      refs: ['urn'],
      x: 360,
      y: 200,
    },
    {
      id: 'go',
      second: 60,
      text: 'The train pulls away and the camera wakes.',
      truth: 'The first frame the camera records is the lie Bea built.',
      refs: ['count'],
      x: 276,
      y: 112,
    },
  ],
  order: [
    { before: 'halt', after: 'leave', clue: 'urn' },
    { before: 'leave', after: 'case', clue: 'urn' },
    { before: 'case', after: 'coat', clue: 'coat' },
    { before: 'coat', after: 'tea', clue: 'cup' },
    { before: 'tea', after: 'back', clue: 'urn' },
    { before: 'back', after: 'go', clue: 'urn' },
  ],
  conclusions: [
    {
      id: 'bea',
      text: 'Nell never boarded. Her friend Bea dressed the seat during the stop.',
      correct: true,
    },
    {
      id: 'jumped',
      text: 'Nell rode the train and slipped off at the Calder signal.',
      ending:
        'Police walk the cutting until dawn. The doors, it turns out, were locked, and nine travellers never became ten.',
    },
    {
      id: 'pike',
      text: 'Orson Pike planted her things to claim she had broken her contract.',
      ending:
        'Pike produces a signal-less phone and a genuine panic. He did not even know she owned a flask.',
    },
    {
      id: 'dot',
      text: 'Dot mixed up lost property while serving tea.',
      ending:
        'Dot is mortally offended. The rack was bare when she left, and urns do not carry suitcases.',
    },
  ],
  motives: [
    {
      id: 'mother',
      text: 'To buy Nell a head start south, so she could be with her mother before her manager could stop her.',
      correct: true,
    },
    { id: 'rival', text: 'To ruin Nell and take her part on opening night.' },
    {
      id: 'insure',
      text: 'To fake a disappearance and collect on insured luggage.',
    },
    { id: 'publicity', text: 'To drum up headlines and sell out the show.' },
  ],
  proof: [
    { label: 'Seat 14 never had a passenger', anyOf: ['ticket', 'count'] },
    {
      label: 'Whose hands dressed the seat',
      anyOf: ['tote', 'cup', 'lipstick'],
    },
    { label: 'Where Nell really went', anyOf: ['ferry'] },
  ],
  hints: [
    'Before asking where she went, ask whether she was ever here. Count tickets and heads.',
    'Whoever tied the luggage tag left a signature. Look at other bags nearby.',
    'Once you know the knot, the tote is worth a second look.',
  ],
  explanation: [
    "Nell's mother was due in surgery in the south, and Nell's contract forbade her leaving before opening night.",
    "Nell boarded the 23:40 ferry. Her friend Bea boarded the northbound train carrying Nell's coat and case, with a ticket nobody would ever clip.",
    'When the train stopped and the camera died, Bea dressed seat 14: case, tag, coat, and one sip of flask tea.',
    "By the time Pike learned she was not heading north, Nell was holding her mother's hand.",
  ],
  solvedEnding: {
    title: 'One night, owed',
    text: 'You close your notebook. Bea raises the cold cup an inch in your direction. Somewhere south, a ward clock reads five to eight.',
  },
  puzzle: {
    title: 'The star in the window',
    prompt:
      'Under the star, fading letters read backwards: YRAMRIFNI. What is the word?',
    answers: ['INFIRMARY'],
    grants: 'postcard',
  },
  drop: {
    title: 'Witness statement: Port Ambrose harbour',
    body: 'The ticket clerk on the evening ferry remembers a nervous foot passenger.',
    grants: 'harbour',
  },
  weekly: {
    numeral: 'VI',
    text: 'Wedged behind seat 14: a brass token stamped VI · E. "I was in carriage three. Nobody counted me either."',
  },
};

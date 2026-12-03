import type { CaseDef } from '../../engine/schema';

export const chessCafe: CaseDef = {
  id: 'move-nobody-made',
  number: 9,
  title: 'The Move Nobody Made',
  theme: 'Café puzzle',
  difficulty: 2,
  teaser:
    'Both players left the table for one minute. A black knight moved anyway.',
  synopsis:
    'For forty years Mr. Abel and Mrs. Okonjo have played one long game every Friday at the Pawn & Kettle. At 15:20 a brass band passed and both went to the door. When they sat again, a black knight stood on the wrong square, and each blames the other.',
  clock: '15:20',
  art: 'cafe',
  sceneNote: 'The window table at the Pawn & Kettle.',
  hotspots: [
    {
      id: 'board',
      label: 'The chessboard',
      x: 200,
      y: 150,
      look: 'Every piece upright and neat. Too neat: each sits dead centre, which neither player ever manages.',
      grants: ['neat'],
    },
    {
      id: 'sheet',
      label: 'The score sheet',
      x: 55,
      y: 90,
      look: 'Forty years of the same careful notation.',
      grants: ['score'],
    },
    {
      id: 'floor',
      label: 'Under the table',
      x: 200,
      y: 245,
      look: 'A sugar cube, still dry, and a white pawn-shaped dent in a fallen napkin.',
      grants: ['sugar'],
    },
    {
      id: 'tray',
      label: 'The serving tray',
      x: 340,
      y: 225,
      look: 'Leaning by the kitchen door with a fresh bright dent on one corner.',
      grants: ['tray'],
    },
    {
      id: 'recorder',
      label: "The poet's recorder",
      x: 70,
      y: 220,
      look: 'Left running for open mic night practice.',
      grants: ['tape'],
    },
    {
      id: 'knight',
      label: 'The black knight',
      x: 130,
      y: 80,
      look: 'The base is faintly tacky.',
      grants: ['jam'],
    },
    {
      id: 'door',
      label: 'The front door',
      x: 330,
      y: 90,
      look: 'A bell, a mat, and a clear view of the street and nothing behind.',
      grants: ['sight'],
    },
  ],
  evidence: [
    {
      id: 'neat',
      title: 'Pieces placed too carefully',
      kind: 'object',
      source: 'The chessboard',
      description:
        'All pieces are perfectly centred, as if each had just been set down one by one.',
    },
    {
      id: 'score',
      title: 'The score sheet',
      kind: 'document',
      source: 'The score sheet',
      description:
        'The last written move leaves the black knight on f6. It now stands on d7.',
      suspects: ['abel', 'okonjo'],
    },
    {
      id: 'sugar',
      title: 'A dry sugar cube',
      kind: 'object',
      source: 'Under the table',
      description: 'From a tray bowl. The floor was swept at three.',
      suspects: ['sal'],
    },
    {
      id: 'tray',
      title: 'A freshly dented tray',
      kind: 'object',
      source: 'By the kitchen door',
      description: 'A new dent at table-corner height.',
      suspects: ['sal'],
    },
    {
      id: 'tape',
      title: "The poet's tape",
      kind: 'audio',
      source: "The poet's recorder",
      description:
        'Chairs push back. A band. A tray chimes against wood. A clatter of many small pieces. A whispered "oh no, no". Single soft clicks, one after another. The kitchen door swings. Chairs return.',
    },
    {
      id: 'jam',
      title: 'Damson jam on a base',
      kind: 'object',
      source: 'The black knight',
      description:
        'A thumbprint in damson jam, which is only served from the tray today.',
      suspects: ['sal'],
    },
    {
      id: 'sight',
      title: 'No view from the door',
      kind: 'photo',
      source: 'The front door',
      description: 'From the doorway the table is completely behind you.',
    },
    {
      id: 'kitchen',
      title: '"In the kitchen throughout"',
      kind: 'testimony',
      source: 'Sal Moreno',
      description:
        '"I was in the kitchen the whole parade. Never came near the table."',
      suspects: ['sal'],
    },
    {
      id: 'thumb',
      title: 'A jammy cuff',
      kind: 'object',
      source: 'Sal Moreno',
      description: 'Damson on the right cuff and thumb.',
      suspects: ['sal'],
    },
    {
      id: 'rebuild',
      title: "Sal's napkin diagram",
      kind: 'note',
      source: 'The napkin code',
      description:
        'A hurried sketch of the position with a question mark beside one knight.',
      bonus: true,
      suspects: ['sal'],
    },
    {
      id: 'baker',
      title: 'The baker next door',
      kind: 'audio',
      source: 'Evidence bulletin',
      description:
        '"I saw the lad on his knees by the window while the tubas went past."',
      bonus: true,
      suspects: ['sal'],
    },
  ],
  suspects: [
    {
      id: 'abel',
      name: 'Mr. Abel',
      role: 'Plays white',
      personality: 'Pedantic, wounded.',
      portrait: {
        skin: '#e6bda2',
        hair: '#bdb8ae',
        hairStyle: 'bald',
        coat: '#4a3b2c',
        accessory: 'monocle',
      },
      statement: 'She has been wanting that knight off f6 since spring.',
      alibi: 'At the door, conducting the band.',
      questions: [
        {
          id: 'where',
          text: 'Did you touch the board?',
          answer:
            'I stood at the door shoulder to shoulder with that woman the whole minute.',
        },
      ],
      challenges: [
        {
          evidence: 'sight',
          response:
            'Quite. One cannot see the table from there. Nor could she.',
        },
      ],
      deflect: ['Irrelevant to the Sicilian.', 'Hm.'],
    },
    {
      id: 'okonjo',
      name: 'Mrs. Okonjo',
      role: 'Plays black',
      personality: 'Amused, formidable.',
      portrait: {
        skin: '#5e3c2a',
        hair: '#cfc9c0',
        hairStyle: 'curls',
        coat: '#7a3f4a',
        accessory: 'earrings',
      },
      statement: 'Why would I move my own knight somewhere worse?',
      alibi: 'At the door beside Abel.',
      questions: [
        {
          id: 'worse',
          text: 'Is d7 a worse square?',
          answer:
            'Dreadful. A cheat who helps their opponent is no cheat at all.',
        },
      ],
      challenges: [
        { evidence: 'score', response: 'f6. As written. Thank you.' },
      ],
      deflect: ['Do ask Abel.', 'I could not say.'],
    },
    {
      id: 'sal',
      name: 'Sal Moreno',
      role: 'Waiter, second week',
      personality: 'Eager, pale, over-polishing a cup.',
      portrait: {
        skin: '#c8946f',
        hair: '#2a1c16',
        hairStyle: 'crop',
        coat: '#344B40',
      },
      statement: "Lovely band, wasn't it. I heard.",
      alibi: 'In the kitchen.',
      questions: [
        {
          id: 'where',
          text: 'Where were you during the parade?',
          answer:
            'I was in the kitchen the whole parade. Never came near the table.',
          grants: ['kitchen'],
        },
        {
          id: 'hand',
          text: 'What is on your cuff?',
          answer: 'Cuff? Oh. Damson. It gets everywhere.',
          grants: ['thumb'],
          requires: { evidence: ['jam'] },
        },
      ],
      challenges: [
        { evidence: 'tray', response: "Trays dent. Don't they?" },
        {
          evidence: 'tape',
          response: '(He closes his eyes.) That is my "oh no".',
        },
      ],
      deflect: ['No idea, sorry.', 'Can I get you a tea?'],
    },
    {
      id: 'petra',
      name: 'Petra Lin',
      role: 'Resident poet',
      personality: 'Dreamy, records everything.',
      portrait: {
        skin: '#f0ceb4',
        hair: '#3b2f4a',
        hairStyle: 'long',
        coat: '#5a5575',
        accessory: 'glasses',
      },
      statement: 'The silence between the tubas was exquisite.',
      alibi: 'In the lavatory, rehearsing.',
      questions: [
        {
          id: 'tape',
          text: 'Was your recorder running?',
          answer: 'Always. Art does not announce itself.',
        },
      ],
      challenges: [
        {
          evidence: 'neat',
          response: 'It looks rehearsed. Like a stanza rewritten.',
        },
      ],
      deflect: ['I felt nothing about it.', 'That rhymes with nothing.'],
    },
  ],
  links: [
    {
      a: 'kitchen',
      b: 'thumb',
      kind: 'contradicts',
      insight:
        'Never near the table, yet the same jam is on the knight and on his cuff.',
    },
    {
      a: 'jam',
      b: 'thumb',
      kind: 'connects',
      insight: 'The thumbprint on the knight is his shade of breakfast.',
    },
    {
      a: 'tray',
      b: 'tape',
      kind: 'connects',
      insight: 'The chime on the tape is a tray meeting the table corner.',
      proves: ['bump', 'spill'],
    },
    {
      a: 'neat',
      b: 'tape',
      kind: 'supports',
      insight:
        'Single clicks one after another: someone rebuilt the whole position.',
      proves: ['spill', 'set'],
    },
    {
      a: 'score',
      b: 'neat',
      kind: 'connects',
      insight:
        'Not one sly move: a whole board reset from memory, with one mistake.',
    },
  ],
  events: [
    {
      id: 'up',
      second: 0,
      text: 'Chairs push back as the band arrives.',
      truth: 'Both players hurry to the door.',
      refs: ['tape', 'sight'],
      x: 330,
      y: 90,
    },
    {
      id: 'bump',
      second: 12,
      text: 'A tray chimes against wood.',
      truth: 'Sal swings round the table and catches the corner.',
      refs: ['tape', 'tray'],
      x: 340,
      y: 225,
    },
    {
      id: 'spill',
      second: 15,
      text: 'Many small things clatter.',
      truth: 'Forty years of Fridays hit the floor.',
      refs: ['tape', 'sugar'],
      x: 200,
      y: 245,
    },
    {
      id: 'gasp',
      second: 22,
      text: 'Someone whispers "oh no".',
      truth: 'Sal understands what he has done.',
      refs: ['tape'],
      x: 70,
      y: 220,
    },
    {
      id: 'set',
      second: 30,
      text: 'Soft clicks, one after another.',
      truth: 'He rebuilds the position from memory, nearly perfectly.',
      refs: ['tape', 'neat'],
      x: 200,
      y: 150,
    },
    {
      id: 'flee',
      second: 51,
      text: 'The kitchen door swings.',
      truth: 'He escapes, one knight wrong.',
      refs: ['tape'],
      x: 340,
      y: 160,
    },
    {
      id: 'sit',
      second: 60,
      text: 'The chairs come back.',
      truth: "Mrs. Okonjo's eyebrows begin to rise.",
      refs: ['tape', 'score'],
      x: 55,
      y: 90,
    },
  ],
  order: [
    { before: 'up', after: 'bump', clue: 'tape' },
    { before: 'bump', after: 'spill', clue: 'tape' },
    { before: 'spill', after: 'gasp', clue: 'tape' },
    { before: 'gasp', after: 'set', clue: 'tape' },
    { before: 'set', after: 'flee', clue: 'tape' },
    { before: 'flee', after: 'sit', clue: 'tape' },
  ],
  conclusions: [
    {
      id: 'sal',
      text: 'Sal knocked the board over and rebuilt it with one knight misplaced.',
      correct: true,
    },
    {
      id: 'abel',
      text: 'Mr. Abel slipped back and moved the knight.',
      ending:
        'Abel resigns the friendship for an entire week. Several people saw him conducting the band.',
    },
    {
      id: 'okonjo',
      text: 'Mrs. Okonjo moved her own knight to confuse him.',
      ending:
        'She plays out the d7 position purely to show you how foolish that would be. She loses on purpose, glaring.',
    },
    {
      id: 'petra',
      text: 'The poet rearranged the board as performance art.',
      ending: 'Petra is flattered and writes about you. It is not kind.',
    },
  ],
  motives: [
    {
      id: 'cover',
      text: 'To hide an accident and spare a forty-year game.',
      correct: true,
    },
    { id: 'bet', text: 'To win a bet on the result.' },
    { id: 'join', text: 'To give black an advantage as a favour.' },
    { id: 'boss', text: 'To get one of the regulars barred.' },
  ],
  proof: [
    { label: 'The board was rebuilt', anyOf: ['neat', 'sugar'] },
    { label: 'Who handled it', anyOf: ['jam', 'thumb'] },
    { label: 'How it fell', anyOf: ['tray', 'tape'] },
  ],
  hints: [
    'Do not ask who moved one piece. Ask why every piece is so tidy.',
    'Listen to the whole tape before suspecting a player.',
    'The knight is sticky. Who has been handling jam?',
  ],
  explanation: [
    'While both players watched the band from the door, Sal swung his tray into the table.',
    'He gathered the pieces and rebuilt a position he had been watching all afternoon, leaving damson on the knight.',
    'He got thirty-one pieces right.',
  ],
  solvedEnding: {
    title: 'Adjourned, not abandoned',
    text: 'Mrs. Okonjo restores the knight to f6 and asks Sal if he plays. He does now.',
  },
  puzzle: {
    title: 'Napkin code',
    prompt: 'Written on a napkin, A is 1: 20-18-1-25',
    answers: ['TRAY'],
    grants: 'rebuild',
  },
  drop: {
    title: 'Witness statement: the baker',
    body: 'Someone next door glanced through the window.',
    grants: 'baker',
  },
  weekly: {
    numeral: 'VI',
    text: 'Under the sugar bowl: VI · I. "Thirty-one out of thirty-two. Write down the thirty-one."',
  },
};

import type { CaseDef } from '../../engine/schema';

export const birthdayCake: CaseDef = {
  id: 'birthday-cake',
  number: 3,
  title: 'Who Ate the Birthday Cake?',
  theme: 'Domestic scandal',
  difficulty: 1,
  teaser:
    'Four relatives, one vanished lemon cake, and a dog who is far too innocent.',
  synopsis:
    'At 16:00 the whole family hides in the dark hall to surprise Grandpa Wim. One minute later the kitchen door opens on a bare cake board. Everyone was hiding. Allegedly.',
  clock: '16:00',
  art: 'kitchen',
  sceneNote: 'The kitchen, in the stunned silence after "SURPRISE".',
  hotspots: [
    {
      id: 'board',
      label: 'The cake board',
      x: 214,
      y: 118,
      look: 'Licked to a mirror shine. Not cut: polished.',
      grants: ['board'],
    },
    {
      id: 'chair',
      label: 'A wooden chair',
      x: 150,
      y: 196,
      look: 'It stands hard against the counter, directly below where the cake was.',
      grants: ['chair'],
      deeper: {
        prompt: 'Look at the seat closely',
        text: "A dusting of flour from the morning's baking has taken some very clear impressions.",
        grants: ['paws'],
      },
    },
    {
      id: 'vac',
      label: 'The robot vacuum',
      x: 330,
      y: 250,
      look: 'Admiral Suction, wedged half onto its dock, blinking amber and looking pleased.',
      grants: ['vaclog'],
    },
    {
      id: 'monitor',
      label: 'The baby monitor',
      x: 336,
      y: 96,
      look: "Left on from the baby's visit last week. It saves a minute of audio whenever it hears movement.",
      grants: ['audio'],
    },
    {
      id: 'bed',
      label: 'The dog bed',
      x: 66,
      y: 246,
      look: 'Biscuit is pretending to be asleep. One eye is doing a poor job.',
      grants: ['crumb'],
    },
    {
      id: 'phone',
      label: "Priya's phone",
      x: 76,
      y: 104,
      look: 'Propped against the toaster, camera roll open.',
      grants: ['photo'],
    },
  ],
  evidence: [
    {
      id: 'board',
      title: 'A polished cake board',
      kind: 'object',
      source: 'The counter',
      description:
        'No knife marks, no slices. Long sweeping smears, all in one direction. One candle is missing from the set of eight.',
    },
    {
      id: 'chair',
      title: 'The travelling chair',
      kind: 'object',
      source: 'Beside the counter',
      description:
        'Fresh scrape lines run from the window to the counter. Low on one leg are black rubber scuffs, about ankle height.',
    },
    {
      id: 'paws',
      title: 'Prints in the flour',
      kind: 'photo',
      source: 'The chair seat',
      description:
        'Four toes, one pad, little claw points. Facing the counter.',
      suspects: ['biscuit'],
    },
    {
      id: 'vaclog',
      title: 'Vacuum activity log',
      kind: 'log',
      source: 'Admiral Suction',
      time: '16:00',
      description:
        'Scheduled clean: undocked 16:00:06. "Obstacle. Pushing." 16:00:19, travelled 2.1 m. "Stuck" at 16:00:58.',
    },
    {
      id: 'audio',
      title: 'Baby monitor recording',
      kind: 'audio',
      source: 'The windowsill',
      description:
        'Light switch and giggles. A beep-beep and a motor. A long wooden scrape. Claws scrabbling on wood. Something small rattles on the tiles. Enthusiastic wet noises. A door, and singing that stops mid-word.',
    },
    {
      id: 'crumb',
      title: 'A lemon-yellow whisker',
      kind: 'photo',
      source: 'The dog bed',
      description:
        'Buttercream on the left whiskers. Under a paw: one birthday candle, slightly chewed.',
      suspects: ['biscuit'],
    },
    {
      id: 'photo',
      title: 'Photo at 15:40',
      kind: 'photo',
      source: "Priya's phone",
      time: '15:40',
      description:
        'Marcus, tongue out in concentration, piping yellow rosettes onto the cake.',
      suspects: ['marcus', 'priya'],
    },
    {
      id: 'diet',
      title: '"Not touched a thing"',
      kind: 'testimony',
      source: 'Marcus',
      description:
        '"I haven\'t touched anything sweet all day. Day twelve. Ask anyone."',
      suspects: ['marcus'],
    },
    {
      id: 'shirt',
      title: 'Yellow smear on a cuff',
      kind: 'object',
      source: 'Marcus',
      description:
        'Buttercream on his shirt cuff, dried to a crust. Older than the crime.',
      suspects: ['marcus'],
    },
    {
      id: 'knit',
      title: "Gran's knitting chair",
      kind: 'testimony',
      source: 'Gran Lottie',
      description:
        '"When I switched the light off and hid, that chair was over by the window with my knitting on it. I was last out."',
      suspects: ['lottie'],
    },
    {
      id: 'drawing',
      title: "Juno's confession of ears",
      kind: 'note',
      source: "Juno's secret code",
      description:
        'A crayon drawing of a round robot pushing a chair, labelled HELPFUL.',
      bonus: true,
    },
    {
      id: 'vet',
      title: 'A call from the vet',
      kind: 'audio',
      source: 'Evidence bulletin',
      description:
        '"Lemon, no chocolate, no sweetener? He\'ll be fine. Smug, but fine."',
      bonus: true,
      suspects: ['biscuit'],
    },
  ],
  suspects: [
    {
      id: 'marcus',
      name: 'Marcus',
      role: 'Uncle on day twelve of a diet',
      personality: 'Defensive, hungry, deeply earnest.',
      portrait: {
        skin: '#b97f5c',
        hair: '#2b211c',
        hairStyle: 'crop',
        coat: '#5f7080',
      },
      statement: 'I know how this looks.',
      alibi: 'Behind the coat stand.',
      questions: [
        {
          id: 'diet',
          text: 'Did you have any cake?',
          answer:
            "I haven't touched anything sweet all day. Day twelve. Ask anyone.",
          grants: ['diet'],
        },
        {
          id: 'cuff',
          text: 'What is that on your cuff?',
          answer: 'That? That is... structural. Fine. Look at it if you must.',
          grants: ['shirt'],
          requires: { evidence: ['photo'] },
        },
      ],
      challenges: [
        {
          evidence: 'photo',
          response:
            'Touching is not eating! I decorated. I suffered. I put the bag down.',
        },
      ],
      deflect: [
        'I was behind a coat.',
        "You're only asking because of the diet.",
      ],
    },
    {
      id: 'priya',
      name: 'Priya',
      role: 'The baker',
      personality: 'Grieving, forensic, owns a piping bag and a grudge.',
      portrait: {
        skin: '#a96f4e',
        hair: '#17110f',
        hairStyle: 'bun',
        coat: '#a9704e',
        accessory: 'earrings',
      },
      statement: 'Six hours. Three layers.',
      alibi: 'Crouched by the stairs holding the party poppers.',
      questions: [
        {
          id: 'cake',
          text: 'Where exactly did you leave it?',
          answer:
            'Middle of the counter, well back. Nothing short of a ladder or a very motivated chair gets there.',
        },
        {
          id: 'floor',
          text: 'Why is there flour on the chair?',
          answer: 'It was under the window while I sifted. It gets everything.',
          requires: { evidence: ['paws'] },
        },
      ],
      challenges: [
        {
          evidence: 'board',
          response: 'A person uses a fork. That was done with a whole face.',
        },
      ],
      deflect: [
        'Is it cake? No? Then later.',
        "I can't look at that right now.",
      ],
    },
    {
      id: 'lottie',
      name: 'Gran Lottie',
      role: 'Last one out of the kitchen',
      personality: 'Serene, sharp, enjoying this enormously.',
      portrait: {
        skin: '#e9c6ac',
        hair: '#e8e4dc',
        hairStyle: 'curls',
        coat: '#6d5a7d',
        accessory: 'glasses',
      },
      statement: 'Best birthday in years.',
      alibi: "Behind the hall door, beside Wim's slippers.",
      questions: [
        {
          id: 'out',
          text: 'What did the kitchen look like when you left?',
          answer:
            'When I switched the light off and hid, that chair was over by the window with my knitting on it. I was last out. Door shut.',
          grants: ['knit'],
        },
        {
          id: 'hear',
          text: 'Did you hear anything?',
          answer: 'That blessed robot beeping. I assumed it was excited.',
        },
      ],
      challenges: [
        {
          evidence: 'chair',
          response: "Well I didn't lug it over there, not with my hip.",
        },
      ],
      deflect: ['How thrilling. No idea.', 'Ask the young ones.'],
    },
    {
      id: 'biscuit',
      name: 'Biscuit',
      role: 'Dog',
      personality: 'Innocent. Extremely innocent. Suspiciously innocent.',
      portrait: {
        skin: '#c8935a',
        hair: '#8c5a30',
        hairStyle: 'crop',
        coat: '#A94E46',
        creature: 'dog',
      },
      statement: '(Thump. Thump. Looks away.)',
      alibi: 'Claims to have been asleep.',
      questions: [
        {
          id: 'good',
          text: 'Who is a good boy?',
          answer: '(He looks behind him to see who you mean.)',
        },
        {
          id: 'cake',
          text: 'Say the word "cake".',
          answer: '(His tail starts before the rest of him can stop it.)',
        },
      ],
      challenges: [
        { evidence: 'paws', response: '(He places one paw over his nose.)' },
        { evidence: 'board', response: '(A small, lemony hiccup.)' },
      ],
      deflect: [
        '(Yawn.)',
        '(Rolls over for a belly rub, hoping to end the interview.)',
      ],
    },
  ],
  links: [
    {
      a: 'knit',
      b: 'chair',
      kind: 'contradicts',
      insight:
        'By the window when the lights went off, against the counter a minute later. The chair moved in the dark.',
    },
    {
      a: 'chair',
      b: 'vaclog',
      kind: 'connects',
      insight:
        'Ankle-high rubber scuffs, and a robot that logged "Obstacle. Pushing." for two metres.',
      proves: ['beep', 'scrape'],
    },
    {
      a: 'paws',
      b: 'audio',
      kind: 'supports',
      insight: 'The claws on the recording left their autograph in flour.',
      proves: ['scrape', 'claws'],
    },
    {
      a: 'diet',
      b: 'photo',
      kind: 'contradicts',
      insight:
        'Marcus did touch something sweet. That explains his cuff, not the missing cake.',
    },
    {
      a: 'crumb',
      b: 'board',
      kind: 'connects',
      insight: 'One missing candle, one found under a paw.',
    },
  ],
  events: [
    {
      id: 'hide',
      second: 0,
      text: 'The light goes off and everyone hides in the hall.',
      truth: 'Gran leaves last. The chair is by the window.',
      refs: ['knit', 'audio'],
      x: 76,
      y: 104,
    },
    {
      id: 'beep',
      second: 6,
      text: 'Something beeps and a small motor starts.',
      truth:
        "Admiral Suction begins its four o'clock clean, right on schedule.",
      refs: ['vaclog', 'audio'],
      x: 330,
      y: 250,
    },
    {
      id: 'scrape',
      second: 19,
      text: 'Wood scrapes a long way across tiles.',
      truth:
        'The Admiral meets a chair and refuses to lose. It shoves it to the counter.',
      refs: ['chair', 'vaclog'],
      x: 150,
      y: 196,
    },
    {
      id: 'claws',
      second: 28,
      text: 'Claws scrabble on wood.',
      truth: 'Biscuit observes the new staircase.',
      refs: ['paws', 'audio'],
      x: 150,
      y: 170,
    },
    {
      id: 'candle',
      second: 37,
      text: 'Something small rattles onto the tiles.',
      truth: 'First contact: a candle is evicted from the cake.',
      refs: ['audio'],
      x: 250,
      y: 232,
    },
    {
      id: 'eat',
      second: 45,
      text: 'Enthusiastic wet noises.',
      truth: 'Three layers. Thirteen seconds. A personal best.',
      refs: ['board', 'audio'],
      x: 214,
      y: 118,
    },
    {
      id: 'door',
      second: 60,
      text: 'The door opens and the singing dies mid-word.',
      truth: 'The dog is, somehow, already asleep.',
      refs: ['audio'],
      x: 66,
      y: 246,
    },
  ],
  order: [
    { before: 'hide', after: 'beep', clue: 'audio' },
    { before: 'beep', after: 'scrape', clue: 'vaclog' },
    { before: 'scrape', after: 'claws', clue: 'audio' },
    { before: 'claws', after: 'candle', clue: 'audio' },
    { before: 'candle', after: 'eat', clue: 'audio' },
    { before: 'eat', after: 'door', clue: 'audio' },
  ],
  conclusions: [
    {
      id: 'dog',
      text: 'Biscuit ate it, after climbing a chair the robot vacuum pushed into place.',
      correct: true,
    },
    {
      id: 'marcus',
      text: 'Marcus broke his diet in one heroic minute.',
      ending:
        'Marcus weeps. His cuff is tested and found to be forty minutes stale. Behind him, Biscuit burps.',
    },
    {
      id: 'lottie',
      text: 'Gran moved the chair and hid the cake for a second surprise.',
      ending:
        'Gran lets you search her knitting bag, the fridge and her dignity. Nothing. Her hip files a complaint.',
    },
    {
      id: 'priya',
      text: 'Priya swapped in an empty board because the cake had collapsed.',
      ending:
        'Priya shows you six hours of photos and then does not speak to you until Easter.',
    },
  ],
  motives: [
    {
      id: 'chance',
      text: 'Nobody planned it: a scheduled clean accidentally built a staircase to an opportunist.',
      correct: true,
    },
    { id: 'hunger', text: 'Twelve days of dieting finally broke someone.' },
    { id: 'prank', text: 'It was a prank on Grandpa that went too far.' },
    {
      id: 'pride',
      text: 'The cake was ruined and someone could not bear for it to be seen.',
    },
  ],
  proof: [
    { label: 'How anything reached the counter', anyOf: ['chair', 'vaclog'] },
    { label: 'Who was up there', anyOf: ['paws', 'crumb'] },
    { label: 'What the minute sounded like', anyOf: ['audio'] },
  ],
  hints: [
    'Something in this kitchen was not where it started. Ask whoever left last.',
    'Furniture does not walk. Look for something low, round and scheduled.',
    'Thread the chair to the vacuum log, then look very carefully at the chair seat.',
  ],
  explanation: [
    'At 16:00 the robot vacuum started its scheduled clean in a dark, empty kitchen.',
    "It met Gran's knitting chair and, as designed, pushed. It did not stop until the chair hit the counter.",
    'Biscuit, who had waited his whole life for infrastructure like this, climbed up.',
    'Marcus is cleared. He has asked for this in writing.',
  ],
  solvedEnding: {
    title: 'The prosecution rests (on the dog bed)',
    text: 'Grandpa Wim laughs until he needs a sit down, in the very chair. Biscuit accepts no questions.',
  },
  puzzle: {
    title: "Juno's secret code",
    prompt:
      'Juno slips you a note: 18-15-2-15-20  (A is 1). Who does she say helped?',
    answers: ['ROBOT'],
    grants: 'drawing',
  },
  drop: {
    title: 'Case bulletin: veterinary update',
    body: 'The family vet has weighed in on the condition of a person of interest.',
    grants: 'vet',
  },
  weekly: {
    numeral: 'I',
    text: 'Baked into nothing at all, because it was under the cake board: a brass token stamped I · H. "Some minutes are only funny later. Keep those too."',
  },
};

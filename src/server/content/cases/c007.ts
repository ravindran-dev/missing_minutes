import type { CaseDef } from '../../engine/schema';

export const letterTomorrow: CaseDef = {
  id: 'letter-from-tomorrow',
  number: 7,
  title: 'The Letter From Tomorrow',
  theme: 'Impossible message',
  difficulty: 3,
  teaser:
    'A letter postmarked tomorrow describes the last minute before closing. It gets one thing wrong.',
  synopsis:
    'At 17:59 the Alder Cross post office was closing for perhaps the last time. A letter appeared in an empty tray, postmarked tomorrow, foretelling a spilled bottle of ink, a tram bell rung twice, an early church bell and falling rain. By 18:00 the whole street was at the door.',
  clock: '17:59',
  art: 'postoffice',
  sceneNote: 'The sorting room, with half the street pressed to the window.',
  hotspots: [
    {
      id: 'tray',
      label: 'The sorting tray',
      x: 196,
      y: 190,
      look: 'The envelope still lies here, one corner blotted blue-black.',
      grants: ['letter'],
    },
    {
      id: 'stamp',
      label: 'The date stamp',
      x: 280,
      y: 206,
      look: 'A hand stamp with little rotating wheels.',
      grants: ['stamp'],
    },
    {
      id: 'feeder',
      label: "The cat's feeder",
      x: 94,
      y: 232,
      look: 'A clockwork-and-battery feeder, placed oddly high, next to where the ink stood.',
      grants: ['feeder'],
    },
    {
      id: 'drawer',
      label: "The sorter's drawer",
      x: 130,
      y: 164,
      look: 'Rubber bands, a humbug tin, and a used sheet of carbon paper.',
      grants: ['carbon'],
    },
    {
      id: 'board',
      label: 'The notice board',
      x: 64,
      y: 86,
      look: 'Lost gloves, a jumble sale, and one official-looking notice.',
      grants: ['closure'],
    },
    {
      id: 'radio',
      label: 'The wireless',
      x: 336,
      y: 112,
      look: 'Left tuned to the local forecast, with a pad of jotted times beside it.',
      grants: ['weather'],
    },
    {
      id: 'bell',
      label: 'The bell cupboard',
      x: 342,
      y: 238,
      look: 'The post office winds the church bell next door, as it has for ninety years.',
      grants: ['winding'],
    },
  ],
  evidence: [
    {
      id: 'letter',
      title: 'The letter',
      kind: 'document',
      source: 'The sorting tray',
      description:
        '"Before six tonight: ink will spill, the tram will ring twice, the church will strike too soon, and it will rain." Envelope blotted where ink landed on top of it.',
    },
    {
      id: 'stamp',
      title: 'A stamp set ahead',
      kind: 'object',
      source: 'The counter',
      description:
        'The wheels already read tomorrow. Staff roll them forward at closing. Anyone with a hand free could do it early.',
    },
    {
      id: 'feeder',
      title: 'A timed feeder',
      kind: 'object',
      source: 'Beside the inkwell',
      time: '17:59:20',
      description:
        'Set to whirr open at 17:59:20. To reach it, the cat must launch itself straight across the ink bottle, which then goes over.',
      suspects: ['june'],
    },
    {
      id: 'carbon',
      title: 'Used carbon paper',
      kind: 'document',
      source: "The sorter's drawer",
      description:
        'Held to the light, it shows the whole letter in reverse, "it will rain" and all. The drawer is June\'s.',
      suspects: ['june'],
    },
    {
      id: 'closure',
      title: 'Closure notice',
      kind: 'document',
      source: 'The notice board',
      description:
        'The council votes at 09:00 tomorrow on closing this office "owing to low public interest".',
      suspects: ['adeyemi'],
    },
    {
      id: 'weather',
      title: 'Two forecasts',
      kind: 'document',
      source: 'The wireless pad',
      description:
        'Noon: "rain by six, certain". Four o\'clock revision: "dry all evening". It stayed dry. The letter says rain.',
    },
    {
      id: 'winding',
      title: 'Bell winding book',
      kind: 'log',
      source: 'The bell cupboard',
      description:
        '"Wound and set forward 11 seconds. J.A." Today. Nobody has ever set it forward before.',
      suspects: ['june'],
    },
    {
      id: 'hoy',
      title: "The postmaster's minute",
      kind: 'testimony',
      source: 'Clement Hoy',
      description:
        '"Tray was empty when I turned to lock the front door. The ink went over onto the envelope, so it was already there. I picked it up while the church bell was still humming, then the hall clock showed six."',
      suspects: ['hoy'],
    },
    {
      id: 'kit',
      title: 'The tram driver',
      kind: 'testimony',
      source: 'Kit Ames',
      description:
        '"June asked me to ring twice at the bend. As I rang, I could see through your window the ink was already dripping off the counter. The church went off after I\'d cleared the bend."',
      suspects: ['kit', 'june'],
    },
    {
      id: 'unseen',
      title: '"Never saw it"',
      kind: 'testimony',
      source: 'June Ames',
      description:
        '"I never set eyes on that letter before Mr. Hoy picked it up."',
      suspects: ['june'],
    },
    {
      id: 'petition',
      title: 'A petition, ready printed',
      kind: 'document',
      source: 'The postmark cipher',
      description:
        'Two hundred blank lines headed SAVE OUR POST OFFICE, hidden under the counter since Monday.',
      bonus: true,
      suspects: ['june'],
    },
    {
      id: 'neighbour',
      title: 'The window cleaner',
      kind: 'audio',
      source: 'Evidence bulletin',
      description:
        '"She was practising something with the cat on Tuesday. Cat was very keen."',
      bonus: true,
      suspects: ['june'],
    },
  ],
  suspects: [
    {
      id: 'june',
      name: 'June Ames',
      role: 'Letter sorter',
      personality: 'Soft-voiced, stubborn, loves this room.',
      portrait: {
        skin: '#dcab8b',
        hair: '#6a3f2c',
        hairStyle: 'bun',
        coat: '#344B40',
        accessory: 'glasses',
      },
      statement: "Isn't it marvellous how many people came?",
      alibi: 'Bagging the last post at the counter.',
      questions: [
        {
          id: 'seen',
          text: 'Had you seen the letter before?',
          answer:
            'I never set eyes on that letter before Mr. Hoy picked it up.',
          grants: ['unseen'],
        },
        {
          id: 'brother',
          text: 'Is the tram driver a relation?',
          answer:
            "Kit's my brother. He'd walk into the canal if I asked nicely.",
          requires: { evidence: ['letter'] },
        },
        {
          id: 'close',
          text: 'What happens to you if this office closes?',
          answer: 'Thirty-one years. You tell me.',
          requires: { evidence: ['closure'] },
        },
      ],
      challenges: [
        {
          evidence: 'carbon',
          response:
            '(She looks at it a long time.) I should have burnt that. I never can burn paper.',
        },
        {
          evidence: 'winding',
          response: 'Eleven seconds. It was only polite to be early.',
        },
      ],
      deflect: ["I couldn't say, dear.", 'Would you like a humbug?'],
    },
    {
      id: 'hoy',
      name: 'Clement Hoy',
      role: 'Postmaster',
      personality: 'Flustered, scrupulous.',
      portrait: {
        skin: '#eac4a8',
        hair: '#a8a29a',
        hairStyle: 'bald',
        coat: '#4b4a52',
        accessory: 'moustache',
      },
      statement: 'The tray was empty. I will swear to it.',
      alibi: 'At the front door with the keys.',
      questions: [
        {
          id: 'minute',
          text: 'Take me through that last minute.',
          answer:
            'Tray was empty when I turned to lock the front door. The ink went over onto the envelope, so it was already there. I picked it up while the church bell was still humming, then the hall clock showed six.',
          grants: ['hoy'],
        },
        {
          id: 'post',
          text: 'Could it have come in the post?',
          answer:
            'The door was my side. Whoever put it there was behind the counter.',
        },
      ],
      challenges: [
        {
          evidence: 'stamp',
          response: 'I roll that after six. Never before. Somebody has.',
        },
      ],
      deflect: ['That is not in the regulations.', "I really couldn't."],
    },
    {
      id: 'kit',
      name: 'Kit Ames',
      role: 'Tram driver',
      personality: 'Breezy, devoted, a hopeless liar.',
      portrait: {
        skin: '#d6a27f',
        hair: '#6a3f2c',
        hairStyle: 'cap',
        coat: '#7a3b35',
      },
      statement: 'I ring when I ring.',
      alibi: 'Driving the 17:55.',
      questions: [
        {
          id: 'ring',
          text: 'Why did you ring twice?',
          answer:
            "June asked me to, at the bend. As I rang, I saw through your window the ink already dripping off the counter. The church went off after I'd cleared the bend.",
          grants: ['kit'],
        },
      ],
      challenges: [
        {
          evidence: 'letter',
          response: 'She said it was for a bit of fun. Is it still fun?',
        },
      ],
      deflect: ['No idea, mate.', 'I only know the line.'],
    },
    {
      id: 'adeyemi',
      name: 'R. Adeyemi',
      role: 'Council officer',
      personality: 'Reasonable, boxed in by a spreadsheet.',
      portrait: {
        skin: '#74492f',
        hair: '#120e0c',
        hairStyle: 'crop',
        coat: '#3f4a63',
        accessory: 'scarf',
      },
      statement: "I don't believe in prophecy. I believe in footfall.",
      alibi: 'Waiting outside to collect the keys.',
      questions: [
        {
          id: 'footfall',
          text: 'What would change the vote?',
          answer:
            'Public interest. Which, annoyingly, is now pressed against the window.',
        },
      ],
      challenges: [
        {
          evidence: 'closure',
          response:
            'My notice. I did not expect it to become a publicity campaign.',
        },
      ],
      deflect: ['Not within my remit.', 'I would need that in writing.'],
    },
  ],
  links: [
    {
      a: 'unseen',
      b: 'carbon',
      kind: 'contradicts',
      insight:
        'Never saw it, says June. Her own drawer holds the carbon it was written over.',
    },
    {
      a: 'letter',
      b: 'weather',
      kind: 'connects',
      insight:
        "The one false prophecy matches the noon forecast. It was written by someone who missed the four o'clock revision.",
    },
    {
      a: 'feeder',
      b: 'letter',
      kind: 'connects',
      insight:
        'The "foretold" ink was arranged: a timer, a hungry cat and a bottle in the way.',
      proves: ['feed', 'ink'],
    },
    {
      a: 'kit',
      b: 'winding',
      kind: 'supports',
      insight:
        'The tram ring was requested and the bell was set. Prophecies by appointment.',
      proves: ['tram', 'bell'],
    },
    {
      a: 'stamp',
      b: 'hoy',
      kind: 'contradicts',
      insight:
        'The postmaster rolls the date after six. It read tomorrow before six.',
    },
  ],
  events: [
    {
      id: 'lock',
      second: 0,
      text: 'The postmaster turns to lock the front door.',
      truth: 'The only other pair of eyes faces the wrong way.',
      refs: ['hoy'],
      x: 64,
      y: 160,
    },
    {
      id: 'drop',
      second: 8,
      text: 'An envelope arrives in the empty tray.',
      truth: 'June slides it from her apron into the tray.',
      refs: ['hoy', 'carbon'],
      x: 196,
      y: 190,
    },
    {
      id: 'feed',
      second: 20,
      text: 'Something whirrs and the cat takes off.',
      truth: 'The feeder opens on the dot.',
      refs: ['feeder'],
      x: 94,
      y: 232,
    },
    {
      id: 'ink',
      second: 27,
      text: 'The ink bottle goes over.',
      truth: 'First prophecy, delivered by cat.',
      refs: ['feeder', 'letter'],
      x: 130,
      y: 204,
    },
    {
      id: 'tram',
      second: 38,
      text: 'A tram bell rings twice.',
      truth: 'Kit does exactly as his sister asked.',
      refs: ['kit'],
      x: 280,
      y: 80,
    },
    {
      id: 'bell',
      second: 49,
      text: 'The church bell strikes before time.',
      truth: 'Wound forward eleven seconds that morning.',
      refs: ['winding'],
      x: 342,
      y: 238,
    },
    {
      id: 'find',
      second: 57,
      text: 'The postmaster picks up the envelope.',
      truth:
        "He reads tomorrow's postmark and shouts loud enough to fill a street.",
      refs: ['hoy', 'stamp'],
      x: 196,
      y: 190,
    },
    {
      id: 'six',
      second: 60,
      text: 'The hall clock shows six, under a dry sky.',
      truth: 'No rain. The one thing she could not arrange.',
      refs: ['weather', 'hoy'],
      x: 200,
      y: 56,
    },
  ],
  order: [
    { before: 'lock', after: 'drop', clue: 'hoy' },
    { before: 'drop', after: 'feed', clue: 'hoy' },
    { before: 'feed', after: 'ink', clue: 'feeder' },
    { before: 'ink', after: 'tram', clue: 'kit' },
    { before: 'tram', after: 'bell', clue: 'kit' },
    { before: 'bell', after: 'find', clue: 'hoy' },
    { before: 'find', after: 'six', clue: 'hoy' },
  ],
  conclusions: [
    {
      id: 'june',
      text: 'June Ames wrote the letter and arranged every prediction she could control.',
      correct: true,
    },
    {
      id: 'hoy',
      text: 'Clement Hoy planted it while pretending to lock up.',
      ending:
        'Hoy is so distressed he alphabetises the stamps. The carbon was never in his drawer.',
    },
    {
      id: 'council',
      text: 'The council officer sent it to prove the town is gullible.',
      ending:
        'Adeyemi was outside the entire minute, in full view of a gathering crowd.',
    },
    {
      id: 'real',
      text: 'It really is a letter from tomorrow.',
      ending:
        'Tomorrow comes. It does not write. It also, you notice, does not rain.',
    },
  ],
  motives: [
    {
      id: 'save',
      text: 'To fill the doorway with townspeople the night before the closure vote.',
      correct: true,
    },
    { id: 'sell', text: 'To sell the story to a newspaper for money.' },
    { id: 'scare', text: 'To frighten the postmaster into retiring.' },
    {
      id: 'grief',
      text: 'To comfort someone with a message from a lost relative.',
    },
  ],
  proof: [
    { label: 'Who wrote it', anyOf: ['carbon'] },
    {
      label: 'How the predictions came true',
      anyOf: ['feeder', 'winding', 'kit'],
    },
    { label: 'Why, or why it was no prophecy', anyOf: ['closure', 'weather'] },
  ],
  hints: [
    'A real prophet would not get the weather wrong. Which predictions could a person arrange?',
    'Check what in this room runs on a timer or was recently adjusted, and by whom.',
    'Handwriting leaves a ghost on carbon paper. Whose drawer holds it?',
  ],
  explanation: [
    'The council was to vote the next morning on closing the office for "low public interest".',
    'June wrote the letter at lunchtime, using the noon forecast. Then she arranged the rest: a feeder beside the ink, a favour from her brother, and a bell set forward.',
    'While the postmaster locked the door, she slipped it into the tray beneath a stamp already rolled to tomorrow.',
    'Everything came true except the rain, which nobody can arrange.',
  ],
  solvedEnding: {
    title: 'Public interest',
    text: 'You report what happened. The council reads it, then reads the two hundred signatures, and postpones the vote "pending further interest".',
  },
  puzzle: {
    title: 'Letters around the postmark',
    prompt:
      'The franking ring hides a word, each letter one step back in the alphabet: RZUD',
    answers: ['SAVE'],
    grants: 'petition',
  },
  drop: {
    title: 'Witness statement: the window cleaner',
    body: 'Someone saw a rehearsal of sorts earlier in the week.',
    grants: 'neighbour',
  },
  weekly: {
    numeral: 'IV',
    text: 'Beneath the sorting tray: a brass token stamped IV · R. "Not all my letters are late. Some are keeping count."',
  },
};

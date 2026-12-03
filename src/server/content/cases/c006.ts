import type { CaseDef } from '../../engine/schema';

export const silentOrchestra: CaseDef = {
  id: 'silent-orchestra',
  number: 6,
  title: 'The Silent Orchestra',
  theme: 'Concert hall incident',
  difficulty: 2,
  teaser:
    'For sixty seconds mid-premiere, fifty musicians kept moving and made no sound at all.',
  synopsis:
    'At 21:30, during the premiere at Linden Hall, the music simply stopped, but the orchestra did not. Bows moved, the maestro conducted, and not one note sounded. The critic calls it sabotage. The musicians call it nothing at all.',
  clock: '21:30',
  art: 'concert',
  sceneNote: 'The stage of Linden Hall at the interval.',
  hotspots: [
    {
      id: 'podium',
      label: 'The podium',
      x: 200,
      y: 214,
      look: 'A water glass, a baton, and something small and plastic caught in the carpet.',
      grants: ['blister'],
    },
    {
      id: 'score',
      label: "The conductor's score",
      x: 200,
      y: 140,
      look: 'Heavily pencilled, page open at the silent minute.',
      grants: ['score'],
    },
    {
      id: 'chair',
      label: "The concertmaster's stand",
      x: 102,
      y: 190,
      look: 'Tucked behind the part is a folded rehearsal note.',
      grants: ['pact'],
    },
    {
      id: 'kit',
      label: "The stagehand's kit",
      x: 340,
      y: 232,
      look: 'Gaffer tape, spare strings, and a sign-out card.',
      grants: ['signout'],
    },
    {
      id: 'desk',
      label: 'The broadcast desk',
      x: 56,
      y: 100,
      look: 'The radio engineer has bookmarked the waveform.',
      grants: ['wave'],
    },
    {
      id: 'seat',
      label: 'A front-row seat',
      x: 66,
      y: 256,
      look: 'A programme, and a camera whose owner has kindly stayed behind.',
      grants: ['photo'],
    },
    {
      id: 'mic',
      label: 'The podium microphone',
      x: 262,
      y: 188,
      look: "Used for the maestro's opening speech. It was never switched off.",
      grants: ['click'],
    },
  ],
  evidence: [
    {
      id: 'blister',
      title: 'An empty battery card',
      kind: 'object',
      source: 'The podium carpet',
      description:
        'A blister card for a very small button cell, size used in hearing aids. One bubble freshly popped.',
      suspects: ['aurel'],
    },
    {
      id: 'score',
      title: 'No rest written',
      kind: 'document',
      source: 'The score',
      description:
        'The full orchestra should be playing, loudly, for the whole minute. No pause, no rest, no pencil mark.',
    },
    {
      id: 'pact',
      title: 'The rehearsal note',
      kind: 'note',
      source: "The concertmaster's stand",
      description:
        '"If I ever lose you, Hana, take them. Don\'t let me flail. — A."',
      suspects: ['aurel', 'hana'],
    },
    {
      id: 'signout',
      title: 'Sign-out card',
      kind: 'document',
      source: "The stagehand's kit",
      time: '21:30',
      description:
        'Item: "A.V. spare cell". Taken from the green-room drawer by J. Lamb.',
      suspects: ['joss'],
    },
    {
      id: 'wave',
      title: 'Broadcast waveform',
      kind: 'audio',
      source: 'The broadcast desk',
      description:
        'First the sound grows ragged as the beat drifts from the players. At 21:30:05 the oboe comes in at the wrong place. At 21:30:11 everything drops to nothing, all at once, as one.',
    },
    {
      id: 'photo',
      title: 'The hovering bow',
      kind: 'photo',
      source: 'Front row',
      description:
        "Hana Itō's bow held a finger's width above the string, moving in perfect strokes. Every string player behind her copies it.",
      suspects: ['hana'],
    },
    {
      id: 'click',
      title: 'The live microphone',
      kind: 'audio',
      source: 'Podium microphone',
      description:
        'In the silence: soft footsteps from the wings arriving, a tiny plastic click, a pause, a long breath out. Then the orchestra roars back.',
    },
    {
      id: 'signal',
      title: "The stagehand's view",
      kind: 'testimony',
      source: 'Joss Lamb',
      description:
        '"They\'d already gone quiet when Hana looked into the wings and tapped her ear, twice. I fetched the cell and slid along behind the basses to the podium."',
      suspects: ['joss', 'hana'],
    },
    {
      id: 'chose',
      title: '"My interpretation"',
      kind: 'testimony',
      source: 'Aurel Vance',
      description:
        '"The silence was entirely my interpretation. I planned every second."',
      suspects: ['aurel'],
    },
    {
      id: 'nod',
      title: 'A raised chin',
      kind: 'testimony',
      source: 'Marguerite Soames',
      description:
        '"Just after he fiddled by his ear, he lifted his chin and nodded to Hana. A moment later we were playing again."',
      suspects: ['marguerite'],
    },
    {
      id: 'review',
      title: "The critic's margin",
      kind: 'note',
      source: 'Felix Orr',
      description:
        '"Beat adrift from bar 96. Maestro apparently conducting a different piece."',
      suspects: ['felix'],
    },
    {
      id: 'pencil',
      title: "Hana's private mark",
      kind: 'note',
      source: 'The note numbers',
      description:
        'In tiny letters on her part: "Watch his eyes, not his hands."',
      bonus: true,
      suspects: ['hana'],
    },
    {
      id: 'usher',
      title: "An usher's memory",
      kind: 'audio',
      source: 'Evidence bulletin',
      description:
        '"At the afternoon rehearsal he asked me to repeat myself three times."',
      bonus: true,
      suspects: ['aurel'],
    },
  ],
  suspects: [
    {
      id: 'aurel',
      name: 'Aurel Vance',
      role: 'Conductor',
      personality: 'Grand, proud, listens a fraction too hard.',
      portrait: {
        skin: '#e4bfa5',
        hair: '#dcd8d0',
        hairStyle: 'long',
        coat: '#1d1d22',
      },
      statement: 'Art does not require your understanding.',
      alibi: 'On the podium before a thousand people.',
      questions: [
        {
          id: 'why',
          text: 'Why did the orchestra fall silent?',
          answer:
            'The silence was entirely my interpretation. I planned every second.',
          grants: ['chose'],
        },
        {
          id: 'ears',
          text: 'How is your hearing these days?',
          answer: '(A long pause.) What an extraordinary thing to ask.',
          requires: { evidence: ['blister'] },
        },
      ],
      challenges: [
        {
          evidence: 'score',
          response:
            'A score is a suggestion. (He does not believe this. Nobody who knows him would.)',
        },
        {
          evidence: 'pact',
          response: 'Where did you... Please put that away.',
        },
      ],
      deflect: ['Trivia.', 'Speak up if it matters.'],
    },
    {
      id: 'hana',
      name: 'Hana Itō',
      role: 'Concertmaster',
      personality: 'Composed, loyal, says less than she knows.',
      portrait: {
        skin: '#ebc7a6',
        hair: '#12100f',
        hairStyle: 'bun',
        coat: '#23262b',
        accessory: 'earrings',
      },
      statement: 'We played what was needed.',
      alibi: 'First chair, in plain sight.',
      questions: [
        {
          id: 'lead',
          text: 'Who do the strings follow?',
          answer: 'Him. And when they cannot, me.',
        },
        {
          id: 'bow',
          text: 'Was your bow touching the string?',
          answer: 'You have a photograph, so you know it was not.',
          requires: { evidence: ['photo'] },
        },
      ],
      challenges: [
        {
          evidence: 'blister',
          response: 'Please keep your voice down when you say what that is.',
        },
        {
          evidence: 'signal',
          response: 'Joss is a good man with a poor grasp of discretion.',
        },
      ],
      deflect: ["I couldn't say.", 'That is a matter for the maestro.'],
    },
    {
      id: 'joss',
      name: 'Joss Lamb',
      role: 'Stagehand',
      personality: 'Honest to a fault, trying not to be.',
      portrait: {
        skin: '#c5906c',
        hair: '#503726',
        hairStyle: 'cap',
        coat: '#3a4236',
      },
      statement: 'I only fetched a thing.',
      alibi: 'In the wings, mostly.',
      questions: [
        {
          id: 'saw',
          text: 'What did you see from the wings?',
          answer:
            "They'd already gone quiet when Hana looked over and tapped her ear, twice. I fetched the cell and slid along behind the basses to the podium.",
          grants: ['signal'],
          requires: { evidence: ['signout'] },
        },
        {
          id: 'job',
          text: 'What are you responsible for?',
          answer:
            'Chairs, stands, strings, and whatever the maestro keeps in the green room.',
        },
      ],
      challenges: [
        {
          evidence: 'click',
          response:
            "Little battery door. Stiff. I didn't know that mic was hot.",
        },
      ],
      deflect: ['Not my gear.', 'I just stack chairs.'],
    },
    {
      id: 'marguerite',
      name: 'Marguerite Soames',
      role: 'Second oboe',
      personality: 'Ambitious, precise, misses nothing.',
      portrait: {
        skin: '#f2d3bd',
        hair: '#8e3b2e',
        hairStyle: 'bob',
        coat: '#2a2430',
        accessory: 'glasses',
      },
      statement: 'The early entry was not my mistake.',
      alibi: 'In the winds, counting.',
      questions: [
        {
          id: 'entry',
          text: 'Why did the oboe come in wrong?',
          answer: 'We came in where he pointed. He pointed in the wrong place.',
        },
        {
          id: 'end',
          text: 'How did the silence end?',
          answer:
            'Just after he fiddled by his ear, he lifted his chin and nodded to Hana. A moment later we were playing again.',
          grants: ['nod'],
        },
      ],
      challenges: [
        {
          evidence: 'wave',
          response: 'There. Five seconds in. Following him exactly.',
        },
      ],
      deflect: ['I only count my own bars.', 'No opinion. For once.'],
    },
    {
      id: 'felix',
      name: 'Felix Orr',
      role: 'Critic',
      personality: 'Delighted by scandal.',
      portrait: {
        skin: '#dfae8c',
        hair: '#2f2a26',
        hairStyle: 'crop',
        coat: '#50443a',
        accessory: 'moustache',
      },
      statement: 'Mutiny. In evening dress.',
      alibi: 'Row C, scribbling.',
      questions: [
        {
          id: 'notes',
          text: 'What did you write down?',
          answer: 'Read it. My margins are where the truth lives.',
          grants: ['review'],
        },
      ],
      challenges: [
        {
          evidence: 'pact',
          response:
            '...Ah. That would make a much worse column and a much better evening.',
        },
      ],
      deflect: ['Dull.', 'Will it make a headline?'],
    },
  ],
  links: [
    {
      a: 'chose',
      b: 'score',
      kind: 'contradicts',
      insight:
        'He claims the silence was planned. His own heavily marked score has the full orchestra thundering.',
    },
    {
      a: 'wave',
      b: 'review',
      kind: 'supports',
      insight:
        'The beat drifted before anything went quiet. Something was wrong with the conductor first.',
      proves: ['drift', 'oboe'],
    },
    {
      a: 'blister',
      b: 'signout',
      kind: 'connects',
      insight:
        'A spare cell signed out at 21:30, and its empty card at the podium.',
    },
    {
      a: 'photo',
      b: 'pact',
      kind: 'connects',
      insight: '"Take them", he wrote. Her bow shows her doing exactly that.',
    },
    {
      a: 'signal',
      b: 'click',
      kind: 'supports',
      insight:
        'Footsteps from the wings, then a battery door: the stagehand arriving.',
      proves: ['walk', 'cell'],
    },
  ],
  events: [
    {
      id: 'drift',
      second: 0,
      text: 'The beat and the music begin to come apart.',
      truth: "Aurel's hearing aid dies. He conducts on, hearing nothing.",
      refs: ['wave', 'review'],
      x: 200,
      y: 140,
    },
    {
      id: 'oboe',
      second: 5,
      text: 'The oboe enters in the wrong place.',
      truth: 'The winds follow his hand into the wall.',
      refs: ['wave'],
      x: 280,
      y: 120,
    },
    {
      id: 'hush',
      second: 11,
      text: 'The whole orchestra mimes: bows move, nothing sounds.',
      truth: 'Hana lifts her bow off the string and fifty players follow her.',
      refs: ['photo', 'wave'],
      x: 102,
      y: 190,
    },
    {
      id: 'ear',
      second: 19,
      text: 'The concertmaster taps her ear toward the wings.',
      truth: 'Two taps. Joss understands.',
      refs: ['signal'],
      x: 130,
      y: 170,
    },
    {
      id: 'walk',
      second: 33,
      text: 'Soft footsteps cross behind the basses.',
      truth: 'Joss carries one very small battery very carefully.',
      refs: ['signal', 'click'],
      x: 340,
      y: 160,
    },
    {
      id: 'cell',
      second: 44,
      text: 'A tiny plastic click at the podium.',
      truth: 'The battery door shuts. Sound floods back for one man.',
      refs: ['click', 'blister'],
      x: 200,
      y: 214,
    },
    {
      id: 'chin',
      second: 52,
      text: 'The conductor lifts his chin and nods.',
      truth: 'He hears again, and understands what they did.',
      refs: ['nod'],
      x: 200,
      y: 150,
    },
    {
      id: 'roar',
      second: 60,
      text: 'The music returns at full strength.',
      truth: 'Together, on his downbeat.',
      refs: ['click', 'nod'],
      x: 200,
      y: 90,
    },
  ],
  order: [
    { before: 'drift', after: 'oboe', clue: 'wave' },
    { before: 'oboe', after: 'hush', clue: 'wave' },
    { before: 'hush', after: 'ear', clue: 'signal' },
    { before: 'ear', after: 'walk', clue: 'signal' },
    { before: 'walk', after: 'cell', clue: 'click' },
    { before: 'cell', after: 'chin', clue: 'nod' },
    { before: 'chin', after: 'roar', clue: 'nod' },
  ],
  conclusions: [
    {
      id: 'hana',
      text: "Hana led the orchestra into silence to cover the maestro's dead hearing aid.",
      correct: true,
    },
    {
      id: 'mutiny',
      text: 'The musicians staged a mutiny against an overbearing conductor.',
      ending:
        'The union is baffled. Mutineers rarely send someone running to help the captain.',
    },
    {
      id: 'art',
      text: "It was the conductor's planned artistic statement.",
      ending:
        'Aurel accepts the praise, and the next night cannot repeat a moment of it.',
    },
    {
      id: 'oboe',
      text: 'Marguerite sabotaged the entry to take over the section.',
      ending:
        'Marguerite plays you the recording four times. She came in precisely where she was pointed.',
    },
  ],
  motives: [
    {
      id: 'dignity',
      text: 'To protect his dignity: a deliberate-looking hush is better than a public collapse.',
      correct: true,
    },
    { id: 'protest', text: 'To protest at unpaid rehearsals.' },
    { id: 'fame', text: 'To make the premiere famous.' },
    { id: 'replace', text: 'To show the board he should be replaced.' },
  ],
  proof: [
    {
      label: 'Something failed on the podium',
      anyOf: ['blister', 'signout', 'click'],
    },
    { label: 'Who took charge', anyOf: ['photo', 'signal'] },
    {
      label: 'It was agreed, not planned or hostile',
      anyOf: ['pact', 'score'],
    },
  ],
  hints: [
    'The sound went ragged before it went silent. Who was out of step first?',
    'What is the smallest thing on the podium, and who fetches such things?',
    'The stagehand will talk once you can show him his own sign-out card.',
  ],
  explanation: [
    "At 21:30 the maestro's hearing aid died. He conducted on, a few bars adrift, and the winds followed him into chaos.",
    'Hana had a standing instruction: if he ever lost them, take the orchestra. She lifted her bow from the string, and the whole orchestra copied her.',
    'To a thousand people it looked like an astonishing, deliberate hush. Meanwhile the stagehand delivered a fresh cell.',
    'He fitted it, heard the silence, understood, and nodded.',
  ],
  solvedEnding: {
    title: 'Not a note out of place',
    text: 'You file the report in the plainest words you can, and mark it private. Hana nods once, the way an orchestra says thank you.',
  },
  puzzle: {
    title: 'Numbers under the stave',
    prompt: 'Pencilled under the first violin part: 23-1-20-3-8  (A is 1).',
    answers: ['WATCH'],
    grants: 'pencil',
  },
  drop: {
    title: 'Witness statement: the front of house',
    body: 'An usher remembers something from the afternoon rehearsal.',
    grants: 'usher',
  },
  weekly: {
    numeral: 'V',
    text: 'Under the podium carpet: a brass token stamped V · I. "The kindest minute I ever heard had nothing in it."',
  },
};

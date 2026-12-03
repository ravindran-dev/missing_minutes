import type { CaseDef } from '../../engine/schema';

export const backwardsClock: CaseDef = {
  id: 'backwards-clock',
  number: 5,
  title: 'The Clock That Ran Backwards',
  theme: 'Town-wide phenomenon',
  difficulty: 2,
  teaser:
    'Every electric clock in Mossford stopped at 4:07. One carried on, in the wrong direction.',
  synopsis:
    "For sixty seconds before dawn, Mossford's electric clocks stood still. In the window of Thrupp & Daughter, one restored 1930s clock was seen sweeping merrily anticlockwise. The mayor has already ordered omen-themed tea towels.",
  clock: '04:07',
  art: 'clockshop',
  sceneNote: "The clockmaker's window on Clockmakers' Row.",
  hotspots: [
    {
      id: 'old',
      label: 'The backwards clock',
      x: 200,
      y: 112,
      look: 'A handsome 1930s electric clock with a self-starting motor. Round the back, two tiny screw holes hold nothing.',
      grants: ['holes'],
    },
    {
      id: 'apron',
      label: 'The apprentice apron',
      x: 60,
      y: 150,
      look: 'Hanging by the bench, pockets full of tins.',
      grants: ['pawl'],
    },
    {
      id: 'bench',
      label: 'The repair tickets',
      x: 112,
      y: 226,
      look: 'A spike of carbon-copy job slips.',
      grants: ['slip'],
    },
    {
      id: 'book',
      label: 'A workshop manual',
      x: 288,
      y: 232,
      look: 'Open, spine cracked, with a pressed bus ticket for a bookmark.',
      grants: ['manual'],
    },
    {
      id: 'street',
      label: 'The stopped station clock',
      x: 340,
      y: 70,
      look: 'Visible across the street, its hands at seven minutes past four plus a whisker.',
      grants: ['station'],
    },
    {
      id: 'meter',
      label: 'The shop meter',
      x: 346,
      y: 170,
      look: 'A modern smart meter bolted incongruously among the brass.',
      grants: ['meter'],
    },
  ],
  evidence: [
    {
      id: 'holes',
      title: 'Two empty screw holes',
      kind: 'object',
      source: 'The backwards clock',
      description:
        'A small part has been removed from beside the motor. The metal underneath is still bright.',
    },
    {
      id: 'pawl',
      title: 'A tiny sprung catch',
      kind: 'object',
      source: 'The apron pocket',
      description:
        'In a tin: a sprung catch on a plate with two screws. The apron is stitched "WREN".',
      suspects: ['wren'],
    },
    {
      id: 'slip',
      title: 'Job slip 311',
      kind: 'document',
      source: 'The repair spike',
      time: 'Yesterday',
      description:
        '"1930s mains clock. Customer complains of rattle. Took off the little catch, rattle gone!! — W.C."',
      suspects: ['wren'],
    },
    {
      id: 'manual',
      title: 'The manual, page 40',
      kind: 'document',
      source: 'The workbench',
      description:
        '"A self-starting mains motor will run whichever way it is first jolted. The reverse catch alone prevents backward running." So: with no catch, once it stirs, it may well sweep the wrong way.',
    },
    {
      id: 'station',
      title: 'Station clock',
      kind: 'photo',
      source: 'Across the street',
      description:
        'Stopped seven seconds past 04:07. Like every mains clock in town, it halted the instant supply failed and restarted when supply returned.',
    },
    {
      id: 'meter',
      title: 'Smart meter trace',
      kind: 'log',
      source: 'The shop wall',
      time: '04:07:33',
      description:
        "Supply lost 04:07:07. Restored 04:07:33, with a sharp jolt. Clockmakers' Row is on the priority feeder with the clinic.",
    },
    {
      id: 'switch',
      title: 'Substation switching sheet',
      kind: 'document',
      source: 'Sunita Rao',
      description:
        'Planned work. "04:07:00 open main switch; lamps drop out within seconds. Restore priority feeder first. All feeders live by 04:08:00."',
      suspects: ['rao'],
    },
    {
      id: 'baker',
      title: "The baker's doorway",
      kind: 'testimony',
      source: 'Mrs. Gale',
      description:
        '"Lamps went out. Then ours came back on the Row while the rest of town stayed black. I saw that old clock give a shudder, then off it went the wrong way. I watched a good few seconds before I yelled. Then the whole town lit up."',
      suspects: ['gale'],
    },
    {
      id: 'dusted',
      title: '"Only dusted it"',
      kind: 'testimony',
      source: 'Wren Calloway',
      description: '"That one? I only dusted it. Never had the back off."',
      suspects: ['wren'],
    },
    {
      id: 'towels',
      title: 'The tea towel order',
      kind: 'document',
      source: 'Mayor Hobbs',
      description:
        '500 "Mossford: Where Time Turns Back" towels, ordered at 09:15 this morning. After the event.',
      suspects: ['hobbs'],
    },
    {
      id: 'diary',
      title: "Idris's pencil diary",
      kind: 'note',
      source: 'Mirror writing',
      description:
        '"Told W. never to remove a part without asking what it is for. Will tell again."',
      bonus: true,
      suspects: ['idris', 'wren'],
    },
    {
      id: 'notice',
      title: 'The unread notice',
      kind: 'document',
      source: 'Evidence bulletin',
      description:
        "A leaflet announcing a one-minute planned outage, found unopened under half the town's doormats.",
      bonus: true,
    },
  ],
  suspects: [
    {
      id: 'idris',
      name: 'Idris Thrupp',
      role: 'Clockmaker',
      personality: 'Slow-spoken, kind, particular.',
      portrait: {
        skin: '#e0b596',
        hair: '#cfc8bb',
        hairStyle: 'long',
        coat: '#4a3b2c',
        accessory: 'monocle',
      },
      statement: 'Clocks do not go backwards. Clocks are made to.',
      alibi: 'Asleep upstairs.',
      questions: [
        {
          id: 'how',
          text: 'How could a clock run backwards?',
          answer:
            'An old self-starting motor has no opinion about direction. We give it one, with a little part. See the manual.',
        },
        {
          id: 'who',
          text: 'Who last worked on it?',
          answer:
            'It was on the apprentice shelf. Wren keeps slips on the spike.',
          requires: { evidence: ['holes'] },
        },
      ],
      challenges: [
        {
          evidence: 'pawl',
          response:
            'That is the reverse catch. It should be inside the clock. Oh, Wren.',
        },
      ],
      deflect: [
        'Hm. Not my department.',
        'I would have to think about that over tea.',
      ],
    },
    {
      id: 'wren',
      name: 'Wren Calloway',
      role: 'Apprentice',
      personality: 'Eager, proud of fixes, allergic to the word "removed".',
      portrait: {
        skin: '#f0cdb2',
        hair: '#b4552f',
        hairStyle: 'bob',
        coat: '#56704f',
      },
      statement: 'It was ticking lovely when I went home.',
      alibi: 'At home, asleep.',
      questions: [
        {
          id: 'touch',
          text: 'Did you work on that clock?',
          answer: 'That one? I only dusted it. Never had the back off.',
          grants: ['dusted'],
        },
        {
          id: 'tin',
          text: 'What do you keep in your apron?',
          answer: 'Spares! Bits! Things that rattle!',
          requires: { evidence: ['holes'] },
        },
      ],
      challenges: [
        {
          evidence: 'slip',
          response:
            '...All right. It rattled. I fixed the rattle. Very successfully.',
        },
        {
          evidence: 'manual',
          response: '"Alone prevents backward running." Alone. Right.',
        },
      ],
      deflect: ['No clue, honest.', 'Is that brass? No? Then no.'],
    },
    {
      id: 'hobbs',
      name: 'Mayor Hobbs',
      role: 'Mayor',
      personality: 'Sees opportunity in every omen.',
      portrait: {
        skin: '#e8bc9e',
        hair: '#4d3b30',
        hairStyle: 'bald',
        coat: '#6e2f34',
        accessory: 'moustache',
      },
      statement: 'A sign! Possibly a gift shop.',
      alibi: 'Asleep with the official chain on.',
      questions: [
        {
          id: 'plan',
          text: 'Did you arrange this?',
          answer:
            'I wish I had. I only monetised it. Order went in after breakfast.',
          grants: ['towels'],
        },
      ],
      challenges: [
        {
          evidence: 'switch',
          response:
            'Planned work? They send those leaflets to me. I have never opened one.',
        },
      ],
      deflect: [
        'No comment before the press release.',
        'Could it go on a mug?',
      ],
    },
    {
      id: 'rao',
      name: 'Sunita Rao',
      role: 'Grid engineer',
      personality: 'Dry, tired, correct.',
      portrait: {
        skin: '#a8714f',
        hair: '#14100e',
        hairStyle: 'long',
        coat: '#c28b2c',
        accessory: 'headset',
      },
      statement: 'It was a planned switch. We posted leaflets.',
      alibi: 'At the substation, on the record.',
      questions: [
        {
          id: 'sheet',
          text: 'What exactly did you do at 04:07?',
          answer:
            'Opened the main, reclosed the priority feeder, then everything else. Here is the sheet.',
          grants: ['switch'],
        },
      ],
      challenges: [
        {
          evidence: 'meter',
          response:
            'That matches. Priority street back first, with a thump. It always thumps.',
        },
      ],
      deflect: [
        'Not electrical, not mine.',
        'I have been awake since yesterday.',
      ],
    },
    {
      id: 'gale',
      name: 'Mrs. Gale',
      role: 'Baker, early riser',
      personality: 'Observant, floury, enjoys a ghost story.',
      portrait: {
        skin: '#d9a98a',
        hair: '#8b7d70',
        hairStyle: 'bun',
        coat: '#9a8466',
        accessory: 'scarf',
      },
      statement: 'I saw it with my own eyes, and they were open.',
      alibi: 'Proving dough two doors down.',
      questions: [
        {
          id: 'saw',
          text: 'What did you see?',
          answer:
            'Lamps went out. Then ours came back on the Row while the rest of town stayed black. That old clock gave a shudder, then off it went the wrong way. I watched a good few seconds before I yelled. Then the whole town lit up.',
          grants: ['baker'],
        },
      ],
      challenges: [
        {
          evidence: 'station',
          response:
            "That one stopped dead, like the rest. Only Idris's window had ideas.",
        },
      ],
      deflect: ["Couldn't tell you, pet.", 'Is it about bread?'],
    },
  ],
  links: [
    {
      a: 'holes',
      b: 'pawl',
      kind: 'connects',
      insight: 'The catch in the tin fits the two bright holes exactly.',
    },
    {
      a: 'dusted',
      b: 'slip',
      kind: 'contradicts',
      insight:
        'Only dusted, says Wren. "Took off the little catch", says Wren\'s own job slip.',
    },
    {
      a: 'switch',
      b: 'meter',
      kind: 'supports',
      insight:
        'The planned switch and the meter agree: the Row came back first, half a minute early.',
      proves: ['dark', 'row'],
    },
    {
      a: 'manual',
      b: 'meter',
      kind: 'connects',
      insight:
        'A motor with no catch, handed a sharp jolt as power returned: it can set off in reverse.',
      proves: ['row', 'stir'],
    },
    {
      a: 'station',
      b: 'baker',
      kind: 'supports',
      insight:
        'Ordinary mains clocks stayed stopped until their own supply returned. Only the Row had power early.',
    },
  ],
  events: [
    {
      id: 'open',
      second: 0,
      text: 'A switch is thrown at the substation.',
      truth: 'Rao opens the main switch, exactly as planned.',
      refs: ['switch'],
      x: 340,
      y: 170,
    },
    {
      id: 'dark',
      second: 7,
      text: 'Lamps fail and every mains clock halts.',
      truth: 'Mossford stops at seven seconds past 04:07.',
      refs: ['station', 'meter'],
      x: 340,
      y: 70,
    },
    {
      id: 'row',
      second: 33,
      text: 'Power returns to one street alone.',
      truth: "The priority feeder slams back in for Clockmakers' Row.",
      refs: ['meter', 'baker'],
      x: 346,
      y: 170,
    },
    {
      id: 'stir',
      second: 38,
      text: 'The restored clock shudders into life.',
      truth: 'Jolted with no catch to guide it, the motor picks a direction.',
      refs: ['holes', 'baker'],
      x: 200,
      y: 112,
    },
    {
      id: 'back',
      second: 44,
      text: 'Its hands are clearly sweeping anticlockwise.',
      truth: 'It picks the wrong one, and commits.',
      refs: ['baker', 'manual'],
      x: 200,
      y: 112,
    },
    {
      id: 'yell',
      second: 52,
      text: 'A shout goes up from the bakery doorway.',
      truth: 'Mrs. Gale has seen enough.',
      refs: ['baker'],
      x: 60,
      y: 90,
    },
    {
      id: 'all',
      second: 60,
      text: 'The whole town lights up again.',
      truth:
        'All feeders live. Every other clock resumes, the right way round.',
      refs: ['switch'],
      x: 200,
      y: 50,
    },
  ],
  order: [
    { before: 'open', after: 'dark', clue: 'switch' },
    { before: 'dark', after: 'row', clue: 'baker' },
    { before: 'row', after: 'stir', clue: 'baker' },
    { before: 'stir', after: 'back', clue: 'manual' },
    { before: 'back', after: 'yell', clue: 'baker' },
    { before: 'yell', after: 'all', clue: 'baker' },
  ],
  conclusions: [
    {
      id: 'motor',
      text: 'A planned power switch jolted a clock whose reverse catch Wren had removed.',
      correct: true,
    },
    {
      id: 'mayor',
      text: 'Mayor Hobbs rigged the outage and the clock to create a tourist attraction.',
      ending:
        'The mayor would love the credit but cannot operate a toaster. The towels remain unsold.',
    },
    {
      id: 'idris',
      text: 'Idris built a trick clock to advertise the shop.',
      ending:
        'Idris is so hurt he closes for a week. The clock was only ever a customer repair.',
    },
    {
      id: 'time',
      text: "Time itself briefly reversed on Clockmakers' Row.",
      ending:
        'You stand on the Row at 04:07 for nine consecutive nights. You age normally throughout.',
    },
  ],
  motives: [
    {
      id: 'rattle',
      text: 'No one meant it: the part came off simply to cure a rattle.',
      correct: true,
    },
    { id: 'money', text: 'To sell souvenirs and bring visitors.' },
    { id: 'advert', text: 'To advertise a struggling family business.' },
    { id: 'revenge', text: 'To embarrass the clockmaker after an argument.' },
  ],
  proof: [
    { label: 'Why the clocks stopped', anyOf: ['switch', 'meter', 'station'] },
    { label: 'Why this clock could reverse', anyOf: ['manual', 'holes'] },
    { label: 'Who removed the safeguard', anyOf: ['slip', 'pawl'] },
  ],
  hints: [
    'Two separate questions: why did clocks stop, and why was one different? Answer them separately.',
    'The odd clock is missing something. Search the workshop for it.',
    "Wren's story and Wren's paperwork disagree. The manual explains why that matters.",
  ],
  explanation: [
    'The grid engineer carried out a planned sixty-second switch. Every mains clock stopped.',
    "Clockmakers' Row shares the clinic's priority feeder, so it came back half a minute early, with a jolt.",
    'The day before, Wren had removed the reverse catch from a 1930s clock to stop it rattling. Jolted back to life, its motor set off backwards.',
    'No omen. One very successful rattle repair.',
  ],
  solvedEnding: {
    title: 'Rattle restored',
    text: 'Wren refits the catch under supervision. The rattle returns. Everyone is oddly relieved.',
  },
  puzzle: {
    title: 'Mirror writing',
    prompt:
      'Scrawled on the glass, readable only from outside: HCTAC. What is it?',
    answers: ['CATCH'],
    grants: 'diary',
  },
  drop: {
    title: 'Missing document: the council leaflet',
    body: 'A notice that explains a great deal has turned up under a doormat.',
    grants: 'notice',
  },
  weekly: {
    numeral: 'II',
    text: 'Inside the clock case: a brass token stamped II · A. "Backwards is only a way of looking twice."',
  },
};

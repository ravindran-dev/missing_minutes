import type { CaseDef } from '../../engine/schema';

export const vanishingDiamond: CaseDef = {
  id: 'vanishing-diamond',
  number: 1,
  title: 'The Vanishing Diamond',
  theme: 'Museum theft',
  difficulty: 1,
  teaser:
    'At 11:59 PM the museum lights went out. When they returned, the diamond was gone.',
  synopsis:
    'A private evening at the Vellacott Museum is winding down. At 23:59 the east gallery goes black for exactly sixty seconds. When the lights return, the velvet cushion that held the Tidewater Star is bare, the glass is unbroken, and four people swear they know nothing.',
  clock: '23:59',
  art: 'gallery',
  sceneNote: 'The East Gallery, moments after the lights returned.',
  hotspots: [
    {
      id: 'case',
      label: 'The empty display case',
      x: 200,
      y: 168,
      look: 'The glass is whole and the lid is shut. No scratches round the lock: somebody opened it politely.',
      grants: ['lock'],
      deeper: {
        prompt: 'Lift the velvet cushion',
        text: 'Under the velvet is a flat pressure pad wired to a tiny logger. The conservator uses it to catch tremors. It also notices theft.',
        grants: ['pad'],
      },
    },
    {
      id: 'fuse',
      label: 'The service cupboard',
      x: 48,
      y: 150,
      look: 'No tripped breaker, no scorch marks. But something is plugged between the gallery lights and the wall.',
      grants: ['timer'],
    },
    {
      id: 'post',
      label: 'A fallen brass post',
      x: 326,
      y: 246,
      look: 'One rope post lies on its side beside the east door, its dome freshly dented.',
      grants: ['post'],
    },
    {
      id: 'floor',
      label: 'The polished floor',
      x: 126,
      y: 250,
      look: 'The parquet was waxed after the guests left the gallery. It has kept every mark since.',
      grants: ['wax'],
    },
    {
      id: 'bin',
      label: 'The cloakroom basket',
      x: 356,
      y: 168,
      look: 'Programmes, a napkin, a cocktail stick, and one crumpled till receipt.',
      grants: ['receipt'],
    },
    {
      id: 'desk',
      label: "The guard's desk",
      x: 66,
      y: 222,
      look: 'A clipboard of evening condition reports sits under a cold mug.',
      grants: ['report'],
    },
    {
      id: 'window',
      label: 'The tall window',
      x: 282,
      y: 74,
      look: 'Latched from inside. A boot print on the sill has caught the eye of everyone who walked past.',
      grants: ['boot'],
    },
  ],
  evidence: [
    {
      id: 'lock',
      title: 'An unforced lock',
      kind: 'object',
      source: 'The empty display case',
      description:
        'The case was opened with a key. Nothing was picked, levered or broken.',
    },
    {
      id: 'pad',
      title: 'Cushion sensor log',
      kind: 'log',
      source: 'Under the velvet',
      time: '23:59:38',
      description: 'One entry for the night: WEIGHT REMOVED at 23:59:38.',
    },
    {
      id: 'timer',
      title: 'A plug-in timer',
      kind: 'object',
      source: 'The service cupboard',
      description:
        'A brand-new mechanical timer on the gallery lighting circuit, pinned to switch OFF at 23:59 and ON again at 00:00.',
    },
    {
      id: 'post',
      title: 'The dented rope post',
      kind: 'object',
      source: 'Beside the east door',
      description:
        'A heavy brass post, knocked over onto stone. Nobody remembers it falling before the blackout. It stands far from the display case.',
    },
    {
      id: 'wax',
      title: 'Round marks in fresh wax',
      kind: 'photo',
      source: 'The polished floor',
      description:
        'Floor waxed at 23:30, after guests left. A line of round, coin-wide dots runs beside one set of shoe prints: from the entrance to the display case, and back again.',
      suspects: ['vane'],
    },
    {
      id: 'receipt',
      title: 'A till receipt',
      kind: 'document',
      source: 'The cloakroom basket',
      time: 'Yesterday 16:20',
      description: 'One plug-in timer, paid by a card ending 0417. No name.',
    },
    {
      id: 'report',
      title: 'Evening condition report',
      kind: 'document',
      source: "The guard's desk",
      time: '18:00',
      description:
        '"Case glass cleaned and checked. Lid not opened. I.M." Her thumbprint is still on the corner of the glass.',
      suspects: ['marr'],
    },
    {
      id: 'boot',
      title: 'Boot print on the sill',
      kind: 'photo',
      source: 'The tall window',
      description:
        "The mud is pale, cracked and bone dry. Tonight's rain started at 23:20. The latch is closed from inside.",
      suspects: ['pim'],
    },
    {
      id: 'heard',
      title: 'What the guard heard',
      kind: 'testimony',
      source: 'Theo Ambry',
      description:
        '"It went black. THEN something metal hit the floor by the east door. Then steps heading for the middle of the room: tap, step, tap. I ran for my torch. When I got back my beam sat on an empty cushion a good few seconds before the lights returned."',
      suspects: ['theo'],
    },
    {
      id: 'radio',
      title: 'The open radio channel',
      kind: 'audio',
      source: "Theo's shoulder radio",
      description:
        'Recorded in order: a clang. Uneven taps coming closer. The taps stop. A dry squeak, like a screw thread, then a small click. Taps moving away. A door bangs and Theo shouts "Nobody move!"',
    },
    {
      id: 'loan',
      title: 'The loan agreement',
      kind: 'document',
      source: 'Dr. Marr',
      description:
        "Two keys to the case: the conservator holds one, the lender keeps the other. Insurance on the stone was doubled ten days ago. Lender's payment card: ending 0417.",
      suspects: ['marr', 'vane'],
    },
    {
      id: 'lablog',
      title: 'Lab door log',
      kind: 'log',
      source: 'Dr. Marr',
      time: '23:57 – 00:02',
      description:
        'The conservation lab badge reader: Marr in at 23:57, out at 00:02. The lab has one door.',
      suspects: ['marr'],
    },
    {
      id: 'still',
      title: '"I did not move an inch"',
      kind: 'testimony',
      source: 'Cassius Vane',
      description:
        '"I stood just inside the entrance. I couldn\'t see my own hand, so I did not move an inch until the lights came back."',
      suspects: ['vane'],
    },
    {
      id: 'cane',
      title: 'A cane that rings hollow',
      kind: 'object',
      source: 'Cassius Vane',
      description:
        'Vane will not hand it over. Its tip is a round ferrule, coin-wide. Under the silver knob is a seam that looks very much like a screw thread.',
      suspects: ['vane'],
    },
    {
      id: 'jeweller',
      title: "A jeweller's slip",
      kind: 'note',
      source: 'The cipher on the receipt',
      description:
        '"Replica set and ready. Collect Friday. As discussed, nobody looks inside a walking stick."',
      bonus: true,
      suspects: ['vane'],
    },
    {
      id: 'broker',
      title: "The insurer's call",
      kind: 'audio',
      source: 'Evidence bulletin',
      description:
        'A message left this afternoon: "Mr. Vane, confirming your new cover on the Tidewater Star pays in full for loss during any museum power failure."',
      bonus: true,
      suspects: ['vane'],
    },
  ],
  suspects: [
    {
      id: 'theo',
      name: 'Theo Ambry',
      role: 'Night guard',
      personality:
        'Methodical, a little wounded that this happened on his shift.',
      portrait: {
        skin: '#9c6b4a',
        hair: '#241d1a',
        hairStyle: 'cap',
        coat: '#344B40',
        accessory: 'moustache',
      },
      statement: 'Sixteen years and I never lost so much as a leaflet.',
      alibi:
        'At the east desk, then the torch cupboard just outside the gallery.',
      questions: [
        {
          id: 'heard',
          text: 'What happened in the dark?',
          answer:
            'It went black. THEN something metal hit the floor over by the east door. After that, footsteps toward the middle: tap, step, tap. Odd rhythm. I bolted for my torch.',
          grants: ['heard'],
        },
        {
          id: 'record',
          text: 'Does anything record at night?',
          answer:
            'My radio. I leave the channel open on late events. It caught the whole minute, if you can stomach listening to me panic.',
          grants: ['radio'],
          requires: { asked: ['theo.heard'] },
        },
        {
          id: 'stick',
          text: 'Who here walks with a stick?',
          answer:
            'Only Mr. Vane. Silver knob. Never lets it out of his hand, not even at the buffet.',
          requires: { evidence: ['wax'] },
        },
      ],
      challenges: [
        {
          evidence: 'timer',
          response:
            "That's no part of our kit. Whoever plugged that in knew exactly how long they wanted it dark.",
        },
        {
          evidence: 'post',
          response:
            'By the east door, yes. If someone wanted me looking the wrong way, that would do it.',
        },
      ],
      deflect: [
        "Couldn't tell you anything about that.",
        "I guard it. I don't interpret it.",
        'Ask me about the dark. That I know.',
      ],
    },
    {
      id: 'marr',
      name: 'Dr. Ilse Marr',
      role: 'Gem conservator',
      personality: 'Exact, dry, offended by fingerprints on principle.',
      portrait: {
        skin: '#e8c3a4',
        hair: '#b9b2a6',
        hairStyle: 'bun',
        coat: '#6b5a48',
        accessory: 'glasses',
      },
      statement: 'I have not opened that case in nine days.',
      alibi: 'In the conservation lab writing up loan papers.',
      questions: [
        {
          id: 'keys',
          text: 'Who can open the case?',
          answer:
            'Two keys exist. Mine has not left my wrist. The other stays with the lender. It is all in the loan agreement; read it yourself.',
          grants: ['loan'],
        },
        {
          id: 'where',
          text: 'Can you prove you were in the lab?',
          answer:
            'The door reads my badge both ways. Pull the log. I would welcome it.',
          grants: ['lablog'],
        },
        {
          id: 'stone',
          text: 'Tell me about the stone.',
          answer:
            'Forty-one carats, blue-white, and frankly better looked after by us than by its owner.',
        },
      ],
      challenges: [
        {
          evidence: 'report',
          response:
            'Cleaning the outside of a case is not opening it. I wrote exactly that. Do read to the end.',
        },
        {
          evidence: 'pad',
          response:
            'My sensor. So we know the second it left. At that second I was behind a locked lab door.',
        },
      ],
      deflect: [
        'That is outside my competence, and I do not guess.',
        'Interesting. Not mine.',
      ],
    },
    {
      id: 'vane',
      name: 'Cassius Vane',
      role: 'Lender of the diamond',
      personality: 'Generous, theatrical, tired of being asked things.',
      portrait: {
        skin: '#e2b493',
        hair: '#d9d3c5',
        hairStyle: 'crop',
        coat: '#3a2f33',
        accessory: 'monocle',
      },
      statement:
        'My family has owned the Star for a century. I am the victim here.',
      alibi: 'Standing just inside the gallery entrance.',
      questions: [
        {
          id: 'where',
          text: 'Where were you when it went dark?',
          answer:
            'Just inside the entrance. I could not see my own hand, so I did not move an inch until the lights came back.',
          grants: ['still'],
        },
        {
          id: 'insure',
          text: 'Why double the insurance?',
          answer: 'Prudence. Stones appreciate. So, I find, do questions.',
          requires: { evidence: ['loan'] },
        },
        {
          id: 'cane',
          text: 'May I examine your cane?',
          answer:
            'You may not. Solid hickory, a gift. (He sets it down. It does not sound solid.)',
          grants: ['cane'],
          requires: { evidence: ['radio'] },
        },
      ],
      challenges: [
        {
          evidence: 'wax',
          response:
            'Marks. From earlier, surely. (You remind him the floor was waxed after the guests left.) ... Then I misremember.',
        },
        {
          evidence: 'receipt',
          response: 'Half the city has a card ending in those digits.',
        },
        {
          evidence: 'loan',
          response: 'I keep the second key in a drawer at home. In theory.',
        },
      ],
      deflect: [
        'I fail to see what that has to do with my loss.',
        'Take it up with the museum.',
        'Charming. No.',
      ],
    },
    {
      id: 'pim',
      name: 'Pim Okafor',
      role: 'Lighting technician',
      personality: 'Cheerful, damp, allergic to being blamed for electricity.',
      portrait: {
        skin: '#7a4f38',
        hair: '#191514',
        hairStyle: 'curls',
        coat: '#8a6a34',
        accessory: 'headset',
      },
      statement: 'Not a fault. My wiring does not faint.',
      alibi: 'On the loading step under the awning, alone.',
      questions: [
        {
          id: 'fault',
          text: 'Could a fault cause this?',
          answer:
            'Breakers are clean. A fault is messy. Sixty seconds on the nose is somebody switching it off politely, then back on.',
        },
        {
          id: 'boot',
          text: 'Is that your boot on the sill?',
          answer: 'Yep. Changed a bulb at lunch. Feel it: set like biscuit.',
          requires: { evidence: ['boot'] },
        },
      ],
      challenges: [
        {
          evidence: 'timer',
          response:
            'Cheap domestic thing. I would never. Somebody bought that at a high-street shop.',
        },
      ],
      deflect: ['Above my pay grade.', "If it hasn't got a plug, I'm no help."],
    },
  ],
  links: [
    {
      a: 'still',
      b: 'wax',
      kind: 'contradicts',
      insight:
        'He says he never moved. Round marks in wax laid after the guests left walk from his spot to the case and back.',
      proves: ['taps', 'lift'],
    },
    {
      a: 'heard',
      b: 'wax',
      kind: 'supports',
      insight:
        'Tap, step, tap: the rhythm of someone walking with a stick, and the floor drew it.',
    },
    {
      a: 'receipt',
      b: 'loan',
      kind: 'connects',
      insight:
        "The card that bought the timer is the card on the lender's agreement.",
    },
    {
      a: 'lock',
      b: 'loan',
      kind: 'connects',
      insight:
        'Opened with a key, and only two exist. One of their holders has a locked-door alibi.',
    },
    {
      a: 'radio',
      b: 'cane',
      kind: 'connects',
      insight:
        'A squeaking thread and a click, right where the tapping stopped. Something was unscrewed and shut.',
      proves: ['screw', 'torch'],
    },
  ],
  events: [
    {
      id: 'out',
      second: 0,
      text: 'Every light in the gallery dies.',
      truth: 'The timer Vane planted cuts the lighting circuit.',
      refs: ['timer', 'heard'],
      x: 48,
      y: 150,
    },
    {
      id: 'clang',
      second: 12,
      text: 'Something heavy and metal strikes the floor.',
      truth:
        'Vane tips a rope post by the east door to send the guard the wrong way.',
      refs: ['post', 'heard'],
      x: 326,
      y: 246,
    },
    {
      id: 'taps',
      second: 24,
      text: 'Uneven footsteps cross toward the centre of the room.',
      truth: 'He walks to the case, cane marking every other step.',
      refs: ['wax', 'heard'],
      x: 126,
      y: 250,
    },
    {
      id: 'lift',
      second: 38,
      text: "The cushion's sensor registers that its weight is gone.",
      truth:
        "The lender's own key opens the lid. The Tidewater Star leaves its velvet.",
      refs: ['pad'],
      x: 200,
      y: 168,
    },
    {
      id: 'screw',
      second: 46,
      text: 'A dry squeak of a thread, then a small click.',
      truth:
        'The stone drops into the hollow cane and the silver knob is screwed down.',
      refs: ['radio'],
      x: 170,
      y: 196,
    },
    {
      id: 'torch',
      second: 51,
      text: 'The guard bursts back in with a torch.',
      truth:
        "Theo's beam finds an empty cushion. Vane is already back by the entrance.",
      refs: ['heard'],
      x: 330,
      y: 150,
    },
    {
      id: 'on',
      second: 60,
      text: 'The lights return.',
      truth: 'The timer switches back on, right on schedule.',
      refs: ['timer'],
      x: 200,
      y: 60,
    },
  ],
  order: [
    { before: 'out', after: 'clang', clue: 'heard' },
    { before: 'clang', after: 'taps', clue: 'heard' },
    { before: 'taps', after: 'lift', clue: 'wax' },
    { before: 'lift', after: 'screw', clue: 'radio' },
    { before: 'screw', after: 'torch', clue: 'radio' },
    { before: 'torch', after: 'on', clue: 'heard' },
  ],
  conclusions: [
    {
      id: 'vane',
      text: 'Cassius Vane took his own diamond and carried it out inside his cane.',
      correct: true,
    },
    {
      id: 'marr',
      text: "Dr. Marr slipped it out with the conservator's key.",
      ending:
        'Dr. Marr produces her badge log, then her lawyer. The log places her behind the only door of the lab for the entire minute.',
    },
    {
      id: 'theo',
      text: 'Theo Ambry staged the blackout and pocketed it on his rounds.',
      ending:
        'Theo is suspended for a week. His radio, when someone finally listens, has him on the far side of a banging door while the taps do their work.',
    },
    {
      id: 'pim',
      text: 'Pim Okafor cut the power and came in through the window.',
      ending:
        "The window turns out to be painted shut above the latch, and Pim's boot print is older than the sandwiches.",
    },
  ],
  motives: [
    {
      id: 'insurance',
      text: 'To claim a freshly doubled insurance payout while keeping the stone.',
      correct: true,
    },
    {
      id: 'protect',
      text: 'To protect the stone from being damaged on display.',
    },
    {
      id: 'sell',
      text: 'To sell it quietly and clear a gambling debt of a member of staff.',
    },
    {
      id: 'grudge',
      text: 'To humiliate the museum over a cancelled promotion.',
    },
  ],
  proof: [
    { label: 'Who walked to the case', anyOf: ['wax'] },
    { label: 'Who arranged the darkness', anyOf: ['receipt'] },
    {
      label: 'How it opened, and where the stone went',
      anyOf: ['loan', 'cane', 'lock'],
    },
  ],
  hints: [
    'The blackout lasted exactly sixty seconds. Faults are rarely so punctual. Find what kept the time, then who paid for it.',
    'One person says they did not move. The floor has a different opinion. Try threading the two together.',
    'The receipt and the loan agreement share four digits. Then ask what makes a squeak and a click.',
  ],
  explanation: [
    'Ten days ago Cassius Vane doubled the insurance on the Tidewater Star. Yesterday he bought a plug-in timer with the same card and fitted it to the gallery lights.',
    "In the dark he toppled a rope post by the east door to pull attention there, walked to the case on freshly waxed parquet, and opened it with the lender's key.",
    'The stone went into the hollow shaft of his cane. The thread squeaked as he screwed it shut, and the radio heard it.',
    'He walked back to his spot and announced that he had never left it. The floor had written otherwise.',
  ],
  solvedEnding: {
    title: 'The cane gives up the Star',
    text: 'The silver knob unscrews on the second try. Dr. Marr catches the diamond in a gloved palm and says only: "Nine days. I did tell you."',
  },
  puzzle: {
    title: 'Pencil on the back of the receipt',
    prompt:
      'Someone pencilled a word, each letter pushed three places along the alphabet: FDQH',
    answers: ['CANE'],
    grants: 'jeweller',
  },
  drop: {
    title: 'Recovered message: the insurer',
    body: 'A voicemail released by the museum describes unusually specific new cover on the missing stone.',
    grants: 'broker',
  },
  weekly: {
    numeral: 'III',
    text: 'Taped under the empty plinth: a brass token stamped III · R. Scratched on the back: "A minute is only lost if nobody writes it down."',
  },
};

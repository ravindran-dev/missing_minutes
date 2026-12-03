import type { CaseDef } from '../../engine/schema';

export const signalNowhere: CaseDef = {
  id: 'signal-from-nowhere',
  number: 4,
  title: 'Signal From Nowhere',
  theme: 'Space station anomaly',
  difficulty: 3,
  teaser:
    'Station Kestrel-9 received a transmission dated tomorrow. It knows the commander by name.',
  synopsis:
    "At 06:00 station time the bridge of Kestrel-9 chimes. The incoming message is stamped with tomorrow's date, uses the commander's first name, and seems to remember a solar flare. The crew has one minute of logs and a growing argument.",
  clock: '06:00',
  art: 'station',
  sceneNote: 'The comms bay of Kestrel-9, still smelling of warm circuitry.',
  hotspots: [
    {
      id: 'screen',
      label: 'The message screen',
      x: 200,
      y: 104,
      look: 'The transmission sits open, its date stubbornly in the future.',
      grants: ['message'],
    },
    {
      id: 'rad',
      label: 'The radiation counter',
      x: 52,
      y: 90,
      look: 'A needle gauge with a paper trace curling out beneath it.',
      grants: ['rad'],
    },
    {
      id: 'rack',
      label: 'The comms rack',
      x: 56,
      y: 206,
      look: 'One unit has a freshly lit "restarted" lamp.',
      grants: ['power'],
      deeper: {
        prompt: 'Pull the clock service log',
        text: 'The restart notes where the unit went to find out what day it is.',
        grants: ['clock'],
      },
    },
    {
      id: 'queue',
      label: 'The scheduler terminal',
      x: 342,
      y: 206,
      look: 'Outgoing messages wait here for their release time. One line is marked SENT.',
      grants: ['queue'],
    },
    {
      id: 'dish',
      label: 'The antenna readout',
      x: 338,
      y: 78,
      look: 'Bearing and delay for everything the dish has heard today.',
      grants: ['echo'],
    },
    {
      id: 'booth',
      label: 'The recording booth',
      x: 160,
      y: 236,
      look: 'A cramped booth with a paper logbook, because someone on this station likes paper.',
      grants: ['booklog'],
    },
    {
      id: 'wall',
      label: 'The notice wall',
      x: 262,
      y: 232,
      look: 'Rotas, a photo of a cat on Earth, and a stack of weather bulletins.',
      grants: ['forecast'],
    },
  ],
  evidence: [
    {
      id: 'message',
      title: 'The transmission',
      kind: 'audio',
      source: 'Message screen',
      description:
        '"Ama. Ten years in the big chair. If that flare they keep forecasting shows up, I hope you slept right through it." The voice is distorted. Date stamp: tomorrow.',
      suspects: ['sato'],
    },
    {
      id: 'rad',
      title: 'Particle trace',
      kind: 'log',
      source: 'Radiation counter',
      time: '06:00:00',
      description: 'Flat all night, then a wall of particles at 06:00:00.',
    },
    {
      id: 'power',
      title: 'Brown-out record',
      kind: 'log',
      source: 'Comms rack',
      description:
        '"Single event upset. Comms unit restarting." Triggered by the particle strike, a few seconds after it began.',
    },
    {
      id: 'clock',
      title: 'Clock service log',
      kind: 'log',
      source: 'Comms rack',
      description:
        '"After restart: time restored from backup register. Date now +1 day." The clock came back wrong the moment the unit came back.',
    },
    {
      id: 'queue',
      title: 'The scheduled item',
      kind: 'log',
      source: 'Scheduler terminal',
      description:
        'Item "10YRS", author T.V., recorded two nights ago, release: tomorrow 06:00. Status: SENT today, "release time has passed". Route: outbound via Relay-2 to bridge inbox.',
      suspects: ['teo'],
    },
    {
      id: 'echo',
      title: 'Antenna bearing',
      kind: 'log',
      source: 'Antenna readout',
      description:
        'The "incoming" carrier arrived from our own Relay-2 mirror, 11 seconds after something left this station along the same line. The bridge chime fires only once reception completes.',
    },
    {
      id: 'booklog',
      title: 'Booth logbook',
      kind: 'document',
      source: 'Recording booth',
      description:
        'Two nights ago, 40 minutes, initials T.V. In the margin: "take 9, nearly got it".',
      suspects: ['teo'],
    },
    {
      id: 'forecast',
      title: 'Old flare forecast',
      kind: 'document',
      source: 'Notice wall',
      description:
        'Posted four days ago: "Possible flare this week. Dates uncertain." Everyone aboard has seen it.',
    },
    {
      id: 'notused',
      title: '"Not in weeks"',
      kind: 'testimony',
      source: 'Teo Varga',
      description: '"The recorder? Haven\'t been in that booth in weeks."',
      suspects: ['teo'],
    },
    {
      id: 'anniv',
      title: 'A date circled',
      kind: 'document',
      source: 'Commander Sato',
      description:
        'Tomorrow is ten years to the day since Sato took command. She had forgotten. Her engineer would not have.',
      suspects: ['sato', 'teo'],
    },
    {
      id: 'halq',
      title: 'HALCYON integrity report',
      kind: 'log',
      source: 'HALCYON',
      description:
        '"I composed nothing. My speech synthesiser has been idle for 31 hours. I would have used better grammar."',
      suspects: ['halcyon'],
    },
    {
      id: 'sheet',
      title: 'A draft with crossings out',
      kind: 'note',
      source: 'Decoded blips',
      description:
        '"Ama. Ten years... (too soppy?)" in an engineer\'s blocky hand.',
      bonus: true,
      suspects: ['teo'],
    },
    {
      id: 'ground',
      title: 'Ground control reply',
      kind: 'audio',
      source: 'Evidence bulletin',
      description:
        '"We detect no temporal anomaly. We do detect that one of your clocks disagrees with all of ours."',
      bonus: true,
    },
  ],
  suspects: [
    {
      id: 'sato',
      name: 'Cmdr. Ama Sato',
      role: 'Station commander',
      personality: 'Calm, skeptical, quietly rattled to hear her own name.',
      portrait: {
        skin: '#e4bd98',
        hair: '#15110f',
        hairStyle: 'bob',
        coat: '#3d4f5c',
        accessory: 'headset',
      },
      statement: 'Nobody up here calls me Ama on an open channel.',
      alibi: 'Asleep until the chime.',
      questions: [
        {
          id: 'name',
          text: 'Who calls you Ama?',
          answer: 'One or two people, off duty.',
        },
        {
          id: 'tomorrow',
          text: 'Does tomorrow mean anything?',
          answer: '...Check the calendar. Oh. That is ten years.',
          grants: ['anniv'],
          requires: { evidence: ['message'] },
        },
      ],
      challenges: [
        {
          evidence: 'forecast',
          response:
            'We all read that. Which means anyone could "predict" a flare.',
        },
      ],
      deflect: ['Show me data.', 'I need more than that.'],
    },
    {
      id: 'teo',
      name: 'Teo Varga',
      role: 'Flight engineer',
      personality: 'Shy, handy, turns pink under questioning.',
      portrait: {
        skin: '#d9a782',
        hair: '#7b4a2a',
        hairStyle: 'curls',
        coat: '#8a5a3c',
        accessory: 'glasses',
      },
      statement: 'I was fixing a pump. A very ordinary pump.',
      alibi: 'In the pump bay.',
      questions: [
        {
          id: 'booth',
          text: 'Have you used the recorder lately?',
          answer: "The recorder? Haven't been in that booth in weeks.",
          grants: ['notused'],
        },
        {
          id: 'clockq',
          text: 'Could the comms clock be wrong?',
          answer:
            "It keeps a spare date in a backup register. If someone didn't update it after the calendar test... hypothetically.",
          requires: { evidence: ['power'] },
        },
      ],
      challenges: [
        {
          evidence: 'booklog',
          response:
            'Take nine. Oh no. Look, can this wait until tomorrow? Specifically tomorrow?',
        },
        { evidence: 'queue', response: 'It was not supposed to go yet.' },
      ],
      deflect: ["Not a pump, so I couldn't say.", 'Um. No comment?'],
    },
    {
      id: 'lin',
      name: 'Dr. Lin Okoro',
      role: 'Physicist',
      personality: 'Thrilled. Already drafting the paper.',
      portrait: {
        skin: '#6e4732',
        hair: '#100c0b',
        hairStyle: 'bun',
        coat: '#566b58',
        accessory: 'earrings',
      },
      statement: 'This is the most important minute in history.',
      alibi: 'Watching the spectrum display.',
      questions: [
        {
          id: 'time',
          text: 'Could this really be from the future?',
          answer:
            'I would love it. The honest test is: where did the signal physically come from?',
        },
        {
          id: 'relay',
          text: 'What is Relay-2?',
          answer:
            'Our own mirror satellite. Anything we throw at it can be thrown back. Oh. Oh, no.',
          requires: { evidence: ['echo'] },
        },
      ],
      challenges: [
        {
          evidence: 'clock',
          response: 'A day ahead. From a register. My beautiful paper.',
        },
      ],
      deflect: ['Fascinating, but not physics.', "Later, I'm theorising."],
    },
    {
      id: 'halcyon',
      name: 'HALCYON',
      role: 'Station intelligence',
      personality: 'Polite, literal, faintly insulted.',
      portrait: {
        skin: '#8a9a94',
        hair: '#C7A66A',
        hairStyle: 'bald',
        coat: '#262b2b',
        creature: 'machine',
      },
      statement: 'I merely announced the message.',
      alibi: 'Everywhere, which is not an alibi.',
      questions: [
        {
          id: 'make',
          text: 'Did you create the message?',
          answer:
            'No. I composed nothing. My synthesiser has been idle for 31 hours. I would have used better grammar.',
          grants: ['halq'],
        },
        {
          id: 'chime',
          text: 'When exactly did you chime?',
          answer:
            'When reception completed. I do not announce things early. I am not Dr. Okoro.',
        },
      ],
      challenges: [
        {
          evidence: 'echo',
          response: 'Correct. I recorded the bearing and nobody asked me.',
        },
      ],
      deflect: [
        'I have no information on that item.',
        'Would you like me to log your frustration?',
      ],
    },
  ],
  links: [
    {
      a: 'rad',
      b: 'power',
      kind: 'connects',
      insight: 'The particle strike is what browned out the comms unit.',
      proves: ['flare', 'reboot'],
    },
    {
      a: 'clock',
      b: 'queue',
      kind: 'connects',
      insight: "A clock a day ahead makes tomorrow's message overdue today.",
      proves: ['jump', 'release'],
    },
    {
      a: 'notused',
      b: 'booklog',
      kind: 'contradicts',
      insight:
        'Not in weeks, says Teo. Forty minutes two nights ago, says the logbook.',
    },
    {
      a: 'message',
      b: 'forecast',
      kind: 'connects',
      insight:
        'It never remembers a flare. It guesses at one, using a forecast anyone had read.',
    },
    {
      a: 'echo',
      b: 'queue',
      kind: 'supports',
      insight:
        'What came in is what went out, bounced home off our own mirror.',
      proves: ['release', 'echo'],
    },
  ],
  events: [
    {
      id: 'flare',
      second: 0,
      text: 'A wall of particles strikes the hull.',
      truth: 'The long-forecast flare finally arrives.',
      refs: ['rad'],
      x: 52,
      y: 90,
    },
    {
      id: 'reboot',
      second: 11,
      text: 'The comms unit browns out and restarts.',
      truth: 'One flipped bit sends the unit back to the start.',
      refs: ['power'],
      x: 56,
      y: 206,
    },
    {
      id: 'jump',
      second: 20,
      text: 'The comms clock comes back reading a day ahead.',
      truth: 'It trusts a backup register nobody corrected.',
      refs: ['clock'],
      x: 56,
      y: 180,
    },
    {
      id: 'release',
      second: 31,
      text: 'The scheduler releases a waiting message.',
      truth: "Teo's anniversary greeting believes it is tomorrow, and goes.",
      refs: ['queue'],
      x: 342,
      y: 206,
    },
    {
      id: 'echo',
      second: 42,
      text: 'Relay-2 throws a carrier back toward the station.',
      truth: 'The mirror does its job and returns the greeting home.',
      refs: ['echo'],
      x: 338,
      y: 78,
    },
    {
      id: 'chime',
      second: 60,
      text: 'The bridge chimes: incoming transmission.',
      truth: 'Reception completes, stamped with a date that has not happened.',
      refs: ['message', 'echo'],
      x: 200,
      y: 104,
    },
  ],
  order: [
    { before: 'flare', after: 'reboot', clue: 'power' },
    { before: 'reboot', after: 'jump', clue: 'clock' },
    { before: 'jump', after: 'release', clue: 'queue' },
    { before: 'release', after: 'echo', clue: 'echo' },
    { before: 'echo', after: 'chime', clue: 'echo' },
  ],
  conclusions: [
    {
      id: 'queued',
      text: "It is Teo's own queued greeting, released a day early by a scrambled clock and bounced home.",
      correct: true,
    },
    {
      id: 'future',
      text: 'It is a genuine message sent back from tomorrow.',
      ending:
        'Dr. Okoro publishes. Tomorrow arrives, the same voice does not call again, and the paper is quietly withdrawn.',
    },
    {
      id: 'ai',
      text: 'HALCYON synthesised the message.',
      ending:
        'HALCYON requests a formal apology and produces 31 hours of synthesiser silence.',
    },
    {
      id: 'hoax',
      text: 'Dr. Okoro faked it to win research funding.',
      ending:
        'Dr. Okoro cannot even fake surprise, and the booth logbook is not in their handwriting.',
    },
  ],
  motives: [
    {
      id: 'gift',
      text: 'Nobody meant to fool anyone: a surprise for an anniversary met a hardware fault.',
      correct: true,
    },
    { id: 'fame', text: 'Someone wanted a world-famous discovery.' },
    {
      id: 'scare',
      text: 'Someone wanted the commander frightened into rotating home.',
    },
    {
      id: 'test',
      text: 'The station intelligence was testing how the crew reacts.',
    },
  ],
  proof: [
    { label: 'Why the date was wrong', anyOf: ['clock', 'power'] },
    { label: 'Who made the message', anyOf: ['queue', 'booklog'] },
    { label: 'Where the signal came from', anyOf: ['echo'] },
  ],
  hints: [
    'Forget what the message says for a moment. Where did the signal physically arrive from?',
    'Something restarted at 06:00. After a restart, how does a machine learn the date?',
    'Check the comms rack twice, then compare it with the scheduler. Then ask who was in the booth.',
  ],
  explanation: [
    "Two nights ago Teo Varga recorded a greeting for the commander's tenth anniversary and scheduled it for tomorrow at 06:00.",
    'At 06:00 today the flare browned out the comms unit. It rebooted and took its date from a stale backup register: one day ahead.',
    'The scheduler saw an overdue item and sent it. Routed via Relay-2, it bounced back as an "incoming" message from the future.',
    'The line about the flare was only a hopeful guess, read from a four-day-old forecast.',
  ],
  solvedEnding: {
    title: 'Take ten',
    text: 'Tomorrow at 06:00 Sato pretends to be asleep. Teo delivers it in person, and gets it in one.',
  },
  puzzle: {
    title: 'Blips under the carrier',
    prompt:
      'A faint Morse tag rides under the signal:  -  .  ---   Which name fragment is it?',
    answers: ['TEO'],
    grants: 'sheet',
  },
  drop: {
    title: 'Recovered transmission: ground control',
    body: 'Earth weighs in on whether time is behaving.',
    grants: 'ground',
  },
  weekly: {
    numeral: 'VII',
    text: 'Taped inside the booth door: a brass token stamped VII · T. "Last of the set. Someone should read them in order."',
  },
};

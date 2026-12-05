const PATHS = {
  object: 'M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9',
  photo:
    'M3 7h4l2-2.500h6L17 7h4v12H3zM12 9.500a3.500 3.500 0 100 7 3.500 3.500 0 000-7z',
  log: 'M4 3h16v18H4zM7 14l3-4 3 6 2-3h2M7 7h10',
  note: 'M5 3h14v12l-6 6H5zM13 21v-6h6M8 8h8M8 12h5',
  audio: 'M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4',
  testimony: 'M3 4h18v13h-9l-5 4v-4H3zM7 9h10M7 13h6',
  document: 'M6 3h9l4 4v14H6zM15 3v4h4M9 11h7M9 15h7',
  scene: 'M10.500 3a7.500 7.500 0 100 15 7.500 7.500 0 000-15zM16 16l5 5',
  people:
    'M9 11a4 4 0 100-8 4 4 0 000 8zM2 21q1-7 7-7t7 7M16 4a4 4 0 010 7M18 14q4 1 4 7',
  files: 'M3 6h7l2 2h9v12H3zM6 6V3h12v5',
  board:
    'M6 5a2 2 0 100 .100M18 8a2 2 0 100 .100M9 19a2 2 0 100 .100M7 6l9 2M17 10l-7 8M7 7l2 10',
  timeline: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 3',
  theory: 'M4 20h16M7 17l9-12 3 2-9 12H7zM13 9l3 2',
  lamp: 'M8 3h8l3 9H5zM12 12v8M8 21h8',
  menu: 'M4 6h16M4 12h16M4 18h16',
  hint: 'M9 18h6M10 21h4M12 3a6 6 0 00-4 10q1.500 1.500 1.500 3h5q0-1.500 1.500-3a6 6 0 00-4-10z',
  close: 'M5 5l14 14M19 5L5 19',
  check: 'M4 12l5 5L20 6',
  up: 'M12 19V5M5 12l7-7 7 7',
  down: 'M12 5v14M5 12l7 7 7-7',
  pin: 'M9 3h6l-1 7 4 4H6l4-4zM12 14v7',
  lock: 'M6 11h12v10H6zM8 11V7a4 4 0 018 0v4',
  sound: 'M4 9h4l5-4v14l-5-4H4zM16 9q3 3 0 6M19 6q6 6 0 12',
  mute: 'M4 9h4l5-4v14l-5-4H4zM16 9l6 6M22 9l-6 6',
  play: 'M7 4l13 8-13 8z',
  pause: 'M7 5v14M17 5v14',
} as const;

export type IconName = keyof typeof PATHS;

export const Icon = ({
  name,
  size = 20,
}: {
  name: IconName;
  size?: number;
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.700"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={PATHS[name]} />
  </svg>
);

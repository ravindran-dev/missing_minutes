// Tiny synthesised effects. Silent until the player switches sound on.
const KEY = 'mm-sound';
let audio: AudioContext | null = null;

const read = () => {
  try {
    return localStorage.getItem(KEY) === 'on';
  } catch {
    return false;
  }
};
let enabled = read();

export const soundOn = () => enabled;
export const setSound = (on: boolean) => {
  enabled = on;
  try {
    localStorage.setItem(KEY, on ? 'on' : 'off');
  } catch {
    /* private mode: keep the choice for this visit only */
  }
  if (on) play('file');
};

const TONES = {
  tap: [[520, 0.04]],
  file: [
    [392, 0.08],
    [587, 0.12],
  ],
  thread: [
    [330, 0.09],
    [494, 0.09],
    [659, 0.18],
  ],
  miss: [[160, 0.14]],
  tick: [[900, 0.02]],
  stamp: [
    [90, 0.22],
    [70, 0.2],
  ],
} satisfies Record<string, [number, number][]>;

export const play = (name: keyof typeof TONES) => {
  if (!enabled) return;
  audio ??= new AudioContext();
  let at = audio.currentTime;
  for (const [freq, length] of TONES[name]) {
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = name === 'stamp' || name === 'miss' ? 'square' : 'triangle';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.07, at);
    gain.gain.exponentialRampToValueAtTime(0.001, at + length);
    osc.connect(gain).connect(audio.destination);
    osc.start(at);
    osc.stop(at + length);
    at += length * 0.8;
  }
};

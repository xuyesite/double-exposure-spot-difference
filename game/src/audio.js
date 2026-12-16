// audio.js — tiny WebAudio synth; no audio files. Found notes climb a
// pentatonic ladder with the combo, so a streak literally sounds higher.

let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur, type = 'sine', gain = 0.16, delay = 0, slideTo = null) {
  if (muted) return;
  const ac = ensure();
  if (!ac) return;
  const t0 = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  amp.gain.setValueAtTime(gain, t0);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

const LADDER = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];

export const sfx = {
  toggleMute() {
    muted = !muted;
    return muted;
  },
  isMuted: () => muted,
  click() { tone(660, 0.07, 'triangle', 0.08); },
  found(combo) {
    const base = LADDER[Math.min(combo, LADDER.length - 1)];
    tone(base, 0.22, 'sine', 0.2);
    tone(base * 1.5, 0.3, 'sine', 0.14, 0.07);
  },
  wrong() { tone(196, 0.24, 'sawtooth', 0.1, 0, 130); },
  hint() { tone(1046.5, 0.35, 'sine', 0.12); tone(1568, 0.4, 'sine', 0.08, 0.1); },
  tick() { tone(1180, 0.05, 'square', 0.045); },
  win() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.42, 'triangle', 0.18, i * 0.12));
  },
  lose() {
    [392, 329.63, 261.63].forEach((f, i) => tone(f, 0.45, 'triangle', 0.16, i * 0.16));
  },
  stamp() { tone(880, 0.16, 'triangle', 0.16); tone(1318.51, 0.3, 'sine', 0.14, 0.08); },
};

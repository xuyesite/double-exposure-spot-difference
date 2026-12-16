// config.js — board geometry, palette and the six plates' difficulty curve.

export const W = 1280;
export const H = 720;

// The two photo plates. Prop coordinates live inside one plate, so the
// same scene can be stamped into both frames and never drift apart.
export const PANEL_W = 592;
export const PANEL_H = 448;
export const PANEL_X = [28, 660];
export const PANEL_Y = 128;

// Six colourways every prop painter can wear; a "recolor" difference
// jumps three steps so the new colour is never a near-neighbour.
export const PALETTE = [
  { main: '#e4572e', dark: '#a93a1c', light: '#ffb59d' },
  { main: '#2e9e8b', dark: '#1c6b5d', light: '#a7e8da' },
  { main: '#f2b134', dark: '#c07f14', light: '#ffe3a3' },
  { main: '#5b7fd4', dark: '#3a559c', light: '#b9ccf5' },
  { main: '#c65b9e', dark: '#8f3a70', light: '#f3c2df' },
  { main: '#7fb069', dark: '#527a3e', light: '#cfe8bf' },
];

// Difficulty rises three ways at once: more differences, less time per
// difference, and a growing share of quiet "detail" flips (a lamp lit,
// stripes gone, eyes shut) instead of loud colour swaps.
export const LEVELS = [
  { scene: 0, name: 'Lantern Festival', diffs: 5, secondsEach: 26, detailShare: 0.0, hints: 3 },
  { scene: 1, name: 'Aquarium Reef', diffs: 6, secondsEach: 24, detailShare: 0.15, hints: 3 },
  { scene: 2, name: 'Observatory Hill', diffs: 7, secondsEach: 22, detailShare: 0.3, hints: 3 },
  { scene: 3, name: 'Toy Workshop', diffs: 8, secondsEach: 20, detailShare: 0.42, hints: 2 },
  { scene: 4, name: 'Snow Cabin Village', diffs: 9, secondsEach: 19, detailShare: 0.55, hints: 2 },
  { scene: 5, name: 'Greenhouse Atrium', diffs: 10, secondsEach: 18, detailShare: 0.65, hints: 2 },
];

// The seven ways a plate can lie, named for the codex stamps.
export const DIFF_TYPES = [
  { id: 'recolor', label: 'Recoloured', blurb: 'Same shape, new paint.' },
  { id: 'detail', label: 'Detail flipped', blurb: 'Lit or dark, striped or plain.' },
  { id: 'vanish', label: 'Vanished', blurb: 'Here, then not here.' },
  { id: 'appear', label: 'Appeared', blurb: 'An uninvited guest.' },
  { id: 'move', label: 'Moved', blurb: 'It shuffled sideways.' },
  { id: 'resize', label: 'Resized', blurb: 'Grown or shrunk.' },
  { id: 'mirror', label: 'Mirrored', blurb: 'Facing the other way.' },
];

export const COMBO_WINDOW = 12; // seconds to keep a streak alive
export const WRONG_TIME_PENALTY = 5;
export const HINT_SCORE_COST = 150;
export const HINT_COOLDOWN = 8;

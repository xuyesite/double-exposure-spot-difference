// main.js — game state, rules and input for Double Exposure.
// Modes: six campaign plates, a date-seeded Daily plate, and Duo
// pass-and-play where two players alternate taps on one mouse.
// Extras over a plain spot-the-difference: a true 2× lens, a combo
// multiplier with a decay bar, and a Codex that stamps each of the
// seven difference kinds you have ever caught.

import {
  W, H, PANEL_W, PANEL_H, PANEL_X, PANEL_Y, LEVELS,
  COMBO_WINDOW, WRONG_TIME_PENALTY, HINT_SCORE_COST, HINT_COOLDOWN,
} from './config.js';
import { dealLevel, hitTest } from './differences.js';
import { hashString } from './random.js';
import { sfx } from './audio.js';
import {
  draw, menuCards, menuButtons, hudButtons, overlayButtons, backButton,
} from './render.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
// The scene renders to an offscreen frame first so the lens can sample
// a clean image (no feedback from its own inset).
const frame = document.createElement('canvas');
frame.width = W;
frame.height = H;
const frameCtx = frame.getContext('2d');

const SAVE_KEY = 'double-exposure-v1';
function loadProgress() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) return { unlocked: 1, stars: {}, best: {}, codex: {}, ...JSON.parse(raw) };
  } catch { /* private mode: play without saving */ }
  return { unlocked: 1, stars: {}, best: {}, codex: {} };
}
function saveProgress() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(G.progress)); } catch { /* ignore */ }
}

function todayLabel(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

const G = {
  screen: 'menu',
  overlay: null,
  time: 0,
  progress: loadProgress(),
  duo: false,
  dailyLabel: todayLabel(),
  levelIndex: 0,
  sceneIndex: 0,
  title: '',
  subtitle: '',
  leftProps: [],
  rightProps: [],
  differences: [],
  score: 0,
  duoScores: [0, 0],
  turn: 0,
  combo: 0,
  comboTimer: 0,
  comboByPlayer: [0, 0],
  mistakes: 0,
  hintsLeft: 0,
  hintsUsed: 0,
  hintCooldown: 0,
  hintRing: 0,
  hintDiff: null,
  timeLeft: 0,
  timeTotal: 1,
  shake: 0,
  wrongMark: null,
  particles: [],
  floaters: [],
  toast: null,
  lensOn: false,
  mouse: { x: -999, y: -999 },
  result: null,
  hasNext: false,
  mode: 'campaign',
  attempt: 0,
  lastTickSecond: -1,
};
window.doubleExposure = { G };

function toast(message) {
  G.toast = { text: message, ttl: 2.6 };
}

function startLevel({ levelIndex = 0, mode = 'campaign', seed = null }) {
  const level = LEVELS[levelIndex];
  G.mode = mode;
  G.levelIndex = levelIndex;
  G.sceneIndex = level.scene;
  G.attempt += 1;
  const dealSeed = seed ?? hashString(`${mode}-${levelIndex}-${G.attempt}-${Date.now() % 100000}`);
  const dealt = dealLevel(level.scene, level.diffs, level.detailShare, dealSeed);
  G.leftProps = dealt.leftProps;
  G.rightProps = dealt.rightProps;
  G.differences = dealt.differences;
  G.title = mode === 'daily' ? `Daily plate · ${G.dailyLabel}` : `${levelIndex + 1}. ${level.name}`;
  G.subtitle = G.duo
    ? 'Duo: alternate taps, most points wins'
    : `${level.diffs} differences hide in plate B`;
  G.score = 0;
  G.duoScores = [0, 0];
  G.turn = 0;
  G.combo = 0;
  G.comboTimer = 0;
  G.comboByPlayer = [0, 0];
  G.mistakes = 0;
  G.hintsLeft = level.hints;
  G.hintsUsed = 0;
  G.hintCooldown = 0;
  G.hintRing = 0;
  G.hintDiff = null;
  G.timeTotal = level.diffs * level.secondsEach;
  G.timeLeft = G.timeTotal;
  G.shake = 0;
  G.wrongMark = null;
  G.particles = [];
  G.floaters = [];
  G.result = null;
  G.overlay = null;
  G.hasNext = mode === 'campaign' && levelIndex < LEVELS.length - 1;
  G.screen = 'play';
}

function startDaily() {
  const daySeed = hashString(`daily-${G.dailyLabel}`);
  const levelIndex = daySeed % LEVELS.length;
  startLevel({ levelIndex, mode: 'daily', seed: daySeed });
}

function burst(side, x, y) {
  const colors = ['#5fd68a', '#ffd166', '#ff7fa5', '#7fb2e0'];
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2 + Math.random() * 0.3;
    const speed = 60 + Math.random() * 130;
    G.particles.push({
      side, x, y,
      vx: Math.cos(a) * speed, vy: Math.sin(a) * speed - 40,
      r: 2.5 + Math.random() * 3.5,
      color: colors[i % colors.length],
      ttl: 0.75, life: 0.75,
    });
  }
}

function floater(x, y, text, color = '#ffd166') {
  G.floaters.push({ x, y, text, color, ttl: 1.1 });
}

function passTurn() {
  if (G.duo) G.turn = 1 - G.turn;
}

function onFound(diff, side) {
  diff.found = true;
  // Duo streaks are per player: your partner's finds never inflate
  // your multiplier, and only your own wrong tap breaks your streak.
  if (G.duo) G.comboByPlayer[G.turn] += 1;
  G.combo = G.duo ? G.comboByPlayer[G.turn] : G.combo + 1;
  G.comboTimer = COMBO_WINDOW;
  const multiplier = Math.min(G.combo, 5);
  const points = 100 * multiplier;
  if (G.duo) G.duoScores[G.turn] += points;
  else G.score += points;
  const cx = side === 0 ? diff.x : diff.x2;
  const cy = side === 0 ? diff.y : diff.y2;
  burst(side, cx, cy);
  floater(PANEL_X[side] + cx, PANEL_Y + cy - diff.r - 8,
    G.duo ? `P${G.turn + 1} +${points}` : `+${points}`);
  sfx.found(G.combo);
  const before = G.progress.codex[diff.type] || 0;
  G.progress.codex[diff.type] = before + 1;
  saveProgress();
  if (before === 0) {
    toast(`New Codex stamp: ${diff.type}!`);
    sfx.stamp();
  }
  passTurn();
  if (G.differences.every((d) => d.found)) finish(true);
}

function onWrong(side, x, y) {
  G.mistakes += 1;
  if (G.duo) G.comboByPlayer[G.turn] = 0;
  G.combo = 0;
  G.comboTimer = 0;
  G.timeLeft = Math.max(0, G.timeLeft - WRONG_TIME_PENALTY);
  G.shake = 1;
  G.wrongMark = { side, x, y, ttl: 0.7 };
  floater(PANEL_X[side] + x, PANEL_Y + y - 30, `-${WRONG_TIME_PENALTY}s`, '#ff5d5d');
  sfx.wrong();
  passTurn();
  if (G.timeLeft <= 0) finish(false);
}

function useHint() {
  if (G.screen !== 'play' || G.overlay) return;
  if (G.hintsLeft <= 0 || G.hintCooldown > 0) return;
  const unfound = G.differences.filter((d) => !d.found);
  if (!unfound.length) return;
  G.hintDiff = unfound[Math.floor(Math.random() * unfound.length)];
  G.hintRing = 2.4;
  G.hintsLeft -= 1;
  G.hintsUsed += 1;
  G.hintCooldown = HINT_COOLDOWN;
  if (!G.duo) G.score = Math.max(0, G.score - HINT_SCORE_COST);
  sfx.hint();
}

function finish(won) {
  const found = G.differences.filter((d) => d.found).length;
  const timeBonus = won ? Math.round(G.timeLeft) * 10 : 0;
  if (won && !G.duo) G.score += timeBonus;
  let stars = 0;
  if (won) {
    stars = 1;
    if (G.mistakes <= 2 && G.hintsUsed <= 1) stars = 2;
    if (G.mistakes === 0 && G.hintsUsed === 0) stars = 3;
  }
  let duoWinner = '';
  if (G.duo) {
    duoWinner = G.duoScores[0] === G.duoScores[1]
      ? 'a dead heat!'
      : `Player ${G.duoScores[0] > G.duoScores[1] ? 1 : 2} wins!`;
  }
  G.result = {
    found,
    total: G.differences.length,
    timeBonus,
    mistakes: G.mistakes,
    hintsUsed: G.hintsUsed,
    score: G.score,
    stars,
    duoWinner,
  };
  G.overlay = won ? 'win' : 'lose';
  if (won) {
    sfx.win();
    if (G.mode === 'campaign') {
      const i = G.levelIndex;
      G.progress.stars[i] = Math.max(G.progress.stars[i] || 0, stars);
      G.progress.best[i] = Math.max(G.progress.best[i] || 0, G.score);
      G.progress.unlocked = Math.min(LEVELS.length, Math.max(G.progress.unlocked, i + 2));
      saveProgress();
    }
  } else {
    sfx.lose();
  }
}

function inRect(x, y, r) {
  return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}

function handleClick(x, y) {
  if (G.screen === 'menu') {
    const cards = menuCards();
    for (let i = 0; i < cards.length; i++) {
      if (inRect(x, y, cards[i])) {
        if (i + 1 <= G.progress.unlocked) {
          sfx.click();
          startLevel({ levelIndex: i });
        } else {
          sfx.wrong();
        }
        return;
      }
    }
    const btns = menuButtons();
    if (inRect(x, y, btns.daily)) { sfx.click(); startDaily(); }
    else if (inRect(x, y, btns.duo)) { G.duo = !G.duo; sfx.click(); }
    else if (inRect(x, y, btns.codex)) { G.screen = 'codex'; sfx.click(); }
    else if (inRect(x, y, btns.help)) { G.screen = 'help'; sfx.click(); }
    return;
  }
  if (G.screen === 'codex' || G.screen === 'help') {
    if (inRect(x, y, backButton())) { G.screen = 'menu'; sfx.click(); }
    return;
  }
  // play screen
  if (G.overlay) {
    const btns = overlayButtons();
    if (inRect(x, y, btns.primary)) {
      sfx.click();
      if (G.overlay === 'pause') G.overlay = null;
      else if (G.overlay === 'win' && G.hasNext) startLevel({ levelIndex: G.levelIndex + 1 });
      else startLevel({ levelIndex: G.levelIndex, mode: G.mode });
    } else if (inRect(x, y, btns.replay)) {
      sfx.click();
      if (G.overlay === 'pause') {
        startLevel({ levelIndex: G.levelIndex, mode: G.mode });
      } else {
        G.overlay = null;
        G.screen = 'codex';
      }
    } else if (inRect(x, y, btns.menu)) {
      sfx.click();
      G.overlay = null;
      G.screen = 'menu';
    }
    return;
  }
  const btns = hudButtons();
  if (inRect(x, y, btns.hint)) { useHint(); return; }
  if (inRect(x, y, btns.lens)) { G.lensOn = !G.lensOn; sfx.click(); return; }
  if (inRect(x, y, btns.pause)) { G.overlay = 'pause'; sfx.click(); return; }
  if (inRect(x, y, btns.menu)) { G.screen = 'menu'; sfx.click(); return; }

  for (let side = 0; side < 2; side++) {
    const px = x - PANEL_X[side];
    const py = y - PANEL_Y;
    if (px < 0 || px > PANEL_W || py < 0 || py > PANEL_H) continue;
    const diff = hitTest(G.differences, px, py);
    if (diff) onFound(diff, side);
    else onWrong(side, px, py);
    return;
  }
}

function canvasPos(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

canvas.addEventListener('pointerdown', (event) => {
  const pos = canvasPos(event);
  G.mouse = pos;
  handleClick(pos.x, pos.y);
});
canvas.addEventListener('pointermove', (event) => {
  G.mouse = canvasPos(event);
});

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'm') { toast(sfx.toggleMute() ? 'Muted' : 'Sound on'); return; }
  if (G.screen !== 'play') {
    if (key === 'escape') G.screen = 'menu';
    return;
  }
  if (key === 'h') useHint();
  else if (key === 'l') G.lensOn = !G.lensOn;
  else if (key === 'p') {
    if (G.overlay === 'pause') G.overlay = null;
    else if (!G.overlay) G.overlay = 'pause';
  } else if (key === 'escape') {
    G.overlay = null;
    G.screen = 'menu';
  }
});

function update(dt) {
  G.time += dt;
  if (G.toast) {
    G.toast.ttl -= dt;
    if (G.toast.ttl <= 0) G.toast = null;
  }
  G.shake = Math.max(0, G.shake - dt * 3.2);
  if (G.wrongMark) {
    G.wrongMark.ttl -= dt;
    if (G.wrongMark.ttl <= 0) G.wrongMark = null;
  }
  G.hintRing = Math.max(0, G.hintRing - dt);
  G.hintCooldown = Math.max(0, G.hintCooldown - dt);
  for (const pt of G.particles) {
    pt.x += pt.vx * dt;
    pt.y += pt.vy * dt;
    pt.vy += 260 * dt;
    pt.ttl -= dt;
  }
  G.particles = G.particles.filter((pt) => pt.ttl > 0);
  for (const fl of G.floaters) {
    fl.y -= 42 * dt;
    fl.ttl -= dt;
  }
  G.floaters = G.floaters.filter((fl) => fl.ttl > 0);

  if (G.screen === 'play' && !G.overlay && !G.staged) {
    G.timeLeft -= dt;
    if (G.combo > 0) {
      G.comboTimer -= dt;
      if (G.comboTimer <= 0) G.combo = 0;
    }
    const whole = Math.ceil(G.timeLeft);
    if (G.timeLeft <= 10 && whole !== G.lastTickSecond && whole > 0) {
      G.lastTickSecond = whole;
      sfx.tick();
    }
    if (G.timeLeft <= 0) {
      G.timeLeft = 0;
      finish(false);
    }
  }
}

// The lens: a circular 2× inset sampled from the clean offscreen frame.
function drawLens() {
  if (!G.lensOn || G.screen !== 'play' || G.overlay) return;
  const { x, y } = G.mouse;
  const inPlate = PANEL_X.some((px) => x >= px && x <= px + PANEL_W)
    && y >= PANEL_Y && y <= PANEL_Y + PANEL_H;
  if (!inPlate) return;
  const R = 96;
  const zoom = 2;
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, R, 0, Math.PI * 2);
  ctx.clip();
  ctx.drawImage(frame, x - R / zoom, y - R / zoom, (R * 2) / zoom, (R * 2) / zoom,
    x - R, y - R, R * 2, R * 2);
  ctx.restore();
  ctx.beginPath();
  ctx.arc(x, y, R, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + R * 0.72, y + R * 0.72);
  ctx.lineTo(x + R * 1.18, y + R * 1.18);
  ctx.strokeStyle = '#8a6a2a';
  ctx.lineWidth = 13;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.font = 'bold 17px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd166';
  ctx.fillText('2×', x, y - R - 12);
}

let last = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  update(dt);
  draw(frameCtx, G);
  ctx.drawImage(frame, 0, 0);
  drawLens();
  requestAnimationFrame(loop);
}

// ---- staged screenshots (?shot=cover|duo|codex|win&seed=7) ----
// Deterministic poses for the entry screenshots; the clock is frozen
// (G.staged) so the frame never drifts while the shutter waits.
function stageShot(name, seed) {
  G.staged = true;
  if (name === 'cover') {
    startLevel({ levelIndex: 2, seed });
    G.differences.slice(0, 3).forEach((d) => { d.found = true; });
    G.score = 600;
    G.combo = 3;
    G.comboTimer = 8;
    G.timeLeft = G.timeTotal - 47;
    G.lensOn = true;
    // Aim the lens at the biggest unfound difference in the middle
    // band, so the inset zooms a real prop instead of empty sky.
    const target = G.differences
      .filter((d) => !d.found && d.y2 > 150 && d.y2 < 350)
      .sort((a, b) => b.r - a.r)[0] || G.differences[3];
    G.mouse = { x: PANEL_X[1] + target.x2, y: PANEL_Y + target.y2 };
  } else if (name === 'duo') {
    G.duo = true;
    startLevel({ levelIndex: 1, seed });
    G.differences.slice(0, 2).forEach((d) => { d.found = true; });
    G.duoScores = [300, 100];
    G.turn = 1;
    G.hintDiff = G.differences[2];
    G.hintRing = 99;
    G.hintsLeft = 2;
    G.hintsUsed = 1;
    G.timeLeft = G.timeTotal - 38;
  } else if (name === 'codex') {
    G.progress.codex = { recolor: 14, detail: 9, vanish: 6, appear: 4, move: 7, resize: 5, mirror: 3 };
    G.progress.unlocked = 6;
    G.progress.stars = { 0: 3, 1: 3, 2: 2, 3: 2, 4: 1 };
    G.progress.best = { 0: 1420, 1: 1610, 2: 1730, 3: 1980, 4: 2210 };
    G.screen = 'codex';
  } else if (name === 'win') {
    startLevel({ levelIndex: 5, seed });
    G.differences.forEach((d) => { d.found = true; });
    G.score = 3850;
    G.mistakes = 0;
    G.hintsUsed = 0;
    G.timeLeft = 64;
    finish(true);
  }
}

const params = new URLSearchParams(location.search);
if (params.has('shot')) {
  stageShot(params.get('shot'), Number(params.get('seed') || 7));
}
requestAnimationFrame(loop);

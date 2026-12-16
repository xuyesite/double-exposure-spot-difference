// render.js — draws every screen from the game state. Layout helpers
// are exported so input handling clicks exactly what was drawn.

import {
  W, H, PANEL_W, PANEL_H, PANEL_X, PANEL_Y, LEVELS, DIFF_TYPES, COMBO_WINDOW,
} from './config.js';
import { SCENES, drawBackdrop } from './scenes.js';
import { drawProp } from './props.js';

const INK = '#f4efe4';
const DIM = '#b9b3c9';
const GOLD = '#ffd166';
const GREEN = '#5fd68a';
const PINK = '#ff7fa5';
const FONT = '"Trebuchet MS", "Segoe UI", sans-serif';

function text(ctx, str, x, y, size, color = INK, align = 'left', weight = 'bold') {
  ctx.font = `${weight} ${size}px ${FONT}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.fillText(str, x, y);
}

function panel(ctx, x, y, w, h, fill, stroke = 'rgba(255,255,255,0.16)') {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 16);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2;
  ctx.stroke();
}

function button(ctx, rect, label, opts = {}) {
  const { fill = '#2c3350', color = INK, size = 19, disabled = false } = opts;
  panel(ctx, rect.x, rect.y, rect.w, rect.h, disabled ? '#22263a' : fill);
  text(ctx, label, rect.x + rect.w / 2, rect.y + rect.h / 2 + 1, size,
    disabled ? '#6d6884' : color, 'center');
}

// ---- layout (single source of truth for drawing and clicking) ----

export function menuCards() {
  return LEVELS.map((_, i) => ({
    x: 64 + (i % 3) * 392,
    y: 168 + Math.floor(i / 3) * 196,
    w: 368,
    h: 176,
  }));
}

export function menuButtons() {
  return {
    daily: { x: 64, y: 584, w: 368, h: 62 },
    duo: { x: 456, y: 584, w: 368, h: 62 },
    codex: { x: 848, y: 584, w: 170, h: 62 },
    help: { x: 1034, y: 584, w: 182, h: 62 },
  };
}

export function hudButtons() {
  return {
    hint: { x: 28, y: 644, w: 210, h: 52 },
    lens: { x: 254, y: 644, w: 210, h: 52 },
    pause: { x: 816, y: 644, w: 200, h: 52 },
    menu: { x: 1032, y: 644, w: 220, h: 52 },
  };
}

export function overlayButtons() {
  return {
    primary: { x: 376, y: 548, w: 196, h: 56 },
    replay: { x: 588, y: 548, w: 150, h: 56 },
    menu: { x: 754, y: 548, w: 150, h: 56 },
  };
}

export function backButton() {
  return { x: 64, y: 628, w: 200, h: 54 };
}

// ---- pieces ----

function drawPlate(ctx, G, side) {
  const x = PANEL_X[side];
  const shake = G.shake > 0 ? (Math.random() - 0.5) * 10 * G.shake : 0;
  ctx.save();
  ctx.translate(x + shake, PANEL_Y);
  ctx.beginPath();
  ctx.roundRect(0, 0, PANEL_W, PANEL_H, 18);
  ctx.clip();
  drawBackdrop(ctx, G.sceneIndex);
  const props = side === 0 ? G.leftProps : G.rightProps;
  for (const prop of props) {
    if (!prop.hidden) drawProp(ctx, prop);
  }
  // found rings on both plates, lost rings pink on reveal
  for (const diff of G.differences) {
    const cx = side === 0 ? diff.x : diff.x2;
    const cy = side === 0 ? diff.y : diff.y2;
    if (diff.found) {
      ctx.beginPath();
      ctx.arc(cx, cy, diff.r * 0.92, 0, Math.PI * 2);
      ctx.strokeStyle = GREEN;
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - 13, cy + 1);
      ctx.lineTo(cx - 4, cy + 11);
      ctx.lineTo(cx + 15, cy - 12);
      ctx.strokeStyle = GREEN;
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();
    } else if (G.overlay === 'lose') {
      ctx.beginPath();
      ctx.arc(cx, cy, diff.r * 0.92, 0, Math.PI * 2);
      ctx.strokeStyle = PINK;
      ctx.lineWidth = 5;
      ctx.setLineDash([10, 7]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }
  if (G.hintRing > 0 && G.hintDiff && !G.hintDiff.found) {
    const cx = side === 0 ? G.hintDiff.x : G.hintDiff.x2;
    const cy = side === 0 ? G.hintDiff.y : G.hintDiff.y2;
    const pulse = 1 + Math.sin(G.time * 7) * 0.1;
    ctx.beginPath();
    ctx.arc(cx, cy, G.hintDiff.r * 1.25 * pulse, 0, Math.PI * 2);
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, G.hintDiff.r * 1.55 * pulse, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,209,102,0.45)';
    ctx.lineWidth = 3;
    ctx.stroke();
  }
  if (G.wrongMark && G.wrongMark.side === side && G.wrongMark.ttl > 0) {
    const { x: wx, y: wy } = G.wrongMark;
    ctx.strokeStyle = '#ff5d5d';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(wx - 16, wy - 16);
    ctx.lineTo(wx + 16, wy + 16);
    ctx.moveTo(wx + 16, wy - 16);
    ctx.lineTo(wx - 16, wy + 16);
    ctx.stroke();
  }
  for (const pt of G.particles) {
    if (pt.side !== side) continue;
    ctx.globalAlpha = Math.max(0, pt.ttl / pt.life);
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
    ctx.fillStyle = pt.color;
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.restore();
  ctx.beginPath();
  ctx.roundRect(x, PANEL_Y, PANEL_W, PANEL_H, 18);
  ctx.strokeStyle = 'rgba(255,255,255,0.28)';
  ctx.lineWidth = 3;
  ctx.stroke();
  text(ctx, side === 0 ? 'PLATE A' : 'PLATE B', x + 18, PANEL_Y + 24, 16,
    'rgba(255,255,255,0.85)');
}

function drawHud(ctx, G) {
  const remain = G.differences.filter((d) => !d.found).length;
  const found = G.differences.length - remain;
  text(ctx, G.title, 28, 40, 34);
  text(ctx, G.subtitle, 28, 78, 18, DIM, 'left', 'normal');

  // found pips + remaining counter, centre stage
  const pipW = 30;
  const startX = W / 2 - (G.differences.length * pipW) / 2;
  G.differences.forEach((diff, i) => {
    ctx.beginPath();
    ctx.arc(startX + i * pipW + 12, 42, 11, 0, Math.PI * 2);
    ctx.fillStyle = diff.found ? GREEN : 'rgba(255,255,255,0.14)';
    ctx.fill();
    if (diff.found) text(ctx, '✓', startX + i * pipW + 12, 43, 15, '#12351f', 'center');
  });
  text(ctx, `${remain} remain · ${found}/${G.differences.length} found`,
    W / 2, 80, 21, remain ? INK : GREEN, 'center');

  // clock + time bar
  const secs = Math.max(0, Math.ceil(G.timeLeft));
  const danger = G.timeLeft <= 30 && !G.overlay;
  const blink = danger && Math.floor(G.time * 2) % 2 === 0;
  text(ctx, `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`,
    1252, 40, 36, blink ? '#ff5d5d' : INK, 'right');
  const frac = Math.max(0, G.timeLeft / G.timeTotal);
  panel(ctx, 952, 66, 300, 16, 'rgba(255,255,255,0.12)', 'transparent');
  if (frac > 0) {
    ctx.beginPath();
    ctx.roundRect(952, 66, 300 * frac, 16, 8);
    ctx.fillStyle = danger ? '#ff5d5d' : GOLD;
    ctx.fill();
  }

  // score / combo / duo turn along the bottom
  const btns = hudButtons();
  const hintLabel = G.hintsLeft > 0
    ? `Hint (H) · ${G.hintsLeft} left${G.hintCooldown > 0 ? ` · ${Math.ceil(G.hintCooldown)}s` : ''}`
    : 'Hint · none left';
  button(ctx, btns.hint, hintLabel, { disabled: G.hintsLeft <= 0 || G.hintCooldown > 0 });
  button(ctx, btns.lens, G.lensOn ? 'Lens (L) · ON' : 'Lens (L) · off',
    { fill: G.lensOn ? '#7a5a17' : '#2c3350' });
  button(ctx, btns.pause, 'Pause (P)');
  button(ctx, btns.menu, 'Menu (Esc)');

  if (G.duo) {
    const turn = G.turn === 0 ? 'Player 1 to tap' : 'Player 2 to tap';
    text(ctx, `P1 ${G.duoScores[0]}`, 522, 656, 21, G.turn === 0 ? GOLD : DIM, 'center');
    text(ctx, turn, 640, 656, 18, INK, 'center');
    text(ctx, `P2 ${G.duoScores[1]}`, 758, 656, 21, G.turn === 1 ? GOLD : DIM, 'center');
  } else {
    text(ctx, `Score ${G.score}`, 560, 656, 26, INK, 'center');
    if (G.combo >= 2) {
      text(ctx, `Combo ×${Math.min(G.combo, 5)}`, 720, 656, 24, GOLD, 'center');
      const cf = Math.max(0, G.comboTimer / COMBO_WINDOW);
      panel(ctx, 652, 682, 136, 8, 'rgba(255,255,255,0.12)', 'transparent');
      ctx.beginPath();
      ctx.roundRect(652, 682, 136 * cf, 8, 4);
      ctx.fillStyle = GOLD;
      ctx.fill();
    }
  }
  if (G.toast && G.toast.ttl > 0) {
    text(ctx, G.toast.text, W / 2, 108, 21, GOLD, 'center');
  }
  for (const fl of G.floaters) {
    ctx.globalAlpha = Math.max(0, fl.ttl / 1.1);
    text(ctx, fl.text, fl.x, fl.y, 26, fl.color, 'center');
  }
  ctx.globalAlpha = 1;
}

function drawOverlay(ctx, G) {
  ctx.fillStyle = 'rgba(10,12,24,0.62)';
  ctx.fillRect(0, 0, W, H);
  panel(ctx, 340, 150, 600, 470, '#1d2338');
  const btns = overlayButtons();
  if (G.overlay === 'pause') {
    text(ctx, 'Paused', W / 2, 250, 52, INK, 'center');
    text(ctx, 'The plates are holding still for you.', W / 2, 310, 21, DIM, 'center', 'normal');
    button(ctx, btns.primary, 'Resume (P)', { fill: '#2e7a4a' });
    button(ctx, btns.replay, 'Restart');
    button(ctx, btns.menu, 'Menu');
    return;
  }
  const r = G.result;
  if (G.overlay === 'win') {
    text(ctx, 'Plate complete!', W / 2, 212, 48, INK, 'center');
    for (let i = 0; i < 3; i++) {
      text(ctx, '★', W / 2 - 70 + i * 70, 272, 58, i < r.stars ? GOLD : 'rgba(255,255,255,0.18)', 'center');
    }
    const lines = [
      `Differences found   ${r.found}/${r.total}`,
      `Time bonus   +${r.timeBonus}`,
      `Wrong taps   ${r.mistakes}      Hints used   ${r.hintsUsed}`,
      G.duo
        ? `Player 1 ${G.duoScores[0]}  ·  Player 2 ${G.duoScores[1]}  —  ${r.duoWinner}`
        : `Final score   ${r.score}`,
    ];
    lines.forEach((ln, i) => text(ctx, ln, W / 2, 336 + i * 42, 24, i === 3 ? GOLD : INK, 'center'));
    button(ctx, btns.primary, G.hasNext ? 'Next plate →' : 'Replay plate', { fill: '#2e7a4a' });
    button(ctx, btns.replay, 'Codex');
    button(ctx, btns.menu, 'Menu');
  } else if (G.overlay === 'lose') {
    text(ctx, 'Out of time', W / 2, 212, 48, PINK, 'center');
    text(ctx, `You found ${r.found} of ${r.total}. The pink rings show the rest.`,
      W / 2, 280, 22, INK, 'center', 'normal');
    text(ctx, 'A fresh deal of differences is one tap away.', W / 2, 324, 20, DIM, 'center', 'normal');
    text(ctx, G.duo ? `Player 1 ${G.duoScores[0]}  ·  Player 2 ${G.duoScores[1]}`
      : `Score ${r.score}`, W / 2, 386, 26, GOLD, 'center');
    button(ctx, btns.primary, 'Try again', { fill: '#2e7a4a' });
    button(ctx, btns.replay, 'Codex');
    button(ctx, btns.menu, 'Menu');
  }
}

function drawMenu(ctx, G) {
  text(ctx, 'DOUBLE EXPOSURE', W / 2, 66, 58, INK, 'center');
  text(ctx, 'Two plates of the same scene. Spot every way the second one lies.',
    W / 2, 114, 21, DIM, 'center', 'normal');
  const cards = menuCards();
  LEVELS.forEach((level, i) => {
    const card = cards[i];
    const locked = i + 1 > G.progress.unlocked;
    panel(ctx, card.x, card.y, card.w, card.h, '#1d2338');
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(card.x + 10, card.y + 10, card.w - 20, 96, 12);
    ctx.clip();
    ctx.translate(card.x + 10, card.y + 10 - 118);
    ctx.scale((card.w - 20) / PANEL_W, (card.w - 20) / PANEL_W);
    drawBackdrop(ctx, level.scene);
    for (const prop of SCENES[level.scene].props) drawProp(ctx, prop);
    if (locked) {
      ctx.fillStyle = 'rgba(12,14,26,0.55)';
      ctx.fillRect(0, 118, PANEL_W, 170);
    }
    ctx.restore();
    text(ctx, `${i + 1}. ${level.name}`, card.x + 18, card.y + 128, 24,
      locked ? DIM : INK);
    const stars = G.progress.stars[i] || 0;
    text(ctx, '★'.repeat(stars) + '☆'.repeat(3 - stars),
      card.x + card.w - 18, card.y + 128, 24, GOLD, 'right');
    const best = G.progress.best[i];
    text(ctx, locked ? `Finish plate ${i} to unlock`
      : `${level.diffs} differences${best ? ` · best ${best}` : ''}`,
      card.x + 18, card.y + 156, 18, DIM, 'left', 'normal');
  });
  const btns = menuButtons();
  button(ctx, btns.daily, `Daily plate · ${G.dailyLabel}`, { fill: '#7a5a17' });
  button(ctx, btns.duo, G.duo ? 'Duo pass-and-play · ON' : 'Duo pass-and-play · off',
    { fill: G.duo ? '#5b3a70' : '#2c3350' });
  button(ctx, btns.codex, 'Codex');
  button(ctx, btns.help, 'How to play');
}

function drawCodex(ctx, G) {
  text(ctx, 'Difference Codex', W / 2, 74, 48, INK, 'center');
  text(ctx, 'Every kind of lie you have caught, stamped forever.',
    W / 2, 122, 21, DIM, 'center', 'normal');
  DIFF_TYPES.forEach((type, i) => {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const x = 64 + col * 296;
    const y = 168 + row * 214;
    const count = G.progress.codex[type.id] || 0;
    panel(ctx, x, y, 272, 190, count ? '#24304a' : '#1a1f31');
    ctx.beginPath();
    ctx.arc(x + 136, y + 66, 42, 0, Math.PI * 2);
    ctx.strokeStyle = count ? GOLD : 'rgba(255,255,255,0.2)';
    ctx.lineWidth = 4;
    ctx.setLineDash([7, 6]);
    ctx.stroke();
    ctx.setLineDash([]);
    text(ctx, count ? String(count) : '?', x + 136, y + 68, 40,
      count ? GOLD : DIM, 'center');
    text(ctx, type.label, x + 136, y + 132, 24, count ? INK : DIM, 'center');
    text(ctx, count ? type.blurb : 'Not caught yet.', x + 136, y + 162, 17,
      DIM, 'center', 'normal');
  });
  button(ctx, backButton(), '← Back');
}

function drawHelp(ctx) {
  text(ctx, 'How to play', W / 2, 74, 48, INK, 'center');
  const lines = [
    'Click a difference on either plate. Found ones ring green on both.',
    'Wrong taps cost 5 seconds and break your combo. Fast finds build a',
    'combo multiplier — keep tapping within 12 seconds to grow it.',
    '',
    'Hint (H) pulses a gold ring around one unfound difference.',
    'Lens (L) turns your cursor into a true 2× magnifier.',
    'Pause with P, back to the menu with Esc, mute with M.',
    '',
    'Daily plate: one seeded scene per date, the same for everyone.',
    'Duo pass-and-play: two players alternate taps on one mouse —',
    'every find and every mistake hands the turn over. Most points wins.',
    '',
    'Catch all seven kinds of difference to complete the Codex.',
  ];
  lines.forEach((ln, i) => text(ctx, ln, W / 2, 150 + i * 36, 22, INK, 'center', 'normal'));
  button(ctx, backButton(), '← Back');
}

export function draw(ctx, G) {
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, '#171c30');
  grad.addColorStop(1, '#10131f');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);
  if (G.screen === 'menu') drawMenu(ctx, G);
  else if (G.screen === 'codex') drawCodex(ctx, G);
  else if (G.screen === 'help') drawHelp(ctx);
  else {
    drawPlate(ctx, G, 0);
    drawPlate(ctx, G, 1);
    drawHud(ctx, G);
    if (G.overlay) drawOverlay(ctx, G);
  }
}

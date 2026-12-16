// scenes.js — the six plates: a painted backdrop plus the props that
// live in it. Backdrops never differ; only props do, which keeps every
// difference honest and clickable.

import { PANEL_W, PANEL_H } from './config.js';

const p = (kind, x, y, s, c, v = 0, flip = 0) => ({ kind, x, y, s, c, v, flip });

export const SCENES = [
  {
    id: 'lantern',
    title: 'Lantern Festival',
    sky: ['#1d2447', '#3a2a5e'],
    ground: '#2a2140',
    props: [
      p('moon', 520, 62, 62, 2, 1), p('star', 70, 56, 40, 2, 1),
      p('star', 210, 44, 30, 2, 0), p('star', 360, 60, 34, 2, 1),
      p('lantern', 90, 130, 74, 0, 1), p('lantern', 205, 112, 62, 2, 1),
      p('lantern', 320, 132, 78, 4, 0), p('lantern', 438, 110, 60, 1, 1),
      p('lantern', 528, 150, 66, 0, 1), p('flag', 150, 196, 58, 0, 1),
      p('flag', 392, 196, 58, 3, 0, 1), p('house', 86, 292, 118, 0, 1),
      p('house', 506, 292, 118, 3, 0), p('tree', 196, 282, 104, 5, 1),
      p('tree', 404, 282, 104, 1, 0), p('cat', 296, 300, 76, 2, 1),
      p('cup', 158, 378, 56, 4, 1), p('cake', 296, 384, 84, 4, 1),
      p('gift', 436, 380, 62, 1, 1), p('balloon', 250, 196, 58, 4, 1),
      p('balloon', 344, 204, 52, 3, 0), p('bird', 118, 206, 52, 3, 1),
      p('bird', 478, 212, 52, 0, 0, 1), p('flower', 52, 392, 54, 4, 1),
      p('flower', 548, 392, 54, 0, 0), p('lantern', 296, 96, 48, 2, 1),
      p('umbrella', 196, 386, 62, 0, 1), p('bell', 398, 388, 48, 2, 1),
      p('drum', 96, 384, 58, 0, 1), p('kite', 470, 96, 54, 5, 1),
    ],
  },
  {
    id: 'reef',
    title: 'Aquarium Reef',
    sky: ['#0d4d6e', '#12809c'],
    ground: '#e8d8a8',
    props: [
      p('fish', 96, 84, 72, 0, 1), p('fish', 250, 64, 58, 2, 0),
      p('fish', 420, 88, 78, 4, 1, 1), p('fish', 524, 170, 56, 1, 1, 1),
      p('fish', 150, 178, 62, 3, 1), p('turtle', 330, 176, 96, 5, 1),
      p('coral', 70, 348, 110, 4, 1), p('coral', 520, 348, 104, 0, 0),
      p('coral', 296, 368, 84, 4, 1), p('shell', 160, 392, 62, 4, 1),
      p('shell', 442, 396, 56, 2, 0), p('starfish', 226, 398, 60, 0, 1),
      p('starfish', 378, 404, 50, 2, 0), p('boat', 470, 64, 84, 0, 1),
      p('gem', 110, 282, 52, 1, 1), p('key', 486, 282, 62, 2, 1),
      p('bottle', 206, 300, 62, 1, 1), p('plant', 392, 300, 72, 5, 1),
      p('plant', 62, 250, 64, 5, 0), p('fish', 470, 252, 52, 2, 1),
      p('fish', 66, 160, 48, 5, 0), p('turtle', 140, 300, 66, 1, 0, 1),
      p('shell', 300, 300, 48, 0, 1), p('star', 540, 60, 36, 2, 1),
      p('cat', 540, 392, 56, 2, 0), p('cup', 250, 250, 48, 0, 1),
      p('balloon', 356, 84, 46, 0, 0), p('bell', 180, 110, 44, 2, 1),
    ],
  },
  {
    id: 'observatory',
    title: 'Observatory Hill',
    sky: ['#141b3d', '#2c3a6e'],
    ground: '#24351f',
    props: [
      p('moon', 84, 72, 76, 2, 1), p('planet', 470, 84, 92, 4, 1),
      p('rocket', 330, 104, 84, 0, 1), p('star', 200, 60, 42, 2, 1),
      p('star', 262, 120, 32, 2, 0), p('star', 540, 180, 38, 2, 1),
      p('star', 140, 150, 30, 2, 0), p('telescope', 170, 300, 118, 3, 1),
      p('house', 420, 300, 132, 3, 1), p('pine', 64, 310, 116, 5, 0),
      p('pine', 540, 322, 104, 1, 1), p('cat', 296, 356, 72, 3, 1),
      p('lamp', 296, 250, 66, 2, 1), p('book', 110, 398, 56, 3, 1),
      p('cup', 200, 400, 52, 0, 1), p('clock', 392, 398, 58, 3, 0),
      p('gem', 486, 400, 50, 1, 1), p('bird', 240, 190, 54, 4, 1),
      p('bird', 420, 196, 48, 2, 0, 1), p('kite', 120, 216, 56, 0, 1),
      p('balloon', 512, 250, 54, 4, 1), p('flower', 56, 404, 52, 4, 1),
      p('flower', 548, 408, 48, 2, 0), p('mushroom', 250, 404, 52, 0, 1),
      p('flag', 330, 216, 56, 0, 1), p('key', 66, 196, 56, 2, 0),
      p('bottle', 470, 196, 52, 1, 1), p('hat', 356, 300, 58, 4, 1),
    ],
  },
  {
    id: 'workshop',
    title: 'Toy Workshop',
    sky: ['#6e4a2f', '#8a5f3a'],
    ground: '#5b3d26',
    props: [
      p('bear', 96, 120, 92, 2, 1), p('rocketToy', 220, 104, 76, 0, 1),
      p('train', 380, 116, 104, 1, 1), p('balloon', 512, 104, 66, 4, 1),
      p('kite', 150, 232, 66, 5, 1), p('drum', 270, 236, 76, 0, 1),
      p('guitar', 392, 232, 88, 2, 1), p('cat', 512, 238, 76, 4, 0),
      p('gift', 84, 348, 72, 1, 1), p('cake', 206, 360, 84, 4, 1),
      p('clock', 326, 352, 72, 3, 1), p('lamp', 440, 344, 76, 2, 1),
      p('book', 534, 360, 60, 0, 1), p('hat', 150, 140, 56, 3, 1),
      p('camera', 310, 150, 64, 3, 1), p('bell', 466, 168, 52, 2, 0),
      p('key', 66, 238, 60, 2, 1), p('gem', 200, 320, 48, 1, 1),
      p('cup', 330, 300, 50, 0, 1), p('plant', 70, 420, 56, 5, 1),
      p('flower', 520, 424, 50, 4, 1), p('bird', 440, 64, 50, 3, 1),
      p('star', 60, 60, 40, 2, 1), p('umbrella', 540, 300, 58, 0, 0),
      p('bottle', 262, 420, 54, 1, 0), p('shell', 398, 420, 52, 4, 1),
      p('butterfly', 180, 66, 56, 4, 1), p('bee', 330, 60, 52, 2, 1),
    ],
  },
  {
    id: 'snow',
    title: 'Snow Cabin Village',
    sky: ['#8fb6d9', '#cfe4f2'],
    ground: '#f4f8fc',
    props: [
      p('sun', 76, 70, 76, 2, 1), p('cloud', 240, 64, 88, 3, 0),
      p('cloud', 450, 78, 96, 3, 1), p('house', 130, 262, 136, 0, 1),
      p('house', 452, 262, 136, 3, 0), p('pine', 262, 280, 124, 5, 1),
      p('pine', 344, 292, 104, 1, 1), p('snowman', 196, 376, 96, 0, 1),
      p('snowman', 420, 384, 84, 3, 0), p('cat', 306, 392, 68, 2, 1),
      p('bird', 150, 150, 56, 0, 1), p('bird', 380, 158, 50, 3, 0, 1),
      p('lantern', 66, 368, 62, 0, 1), p('lantern', 534, 368, 62, 2, 1),
      p('gift', 96, 424, 54, 4, 1), p('cup', 500, 426, 50, 0, 1),
      p('tree', 540, 196, 92, 5, 1), p('tree', 56, 196, 88, 1, 0),
      p('flag', 296, 150, 58, 0, 1), p('kite', 500, 150, 54, 5, 1),
      p('balloon', 340, 96, 52, 4, 1), p('mushroom', 250, 424, 50, 0, 1),
      p('flower', 356, 428, 46, 4, 0), p('bell', 160, 424, 46, 2, 1),
      p('hat', 452, 424, 50, 4, 1), p('book', 64, 300, 50, 3, 1),
      p('star', 160, 96, 36, 2, 1), p('umbrella', 536, 286, 56, 4, 1),
    ],
  },
  {
    id: 'greenhouse',
    title: 'Greenhouse Atrium',
    sky: ['#bfe3c8', '#e6f4d8'],
    ground: '#7a5c3e',
    props: [
      p('sun', 524, 66, 70, 2, 1), p('cloud', 110, 62, 84, 3, 0),
      p('butterfly', 240, 84, 64, 4, 1), p('bee', 360, 70, 58, 2, 1),
      p('bird', 450, 140, 56, 3, 1), p('tree', 96, 240, 128, 5, 1),
      p('tree', 500, 240, 122, 1, 0), p('cactus', 210, 300, 96, 5, 1),
      p('cactus', 396, 306, 88, 1, 0), p('plant', 300, 330, 92, 5, 1),
      p('flower', 140, 384, 66, 4, 1), p('flower', 462, 388, 62, 0, 0),
      p('mushroom', 66, 398, 60, 0, 1), p('mushroom', 540, 402, 56, 4, 1),
      p('cat', 300, 420, 64, 2, 1), p('cup', 206, 414, 52, 3, 1),
      p('book', 396, 420, 54, 5, 1), p('lantern', 180, 150, 60, 2, 1),
      p('lantern', 330, 160, 56, 0, 0), p('balloon', 66, 150, 56, 4, 1),
      p('kite', 524, 196, 56, 5, 1), p('gem', 250, 220, 50, 1, 1),
      p('key', 356, 226, 58, 2, 1), p('bottle', 140, 300, 56, 1, 0),
      p('shell', 470, 310, 54, 4, 1), p('starfish', 76, 310, 52, 0, 1),
      p('hat', 300, 120, 54, 4, 1), p('bell', 430, 420, 46, 2, 0),
    ],
  },
];

function backdrop(ctx, scene) {
  const grad = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  grad.addColorStop(0, scene.sky[0]);
  grad.addColorStop(1, scene.sky[1]);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
  // distant silhouettes, same in both plates
  ctx.fillStyle = 'rgba(0,0,0,0.14)';
  if (scene.id === 'reef') {
    for (let i = 0; i < 7; i++) {
      ctx.beginPath();
      ctx.ellipse(50 + i * 88, 30 + (i % 3) * 26, 60, 13, 0.2, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (scene.id === 'workshop') {
    for (const y of [176, 292]) ctx.fillRect(18, y, PANEL_W - 36, 10);
    for (let i = 0; i < 9; i++) ctx.fillRect(30 + i * 64, 0, 3, PANEL_H);
  } else if (scene.id === 'greenhouse') {
    ctx.strokeStyle = 'rgba(70,110,80,0.35)';
    ctx.lineWidth = 5;
    for (let i = 0; i <= 6; i++) {
      ctx.beginPath();
      ctx.moveTo(i * (PANEL_W / 6), 0);
      ctx.lineTo(i * (PANEL_W / 6), 300);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(PANEL_W / 2, 300, PANEL_W / 2, Math.PI, 0);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(0, 330);
    for (let x = 0; x <= PANEL_W; x += 74) ctx.lineTo(x, 300 + ((x / 74) % 2) * 34);
    ctx.lineTo(PANEL_W, PANEL_H);
    ctx.lineTo(0, PANEL_H);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = scene.ground;
  ctx.fillRect(0, PANEL_H - 58, PANEL_W, 58);
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.fillRect(0, PANEL_H - 58, PANEL_W, 4);
  // scattered ground flecks from a fixed pattern — identical both sides
  ctx.fillStyle = 'rgba(0,0,0,0.12)';
  for (let i = 0; i < 26; i++) {
    const x = (i * 137) % PANEL_W;
    const y = PANEL_H - 48 + ((i * 53) % 40);
    ctx.beginPath();
    ctx.ellipse(x, y, 9, 3, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  if (scene.id === 'lantern' || scene.id === 'observatory') {
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    for (let i = 0; i < 40; i++) {
      const x = (i * 149) % PANEL_W;
      const y = (i * 83) % 240;
      ctx.fillRect(x, y, 2, 2);
    }
  }
  if (scene.id === 'reef') {
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 18; i++) {
      const x = (i * 173) % PANEL_W;
      const y = 40 + ((i * 97) % 320);
      ctx.beginPath();
      ctx.arc(x, y, 4 + (i % 3) * 2, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  if (scene.id === 'snow') {
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    for (let i = 0; i < 46; i++) {
      const x = (i * 131) % PANEL_W;
      const y = (i * 71) % 360;
      ctx.beginPath();
      ctx.arc(x, y, 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

export function drawBackdrop(ctx, sceneIndex) {
  backdrop(ctx, SCENES[sceneIndex]);
}

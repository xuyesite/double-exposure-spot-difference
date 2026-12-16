// props.js — every little thing that can differ, drawn in code.
// A prop is { kind, x, y, s, c, v, flip }: centre, size, colourway,
// variant (the detail a "detail" difference flips) and facing.
// Painters draw centred on (0,0) inside a box roughly s wide, so the
// same prop can be stamped into both plates at any size.

import { PALETTE } from './config.js';

function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

function box(ctx, x, y, w, h, fill, r = 3) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

function tri(ctx, x1, y1, x2, y2, x3, y3, fill) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

function line(ctx, x1, y1, x2, y2, stroke, width) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

function eyes(ctx, s, open, gap = 0.16, y = -0.05) {
  if (open) {
    circle(ctx, -s * gap, s * y, s * 0.045, '#23202b');
    circle(ctx, s * gap, s * y, s * 0.045, '#23202b');
  } else {
    line(ctx, -s * (gap + 0.07), s * y, -s * (gap - 0.07), s * y, '#23202b', s * 0.035);
    line(ctx, s * (gap - 0.07), s * y, s * (gap + 0.07), s * y, '#23202b', s * 0.035);
  }
}

function glow(ctx, s, r = 0.62) {
  const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, s * r);
  grad.addColorStop(0, 'rgba(255,220,140,0.5)');
  grad.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.beginPath();
  ctx.arc(0, 0, s * r, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();
}

const PAINTERS = {
  lantern(ctx, s, pal, v) {
    if (v) glow(ctx, s);
    ellipse(ctx, 0, 0, s * 0.34, s * 0.42, v ? '#ffd166' : pal.main);
    for (const dx of [-0.2, 0, 0.2]) {
      ctx.beginPath();
      ctx.ellipse(dx * s, 0, s * 0.13, s * 0.42, 0, 0, Math.PI * 2);
      ctx.strokeStyle = pal.dark;
      ctx.lineWidth = s * 0.03;
      ctx.stroke();
    }
    box(ctx, -s * 0.16, -s * 0.52, s * 0.32, s * 0.12, '#5b4636');
    box(ctx, -s * 0.16, s * 0.4, s * 0.32, s * 0.12, '#5b4636');
    line(ctx, 0, s * 0.52, 0, s * 0.72, pal.dark, s * 0.04);
  },
  balloon(ctx, s, pal, v) {
    ellipse(ctx, 0, -s * 0.12, s * 0.34, s * 0.42, pal.main);
    ellipse(ctx, -s * 0.12, -s * 0.3, s * 0.1, s * 0.18, pal.light);
    if (v) {
      circle(ctx, s * 0.14, -s * 0.05, s * 0.07, '#fff6e8');
      circle(ctx, -s * 0.05, s * 0.12, s * 0.06, '#fff6e8');
    }
    tri(ctx, -s * 0.07, s * 0.3, s * 0.07, s * 0.3, 0, s * 0.42, pal.dark);
    ctx.beginPath();
    ctx.moveTo(0, s * 0.42);
    ctx.quadraticCurveTo(s * 0.14, s * 0.58, 0, s * 0.76);
    ctx.strokeStyle = '#e8e2d4';
    ctx.lineWidth = s * 0.03;
    ctx.stroke();
  },
  kite(ctx, s, pal, v) {
    tri(ctx, 0, -s * 0.5, s * 0.36, 0, 0, s * 0.5, pal.main);
    tri(ctx, 0, -s * 0.5, -s * 0.36, 0, 0, s * 0.5, pal.light);
    if (v) circle(ctx, 0, -s * 0.08, s * 0.11, '#fff6e8');
    line(ctx, 0, s * 0.5, s * 0.22, s * 0.82, '#e8e2d4', s * 0.03);
    tri(ctx, s * 0.1, s * 0.66, s * 0.26, s * 0.62, s * 0.2, s * 0.78, pal.dark);
  },
  bird(ctx, s, pal, v) {
    ellipse(ctx, 0, s * 0.08, s * 0.42, s * 0.3, pal.main, -0.25);
    circle(ctx, s * 0.34, -s * 0.18, s * 0.2, pal.main);
    tri(ctx, s * 0.5, -s * 0.2, s * 0.72, -s * 0.1, s * 0.5, -s * 0.02, '#f2b134');
    ellipse(ctx, -s * 0.05, s * 0.02, s * 0.26, s * 0.15, pal.dark, -0.5);
    tri(ctx, -s * 0.38, s * 0.2, -s * 0.68, s * 0.38, -s * 0.3, s * 0.38, pal.dark);
    if (v) circle(ctx, s * 0.38, -s * 0.22, s * 0.045, '#23202b');
    else line(ctx, s * 0.32, -s * 0.22, s * 0.44, -s * 0.22, '#23202b', s * 0.035);
  },
  cat(ctx, s, pal, v) {
    ellipse(ctx, 0, s * 0.22, s * 0.36, s * 0.3, pal.main);
    circle(ctx, 0, -s * 0.22, s * 0.3, pal.main);
    tri(ctx, -s * 0.28, -s * 0.4, -s * 0.08, -s * 0.42, -s * 0.24, -s * 0.66, pal.main);
    tri(ctx, s * 0.28, -s * 0.4, s * 0.08, -s * 0.42, s * 0.24, -s * 0.66, pal.main);
    if (v) for (const dx of [-0.16, 0, 0.16]) line(ctx, dx * s, -s * 0.48, dx * s, -s * 0.34, pal.dark, s * 0.045);
    eyes(ctx, s, v, 0.13, -0.24);
    tri(ctx, -s * 0.05, -s * 0.12, s * 0.05, -s * 0.12, 0, -s * 0.05, '#e58bb1');
    ctx.beginPath();
    ctx.arc(s * 0.44, s * 0.34, s * 0.2, -0.4, 1.6);
    ctx.strokeStyle = pal.dark;
    ctx.lineWidth = s * 0.09;
    ctx.stroke();
  },
  flower(ctx, s, pal, v) {
    line(ctx, 0, s * 0.1, 0, s * 0.62, '#4e7a3a', s * 0.07);
    ellipse(ctx, -s * 0.18, s * 0.38, s * 0.18, s * 0.09, '#5f9448', -0.6);
    for (let i = 0; i < (v ? 8 : 5); i++) {
      const a = (i / (v ? 8 : 5)) * Math.PI * 2;
      ellipse(ctx, Math.cos(a) * s * 0.24, -s * 0.18 + Math.sin(a) * s * 0.24, s * 0.17, s * 0.12, pal.main, a);
    }
    circle(ctx, 0, -s * 0.18, s * 0.15, '#f7c948');
  },
  tree(ctx, s, pal, v) {
    box(ctx, -s * 0.08, s * 0.18, s * 0.16, s * 0.44, '#6b4a2f');
    circle(ctx, 0, -s * 0.22, s * 0.4, pal.main);
    circle(ctx, -s * 0.3, s * 0.02, s * 0.28, pal.dark);
    circle(ctx, s * 0.3, s * 0.02, s * 0.28, pal.main);
    if (v) for (const [dx, dy] of [[-0.2, -0.3], [0.16, -0.42], [0.28, -0.05], [-0.34, 0.05], [0, -0.08]])
      circle(ctx, dx * s, dy * s, s * 0.06, '#e4572e');
  },
  pine(ctx, s, pal, v) {
    box(ctx, -s * 0.07, s * 0.42, s * 0.14, s * 0.24, '#6b4a2f');
    tri(ctx, 0, -s * 0.66, -s * 0.3, -s * 0.12, s * 0.3, -s * 0.12, pal.main);
    tri(ctx, 0, -s * 0.36, -s * 0.4, s * 0.2, s * 0.4, s * 0.2, pal.dark);
    tri(ctx, 0, -s * 0.05, -s * 0.48, s * 0.5, s * 0.48, s * 0.5, pal.main);
    if (v) {
      ellipse(ctx, 0, -s * 0.58, s * 0.14, s * 0.07, '#ffffff');
      ellipse(ctx, -s * 0.24, s * 0.42, s * 0.2, s * 0.07, '#ffffff');
      ellipse(ctx, s * 0.26, s * 0.12, s * 0.18, s * 0.06, '#ffffff');
    }
  },
  mushroom(ctx, s, pal, v) {
    box(ctx, -s * 0.14, 0, s * 0.28, s * 0.44, '#f3e5cf', s * 0.08);
    ctx.beginPath();
    ctx.arc(0, s * 0.04, s * 0.46, Math.PI, 0);
    ctx.closePath();
    ctx.fillStyle = pal.main;
    ctx.fill();
    if (v) for (const [dx, dy, r] of [[-0.24, -0.18, 0.08], [0.05, -0.32, 0.1], [0.28, -0.14, 0.07]])
      circle(ctx, dx * s, dy * s, r * s, '#fff6e8');
  },
  fish(ctx, s, pal, v) {
    ellipse(ctx, 0, 0, s * 0.44, s * 0.26, pal.main);
    tri(ctx, -s * 0.4, 0, -s * 0.68, -s * 0.28, -s * 0.68, s * 0.28, pal.dark);
    tri(ctx, -s * 0.05, -s * 0.22, s * 0.16, -s * 0.44, s * 0.22, -s * 0.18, pal.dark);
    if (v) for (const dx of [-0.16, 0.02]) {
      ctx.beginPath();
      ctx.arc(dx * s, 0, s * 0.2, -1.1, 1.1);
      ctx.strokeStyle = pal.light;
      ctx.lineWidth = s * 0.07;
      ctx.stroke();
    }
    circle(ctx, s * 0.28, -s * 0.06, s * 0.05, '#23202b');
  },
  shell(ctx, s, pal, v) {
    ctx.beginPath();
    ctx.arc(0, s * 0.18, s * 0.44, Math.PI, 0);
    ctx.closePath();
    ctx.fillStyle = pal.main;
    ctx.fill();
    for (const a of [-0.9, -0.45, 0, 0.45, 0.9])
      line(ctx, 0, s * 0.18, Math.sin(a) * s * 0.42, s * 0.18 - Math.cos(a) * s * 0.42, pal.dark, s * 0.035);
    if (v) circle(ctx, 0, s * 0.1, s * 0.13, '#fff6e8');
  },
  coral(ctx, s, pal, v) {
    const branch = (x, y, len, ang, w) => {
      const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
      line(ctx, x, y, x2, y2, pal.main, w);
      circle(ctx, x2, y2, w * 0.62, v ? pal.light : pal.main);
      if (len > s * 0.22) {
        branch(x2, y2, len * 0.68, ang - 0.55, w * 0.72);
        branch(x2, y2, len * 0.68, ang + 0.5, w * 0.72);
      }
    };
    branch(0, s * 0.52, s * 0.42, -Math.PI / 2, s * 0.13);
  },
  turtle(ctx, s, pal, v) {
    ellipse(ctx, -s * 0.05, 0, s * 0.42, s * 0.3, pal.main);
    ellipse(ctx, -s * 0.05, -s * 0.04, s * 0.3, s * 0.2, pal.dark);
    if (v) for (const [dx, dy] of [[-0.22, -0.1], [0.02, -0.16], [0.14, 0.02], [-0.12, 0.08]])
      circle(ctx, dx * s, dy * s, s * 0.07, pal.light);
    circle(ctx, s * 0.46, -s * 0.08, s * 0.15, '#8fbf6f');
    circle(ctx, s * 0.5, -s * 0.12, s * 0.035, '#23202b');
    ellipse(ctx, -s * 0.3, s * 0.34, s * 0.16, s * 0.08, '#8fbf6f', 0.6);
    ellipse(ctx, s * 0.24, s * 0.34, s * 0.16, s * 0.08, '#8fbf6f', -0.6);
  },
  starfish(ctx, s, pal, v) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? s * 0.22 : s * 0.48;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const x = Math.cos(a) * r, y = Math.sin(a) * r;
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = pal.main;
    ctx.fill();
    if (v) for (const [dx, dy] of [[0, 0], [-0.18, 0.14], [0.18, 0.14], [0, -0.26]])
      circle(ctx, dx * s, dy * s, s * 0.05, pal.light);
    eyes(ctx, s, true, 0.1, 0.02);
  },
  rocket(ctx, s, pal, v) {
    ellipse(ctx, 0, -s * 0.08, s * 0.26, s * 0.48, '#eef1f6');
    tri(ctx, -s * 0.24, s * 0.14, -s * 0.48, s * 0.5, -s * 0.14, s * 0.42, pal.main);
    tri(ctx, s * 0.24, s * 0.14, s * 0.48, s * 0.5, s * 0.14, s * 0.42, pal.main);
    circle(ctx, 0, -s * 0.18, s * 0.14, v ? '#ffd166' : '#5b7fd4');
    circle(ctx, 0, -s * 0.18, s * 0.14, 'rgba(0,0,0,0)');
    ctx.beginPath();
    ctx.arc(0, -s * 0.18, s * 0.14, 0, Math.PI * 2);
    ctx.strokeStyle = pal.dark;
    ctx.lineWidth = s * 0.04;
    ctx.stroke();
    tri(ctx, -s * 0.12, s * 0.42, s * 0.12, s * 0.42, 0, s * 0.74, '#f2762e');
    tri(ctx, -s * 0.06, s * 0.42, s * 0.06, s * 0.42, 0, s * 0.62, '#ffd166');
  },
  planet(ctx, s, pal, v) {
    circle(ctx, 0, 0, s * 0.34, pal.main);
    ellipse(ctx, -s * 0.1, -s * 0.12, s * 0.14, s * 0.09, pal.light, -0.4);
    if (v) {
      circle(ctx, s * 0.14, s * 0.14, s * 0.08, pal.dark);
      circle(ctx, -s * 0.18, s * 0.16, s * 0.06, pal.dark);
    }
    ctx.beginPath();
    ctx.ellipse(0, s * 0.06, s * 0.56, s * 0.16, -0.32, 0.15, Math.PI - 0.15);
    ctx.strokeStyle = '#e8c97a';
    ctx.lineWidth = s * 0.08;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, s * 0.06, s * 0.56, s * 0.16, -0.32, Math.PI + 0.15, Math.PI * 2 - 0.15);
    ctx.stroke();
  },
  star(ctx, s, pal, v) {
    if (v) glow(ctx, s, 0.58);
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? s * 0.2 : s * 0.46;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const x = Math.cos(a) * r, y = Math.sin(a) * r;
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = v ? '#ffd166' : pal.main;
    ctx.fill();
  },
  moon(ctx, s, pal, v) {
    if (v) glow(ctx, s, 0.66);
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.42, Math.PI * 0.32, Math.PI * 1.68);
    ctx.arc(s * 0.26, -s * 0.1, s * 0.36, Math.PI * 1.55, Math.PI * 0.45, true);
    ctx.closePath();
    ctx.fillStyle = '#f4e3b2';
    ctx.fill();
    if (v) circle(ctx, -s * 0.2, s * 0.14, s * 0.07, '#e0c98d');
  },
  telescope(ctx, s, pal, v) {
    ctx.save();
    ctx.rotate(-0.6);
    box(ctx, -s * 0.5, -s * 0.13, s * 0.85, s * 0.26, pal.main, s * 0.06);
    box(ctx, s * 0.3, -s * 0.17, s * 0.18, s * 0.34, pal.dark, s * 0.05);
    if (v) circle(ctx, s * 0.39, 0, s * 0.09, '#bfe3ff');
    ctx.restore();
    line(ctx, -s * 0.05, s * 0.12, -s * 0.34, s * 0.62, '#5b4636', s * 0.07);
    line(ctx, -s * 0.05, s * 0.12, s * 0.3, s * 0.62, '#5b4636', s * 0.07);
    line(ctx, -s * 0.05, s * 0.12, -s * 0.02, s * 0.62, '#5b4636', s * 0.07);
  },
  cup(ctx, s, pal, v) {
    box(ctx, -s * 0.34, -s * 0.28, s * 0.62, s * 0.58, pal.main, s * 0.08);
    ctx.beginPath();
    ctx.arc(s * 0.36, 0, s * 0.18, -1.2, 1.2);
    ctx.strokeStyle = pal.dark;
    ctx.lineWidth = s * 0.09;
    ctx.stroke();
    ellipse(ctx, -s * 0.03, -s * 0.28, s * 0.3, s * 0.08, '#6b4a2f');
    if (v) for (const dx of [-0.14, 0.08]) {
      ctx.beginPath();
      ctx.moveTo(dx * s, -s * 0.42);
      ctx.quadraticCurveTo((dx + 0.1) * s, -s * 0.56, dx * s, -s * 0.7);
      ctx.strokeStyle = 'rgba(255,255,255,0.75)';
      ctx.lineWidth = s * 0.045;
      ctx.stroke();
    }
    ellipse(ctx, 0, s * 0.4, s * 0.42, s * 0.08, pal.light);
  },
  book(ctx, s, pal, v) {
    box(ctx, -s * 0.34, -s * 0.46, s * 0.68, s * 0.92, pal.main, s * 0.05);
    box(ctx, -s * 0.34, -s * 0.46, s * 0.12, s * 0.92, pal.dark, s * 0.05);
    box(ctx, -s * 0.1, -s * 0.3, s * 0.34, s * 0.1, '#fff6e8', 2);
    box(ctx, -s * 0.1, -s * 0.1, s * 0.26, s * 0.08, pal.light, 2);
    if (v) {
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 ? s * 0.05 : s * 0.12;
        const a = -Math.PI / 2 + (i * Math.PI) / 5;
        const x = s * 0.07 + Math.cos(a) * r, y = s * 0.22 + Math.sin(a) * r;
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = '#ffd166';
      ctx.fill();
    }
  },
  clock(ctx, s, pal, v) {
    circle(ctx, 0, 0, s * 0.46, '#fff6e8');
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.46, 0, Math.PI * 2);
    ctx.strokeStyle = pal.main;
    ctx.lineWidth = s * 0.09;
    ctx.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      circle(ctx, Math.sin(a) * s * 0.36, -Math.cos(a) * s * 0.36, s * 0.025, pal.dark);
    }
    const hourA = v ? 2.4 : -0.8;
    line(ctx, 0, 0, Math.sin(hourA) * s * 0.24, -Math.cos(hourA) * s * 0.24, '#23202b', s * 0.06);
    line(ctx, 0, 0, Math.sin(0.9) * s * 0.34, -Math.cos(0.9) * s * 0.34, '#23202b', s * 0.04);
    circle(ctx, 0, 0, s * 0.05, pal.dark);
  },
  lamp(ctx, s, pal, v) {
    if (v) glow(ctx, s, 0.6);
    tri(ctx, -s * 0.16, -s * 0.5, s * 0.16, -s * 0.5, s * 0.38, -s * 0.02, pal.main);
    tri(ctx, -s * 0.16, -s * 0.5, -s * 0.38, -s * 0.02, s * 0.38, -s * 0.02, pal.main);
    if (v) ellipse(ctx, 0, -s * 0.02, s * 0.3, s * 0.07, '#ffd166');
    line(ctx, 0, -s * 0.02, 0, s * 0.44, '#5b4636', s * 0.07);
    ellipse(ctx, 0, s * 0.5, s * 0.3, s * 0.08, '#5b4636');
  },
  plant(ctx, s, pal, v) {
    tri(ctx, -s * 0.3, s * 0.08, s * 0.3, s * 0.08, s * 0.22, s * 0.56, pal.main);
    tri(ctx, -s * 0.3, s * 0.08, -s * 0.22, s * 0.56, s * 0.22, s * 0.56, pal.main);
    box(ctx, -s * 0.34, -s * 0.02, s * 0.68, s * 0.14, pal.dark);
    for (const [dx, rot] of [[-0.28, -0.8], [-0.1, -0.3], [0.1, 0.3], [0.28, 0.8], [0, 0]])
      ellipse(ctx, dx * s, -s * 0.3, s * 0.11, s * 0.3, v ? '#7fb069' : '#4e7a3a', rot);
    if (v) circle(ctx, 0, -s * 0.52, s * 0.09, '#e58bb1');
  },
  cake(ctx, s, pal, v) {
    box(ctx, -s * 0.46, s * 0.02, s * 0.92, s * 0.4, pal.main, s * 0.05);
    box(ctx, -s * 0.36, -s * 0.3, s * 0.72, s * 0.34, pal.light, s * 0.05);
    for (const dx of [-0.3, -0.1, 0.1, 0.3]) circle(ctx, dx * s, -s * 0.3, s * 0.07, '#fff6e8');
    if (v) for (const dx of [-0.2, 0, 0.2]) {
      line(ctx, dx * s, -s * 0.34, dx * s, -s * 0.56, '#fff6e8', s * 0.05);
      ellipse(ctx, dx * s, -s * 0.64, s * 0.05, s * 0.09, '#ffb02e');
    }
    ellipse(ctx, 0, s * 0.5, s * 0.52, s * 0.08, '#d9d4c8');
  },
  gift(ctx, s, pal, v) {
    box(ctx, -s * 0.4, -s * 0.14, s * 0.8, s * 0.62, pal.main, s * 0.04);
    box(ctx, -s * 0.46, -s * 0.32, s * 0.92, s * 0.2, pal.dark, s * 0.04);
    box(ctx, -s * 0.08, -s * 0.32, s * 0.16, s * 0.8, '#ffd166');
    if (v) {
      ellipse(ctx, -s * 0.18, -s * 0.46, s * 0.18, s * 0.1, '#ffd166', -0.6);
      ellipse(ctx, s * 0.18, -s * 0.46, s * 0.18, s * 0.1, '#ffd166', 0.6);
    }
  },
  umbrella(ctx, s, pal, v) {
    ctx.beginPath();
    ctx.arc(0, s * 0.08, s * 0.52, Math.PI, 0);
    ctx.closePath();
    ctx.fillStyle = pal.main;
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.44);
    ctx.quadraticCurveTo(s * 0.2, 0, s * 0.18, s * 0.08);
    ctx.quadraticCurveTo(0, -s * 0.04, -s * 0.18, s * 0.08);
    ctx.quadraticCurveTo(-s * 0.2, 0, 0, -s * 0.44);
    ctx.fillStyle = pal.light;
    ctx.fill();
    if (v) for (const dx of [-0.34, 0, 0.34]) circle(ctx, dx * s, -s * 0.14, s * 0.06, '#fff6e8');
    line(ctx, 0, -s * 0.44, 0, -s * 0.58, pal.dark, s * 0.05);
    ctx.beginPath();
    ctx.moveTo(0, s * 0.08);
    ctx.lineTo(0, s * 0.5);
    ctx.quadraticCurveTo(0, s * 0.66, s * 0.16, s * 0.62);
    ctx.strokeStyle = '#5b4636';
    ctx.lineWidth = s * 0.06;
    ctx.stroke();
  },
  boat(ctx, s, pal, v) {
    tri(ctx, -s * 0.52, s * 0.18, s * 0.52, s * 0.18, s * 0.34, s * 0.48, pal.main);
    tri(ctx, -s * 0.52, s * 0.18, -s * 0.34, s * 0.48, s * 0.34, s * 0.48, pal.main);
    line(ctx, 0, s * 0.18, 0, -s * 0.56, '#6b4a2f', s * 0.06);
    tri(ctx, s * 0.05, -s * 0.54, s * 0.05, s * 0.1, s * 0.44, s * 0.1, '#fff6e8');
    tri(ctx, -s * 0.05, -s * 0.44, -s * 0.05, s * 0.1, -s * 0.36, s * 0.1, pal.light);
    if (v) tri(ctx, 0, -s * 0.56, s * 0.26, -s * 0.48, 0, -s * 0.4, '#e4572e');
  },
  sun(ctx, s, pal, v) {
    if (v) glow(ctx, s, 0.6);
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      line(ctx, Math.cos(a) * s * 0.4, Math.sin(a) * s * 0.4,
        Math.cos(a) * s * 0.56, Math.sin(a) * s * 0.56, '#f2b134', s * 0.08);
    }
    circle(ctx, 0, 0, s * 0.38, '#ffd166');
    eyes(ctx, s, v, 0.14, -0.04);
    ctx.beginPath();
    ctx.arc(0, s * 0.05, s * 0.16, 0.3, Math.PI - 0.3);
    ctx.strokeStyle = '#a93a1c';
    ctx.lineWidth = s * 0.04;
    ctx.stroke();
  },
  cloud(ctx, s, pal, v) {
    circle(ctx, -s * 0.28, s * 0.08, s * 0.24, '#ffffff');
    circle(ctx, 0, -s * 0.08, s * 0.32, '#ffffff');
    circle(ctx, s * 0.3, s * 0.08, s * 0.24, '#ffffff');
    box(ctx, -s * 0.48, s * 0.02, s * 0.96, s * 0.26, '#ffffff', s * 0.12);
    if (v) for (const dx of [-0.3, -0.05, 0.22])
      line(ctx, dx * s, s * 0.36, (dx - 0.08) * s, s * 0.58, '#7fb2e0', s * 0.05);
    else eyes(ctx, s, true, 0.13, 0.02);
  },
  snowman(ctx, s, pal, v) {
    circle(ctx, 0, s * 0.3, s * 0.36, '#ffffff');
    circle(ctx, 0, -s * 0.26, s * 0.26, '#ffffff');
    box(ctx, -s * 0.3, -s * 0.52, s * 0.6, s * 0.09, '#23202b');
    box(ctx, -s * 0.2, -s * 0.78, s * 0.4, s * 0.28, '#23202b');
    tri(ctx, 0, -s * 0.24, s * 0.3, -s * 0.18, 0, -s * 0.14, '#f2762e');
    eyes(ctx, s, true, 0.1, -0.34);
    if (v) {
      box(ctx, -s * 0.24, -s * 0.08, s * 0.48, s * 0.13, pal.main, s * 0.05);
      box(ctx, s * 0.1, s * 0.02, s * 0.14, s * 0.34, pal.dark, s * 0.04);
    }
    circle(ctx, 0, s * 0.24, s * 0.045, '#23202b');
    circle(ctx, 0, s * 0.42, s * 0.045, '#23202b');
    line(ctx, -s * 0.3, s * 0.18, -s * 0.58, -s * 0.06, '#6b4a2f', s * 0.05);
    line(ctx, s * 0.3, s * 0.18, s * 0.56, s * 0.02, '#6b4a2f', s * 0.05);
  },
  butterfly(ctx, s, pal, v) {
    ellipse(ctx, -s * 0.3, -s * 0.16, s * 0.3, s * 0.2, pal.main, -0.6);
    ellipse(ctx, s * 0.3, -s * 0.16, s * 0.3, s * 0.2, pal.main, 0.6);
    ellipse(ctx, -s * 0.26, s * 0.22, s * 0.24, s * 0.16, pal.light, 0.6);
    ellipse(ctx, s * 0.26, s * 0.22, s * 0.24, s * 0.16, pal.light, -0.6);
    if (v) {
      circle(ctx, -s * 0.32, -s * 0.18, s * 0.08, '#fff6e8');
      circle(ctx, s * 0.32, -s * 0.18, s * 0.08, '#fff6e8');
    }
    ellipse(ctx, 0, 0, s * 0.08, s * 0.34, '#3a3348');
    line(ctx, 0, -s * 0.3, -s * 0.2, -s * 0.52, '#3a3348', s * 0.035);
    line(ctx, 0, -s * 0.3, s * 0.2, -s * 0.52, '#3a3348', s * 0.035);
  },
  bee(ctx, s, pal, v) {
    ellipse(ctx, 0, s * 0.08, s * 0.4, s * 0.3, '#f7c948');
    for (const dx of [-0.16, 0.08]) box(ctx, dx * s, -s * 0.2, s * 0.13, s * 0.56, '#3a3348');
    ellipse(ctx, -s * 0.08, -s * 0.3, s * 0.24, s * 0.13, 'rgba(200,230,255,0.85)', -0.5);
    ellipse(ctx, s * 0.18, -s * 0.3, s * 0.2, s * 0.11, 'rgba(200,230,255,0.7)', 0.5);
    if (v) circle(ctx, s * 0.3, s * 0.02, s * 0.05, '#23202b');
    else line(ctx, s * 0.24, s * 0.02, s * 0.36, s * 0.02, '#23202b', s * 0.035);
    tri(ctx, -s * 0.4, s * 0.08, -s * 0.58, s * 0.16, -s * 0.4, s * 0.24, '#3a3348');
  },
  gem(ctx, s, pal, v) {
    tri(ctx, -s * 0.42, -s * 0.18, s * 0.42, -s * 0.18, 0, s * 0.52, pal.main);
    tri(ctx, -s * 0.42, -s * 0.18, -s * 0.2, -s * 0.44, s * 0.2, -s * 0.44, pal.light);
    tri(ctx, s * 0.42, -s * 0.18, s * 0.2, -s * 0.44, -s * 0.2, -s * 0.44, pal.light);
    tri(ctx, -s * 0.2, -s * 0.18, s * 0.2, -s * 0.18, 0, s * 0.52, pal.light);
    if (v) {
      line(ctx, -s * 0.52, -s * 0.4, -s * 0.38, -s * 0.52, '#ffffff', s * 0.045);
      line(ctx, s * 0.46, -s * 0.3, s * 0.58, -s * 0.42, '#ffffff', s * 0.045);
    }
  },
  bottle(ctx, s, pal, v) {
    box(ctx, -s * 0.2, -s * 0.1, s * 0.4, s * 0.66, pal.main, s * 0.1);
    box(ctx, -s * 0.09, -s * 0.46, s * 0.18, s * 0.4, pal.main, s * 0.05);
    box(ctx, -s * 0.11, -s * 0.56, s * 0.22, s * 0.12, '#c9a24b');
    box(ctx, -s * 0.2, s * 0.12, s * 0.4, s * 0.26, '#fff6e8');
    if (v) circle(ctx, 0, s * 0.25, s * 0.08, pal.dark);
    ellipse(ctx, -s * 0.1, s * 0.24, s * 0.05, s * 0.26, 'rgba(255,255,255,0.5)');
  },
  hat(ctx, s, pal, v) {
    ellipse(ctx, 0, s * 0.28, s * 0.52, s * 0.13, pal.main);
    box(ctx, -s * 0.3, -s * 0.34, s * 0.6, s * 0.62, pal.main, s * 0.06);
    box(ctx, -s * 0.3, s * 0.1, s * 0.6, s * 0.16, pal.dark);
    if (v) circle(ctx, s * 0.3, s * 0.18, s * 0.09, '#ffd166');
  },
  camera(ctx, s, pal, v) {
    box(ctx, -s * 0.48, -s * 0.3, s * 0.96, s * 0.66, pal.main, s * 0.09);
    box(ctx, -s * 0.16, -s * 0.44, s * 0.32, s * 0.16, pal.dark, s * 0.04);
    circle(ctx, 0, s * 0.02, s * 0.24, '#23202b');
    circle(ctx, 0, s * 0.02, s * 0.15, v ? '#bfe3ff' : '#3a559c');
    circle(ctx, -s * 0.06, -s * 0.04, s * 0.05, '#ffffff');
    circle(ctx, s * 0.36, -s * 0.16, s * 0.06, v ? '#ffd166' : '#d9d4c8');
  },
  guitar(ctx, s, pal, v) {
    ctx.save();
    ctx.rotate(0.7);
    circle(ctx, 0, s * 0.22, s * 0.34, pal.main);
    circle(ctx, 0, -s * 0.08, s * 0.26, pal.main);
    circle(ctx, 0, s * 0.02, s * 0.13, '#3a2a1c');
    box(ctx, -s * 0.07, -s * 0.78, s * 0.14, s * 0.56, '#6b4a2f');
    box(ctx, -s * 0.1, -s * 0.92, s * 0.2, s * 0.18, pal.dark);
    if (v) for (const dx of [-0.05, 0, 0.05])
      line(ctx, dx * s, -s * 0.7, dx * s, s * 0.34, 'rgba(255,246,232,0.8)', s * 0.02);
    ctx.restore();
  },
  bell(ctx, s, pal, v) {
    ctx.beginPath();
    ctx.arc(0, s * 0.1, s * 0.36, Math.PI, 0);
    ctx.lineTo(s * 0.44, s * 0.34);
    ctx.lineTo(-s * 0.44, s * 0.34);
    ctx.closePath();
    ctx.fillStyle = v ? '#ffd166' : pal.main;
    ctx.fill();
    circle(ctx, 0, -s * 0.34, s * 0.09, pal.dark);
    circle(ctx, 0, s * 0.46, s * 0.11, pal.dark);
    ellipse(ctx, -s * 0.16, -s * 0.08, s * 0.08, s * 0.18, 'rgba(255,255,255,0.55)', 0.4);
  },
  flag(ctx, s, pal, v) {
    line(ctx, -s * 0.3, -s * 0.62, -s * 0.3, s * 0.62, '#6b4a2f', s * 0.06);
    ctx.beginPath();
    ctx.moveTo(-s * 0.3, -s * 0.6);
    ctx.quadraticCurveTo(s * 0.1, -s * 0.72, s * 0.52, -s * 0.5);
    ctx.quadraticCurveTo(s * 0.1, -s * 0.3, -s * 0.3, -s * 0.18);
    ctx.closePath();
    ctx.fillStyle = pal.main;
    ctx.fill();
    if (v) circle(ctx, s * 0.08, -s * 0.46, s * 0.11, '#fff6e8');
  },
  house(ctx, s, pal, v) {
    box(ctx, -s * 0.4, -s * 0.05, s * 0.8, s * 0.58, '#f3e5cf');
    tri(ctx, -s * 0.52, -s * 0.02, 0, -s * 0.52, s * 0.52, -s * 0.02, pal.main);
    box(ctx, -s * 0.11, s * 0.14, s * 0.22, s * 0.39, '#6b4a2f');
    box(ctx, -s * 0.34, s * 0.08, s * 0.18, s * 0.18, v ? '#ffd166' : '#8fb6c9');
    box(ctx, s * 0.16, s * 0.08, s * 0.18, s * 0.18, v ? '#ffd166' : '#8fb6c9');
    if (v) {
      circle(ctx, s * 0.34, -s * 0.52, s * 0.09, 'rgba(255,255,255,0.8)');
      circle(ctx, s * 0.44, -s * 0.66, s * 0.12, 'rgba(255,255,255,0.65)');
    }
    box(ctx, s * 0.24, -s * 0.44, s * 0.14, s * 0.3, '#9a8a7a');
  },
  drum(ctx, s, pal, v) {
    ellipse(ctx, 0, -s * 0.28, s * 0.44, s * 0.15, '#fff6e8');
    box(ctx, -s * 0.44, -s * 0.28, s * 0.88, s * 0.56, pal.main);
    ellipse(ctx, 0, s * 0.28, s * 0.44, s * 0.15, pal.dark);
    for (let i = 0; i < 4; i++) {
      const x = -s * 0.44 + (i * s * 0.88) / 3;
      line(ctx, x, -s * 0.24, x + (i % 2 ? -s * 0.14 : s * 0.14), s * 0.24, '#ffd166', s * 0.04);
    }
    if (v) {
      line(ctx, -s * 0.5, -s * 0.62, -s * 0.14, -s * 0.34, '#c9a24b', s * 0.05);
      circle(ctx, -s * 0.52, -s * 0.64, s * 0.07, pal.light);
      line(ctx, s * 0.5, -s * 0.62, s * 0.14, -s * 0.34, '#c9a24b', s * 0.05);
      circle(ctx, s * 0.52, -s * 0.64, s * 0.07, pal.light);
    }
  },
  key(ctx, s, pal, v) {
    ctx.beginPath();
    ctx.arc(-s * 0.28, 0, s * 0.24, 0, Math.PI * 2);
    ctx.strokeStyle = v ? '#ffd166' : pal.main;
    ctx.lineWidth = s * 0.11;
    ctx.stroke();
    line(ctx, -s * 0.06, 0, s * 0.52, 0, v ? '#ffd166' : pal.main, s * 0.11);
    line(ctx, s * 0.34, 0, s * 0.34, s * 0.22, v ? '#ffd166' : pal.main, s * 0.1);
    line(ctx, s * 0.52, 0, s * 0.52, s * 0.3, v ? '#ffd166' : pal.main, s * 0.1);
  },
  rocketToy(ctx, s, pal, v) { PAINTERS.rocket(ctx, s, pal, v); },
  bear(ctx, s, pal, v) {
    circle(ctx, -s * 0.3, -s * 0.42, s * 0.17, pal.main);
    circle(ctx, s * 0.3, -s * 0.42, s * 0.17, pal.main);
    circle(ctx, -s * 0.3, -s * 0.42, s * 0.09, pal.light);
    circle(ctx, s * 0.3, -s * 0.42, s * 0.09, pal.light);
    ellipse(ctx, 0, s * 0.24, s * 0.38, s * 0.34, pal.main);
    ellipse(ctx, 0, s * 0.3, s * 0.22, s * 0.22, pal.light);
    circle(ctx, 0, -s * 0.2, s * 0.34, pal.main);
    ellipse(ctx, 0, -s * 0.1, s * 0.17, s * 0.12, pal.light);
    eyes(ctx, s, v, 0.14, -0.28);
    ellipse(ctx, 0, -s * 0.14, s * 0.07, s * 0.05, '#3a2a1c');
    if (v) {
      tri(ctx, 0, s * 0.02, -s * 0.2, -s * 0.08, -s * 0.2, s * 0.12, '#e4572e');
      tri(ctx, 0, s * 0.02, s * 0.2, -s * 0.08, s * 0.2, s * 0.12, '#e4572e');
    }
  },
  train(ctx, s, pal, v) {
    box(ctx, -s * 0.52, -s * 0.12, s * 0.72, s * 0.4, pal.main, s * 0.05);
    box(ctx, s * 0.2, -s * 0.42, s * 0.34, s * 0.7, pal.dark, s * 0.05);
    box(ctx, s * 0.26, -s * 0.36, s * 0.22, s * 0.22, v ? '#ffd166' : '#bfe3ff');
    box(ctx, -s * 0.46, -s * 0.38, s * 0.16, s * 0.28, '#3a3348');
    if (v) {
      circle(ctx, -s * 0.38, -s * 0.52, s * 0.1, 'rgba(255,255,255,0.85)');
      circle(ctx, -s * 0.52, -s * 0.66, s * 0.13, 'rgba(255,255,255,0.6)');
    }
    circle(ctx, -s * 0.34, s * 0.38, s * 0.15, '#3a3348');
    circle(ctx, s * 0.02, s * 0.38, s * 0.15, '#3a3348');
    circle(ctx, s * 0.38, s * 0.38, s * 0.15, '#3a3348');
    circle(ctx, -s * 0.52, s * 0.08, s * 0.07, '#ffd166');
  },
  cactus(ctx, s, pal, v) {
    box(ctx, -s * 0.14, -s * 0.56, s * 0.28, s * 1.0, pal.main, s * 0.14);
    ctx.beginPath();
    ctx.arc(-s * 0.3, -s * 0.12, s * 0.17, Math.PI * 0.5, Math.PI * 1.5);
    ctx.strokeStyle = pal.main;
    ctx.lineWidth = s * 0.2;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(s * 0.3, s * 0.06, s * 0.17, -Math.PI * 0.5, Math.PI * 0.5);
    ctx.stroke();
    if (v) {
      circle(ctx, 0, -s * 0.62, s * 0.11, '#e58bb1');
      circle(ctx, 0, -s * 0.62, s * 0.05, '#ffd166');
    }
    tri(ctx, -s * 0.34, s * 0.44, s * 0.34, s * 0.44, s * 0.26, s * 0.72, '#c65b3a');
    tri(ctx, -s * 0.34, s * 0.44, -s * 0.26, s * 0.72, s * 0.26, s * 0.72, '#c65b3a');
  },
};

// Kinds whose silhouette clearly faces one way — only these may be
// mirrored, so a mirror difference is always fair to spot.
export const MIRRORABLE = new Set([
  'bird', 'cat', 'fish', 'turtle', 'boat', 'telescope', 'guitar',
  'umbrella', 'flag', 'train', 'bee', 'cup', 'key', 'kite',
]);

export function drawProp(ctx, prop) {
  const paint = PAINTERS[prop.kind];
  if (!paint) return;
  ctx.save();
  ctx.translate(prop.x, prop.y);
  if (prop.flip) ctx.scale(-1, 1);
  paint(ctx, prop.s, PALETTE[prop.c % PALETTE.length], prop.v);
  ctx.restore();
}

export function propKinds() {
  return Object.keys(PAINTERS);
}

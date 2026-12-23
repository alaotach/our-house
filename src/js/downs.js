const { sin, cos, abs, hypot, PI, min, max } = Math;
export const ponds = [
  [-72, 13],
  [72, 14],
]; // z, radius
export const bridges = [-55, 0, 55];
export const bend = (z) => 32 + 4 * sin((z * PI) / 27.5);
export const track = (x, z) => hypot((x + 35) / 16, (z - 31) / 11);
export const channel = (x, z) => abs(x - bend(z));
export function bank(x, z) {
  return min(
    abs(z) < 72 ? channel(x, z) - 2.45 : Infinity,
    hypot(x - 32, z + 72) - 13,
    hypot(x - 32, z - 72) - 14,
  );
}
export function crossing(x, z) {
  return abs(x - 32) < 6 && bridges.some((b) => abs(z - b) < (b ? 3.6 : 2.4));
}
export function landscape(x, z, h, smooth) {
  h += (2 - h) * smooth((1.85 - track(x, z)) / 0.45);
  const d = bank(x, z);
  if (d > 8) return h;
  const shore = 0.5 + 0.4 * max(-1, min(1, d + 0.48));
  return h + (shore - h) * smooth((8 - d) / 6);
}
export function lane(t, i = 0) {
  const r = i ? 1.28 : -1.28,
    a = t * 2 * PI;
  return {
    x: -35 + (16 + r) * sin(a),
    z: 31 - (11 + r) * cos(a),
    yaw: Math.atan2((16 + r) * cos(a), (11 + r) * sin(a)),
  };
}
export const duration = 0.88;
export function lift(air, total = duration) {
  const t = max(0, min(1, air / total));
  return 4 * t * (1 - t);
}
export function racer() {
  return { progress: 0, gate: 0, penalty: 0, cleared: 0, finish: 0, air: 0 };
}
export function tickRace(p, dt, clock, bot = false) {
  if (p.finish || clock < 0) return;
  const next = 0.125 + 0.25 * p.gate;
  if (bot && p.gate % 4 !== 2 && !p.air && (next - p.progress) * 12 < 0.39) p.air = duration;
  p.air = max(0, p.air - dt);
  p.penalty = max(0, p.penalty - dt);
  const rate = (p.penalty ? 0.32 : 1) / (bot ? 12.35 : 12);
  p.progress += dt * rate;
  if (p.progress >= next) {
    if (lift(p.air) > 0.52) p.cleared++;
    else p.penalty = 1.15;
    p.gate++;
  }
  if (p.progress >= 2) {
    p.finish = clock - (p.progress - 2) / rate;
    p.progress = 2;
  }
}
export function buildDowns({ root, box, ball, flat, group, batch, span }) {
  const water = flat(0x408da1),
    foam = flat(0x9cd9cc),
    oak = 0x623b26;
  const strokes = [];
  for (const [z, r] of ponds) {
    ball(root, 32, 0.29, z, r + 0.35, 0.21, r + 0.35, water);
    for (let j = 0; j < 38; j++) {
      const a = span(0, 6.28),
        s = span(0.1, 0.87) * r;
      strokes.push(box(root, 32 + s * sin(a), 0.51, z + s * cos(a), span(0.3, 2), 0.016, 0.06, foam));
    }
  }
  const pos = [],
    ids = [];
  for (let i = 0; i <= 288; i++) {
    const z = i * 0.5 - 72,
      x = bend(z),
      n = pos.length / 3;
    pos.push(x - 2.85, 0.5, z, x + 2.85, 0.5, z);
    if (i) ids.push(n - 2, n, n - 1, n - 1, n, n + 1);
  }
  batch(root, pos, ids, null, null, water);
  const drift = Array.from({ length: 52 }, () =>
    box(root, 0, 0.515, 0, 0.08, 0.02, span(0.18, 0.82), foam),
  );
  for (const b of bridges) {
    const w = b ? 7.4 : 5;
    for (let j = -10; j <= 10; j++) box(root, 32 + j * 0.54, 0.94, b, 0.516, 0.2, w, oak);
    for (const side of [-1, 1]) {
      for (const j of [-5, 0, 5]) {
        box(root, 32 + j, 0.94, b + (side * w) / 2, 0.21, 2, 0.21, oak);
        ball(root, 32 + j, 2, b + (side * w) / 2, 0.14, 0.2, 0.14, flat(0xffc56b));
      }
      box(root, 32, 1.68, b + (side * w) / 2, 10, 0.13, 0.13, oak);
    }
  }
  const gold = flat(0xffcd67),
    red = 0xc13242;
  const paint = [],
    faces = [];
  for (const edge of [-3, 0, 3]) {
    for (let j = 0; j <= 128; j++) {
      const a = (j * PI) / 64,
        n = paint.length / 3;
      for (const margin of [-0.06, 0.06])
        paint.push(-35 + (16 + edge + margin) * sin(a), 2.016, 31 - (11 + edge + margin) * cos(a));
      if (j && (edge || j % 4 < 2)) faces.push(n - 2, n, n - 1, n - 1, n, n + 1);
    }
  }
  const chalk = flat(0xffdb91);
  chalk.side = 2;
  batch(root, paint, faces, null, null, chalk);
  for (let j = 0; j < 8; j++) {
    const p = lane(j / 8),
      g = group(root, p.x, 2, p.z);
    g.rotation.y = p.yaw;
    for (const side of [-1, 1]) {
      box(g, side * 3.2, 1.6, 0, 0.14, 3.2, 0.14, oak);
      box(g, side * 3.7, 2.94, 0, 1, 0.54, 0.08, side === 1 ? red : gold);
    }
    if (j % 2) for (let k = -4; k <= 4; k++) box(g, k * 0.7, 0.49, 0, 0.7, 0.18, 0.18, k % 2 ? red : gold);
    if (!j) {
      box(g, 0, 3.24, 0, 6.6, 0.23, 0.2, gold);
      for (let k = -6; k <= 6; k++)
        for (let l = 0; l < 2; l++)
          box(g, k * 0.5, 0.015, l * 0.5, 0.5, 0.04, 0.5, (k + l) % 2 ? 0x281e2c : gold);
    }
  }
  return (t) => {
    drift.forEach((m, i) => {
      const z = ((i * 8.27 + t * 2) % 144) - 72;
      m.position.set(bend(z) + sin(i * 13) * 1.75, 0.515, z);
      m.rotation.y = 0.42 * cos((z * PI) / 27.5);
    });
    strokes.forEach((s, i) => (s.scale.x = 0.85 + 0.55 * sin(t + i)));
  };
}

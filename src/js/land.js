import { ponds, bridges, bend, bank, crossing, track, landscape, buildDowns } from './downs.js';
const { sin, cos, abs, hypot, max, min, PI } = Math;
export const radius = 112;
export const places = [
  ['Home', -2, 5],
  ['Mirror Lake', 0, -62],
  ['Sunflower Mill', 64, 0],
  ['Ember Camp', 0, 64],
  ['Race field', -35, 20],
  ['Willow Lake', 24, -57],
  ['Reed Lake', 24, 57],
  ['High Pass', -64, 0],
];
export const circuit = Array.from({ length: 40 }, (_, i) => [
  64 * sin((i * PI) / 20),
  -64 * cos((i * PI) / 20),
]);
const smooth = (x) => {
  x = min(1, max(0, x));
  return x * x * (3 - 2 * x);
};
export const shore = (x, z) => hypot(x / 21, (z + 81) / 15);
export function road(x, z) {
  const d = hypot(x, z);
  return min(
    abs(d - 64),
    d < 67 ? min(abs(z - 1.8 * sin(x * 0.12)), abs(x - 1.85 * sin(z * 0.12) + (z > 0 ? 4 : 0))) : Infinity,
  );
}
export function terrain(x, z, base) {
  const d = hypot(x, z),
    lake = shore(x, z);
  let h =
    1.8 +
    2.3 * sin(x * 0.074) * cos(z * 0.09) +
    1.2 * sin(z * 0.12 + x * 0.055) +
    0.45 * sin(0.24 * x + 0.14 * z);
  h += 10 * Math.exp(-((x + 72) ** 2 + z * z) / 890);
  h += smooth((d - 94) / 32) * (15 + 4 * sin(x * 0.28) + 3 * cos(z * 0.22));
  h += (-0.8 + min(1, max(-1, (lake - 1) * 5)) * 0.93 - h) * smooth((1.78 - lake) / 0.54);
  for (const [cx, cz, y] of [
    [71, 0, 1.4],
    [-70, 0, 11],
    [0, 70, 2.2],
  ])
    h += (y - h) * smooth((15 - hypot(x - cx, z - cz)) / 8);
  return landscape(x, z, base + (h - base) * smooth((d - 19) / 16), smooth);
}
export function area(x, z) {
  if (track(x, z) < 1.35) return 'Race field';
  if (bank(x, z) < 5 && abs(z) < 48) return 'Willow River';
  for (const [name, u, v] of places.slice(1)) if (hypot(x - u, z - v) < 17) return name;
  if (shore(x, z) < 1.8) return 'Mirror Lake';
  if (hypot(x, z) < 21) return x > 4.8 && x < 11 && z < 9.2 && z > -5 ? 'Wisteria Garden' : 'Misty meadow';
  return x < -40 ? 'Cedar Ridge' : z > 32 ? 'South Woods' : 'Pine Valley';
}
export function passable(x, z) {
  return (
    hypot(x, z) <= radius &&
    (bank(x, z) > 0.42 || crossing(x, z)) &&
    shore(x, z) > 1.03 &&
    hypot(x - 71, z) > 3.5 &&
    hypot(x, z - 70) > 1.75 &&
    hypot(x + 5, z - 72) > 2.5 &&
    hypot(x - 5, z - 72) > 2.5 &&
    !(abs(x + 70) < 1.5 && abs(abs(z) - 3) < 1.3)
  );
}
export function cameraBlock(x, z) {
  return (
    (x > -0.97 && x < 10.86 && z > 11.5 && z < 18.3) ||
    (x > 5.2 && x < 10.2 && z > -4.4 && z < 8.6) ||
    hypot(x - 71, z) < 3.9
  );
}
export function routeTo(p, dest, valid) {
  // Breadth-first search on a two metre lattice. Skip corners only when the whole shortcut is clear.
  const [tx, tz] = dest;
  function segment(a, b, padding = 0) {
    const steps = Math.max(1, Math.ceil(hypot(b[0] - a[0], b[1] - a[1]) / 0.36));
    for (let i = 1; i <= steps; i++) {
      const x = a[0] + ((b[0] - a[0]) * i) / steps,
        z = a[1] + ((b[1] - a[1]) * i) / steps;
      if (!valid(x, z)) return false;
      if (
        padding &&
        (!valid(x + padding, z) ||
          !valid(x - padding, z) ||
          !valid(x, z + padding) ||
          !valid(x, z - padding))
      )
        return false;
    }
    return true;
  }
  const from = [p.x, p.z],
    queue = [from],
    seen = new Set(),
    parents = [-1];
  if (segment(from, dest, 0.55)) return [dest];
  for (let i = 0; i < queue.length && i < 16000; i++) {
    const a = queue[i];
    if (hypot(a[0] - tx, a[1] - tz) < 4 && segment(a, dest)) {
      const path = [dest];
      let at = i;
      while (at >= 0) {
        path.push(queue[at]);
        at = parents[at];
      }
      path.reverse();
      const simplified = [];
      for (let n = 0; n < path.length - 1;) {
        let k = n + 1;
        while (k + 1 < path.length && segment(path[n], path[k + 1], 0.55)) k++;
        simplified.push(path[k]);
        n = k;
      }
      return simplified;
    }
    for (let dx = -2; dx <= 2; dx += 2)
      for (let dz = -2; dz <= 2; dz += 2) {
        if (!dx && !dz) continue;
        const b = [a[0] + dx, a[1] + dz],
          key = Math.round(b[0]) * 256 + Math.round(b[1]);
        if (seen.has(key) || !segment(a, b)) continue;
        seen.add(key);
        queue.push(b);
        parents.push(i);
      }
  }
  return [];
}
export function landmarks({ root, group, box, ball, flat, plane, glow, span, batch, Color, elevation }) {
  const updateDowns = buildDowns({ root, box, ball, flat, group, batch, span });
  const fixed = (x, z) => group(root, x, elevation(x, z), z);
  const timber = 0x59382b,
    brass = 0xefad51;
  const lake = group(root, 0, -0.8, -81);
  ball(lake, 0, -0.19, 0, 21.1, 0.19, 15.1, flat(0x478b9f));
  const waves = [];
  for (let i = 0; i < 64; i++) {
    const a = span(0, 6.28),
      r = span(0.05, 0.94);
    waves.push(
      box(
        lake,
        19 * r * cos(a),
        0.006,
        14 * r * sin(a),
        span(0.3, 1.9),
        0.01,
        0.048,
        flat(i % 3 ? 0x78b9c6 : 0xc1d8d7),
      ),
    );
  }
  for (let j = 0; j < 9; j++) box(lake, 0, 0.98, 16.5 + j * 0.48, 3.2, 0.12, 0.447, timber);
  for (const s of [-1, 1])
    for (const z of [16.6, 20.3]) {
      box(lake, s * 1.48, 0.85, z, 0.18, 2, 0.18, timber);
      ball(lake, s * 1.48, 1.96, z, 0.16, 0.22, 0.16, flat(0xffca6a));
    }
  const mill = fixed(71, 0);
  box(mill, 0, 4, 0, 5.4, 8, 5.4, 0xc58c60);
  for (let j = 0; j < 12; j++)
    box(mill, 0, 8 + j * 0.25, 0, 6.6 - j * 0.51, 0.29, 6.6 - j * 0.51, 0x572331);
  for (const x of [-2.71, 2.71]) {
    box(mill, x, 1.5, 0, 0.13, 3, 1.65, timber);
    for (const z of [-1.7, 1.7]) box(mill, x, 4.5, z, 0.15, 1.4, 0.82, flat(0xffcc72));
  }
  const sails = group(mill, -3.27, 6.95, 0);
  for (let j = 0; j < 4; j++) {
    const arm = group(sails);
    arm.rotation.x = (j * PI) / 2;
    box(arm, 0, 3, 0, 0.2, 6, 0.2, timber);
    box(arm, 0, 3.75, 0.61, 0.1, 4.34, 1.08, 0xeec994);
    for (let k = 0; k < 6; k++) box(arm, -0.09, 1.65 + k * 0.84, 0.57, 0.085, 0.078, 1.18, timber);
  }
  ball(sails, 0, 0, 0, 0.52, 0.52, 0.52, brass);
  const arch = fixed(-70, 0);
  for (const s of [-1, 1])
    for (let j = 0; j < 7; j++)
      box(arch, 0, 0.51 + j * 1.01, s * 3, 1.84, 1, 1.68, j % 2 ? 0x766963 : 0x91837c);
  box(arch, 0, 7.38, 0, 2.24, 0.87, 8.35, 0x544b51);
  for (let j = -6; j <= 6; j++)
    ball(arch, 0, 6.55 + 0.013 * j * j, 0.37 * j, 0.092, 0.136, 0.092, flat(0xffc268));
  const camp = fixed(0, 70);
  for (const s of [-1, 1]) {
    for (const k of [-1, 1])
      box(camp, s * 5 + k * 0.84, 1.16, 2, 0.14, 3.1, 4, s === 1 ? 0xb65434 : 0x336452).rotation.z =
        k * 0.62;
    box(camp, 3.15 * s, 0.34, 0, 0.71, 0.66, 3.75, timber);
  }
  for (let j = 0; j < 14; j++)
    ball(camp, 1.15 * sin(j * 0.45), 0.18, 1.15 * cos(j * 0.45), 0.36, 0.27, 0.36, 0x736761);
  const flames = group(camp);
  for (let j = 0; j < 11; j++)
    ball(
      flames,
      0.51 * sin(j * 2.4),
      0.47,
      0.51 * cos(j * 2.4),
      0.26,
      span(0.48, 1),
      0.26,
      flat(j % 2 ? 0xff9a24 : 0xff5a12),
    );
  plane(camp, 0, 0.8, -0.65, 6, 6, glow).rotation.y = PI;
  const pos = [],
    rgb = [];
  for (let i = 0; i < 3100; i++) {
    const x = span(47, 88),
      z = span(-24, 24);
    if (road(x, z) < 3 || hypot(x - 71, z) < 5) continue;
    const y = elevation(x, z),
      h = span(0.47, 1.02);
    const color = new Color(i % 3 ? 0xffbe22 : 0xf48315);
    pos.push(x - 0.045, y, z, x + 0.045, y, z, x, y + h, z);
    rgb.push(0.06, 0.16, 0.02, 0.08, 0.21, 0.02, 0.22, 0.36, 0.04);
    for (let j = 0; j < 6; j++) {
      pos.push(
        x,
        y + h,
        z,
        x + 0.13 * sin((j * PI) / 3),
        y + h + 0.13 * cos((j * PI) / 3),
        z + 0.118 * cos((j * PI) / 3),
        x + 0.13 * sin(((j + 1) * PI) / 3),
        y + h + 0.13 * cos(((j + 1) * PI) / 3),
        z + 0.118 * cos(((j + 1) * PI) / 3),
      );
      for (let k = 0; k < 3; k++) rgb.push(color.r, color.g, color.b);
    }
  }
  batch(root, pos, null, rgb).raycast = () => {};
  return (t) => {
    updateDowns(t);
    sails.rotation.x = t * 0.31;
    flames.scale.y = 0.9 + 0.19 * sin(t * 11) + 0.12 * sin(t * 19);
    waves.forEach((w, i) => (w.scale.x = 0.84 + 0.66 * sin(t * 1.4 + i)));
  };
}

// Both maps use the same world coordinates as the trail and the shoreline.
export function drawValley(ctx, riders) {
  ctx.save();
  const dot = (x, z, r, color) => {
    ctx.beginPath();
    ctx.arc(x, z, r, 0, PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  };
  dot(0, 0, radius, riders ? '#28443d' : '#abbf9e');
  ctx.beginPath();
  ctx.ellipse(0, -81, 21, 15, 0, 0, PI * 2);
  ctx.fillStyle = '#589fb6';
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(-35, 31, 16, 11, 0, 0, 2 * PI);
  ctx.strokeStyle = '#ca905c';
  ctx.lineWidth = 5;
  ctx.stroke();
  for (const [z, r] of ponds) dot(32, z, r, '#589fb6');
  ctx.beginPath();
  for (let z = -72; z <= 72; z++) ctx.lineTo(bend(z), z);
  ctx.strokeStyle = '#589fb6';
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.fillStyle = '#946340';
  for (const z of bridges) ctx.fillRect(26, z - 2.5, 12, 5);
  ctx.beginPath();
  ctx.arc(0, 0, 64, 0, PI * 2);
  for (let i = -64; i <= 64; i++) ctx[i === -64 ? 'moveTo' : 'lineTo'](i, 1.8 * sin(i * 0.12));
  for (let i = -64; i <= 64; i++)
    ctx[i === -64 ? 'moveTo' : 'lineTo'](1.85 * sin(i * 0.12) - (i > 0 ? 4 : 0), i);
  ctx.strokeStyle = '#ddbb84';
  ctx.lineWidth = riders ? 2.2 : 1.3;
  ctx.stroke();
  ctx.font = 'bold 12px sans-serif';
  ctx.textAlign = 'center';
  for (const [name, x, z] of places) {
    dot(x, z, riders ? 4 : 1, '#874432');
    if (riders) {
      dot(x, z, 2.6, '#ffe4aa');
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#19322f';
      ctx.fillStyle = '#ffecca';
      const label = name.replace('Sunflower ', '');
      ctx.strokeText(label, x, z + (z > 10 ? 16 : -10));
      ctx.fillText(label, x, z + (z > 10 ? 16 : -10));
    }
  }
  if (riders) {
    const [p, q] = riders;
    dot(q.x, q.z, 5, '#302427');
    dot(q.x, q.z, 3.7, '#ff92b0');
    ctx.translate(p.x, p.z);
    ctx.rotate(-p.yaw);
    ctx.beginPath();
    ctx.moveTo(0, 9);
    ctx.lineTo(6, -6);
    ctx.lineTo(0, -3);
    ctx.lineTo(-6, -6);
    ctx.closePath();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#332824';
    ctx.stroke();
    ctx.fillStyle = '#ffbb3e';
    ctx.fill();
  }
  ctx.restore();
}

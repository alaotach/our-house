// The garden is continuous with the pasture. Coordinates are shared with the paths and radar.
export const center = 7.7;
export const pathX = (z) => center + 0.39 * Math.sin(z * 0.72);
export const arborSeat = [center, -3.8, 0];

export function plantWisteria({
  root,
  batch,
  box,
  group,
  ball,
  flat,
  glow,
  plane,
  Color,
  block,
  shadow,
  action,
  sit,
  span,
  elevation,
}) {
  const { cos, sin, abs } = Math;
  const garden = group(root, 0, 0, 0);
  const wood = 0x613824,
    trim = 0x391e23,
    amber = flat(0xffce73);
  const palette = (arr) => arr.map((c) => new Color(c));
  const vine = palette([0x344d2e, 0x476936, 0x61834b, 0x79954c, 0x284a39]);
  const blooms = palette([0x7150bc, 0x9262d6, 0xb18aee, 0xc39af7, 0xe5c9ff, 0xf3d8ff]);
  const leaves = [],
    flowers = [];
  const pick = (a) => a[Math.floor(span(0, a.length))];
  // A folded four-sided leaflet or petal, darker at its base.
  function petal(arr, x, y, z, a, length, width, drop, c) {
    const dx = cos(a) * length,
      dz = sin(a) * length,
      sx = -sin(a) * width,
      sz = cos(a) * width;
    for (const [t, w, l] of [
      [0, 0, 0.54],
      [0.55, -1, 0.89],
      [1, 0, 1.12],
      [0.55, 1, 0.76],
    ]) {
      arr.push(
        x + t * dx + w * sx,
        y - drop * t + width * w * 0.46,
        z + t * dz + w * sz,
        c.r * l,
        c.g * l,
        c.b * l,
      );
    }
  }
  function mesh(data) {
    const pos = [],
      cols = [],
      indices = [];
    for (let i = 0; i < data.length; i += 6) {
      const k = i / 6;
      if (k % 4 === 0) indices.push(k, k + 1, k + 2, k, k + 2, k + 3);
      pos.push(data[i], data[i + 1], data[i + 2]);
      cols.push(data[i + 3], data[i + 4], data[i + 5]);
    }
    const m = batch(garden, pos, indices, cols);
    m.raycast = () => {};
    return m;
  }
  function foliage(x, y, z, r) {
    for (let i = 0; i < 11; i++)
      petal(leaves, x, y, z, i * 2.4, span(0.55, 1.3) * r, r * 0.26, span(-0.44, 0.78) * r, pick(vine));
  }
  function raceme(x, y, z, len) {
    const tint = span(0, 2),
      phase = span(0, 6),
      s = span(0.75, 1.16);
    const count = Math.ceil(18 + len * 26);
    for (let i = 0; i < count; i++) {
      const t = i / count,
        a = i * 2.4 + phase,
        r = (1 - 0.78 * t) * s;
      const c = blooms[Math.min(5, Math.floor(t * 2.6 + tint + span(0, 1.6)))];
      petal(
        flowers,
        x + 0.047 * t * sin(phase + t * 3),
        y - t * len,
        z + 0.045 * t * cos(phase + t * 2),
        a,
        0.14 * r,
        0.078 * r,
        0.098 * r,
        c,
      );
    }
  }
  function canopy(x, y, z, length, max, axis = 0) {
    for (let n = -length / 2; n < length / 2; n += span(0.118, 0.235)) {
      const u = x + n * (1 - axis),
        v = z + n * axis,
        h = y + sin(4 * n) * 0.055 + span(-0.05, 0.05);
      foliage(u, h, v, 0.31);
      raceme(u + span(-0.12, 0.12), h, v + span(-0.1, 0.1), max * span(0.28, 1));
    }
  }
  // Balcony vines and blooms frame the lights and leave the middle view clear.
  canopy(4.9, 6.72, 11.09, 11.9, 0.57);
  for (const side of [-1, 1]) {
    canopy(4.9 + side * 3.21, 6.68, 10.98, 5.25, 1.1);
    canopy(4.9 + side * 3.65, 3.91, 10.47, 4.62, 0.81);
  }
  // Timber pergola, twin rows of trailing vines and warm pendant lanterns.
  const lamp = (x, y, z) => {
    box(garden, x, y + 0.32, z, 0.019, 0.62, 0.019, trim);
    ball(garden, x, y, z, 0.128, 0.178, 0.128, amber);
    for (const k of [-1, 1]) box(garden, x, y + k * 0.165, z, 0.143, 0.047, 0.143, trim);
    plane(garden, x, y, z, 1.36, 1.36, glow);
    plane(garden, x, y, z, 1.36, 1.36, glow).rotation.y = Math.PI;
  };
  for (let i = 0; i < 7; i++) {
    const z = 8.2 - i * 2;
    box(garden, center, 3.45, z, 5.4, 0.17, 0.18, wood);
    canopy(center, 3.57, z, 5.44, 1.31);
    canopy(center, 3.49, z + 0.14, 4.9, 0.81);
    for (const side of [-1, 1]) {
      const x = center + side * 2.16;
      block(x, z, 0.21, 0.21, 0.17);
      box(garden, x, 1.86, z, 0.18, 3.16, 0.18, wood);
      box(garden, x, 0.58, z, 0.32, 0.39, 0.32, trim);
      box(garden, x - side * 0.36, 3.01, z, 0.12, 1.14, 0.13, wood).rotation.z = side * 0.81;
      for (let j = 0; j < 16; j++) {
        const a = j * 0.75;
        foliage(x + 0.125 * cos(a), 0.62 + j * 0.179, z + 0.125 * sin(a), 0.175);
        if (j > 7 && j % 3 === 0)
          raceme(x + 0.16 * cos(a), 0.62 + j * 0.179, z + 0.16 * sin(a), span(0.36, 0.89));
      }
      lamp(x - side * 0.69, 2.78, z + 0.16);
    }
  }
  for (const offset of [-2.13, -1.22, 0, 1.22, 2.13]) {
    box(garden, center + offset, 3.56, 2.19, 0.11, 0.14, 13.1, trim);
    canopy(center + offset, 3.61, 2.19, 13.1, abs(offset) > 1.6 ? 1.53 : 0.96, 1);
  }
  // Shaded stepping stones, fallen flowers and layered planting beds.
  const stones = palette([0xb9a38e, 0x927b72, 0xaf9482, 0xa59287]);
  for (let i = 0; i < 22; i++) {
    const z = 9.38 - i * 0.557,
      x = pathX(z) + span(-0.14, 0.14);
    const stone = ball(
      garden,
      x,
      elevation(x, z) - 0.018,
      z,
      span(0.53, 0.81),
      0.052,
      0.275,
      pick(stones).getHex(),
    );
    stone.rotation.y = span(-0.16, 0.16);
  }
  for (let i = 0; i < 370; i++) {
    const z = span(-4.85, 9),
      x = center + (i % 2 ? 1 : -1) * span(1.66, 3.53);
    const y = elevation(x, z) + span(0.03, 0.45);
    foliage(x, y, z, 0.33);
    if (i % 3 === 0)
      for (let k = 0; k < 11; k++)
        petal(flowers, x, y + 0.12, z, k * 2.4, 0.108, 0.069, span(-0.1, 0.02), pick(blooms));
  }
  for (let i = 0; i < 840; i++) {
    const x = center + span(-2.65, 2.65),
      z = span(-4.45, 9.46);
    petal(flowers, x, elevation(x, z) + 0.04, z, span(0, 6.28), 0.056, 0.022, 0, pick(blooms));
  }
  const seat = group(garden, center, elevation(center, -3.8), -3.8);
  for (const x of [-1.1, 1.1]) {
    for (const z of [-0.27, 0.27]) box(seat, x, 0.24, z, 0.097, 0.48, 0.091, trim);
    box(seat, x, 0.76, -0.29, 0.094, 1.02, 0.09, trim);
  }
  for (let j = 0; j < 5; j++) box(seat, 0, 0.47, -0.28 + j * 0.14, 2.7, 0.084, 0.128, wood);
  for (let j = 0; j < 4; j++) box(seat, 0, 0.65 + j * 0.165, -0.3, 2.7, 0.145, 0.084, wood);
  block(center, -3.8, 2.7, 0.72);
  shadow(seat, 0, 0, 3.8, 1.5, 0.7);
  action('arbor', 'Sit beneath the wisteria', seat, sit);
  mesh(leaves);
  mesh(flowers);
  const falling = [];
  for (let i = 0; i < 92; i++) petal(falling, 0, 0, 0, 0, 0.063, 0.031, 0.02, pick(blooms));
  const drift = mesh(falling),
    attr = drift.geometry.attributes.position;
  drift.frustumCulled = false;
  return (time) => {
    for (let i = 0; i < 92; i++) {
      const f = (time * (0.124 + 0.007 * (i % 8)) + i * 0.618) % 1;
      const x = center + 1.89 * sin(i * 21) + 0.32 * sin(4 * f + i),
        y = 3.24 - 2.85 * f,
        z = 2.4 + 6.38 * cos(i * 19) + 0.23 * cos(time + i);
      const a = time * 2.3 + i;
      for (let j = 0; j < 4; j++) {
        const k = 4 * i + j,
          d = falling[k * 6],
          w = falling[k * 6 + 2];
        attr.setXYZ(k, x + d * cos(a), y + d * sin(a), z + w);
      }
    }
    attr.needsUpdate = true;
  };
}

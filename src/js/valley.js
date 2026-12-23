import { bank, track, crossing } from './downs.js';
import { road, shore, terrain, landmarks } from './land.js';
import { plantWisteria, pathX } from './wisteria.js';
import { addHorses } from './pasture.js';
// Heights are shared by the terrain, planting, walking rigs and camera.
const { sin, cos, PI, abs, hypot, exp } = Math,
  tau = PI * 2;
const clamp = (v) => Math.min(1, Math.max(0, v));
function smooth(v) {
  v = clamp(v);
  return v * v * (3 - 2 * v);
}
export function elevation(x, z) {
  return crossing(x, z) ? 1.04 : groundHeight(x, z);
}
function groundHeight(x, z) {
  const blend = smooth(Math.max(abs(x) - 5, z - 2) / 7);
  const raw =
    blend *
      (0.53 * sin(x * 0.31 + z * 0.19) +
        0.41 * cos(z * 0.36 - x * 0.09) +
        0.032 * z +
        0.12 * sin(x * 0.7 + z * 0.25)) +
    smooth((hypot(x, z) - 16) / 20) * (2.6 + 1.5 * cos(x * 0.23 + z * 0.1));
  const meadow = 0.47 + (raw - 0.47) * smooth(Math.max(abs(x - 4.9) - 6, abs(z - 14.7) - 4) / 2.7);
  const terrace = smooth(Math.min((x - 3.05) / 2.4, (13.4 - x) / 3, (z + 7.6) / 2.9, (11 - z) / 2));
  return terrain(x, z, meadow + (0.47 - meadow) * terrace);
}
export function buildValley({
  root,
  house,
  group,
  box,
  plane,
  flat,
  paint,
  Geo,
  Attr,
  Mesh,
  Mat,
  Color,
  ball,
  lit,
  notify,
  hemi,
  bulb,
  glow,
  shadow,
  block,
  action,
  sit,
  sitArbor,
  strings,
}) {
  let seed = 1326;
  const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const span = (a, b) => a + (b - a) * rand();
  const canvas = (w, h) => {
    const el = document.createElement('canvas');
    el.width = w;
    el.height = h;
    return el.getContext('2d');
  };
  const material = (ctx, alpha = false) => {
    const m = paint(ctx.canvas);
    m.side = 2;
    if (alpha) m.alphaTest = 0.42;
    return m;
  };
  function batch(parent, xyz, indices, colors, uv, m) {
    const geo = new Geo();
    function attr(name, list, size) {
      geo.setAttribute(name, new Attr(new Float32Array(list), size));
    }
    attr('position', xyz, 3);
    if (colors) attr('color', colors, 3);
    if (uv) attr('uv', uv, 2);
    if (indices) geo.setIndex(indices);
    const mesh = new Mesh(geo, m || new Mat({ vertexColors: true, side: 2 }));
    parent.add(mesh);
    return mesh;
  }
  // A continuous skyline with overlapping wooded ridges and diffuse banks of cloud.
  const sky = canvas(4096, 1024);
  const grad = sky.createLinearGradient(0, 0, 0, 780);
  ['#7396ab', '#a2bac8', '#d0dce2', '#f3f0de', '#c1d4d1'].forEach((color, k) =>
    grad.addColorStop(k / 4, color),
  );
  sky.fillStyle = grad;
  sky.fillRect(0, 0, 4096, 1024);
  function cloud(x, y, w, h, alpha) {
    sky.save();
    sky.translate(x, y);
    sky.scale(w, h);
    const g = sky.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, 'rgba(242,248,248,' + alpha + ')');
    g.addColorStop(1, '#e2ecf400');
    sky.fillStyle = g;
    sky.fillRect(-1, -1, 2, 2);
    sky.restore();
  }
  for (let i = 0; i < 250; i++)
    cloud(rand() * 4096, rand() * 570, span(60, 370), span(15, 92), span(0.04, 0.27));
  ['#94aab7', '#78909e', '#577681', '#365962'].forEach((ink, k) => {
    const ridge = (x) => {
      const a = ((x - 2048) * tau) / 4096;
      return (
        493 +
        k * 73 +
        64 * cos(4 * a + k * 0.9) +
        36 * sin(7 * a + k) +
        14 * cos(15 * a + k * 4) +
        5 * sin(41 * a + k) +
        3 * cos(a * 84)
      );
    };
    for (let x = 0; x < 4096; x++) {
      const y = ridge(x) - rand() * (6 + k * 3);
      sky.fillStyle = ink;
      sky.fillRect(x, y, 1, 1024 - y);
      sky.fillStyle = 'rgba(22,49,61,' + rand() * 0.12 + ')';
      sky.fillRect(x, y, 1, span(9, 70));
    }
    for (let j = 0; j < 320; j++) {
      const x = rand() * 4096;
      cloud(
        x,
        530 + k * 73 + 35 * cos(x * 0.009 + k) + span(-42, 55),
        span(45, 215),
        span(16, 72),
        k === 3 ? 0.13 : 0.34,
      );
    }
  });
  const rim = [],
    uv = [],
    faces = [];
  for (let j = 0; j <= 144; j++) {
    const a = (j / 144 - 0.5) * tau;
    for (const h of [-13, 48]) {
      rim.push(49 * sin(a), h, 49 * cos(a));
      uv.push(j / 144, h > 0 ? 1 : 0);
    }
    const p = j * 2;
    if (j) faces.push(p - 2, p - 1, p, p, p - 1, p + 1);
  }
  const surround = batch(root, rim, faces, null, uv, material(sky));
  surround.scale.setScalar(4);
  const ceiling = plane(surround, 0, 47, 0, 101, 101, flat(0x7396ab));
  ceiling.rotation.x = PI / 2;
  // Needles and branches are drawn once per species, then batched as crossed stands.
  function fir(type) {
    const ctx = canvas(384, 896),
      wide = type % 2;
    ctx.fillStyle = '#382d23';
    ctx.fillRect(187, 260, 10, 636);
    const shades = ['#102e2b', '#193d32', '#2a4b38', '#416346', '#60794b'];
    for (let j = 0; j < 142; j++) {
      const t = 1 - j / 142,
        y = 23 + 752 * t;
      const side = j % 2 ? 1 : -1;
      const width =
        side * (7 + Math.pow(t, 0.86) * span(62, wide ? 180 : 157)) * (0.86 + 0.14 * sin(t * 48));
      const sag = span(21, 74) * t + 8;
      ctx.strokeStyle = shades[0];
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(192, y);
      ctx.quadraticCurveTo(192 + width * 0.56, y + sag, 192 + width, y + sag * 0.75);
      ctx.stroke();
      for (let b = 0; b < 21; b++) {
        const u = b / 21,
          x = 192 + width * u,
          yy = y + sag * (1.76 * u - u * u) + span(-8, 8);
        const len = span(5, 30) * (1.25 - u * 0.7) * Math.min(1, 0.08 + 5 * t);
        ctx.fillStyle = shades[Math.min(4, Math.floor(rand() * 2.7 + u + (side > 0 ? 0.6 : 0)))];
        ctx.beginPath();
        ctx.moveTo(x - side * 8, yy - 6);
        ctx.lineTo(x + side * len, yy + span(-12, 18));
        ctx.lineTo(x, yy + span(6, 29));
        ctx.fill();
      }
    }
    ctx.fillStyle = '#294632';
    ctx.fillRect(191, 4, 2, 90);
    return ctx;
  }
  const species = Array.from({ length: 4 }, (_, i) => ({
    ctx: fir(i),
    pos: [],
    uv: [],
    ids: [],
    colors: [],
  }));
  const shadows = [];
  function plant(x, z, h) {
    const y = elevation(x, z) - 0.12,
      d = hypot(x, z);
    const tree = species[Math.floor(rand() * species.length)];
    const { pos, uv, ids, colors } = tree;
    const angle = Math.atan2(-x, z),
      w = h * span(0.185, 0.29);
    const tint = new Color(0xffffff).multiplyScalar(span(0.92, 1.56));
    for (let j = 0; j < (d < 115 ? 2 : 1); j++) {
      const a = angle + (j * PI) / 2,
        n = pos.length / 3;
      for (const [dx, dy] of [
        [-1, 0],
        [1, 0],
        [1, 1],
        [-1, 1],
      ]) {
        pos.push(x + w * dx * cos(a), y + h * dy, z + w * dx * sin(a));
        uv.push((dx + 1) / 2, dy);
        colors.push(tint.r * (0.67 + 0.33 * dy), tint.g * (0.73 + 0.27 * dy), tint.b * (0.79 + 0.21 * dy));
      }
      ids.push(n, n + 1, n + 2, n, n + 2, n + 3);
    }
    if (d < 19) shadows.push([x, z, h * 0.36]);
  }
  for (let i = 0; i < 2450; i++) {
    const a = span(0, tau),
      r = span(14, 140),
      x = r * sin(a),
      z = r * cos(a);
    if (
      bank(x, z) < 3 ||
      track(x, z) < 1.46 ||
      road(x, z) < 3.6 ||
      shore(x, z) < 1.34 ||
      (Math.abs(x) < 13 && z > -12 && z < 24)
    )
      continue;
    if (
      r < 109 &&
      (sin(0.15 * x) + cos(0.16 * z) + sin(0.09 * (z + x)) < 0.11 || (Math.abs(x) > 43 && Math.abs(z) < 22))
    )
      continue;
    plant(x, z, span(4.3, 12.8));
  }
  for (const [x, z, h] of [
    [-9, 9, 8],
    [-10, 12, 10],
    [11.5, 10, 8],
    [12, 14, 11],
    [6, 20, 9],
    [-6, 17, 7],
    [-4, 19, 5],
  ]) {
    plant(x, z, h);
    block(x, z, 0.48, 0.48);
  }
  for (const { ctx, pos, uv, ids, colors } of species) {
    const m = material(ctx, true);
    m.vertexColors = true;
    m.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
       float distanceFog = smoothstep(26.,115.,gl_FragCoord.w>0.?1./gl_FragCoord.w:0.);
       outgoingLight=mix(outgoingLight,vec3(.46,.57,.61),.76*distanceFog);
       #include <opaque_fragment>`,
      );
    };
    batch(root, pos, ids, colors, uv, m);
  }
  // A worn path, broad areas of shade and a variety of meadow grasses.
  const path = (z) => 1.8 * sin(0.43 * z) - 0.31 * z + 0.45;
  const original = (x, z) =>
    smooth((z + 5) / 4) * smooth((19 - z) / 8) * smooth(1.24 - abs(x - path(z)) + 0.09 * sin(9 * z));
  const trail = (x, z) =>
    Math.max(
      smooth((hypot(x, z) - 6) / 6) * smooth((2.52 - road(x, z)) * 0.86),
      smooth((0.32 - abs(track(x, z) - 1)) * 10),
      original(x, z),
      smooth(z + 4.12) * smooth(11 - z) * smooth(1.68 - abs(x - pathX(z))),
      smooth(x - 1) * smooth(8.4 - x) * smooth(1.2 - abs(z - 8.94 + 0.32 * sin(x))),
      smooth((z - 1) / 3) * smooth((12.2 - z) * 3) * smooth(1.2 - abs(x - 1.3 - 0.55 * sin(z * 0.5))),
      smooth(x - 1.2) * smooth(9 - x) * smooth(1.2 - abs(z - 10.2 + 0.48 * sin(0.56 * x))),
    );
  shadows.push([-3, -1.88, 1.8], [4.9, 12, 4.1]);
  for (let z = -4; z <= 8; z += 2) shadows.push([7.7, z, 2.35]);
  function value(x, z) {
    let shade =
      0.79 +
      0.11 * sin(x * 0.8 + z * 0.4) +
      0.09 * cos(x * 0.3 - z * 0.68) +
      0.06 * sin(x * 2.8 - z * 1.73);
    for (const [a, b, r] of shadows) {
      const dx = (x - a) / r,
        dz = (z - b) / r;
      if (abs(dx) < 2 && abs(dz) < 2) shade -= 0.55 * exp(-dx * dx - dz * dz);
    }
    return Math.max(0.15, shade) * (1 - 0.22 * smooth((hypot(x, z) - 10) / 16));
  }
  const greens = [new Color(0x29442a), new Color(0x9aba54)],
    dirt = new Color(0xaa9362);
  const tint = (x, z) =>
    greens[0].clone().lerp(greens[1], value(x, z)).lerp(dirt, trail(x, z)).multiplyScalar(span(0.8, 1.14));
  const ground = [],
    gc = [],
    gi = [];
  const count = 240;
  const axis = (k) => Math.sign(k) * (abs(k) <= 30 ? abs(k) * 0.54 : 16.2 + (abs(k) - 30) * 1.48);
  for (let j = 0; j <= count; j++)
    for (let k = 0; k <= count; k++) {
      const x = axis(k - count / 2),
        z = axis(j - count / 2),
        n = ground.length / 3;
      ground.push(x, groundHeight(x, z) - 0.024, z);
      gc.push(...tint(x, z).toArray());
      if (j && k) gi.push(n - count - 2, n - 1, n, n, n - count - 1, n - count - 2);
    }
  batch(root, ground, gi, gc).userData.meadow = true;
  const blades = [],
    bc = [];
  function blade(x, y, z, w, h, lean, color) {
    blades.push(x - w, y, z, x + w, y, z + 0.006, x + lean, y + h, z + 0.026);
    const { r, g, b } = color;
    bc.push(r * 0.46, g * 0.49, b * 0.35, r * 0.6, g * 0.64, b * 0.42, r * 1.23, g * 1.16, b * 1.15);
  }
  for (let i = 0; i < 14500; i++) {
    const a = rand() * tau,
      d = i < 8400 ? span(0.5, 22) : span(22, 110),
      x = d * cos(a),
      z = d * sin(a) + 2;
    if (rand() < trail(x, z) * 1.25 || shore(x, z) < 1.07) continue;
    const y = elevation(x, z) - 0.027,
      col = tint(x, z);
    const h = span(0.045, 0.17) * (0.77 + 0.24 * sin(x * 2 + z) + 0.38 * smooth((d - 3) / 6));
    for (let k = -1; k <= 1; k++)
      blade(
        x + 0.04 * k,
        y,
        z,
        0.012 + (0.006 * Math.min(30, d)) / 12,
        h * span(0.55, 1.12),
        0.054 * k + 0.013,
        col,
      );
    if (rand() < 0.048 && d > 2) {
      const flower = new Color([0xffd356, 0xfff3c9, 0xc8abfa][i % 3]);
      blade(x, y, z, 0.009, h + 0.122, 0, col);
      for (let k = 0; k < 5; k++)
        blade(x, y + h + 0.108, z, 0.019, 0.034 * cos(k * 1.26), 0.044 * sin(k * 1.26), flower);
    }
  }
  for (let i = 0; i < 1500; i++) {
    const z = span(-4, 17),
      x = path(z) + span(-1, 1),
      y = elevation(x, z) - 0.004;
    const w = span(0.006, 0.048),
      c = new Color(i % 2 ? 0x8f8855 : 0xd3bc85);
    blades.push(x - w, y, z - w, x + w, y, z, x, y, z + w);
    for (let j = 0; j < 3; j++) bc.push(c.r, c.g, c.b);
  }
  batch(root, blades, null, bc).raycast = () => {};
  root.add(new hemi(0xdaedff, 0x958363, 1.2));
  const timber = box;
  const horses = addHorses({ root, group, batch, ball, lit, shadow, block, action, elevation, notify });
  house.position.set(4.9, 0.47, 12);
  house.rotation.y = PI;
  block(4.9, 14.85, 11.42, 5.7, 0.15);
  const walnut = 0x38231e,
    cedar = 0x794831,
    slate = 0x293640;
  const panel = (...args) => box(house, ...args);
  panel(0, 3.05, -2.89, 11.4, 6.62, 5.68, walnut);
  for (let i = 0; i < 36; i++)
    panel(0, 0.09 + i * 0.18, -0.075, 11.42, 0.175, 0.2, [cedar, 0x815039, 0x71442f][i % 3]);
  for (const x of [-5.63, -2.12, 2.12, 5.63]) panel(x, 3.22, 0.084, 0.19, 6.5, 0.2, walnut);
  for (const side of [-1, 1]) {
    panel(side * 5.73, 3.11, -2.84, 0.1, 6.25, 5.65, cedar);
    for (const y of [1.65, 4.85]) {
      panel(side * 5.81, y, -2.87, 0.11, 1.72, 1.61, walnut);
      for (const u of [-1, 1]) panel(side * 5.88, y, -2.87 + u * 0.36, 0.06, 1.49, 0.63, flat(0xffbb60));
    }
    for (let j = 0; j < 14; j++)
      panel(side * 5.67, 6.4 + j * 0.12, -2.84, 0.14, 0.126, 5.68 - j * 0.405, cedar);
    const tilt = side * 0.544;
    panel(0, 7.12, -2.84 + side * 1.72, 12.5, 0.19, 4.06, slate).rotation.x = tilt;
    for (const x of [-6.1, 6.1])
      panel(x, 7.01, -2.84 + side * 1.72, 0.16, 0.22, 4.1, walnut).rotation.x = tilt;
    for (let i = 0; i < 28; i++)
      panel(-6.12 + i * 0.45, 7.22, -2.84 + side * 1.72, 0.033, 0.05, 4.04, 0x141e25).rotation.x = tilt;
  }
  panel(-3.84, 7.53, -2.1, 0.74, 2.56, 0.78, 0x654e42);
  panel(-3.84, 8.83, -2.1, 0.9, 0.16, 0.91, slate);
  for (const x of [-3.57, 0, 3.57]) {
    const w = x === 0 ? 2.67 : 1.84;
    panel(x, 4.86, 0.075, w + 0.26, 2.09, 0.21, walnut);
    panel(x, 4.86, 0.194, w, 1.89, 0.044, flat(0xffc671));
    for (const t of [-0.25, 0, 0.25]) panel(x + w * t, 4.86, 0.25, 0.058, 1.92, 0.066, walnut);
    panel(x, 5.2, 0.25, w, 0.063, 0.065, walnut);
    panel(x, 3.81, 0.21, w + 0.38, 0.14, 0.36, cedar);
    plane(house, x, 4.86, 0.31, 3.1, 3.1, glow);
  }
  // Balcony deck, posts, balusters, lanterns and a covered entrance.
  panel(0, 3.35, 0.59, 11.96, 0.23, 1.61, walnut);
  panel(0, 4.31, 1.31, 11.9, 0.119, 0.15, cedar);
  panel(0, 6.32, 0.25, 12.38, 0.21, 1.23, walnut);
  for (let j = 0; j <= 40; j++) panel((j - 20) * 0.29, 3.84, 1.31, 0.064, 0.91, 0.07, walnut);
  for (const s of [-1, 1]) {
    panel(s * 5.81, 3.87, 0.7, 0.08, 0.94, 0.09, walnut);
    panel(s * 5.81, 4.31, 0.69, 0.13, 0.12, 1.3, cedar);
    for (const x of [s * 5.52, s * 1.91]) {
      panel(x, 2.14, 1.21, 0.18, 4.42, 0.18, walnut);
      panel(x, 2.41, 1.38, 0.24, 0.46, 0.2, bulb);
      panel(x, 2.69, 1.38, 0.35, 0.09, 0.32, slate);
      plane(house, x, 2.4, 1.51, 1.75, 1.75, glow);
      block(4.9 - x, 10.79, 0.19, 0.19, 0.17);
    }
    panel(s * 3.48, 0.02, 0.42, 2.16, 0.12, 0.95, 0x796151);
  }
  strings(house, 0, 6.15, 0.68, 11.72, 30, 0.39);
  strings(house, 0, 3.31, 1.44, 11.6, 28, 0.35);
  const bench = group(root, -2.986, 0, -1.881);
  bench.rotation.y = 0.2;
  shadow(bench, 0, 0, 4, 1.75, 0.63);
  for (const x of [-1.23, 1.23]) {
    for (const z of [-0.3, 0.3]) timber(bench, x, 0.24, z, 0.103, 0.48, 0.11, 0x37261f);
    timber(bench, x, 0.69, -0.33, 0.11, 1.03, 0.11, 0x412b21);
  }
  for (let j = 0; j < 4; j++) timber(bench, 0, 0.485, -0.29 + j * 0.2, 2.92, 0.095, 0.181, 0x935733);
  for (let j = 0; j < 3; j++) timber(bench, 0, 0.74 + j * 0.18, -0.34, 2.92, 0.154, 0.083, 0x754529);
  block(-2.986, -1.881, 3, 1.363);
  action('bench', 'Sit by the meadow', bench, sit);
  for (const x of [-4.82]) {
    timber(root, x, 0.44, -1.92, 0.12, 0.88, 0.12, 0x472d21);
    timber(root, x, 0.985, -1.92, 0.19, 0.27, 0.19, bulb);
    timber(root, x, 1.14, -1.92, 0.27, 0.06, 0.27, 0x332823);
    plane(root, x, 0.98, -2.04, 1.16, 1.16, glow).rotation.y = PI;
  }
  const mist = canvas(256, 128);
  mist.scale(1, 0.5);
  const falloff = mist.createRadialGradient(128, 128, 0, 128, 128, 128);
  falloff.addColorStop(0, '#e0edeb');
  falloff.addColorStop(1, '#d5e4ea00');
  mist.fillStyle = falloff;
  mist.fillRect(0, 0, 256, 256);
  const smoke = Array.from({ length: 7 }, () =>
    plane(house, -3.84, 8.86, -2.1, 1, 1, paint(mist.canvas, 0.27)),
  );
  const wisps = [];
  for (let j = 0; j < 28; j++) {
    const a = (j * tau) / 28,
      x = 30 * sin(a),
      z = 30 * cos(a);
    const m = paint(mist.canvas, 0.45);
    m.side = 2;
    const fog = plane(root, x, span(3, 8), z, span(19, 35), span(3, 9), m);
    fog.rotation.y = a;
    wisps.push([fog, x]);
  }
  const updateLand = landmarks({
    root,
    group,
    box,
    ball,
    flat,
    plane,
    glow,
    span,
    batch,
    Color,
    elevation,
  });
  const drift = plantWisteria({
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
    sit: sitArbor,
    span,
    elevation,
  });
  return (time) => {
    updateLand(time);
    drift(time);
    horses(time);
    smoke.forEach((p, j) => {
      const f = (time * 0.12 + j / 7) % 1;
      p.position.set(-3.84 + f * f * 1.45 + 0.08 * sin(8 * f + time), 8.86 + f * 2.16, -2.1);
      p.scale.setScalar(0.52 + 1.55 * f);
      p.material.opacity = 0.43 * (1 - f);
    });
    wisps.forEach(([obj, x], j) => {
      obj.position.x = x + 3 * sin(0.058 * time + j);
    });
  };
}

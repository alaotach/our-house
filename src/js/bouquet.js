/**
 * Real-time interactive 3D ASCII-shaded Lily, Rose & Morpho Butterfly Bouquet.
 * Ported directly from the user's procedural Python/NumPy renderer into a fast
 * client-side typed-array cell rasterizer with animated blooming, wing-flapping,
 * dew shimmer, drag-to-rotate, and PNG snapshot export.
 */

const TAU = Math.PI * 2;
const GOLDEN = Math.PI * (3 - Math.sqrt(5));
const DOME_CENTER = [0, -0.45, 0];

const EMPTY_M = 0,
  LILY_M = 1,
  STAMEN_M = 2,
  ROSE_M = 3,
  LEAF_M = 4,
  PAPER_M = 5,
  RIBBON_M = 6,
  WING_M = 7,
  DEW_M = 8;

const TOKENS = [
  [' ', ' ', ' '],
  ['~;', 'lily()', 'bloom{}lily()'],
  ['i;', 'ij', '01'],
  ['(;)', 'rose()', 'rose(){}'],
  [';,', 'leaf;', 'leaf()'],
  [':;', 'wrap=', 'paper[]='],
  ['=-', 'bow()', 'ribbon[]'],
  ['\\/', 'fly()', 'morpho{}'],
  ['o', 'o', '@'],
];

const LILY_WHITE = [255, 242, 248];
const LILY_PINK = [250, 98, 168];
const LILY_DEEP = [214, 14, 100];
const LILY_SPOT = [122, 0, 44];
const LILY_THROAT = [190, 216, 84];
const PETAL_SHADOW = [236, 128, 184];
const FILAMENT_COLOR = [224, 226, 172];
const ANTHER_COLOR = [164, 60, 16];
const STIGMA_COLOR = [150, 70, 110];
const ROSE_PINK = [244, 150, 150];
const ROSE_PINK_DARK = [128, 34, 52];
const ROSE_CREAM = [250, 230, 188];
const ROSE_CREAM_DARK = [146, 98, 56];
const LEAF_LIGHT = [104, 158, 74];
const LEAF_DARK = [16, 46, 26];
const PAPER_LIGHT = [246, 164, 184];
const PAPER_DARK = [150, 62, 92];
const PAPER_RIM = [255, 226, 232];
const RIBBON_LIGHT = [255, 236, 226];
const RIBBON_DARK = [176, 120, 124];
const MORPHO_LIGHT = [120, 222, 255];
const MORPHO_BLUE = [26, 120, 246];
const MORPHO_EDGE = [22, 34, 84];

const SHINE_LUT = [0, 0.13, 0.25, 0.04, 0.12, 0.1, 0.38, 0.3, 0.2];
const AMB_LUT = [0, 0.5, 0.54, 0.46, 0.38, 0.6, 0.58, 0.66, 0.62];

function norm3(x, y, z) {
  const l = Math.hypot(x, y, z) || 1e-9;
  return [x / l, y / l, z / l];
}
const KEY_LIGHT = norm3(-0.5, 0.68, 0.54);
const RIM_LIGHT = norm3(0.8, 0.35, 0.1);

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}
function smoothstep(lo, hi, x) {
  const t = clamp((x - lo) / (hi - lo), 0, 1);
  return t * t * (3 - 2 * t);
}
function mix3(a, b, t) {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}
function cross(a, b) {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
}
function dot(a, b) {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}
function dir(polar, az) {
  const sp = Math.sin(polar);
  return [sp * Math.sin(az), Math.cos(polar), sp * Math.cos(az)];
}
function flowerFrame(axis, spin) {
  const ref = Math.abs(axis[1]) > 0.9 ? [0, 0, 1] : [0, 1, 0];
  const s0 = cross(ref, axis);
  const side = norm3(s0[0], s0[1], s0[2]);
  const other = cross(side, axis);
  const c = Math.cos(spin),
    s = Math.sin(spin);
  return [
    [c * side[0] + s * other[0], c * side[1] + s * other[1], c * side[2] + s * other[2]],
    axis,
    [c * other[0] - s * side[0], c * other[1] - s * side[1], c * other[2] - s * side[2]],
  ];
}
function mulFrame(lx, ly, lz, f) {
  return [
    lx * f[0][0] + ly * f[1][0] + lz * f[2][0],
    lx * f[0][1] + ly * f[1][1] + lz * f[2][1],
    lx * f[0][2] + ly * f[1][2] + lz * f[2][2],
  ];
}
function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
function bezier4(p0, p1, p2, p3, t) {
  const u = 1 - t;
  return [
    u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
    u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
    u * u * u * p0[2] + 3 * u * u * t * p1[2] + 3 * u * t * t * p2[2] + t * t * t * p3[2],
  ];
}
function interp1(xs, ys, x) {
  if (x <= xs[0]) return ys[0];
  if (x >= xs[xs.length - 1]) return ys[ys.length - 1];
  for (let i = 0; i < xs.length - 1; i++) {
    if (x >= xs[i] && x <= xs[i + 1]) {
      const t = (x - xs[i]) / (xs[i + 1] - xs[i]);
      return ys[i] + (ys[i + 1] - ys[i]) * t;
    }
  }
  return ys[ys.length - 1];
}

function buildBouquetGeometry() {
  const rng = seeded(42);
  const posList = [];
  const nrmList = [];
  const colList = [];
  const matList = [];

  const pushPt = (px, py, pz, nx, ny, nz, col, mat) => {
    posList.push(px, py, pz);
    nrmList.push(nx, ny, nz);
    colList.push(col[0], col[1], col[2]);
    matList.push(mat);
  };

  // 1. Arrange 9 lilies in two rings (inner 3, outer 6)
  const lilyAxes = [];
  for (const [count, polarDeg, turnDeg] of [
    [3, 27, 30],
    [6, 70, 0],
  ]) {
    for (let k = 0; k < count; k++) {
      const p = ((polarDeg + (rng() - 0.5) * 6) * Math.PI) / 180;
      const a = (TAU * k) / count + ((turnDeg + (rng() - 0.5) * 8) * Math.PI) / 180;
      lilyAxes.push(dir(p, a));
    }
  }

  // 2. Arrange spiral roses around the dome clear of the lilies
  const roseAxes = [];
  for (let i = 0; i < 650 && roseAxes.length < 18; i++) {
    const u = rng() * 2 - 1;
    const v = rng() * 2 - 1;
    const w = rng() * 2 - 1;
    const d = norm3(u, v, w);
    if (d[1] <= Math.cos((90 * Math.PI) / 180)) continue;
    let ok = true;
    for (const la of lilyAxes) {
      if (dot(d, la) >= Math.cos(0.32)) {
        ok = false;
        break;
      }
    }
    if (!ok) continue;
    for (const ra of roseAxes) {
      if (dot(d, ra) >= Math.cos(0.42)) {
        ok = false;
        break;
      }
    }
    if (ok) roseAxes.push(d);
  }

  // 3. Build Blush Wrapping Paper Cone (2 layered folds)
  const pStops = [0, 0.1, 0.16, 0.5, 0.78, 1, 1.2];
  const pRadii = [0.95, 0.42, 0.36, 1.34, 2.16, 2.76, 3.18];
  const pHeights = [-5.15, -4.42, -4.1, -2.1, -0.8, 0.02, 0.52];
  for (const [corners, turn, gap, layer] of [
    [5, 0.2, 0, 0],
    [6, 0.75, 0.09, 1],
  ]) {
    const na = 88,
      ns = 44;
    for (let ia = 0; ia < na; ia++) {
      const a = (TAU * ia) / na;
      const wedge = Math.abs((((a / TAU) * corners + turn) % 1) * 2 - 1);
      const fold = Math.sin(a * corners * 3 + 1.4 * layer) + 0.5 * Math.sin(a * corners * 5 + 2);
      const sa = Math.sin(a),
        ca = Math.cos(a);
      for (let is = 0; is < ns; is++) {
        const s = is / (ns - 1);
        const q = s * (0.84 + (0.25 - 0.05 * layer) * Math.pow(wedge, 1.2));
        let r = interp1(pStops, pRadii, q) + gap * smoothstep(0.2, 0.8, q);
        r *= 1 + 0.04 * fold * smoothstep(0.02, 0.35, q) * (1 - 0.45 * q) + 0.05 * fold * smoothstep(0.12, 0, q);
        const y = interp1(pStops, pHeights, q) - 0.1 * layer * smoothstep(0.3, 0.9, q);
        const tone = clamp(0.62 + 0.1 * fold + 0.22 * smoothstep(0.35, 1, s) - 0.45 * Math.exp(-Math.pow((q - 0.14) / 0.06, 2)), 0, 1);
        let col = mix3(PAPER_DARK, PAPER_LIGHT, tone);
        col = mix3(col, PAPER_RIM, 0.75 * smoothstep(0.96, 0.99, s));
        const n = norm3(sa * 0.85, 0.45, ca * 0.85);
        pushPt(r * sa, y, r * ca, n[0], n[1], n[2], col, PAPER_M);
      }
    }
  }

  // 4. Cream Satin Ribbon Band, Bow Loops, Knot & Tails
  for (let ia = 0; ia < 44; ia++) {
    const a = (TAU * ia) / 44;
    const sa = Math.sin(a),
      ca = Math.cos(a);
    for (let ih = 0; ih < 8; ih++) {
      const h = -1 + (2 * ih) / 7;
      const r = 0.44 + 0.03 * Math.cos(h * 2.5);
      const tone = clamp(0.8 + 0.2 * Math.sin(h * 9), 0, 1);
      pushPt(r * sa, -4.22 + 0.17 * h, r * ca, sa, 0, ca, mix3(RIBBON_DARK, RIBBON_LIGHT, tone), RIBBON_M);
    }
  }
  const front = [0, -4.2, 0.52];
  for (const sign of [-1, 1]) {
    const curves = [
      { pts: [[0, 0, 0], [sign * 0.85, 0.8, 0.16], [sign * 1.45, -0.25, 0.2], [0, 0, 0.1]], w: 0.17, loop: true },
      { pts: [[0, 0, 0.05], [sign * 0.2, -0.35, 0.22], [sign * 0.28, -0.75, 0.2], [sign * 0.62, -1.22, 0.3]], w: 0.13, loop: false },
    ];
    for (const cDef of curves) {
      const ns = 30,
        nv = 7;
      for (let i = 0; i < ns; i++) {
        const t = i / (ns - 1);
        const p = bezier4(cDef.pts[0], cDef.pts[1], cDef.pts[2], cDef.pts[3], t);
        const pn = bezier4(cDef.pts[0], cDef.pts[1], cDef.pts[2], cDef.pts[3], Math.min(1, t + 0.02));
        const tang = norm3(pn[0] - p[0], pn[1] - p[1], pn[2] - p[2]);
        const fl = cross(tang, [0, 0, 1]);
        const flat = norm3(fl[0], fl[1], fl[2]);
        const acr = norm3(flat[0] * 0.75, flat[1] * 0.75, flat[2] * 0.75 + 0.66);
        const n = norm3(acr[1] * tang[2] - acr[2] * tang[1], acr[2] * tang[0] - acr[0] * tang[2], acr[0] * tang[1] - acr[1] * tang[0]);
        const pinch = cDef.loop ? smoothstep(1, 0.7, t) : 1;
        const w = cDef.w * (0.35 + 0.65 * smoothstep(0, 0.3, t) * pinch);
        for (let j = 0; j < nv; j++) {
          const v = -1 + (2 * j) / (nv - 1);
          const tone = clamp(0.55 + 0.45 * Math.abs(v) + 0.2 * Math.sin(5 * t), 0, 1);
          pushPt(
            front[0] + p[0] + acr[0] * w * v,
            front[1] + p[1] + acr[1] * w * v,
            front[2] + p[2] + acr[2] * w * v,
            n[0],
            n[1],
            n[2],
            mix3(RIBBON_DARK, RIBBON_LIGHT, tone),
            RIBBON_M,
          );
        }
      }
    }
  }
  for (let i = 0; i < 160; i++) {
    const b = norm3(rng() * 2 - 1, rng() * 2 - 1, rng() * 2 - 1);
    pushPt(front[0] + b[0] * 0.13, front[1] + b[1] * 0.15, front[2] + 0.08 + b[2] * 0.11, b[0], b[1], b[2], RIBBON_LIGHT, RIBBON_M);
  }

  // 5. Foliage dome & radiating emerald leaves
  for (let i = 0; i < 950; i++) {
    const h = 1 - (2 * (i + 0.5)) / 950;
    if (h <= -0.35) continue;
    const t = GOLDEN * i;
    const r = Math.sqrt(Math.max(0, 1 - h * h));
    const d = [r * Math.sin(t), h, r * Math.cos(t)];
    const polar = Math.acos(clamp(d[1], -1, 1));
    const tone = clamp(0.28 + 0.22 * Math.sin(9 * t + 14 * polar) * Math.sin(17 * polar - 4 * t), 0, 1);
    const col = mix3(LEAF_DARK, LEAF_LIGHT, tone).map((c) => c * 0.65);
    pushPt(DOME_CENTER[0] + d[0] * 1.54, DOME_CENTER[1] + d[1] * 1.54, DOME_CENTER[2] + d[2] * 1.54, d[0], d[1], d[2], col, LEAF_M);
  }
  for (let k = 0; k < 24; k++) {
    const az = (TAU * (k + (rng() - 0.5) * 0.5)) / 24;
    const axis = dir(((58 + rng() * 28) * Math.PI) / 180, az);
    const s0 = cross(axis, [0, 1, 0]);
    const side = norm3(s0[0], s0[1], s0[2]);
    const back = cross(side, axis);
    const len = 0.95 + rng() * 0.3,
      wid = 0.14 + rng() * 0.05;
    for (let is = 0; is < 16; is++) {
      const s = is / 15;
      const w = wid * Math.pow(Math.sin(Math.PI * Math.pow(s, 0.8)), 0.8);
      for (let iv = 0; iv < 5; iv++) {
        const v = -1 + (2 * iv) / 4;
        const dist = 1.45 + len * s;
        const offB = 0.22 * s * s + 0.05 * Math.abs(v);
        const px = DOME_CENTER[0] + axis[0] * dist + side[0] * w * v + back[0] * offB;
        const py = DOME_CENTER[1] + axis[1] * dist + side[1] * w * v + back[1] * offB;
        const pz = DOME_CENTER[2] + axis[2] * dist + side[2] * w * v + back[2] * offB;
        const tone = clamp(0.35 + 0.45 * s - 0.35 * Math.exp(-Math.pow(v / 0.22, 2)), 0, 1);
        pushPt(px, py, pz, back[0], back[1], back[2], mix3(LEAF_DARK, LEAF_LIGHT, tone), LEAF_M);
      }
    }
  }

  // 6. Spiral Pink & Cream Roses
  for (const axis of roseAxes) {
    const cream = rng() < 0.4;
    const light = cream ? ROSE_CREAM : ROSE_PINK;
    const dark = cream ? ROSE_CREAM_DARK : ROSE_PINK_DARK;
    const frame = flowerFrame(axis, rng() * TAU);
    const origin = [DOME_CENTER[0] + axis[0] * 1.62, DOME_CENTER[1] + axis[1] * 1.62, DOME_CENTER[2] + axis[2] * 1.62];
    const roseSize = 0.43;
    const petals = 14;
    for (let k = 0; k < petals; k++) {
      const q = k / (petals - 1);
      const reach = roseSize * (0.95 + 0.22 * q);
      const span = 1.35 - 0.5 * q;
      const lean = ((3 + 62 * Math.pow(q, 1.15)) * Math.PI) / 180;
      const sl = Math.sin(lean),
        cl = Math.cos(lean);
      for (let is = 0; is < 6; is++) {
        const s = 0.28 + (0.72 * is) / 5;
        const curl = 0.55 * q * smoothstep(0.62, 1, s);
        for (let iu = 0; iu < 7; iu++) {
          const u = -1 + (2 * iu) / 6;
          const edge = 1 - 0.2 * Math.pow(Math.abs(u), 2.6);
          const rad = 0.035 + 0.11 * q + reach * s * edge * sl * 0.8 + 0.11 * curl + 0.03 * u * (1 - 0.4 * q);
          const h = reach * s * edge * cl * (1 - 0.12 * q) - 0.09 * curl + 0.06 * (1 - q);
          const ang = GOLDEN * k + u * span;
          const local = [rad * Math.cos(ang), h, rad * Math.sin(ang)];
          const wPos = mulFrame(local[0], local[1], local[2], frame);
          const wNrm = mulFrame(Math.cos(ang) * cl, sl, Math.sin(ang) * cl, frame);
          const tone = clamp(smoothstep(0.62, 1, s) * (0.85 + 0.15 * q) + 0.08 * Math.sin(k * 2.1), 0, 1);
          const col = mix3(dark, light, tone);
          const rimDark = 1 - 0.35 * smoothstep(0.7, 1.22, rad / roseSize);
          pushPt(
            origin[0] + wPos[0],
            origin[1] + wPos[1],
            origin[2] + wPos[2],
            wNrm[0],
            wNrm[1],
            wNrm[2],
            [col[0] * rimDark, col[1] * rimDark, col[2] * rimDark],
            ROSE_M,
          );
        }
      }
    }
  }

  const staticCount = posList.length / 3;

  // 7. Dynamic Blooming Lilies (stored compactly so bloom updates at 60fps!)
  const lilies = lilyAxes.map((axis) => {
    const frame = flowerFrame(axis, rng() * TAU);
    const origin = [DOME_CENTER[0] + axis[0] * 1.8, DOME_CENTER[1] + axis[1] * 1.8, DOME_CENTER[2] + axis[2] * 1.8];
    const size = 0.95 + rng() * 0.11;
    const petals = [];
    for (let k = 0; k < 6; k++) {
      const kind = k % 2;
      const width = kind ? 0.22 : 0.33;
      const waveShift = rng() * TAU;
      const ns = 20,
        nv = kind ? 7 : 9;
      const pts = [];
      // Pre-place freckles
      const freckles = [];
      for (let f = 0; f < (kind ? 12 : 18); f++) {
        freckles.push([0.16 + 0.48 * Math.pow(rng(), 0.9), (rng() - 0.5) * 1.4, 0.014 + rng() * 0.014]);
      }
      for (let is = 0; is < ns; is++) {
        const s = is / (ns - 1);
        const shape = Math.pow(Math.max(Math.sin(Math.PI * Math.pow(0.07 + 0.93 * s, 0.95)), 0), 0.8);
        for (let iv = 0; iv < nv; iv++) {
          const v = -1 + (2 * iv) / (nv - 1);
          const wave = 17 * s + waveShift + 1.2 * Math.sign(v);
          const lift = (0.17 * v * v - 0.055 * Math.exp(-Math.pow(v / 0.16, 2))) * shape * (width / 0.29) + 0.05 * Math.sin(wave) * Math.pow(Math.abs(v), 2.5) * shape;
          const tiltV = -(0.8 * v + 0.55 * Math.sign(v) * Math.exp(-Math.pow((Math.abs(v) - 0.12) / 0.14, 2)));
          const tiltS = -0.48 * Math.cos(wave) * Math.pow(Math.abs(v), 2.5);
          // Color with blush, heart, veins, rib, nectar throat
          const edge = 0.8 + 0.06 * Math.sin(23 * s + 2 * Math.sign(v)) - 0.22 * smoothstep(0.55, 1, s);
          const blush = smoothstep(edge + 0.14, edge - 0.4, Math.abs(v)) * (0.25 + 0.75 * smoothstep(1.04, 0.62, s));
          let col = mix3(LILY_WHITE, LILY_PINK, blush);
          const heart = Math.exp(-Math.pow(v / (0.46 - 0.22 * s), 2)) * smoothstep(1.02, 0.5, s);
          col = mix3(col, LILY_DEEP, 0.8 * heart);
          const vein = 0.5 + 0.5 * Math.cos(v * 30 * (1 - 0.15 * s));
          col = mix3(col, LILY_DEEP, 0.2 * Math.pow(vein, 3) * blush);
          const rib = Math.exp(-Math.pow(v / 0.055, 2)) * smoothstep(0.95, 0.6, s);
          col = mix3(col, LILY_WHITE, 0.28 * rib);
          const nectar = smoothstep(0.3, 0.12, s) * Math.exp(-Math.pow(v / 0.3, 2));
          col = mix3(col, LILY_WHITE, 0.55 * smoothstep(0.26, 0.1, s));
          col = mix3(col, LILY_THROAT, nectar);
          const baseShade = 0.6 + 0.4 * smoothstep(0, 0.2, s);
          col = [col[0] * baseShade, col[1] * baseShade, col[2] * baseShade];
          let isDew = false;
          // Freckles
          let peak = 0;
          for (const [fs, fv, fr] of freckles) {
            const ds = (s - fs) * 0.8;
            const dv = (v - fv) * width;
            const b = Math.exp(-(ds * ds + dv * dv) / (fr * fr));
            if (b > peak) peak = b;
          }
          if (peak > 0.15) col = mix3(col, LILY_SPOT, 0.92 * Math.min(1.25 * peak, 1));
          // Occasional sparkling dew drop
          if (is > 6 && is < ns - 2 && (is * 7 + iv * 13 + k) % 29 === 0) {
            isDew = true;
            col = mix3(col, [255, 250, 255], 0.55);
          }
          pts.push({
            s,
            across: v * shape * width,
            lift,
            tiltV,
            tiltS,
            col,
            mat: isDew ? DEW_M : LILY_M,
          });
        }
      }
      petals.push({ phi: (TAU * k) / 6, kind, pts });
    }
    // 6 stamens + 1 central pistil
    const stamens = [];
    for (let k = 0; k < 7; k++) {
      const ang = (TAU * (k + 0.5)) / 6;
      const isPistil = k === 6;
      const reach = isPistil ? 0.9 : 0.72;
      const spread = isPistil ? 0.14 : 0.46;
      const ox = Math.cos(ang),
        oz = Math.sin(ang);
      for (let i = 0; i < 8; i++) {
        const t = i / 7;
        const p = bezier4(
          [0, 0.05, 0],
          [ox * 0.17 * spread, reach * 0.4, oz * 0.17 * spread],
          [ox * 0.38 * spread, reach * 0.8, oz * 0.38 * spread],
          [ox * spread, reach, oz * spread],
          t,
        );
        stamens.push({ x: p[0], y: p[1], z: p[2], col: FILAMENT_COLOR });
      }
      const tip = [ox * spread, reach, oz * spread];
      if (isPistil) {
        stamens.push({ x: tip[0], y: tip[1], z: tip[2], col: STIGMA_COLOR });
      } else {
        const tx = -oz,
          tz = ox;
        for (let a = -2; a <= 2; a++) {
          const al = a / 2;
          stamens.push({ x: tip[0] + tx * al * 0.08, y: tip[1] - 0.025 * al * al, z: tip[2] + tz * al * 0.08, col: ANTHER_COLOR });
        }
      }
    }
    return { frame, origin, size, petals, stamens };
  });

  // 8. Electric Blue Morpho Butterfly geometry (right wing points; mirrored at render!)
  const wingPts = [];
  const half = 0.68;
  for (let gx = 0.04; gx <= 1.08; gx += 0.068) {
    for (let gz = -1.0; gz <= 1.0; gz += 0.068) {
      const r = Math.hypot(gx, gz);
      const a = (Math.atan2(gz, gx) * 180) / Math.PI;
      const fore = interp1([-12, 2, 22, 42, 58, 72], [0.4, 0.74, 0.96, 1.08, 0.8, 0], a);
      const hind = interp1([-84, -70, -48, -28, -8, 6], [0, 0.55, 0.8, 0.8, 0.66, 0], a);
      const limit = Math.max(fore, hind);
      if (r < limit && limit > 0.01) {
        const q = r / limit;
        let col = mix3(MORPHO_LIGHT, MORPHO_BLUE, smoothstep(0.1, 0.62, q));
        col = mix3(col, MORPHO_EDGE, smoothstep(0.8, 0.88, q));
        if (q > 0.9 && Math.sin(a * 0.42) > 0.75) col = mix3(col, [230, 240, 255], 0.9);
        wingPts.push({ x: gx * half, z: gz * half, col });
      }
    }
  }

  return {
    pos: new Float32Array(posList),
    nrm: new Float32Array(nrmList),
    col: new Float32Array(colList),
    mat: new Uint8Array(matList),
    staticCount,
    lilies,
    wingPts,
  };
}

/**
 * Opens the full-screen interactive animated ASCII Bouquet Gift modal.
 */
export function openAsciiBouquet({ onClose, recipient = 'My Love' } = {}) {
  const existing = document.getElementById('ascii-bouquet-modal');
  if (existing) existing.remove();

  const modal = document.createElement('div');
  modal.id = 'ascii-bouquet-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-label', 'Animated ASCII Flower Bouquet');
  modal.innerHTML = `
    <canvas id="ascii-bouquet-canvas"></canvas>
    <div class="ab-hud">
      <div class="ab-brand">for ${recipient} ♡</div>
      <div class="ab-meta" id="ab-meta">rotation 081.93°   bloom 100%</div>
      <div class="ab-letters" id="ab-letters">letters 0</div>
    </div>
    <div class="ab-controls">
      <label class="ab-slider">
        <span>Bloom</span>
        <input id="ab-bloom" type="range" min="0" max="100" value="100">
      </label>
      <button type="button" id="ab-spin" class="ab-btn active">Auto-spin</button>
      <button type="button" id="ab-save" class="ab-btn">Save PNG</button>
      <button type="button" id="ab-close" class="ab-btn ab-close">Close</button>
    </div>
  `;
  document.body.appendChild(modal);

  const canvas = modal.querySelector('#ascii-bouquet-canvas');
  const ctx = canvas.getContext('2d', { alpha: false });
  const metaEl = modal.querySelector('#ab-meta');
  const lettersEl = modal.querySelector('#ab-letters');
  const bloomInput = modal.querySelector('#ab-bloom');
  const spinBtn = modal.querySelector('#ab-spin');
  const saveBtn = modal.querySelector('#ab-save');
  const closeBtn = modal.querySelector('#ab-close');

  const geom = buildBouquetGeometry();

  let cols = 104,
    rows = 92,
    cellW = 8,
    cellH = 9;
  let zbuf, cR, cG, cB, matBuf, glintBuf, cntBuf;

  function resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Choose crisp balanced cell resolution for silky real-time animation
    const targetSize = w < 640 ? 8.5 : 9.8;
    cellH = Math.max(7, Math.round(targetSize));
    cellW = Math.max(6, Math.round(cellH * 0.72));
    cols = Math.max(40, Math.floor(w / cellW));
    rows = Math.max(40, Math.floor(h / cellH));
    const total = cols * rows;
    zbuf = new Float32Array(total);
    cR = new Float32Array(total);
    cG = new Float32Array(total);
    cB = new Float32Array(total);
    matBuf = new Uint8Array(total);
    glintBuf = new Float32Array(total);
    cntBuf = new Uint16Array(total);
  }
  resize();
  window.addEventListener('resize', resize);

  let turnDeg = 81.933;
  let autoSpin = true;
  let userBloom = 1.0;
  let animStart = performance.now();
  let dragging = false;
  let dragX = 0;
  let rafId = 0;
  let closed = false;

  const onDown = (e) => {
    if (e.target.closest('.ab-controls')) return;
    dragging = true;
    dragX = e.clientX;
    autoSpin = false;
    spinBtn.classList.remove('active');
  };
  const onMove = (e) => {
    if (!dragging) return;
    const dx = e.clientX - dragX;
    dragX = e.clientX;
    turnDeg += dx * 0.45;
  };
  const onUp = () => (dragging = false);
  modal.addEventListener('pointerdown', onDown);
  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);

  bloomInput.oninput = () => {
    userBloom = Number(bloomInput.value) / 100;
  };
  spinBtn.onclick = () => {
    autoSpin = !autoSpin;
    spinBtn.classList.toggle('active', autoSpin);
  };
  saveBtn.onclick = () => {
    const a = document.createElement('a');
    a.download = 'our-house-ascii-bouquet.png';
    a.href = canvas.toDataURL('image/png');
    a.click();
  };

  function cleanup() {
    if (closed) return;
    closed = true;
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resize);
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
    window.removeEventListener('keydown', onKey);
    modal.remove();
    onClose?.();
  }
  const onKey = (e) => {
    if (e.key === 'Escape') cleanup();
  };
  window.addEventListener('keydown', onKey);
  closeBtn.onclick = cleanup;

  const STEPS = 20;
  const KNOTS = [0, 0.2, 0.4, 0.6, 0.8, 1.0];
  const CLOSED_DEG = [24, 14, 4, -4, -10, -15];
  const OPEN_DEG_0 = [22, 38, 56, 76, 108, 158];
  const OPEN_DEG_1 = [26, 43, 64, 88, 124, 176];
  const LILY_LEN = 1.22;

  function renderFrame(now) {
    if (closed) return;
    const elapsed = (now - animStart) * 0.001;
    if (autoSpin) turnDeg = (turnDeg + 0.26) % 360;

    // Gentle intro bloom animation from 0.25 -> 1.0 over first 2.6 seconds
    const intro = elapsed < 2.6 ? 0.25 + 0.75 * smoothstep(0, 2.6, elapsed) : 1.0;
    const bloom = userBloom * intro * (0.97 + 0.03 * Math.sin(elapsed * 1.4));

    const w = window.innerWidth;
    const h = window.innerHeight;
    const cx = w * 0.5;
    const cy = h * 0.5;
    const camDist = 17.0;
    const viewW = Math.min(w, h) < 650 ? 7.6 : 6.7 * (w / Math.max(h, 1) > 1.2 ? 1.55 : 1.08);
    const focal = (w * camDist) / viewW;
    const panY = -1.05;

    const yaw = (turnDeg * Math.PI) / 180;
    const tilt = (30 * Math.PI) / 180;
    const cyw = Math.cos(yaw),
      syw = Math.sin(yaw);
    const ctxw = Math.cos(tilt),
      stxw = Math.sin(tilt);

    const total = cols * rows;
    zbuf.fill(Infinity);
    cR.fill(0);
    cG.fill(0);
    cB.fill(0);
    matBuf.fill(0);
    glintBuf.fill(0);
    cntBuf.fill(0);

    const splat = (wx, wy, wz, nx, ny, nz, col, mat) => {
      // Rotate world point by yaw then tilt
      const x1 = wx * cyw - wz * syw;
      const z1 = wx * syw + wz * cyw;
      const ry = wy * ctxw - z1 * stxw;
      const rz = wy * stxw + z1 * ctxw;
      const depth = camDist - rz;
      if (depth <= 1.0) return;
      const sc = focal / depth;
      const sx = cx + sc * x1;
      const sy = cy - sc * (ry - panY);
      const colI = (sx / cellW) | 0;
      const rowI = (sy / cellH) | 0;
      if (colI < 0 || colI >= cols || rowI < 0 || rowI >= rows) return;
      const idx = rowI * cols + colI;
      if (depth > zbuf[idx] + 0.08) return;

      // Rotate normal
      const nx1 = nx * cyw - nz * syw;
      const nz1 = nx * syw + nz * cyw;
      let nry = ny * ctxw - nz1 * stxw;
      let nrz = ny * stxw + nz1 * ctxw;
      let nrx = nx1;

      const vx = -x1,
        vy = -ry,
        vz = camDist - rz;
      const vl = Math.hypot(vx, vy, vz) || 1;
      const vnx = vx / vl,
        vny = vy / vl,
        vnz = vz / vl;
      let facing = nrx * vnx + nry * vny + nrz * vnz;
      if (facing < 0) {
        nrx = -nrx;
        nry = -nry;
        nrz = -nrz;
        facing = -facing;
      }

      const key = nrx * KEY_LIGHT[0] + nry * KEY_LIGHT[1] + nrz * KEY_LIGHT[2];
      const diff = Math.max((key + 0.35) / 1.35, 0);
      const rim = Math.max(nrx * RIM_LIGHT[0] + nry * RIM_LIGHT[1] + nrz * RIM_LIGHT[2], 0) * Math.pow(1 - Math.abs(facing), 2);
      const hx = KEY_LIGHT[0] + vnx,
        hy = KEY_LIGHT[1] + vny,
        hz = KEY_LIGHT[2] + vnz;
      const hl = Math.hypot(hx, hy, hz) || 1;
      const spec = Math.max((nrx * hx + nry * hy + nrz * hz) / hl, 0);
      const shine = SHINE_LUT[mat];
      const amb = AMB_LUT[mat];
      const lt = amb + (1.1 - amb) * diff + 0.3 * rim;
      let r = col[0] * lt;
      let g = col[1] * lt;
      let b = col[2] * lt;

      if (mat === LILY_M || mat === DEW_M) {
        const sh = clamp(1.05 - lt, 0, 0.5) * 2;
        r *= 1 + sh * (PETAL_SHADOW[0] / 255 - 1);
        g *= 1 + sh * (PETAL_SHADOW[1] / 255 - 1);
        b *= 1 + sh * (PETAL_SHADOW[2] / 255 - 1);
      }
      const spAdd = 255 * shine * Math.pow(spec, 24);
      r += spAdd;
      g += spAdd;
      b += spAdd;

      const glint = mat === DEW_M ? smoothstep(0.86, 0.985, spec) : 0;

      if (depth < zbuf[idx] - 0.04) {
        zbuf[idx] = depth;
        cR[idx] = r;
        cG[idx] = g;
        cB[idx] = b;
        cntBuf[idx] = 1;
        matBuf[idx] = mat;
        glintBuf[idx] = glint;
      } else {
        cR[idx] += r;
        cG[idx] += g;
        cB[idx] += b;
        cntBuf[idx]++;
        if (glint > glintBuf[idx]) glintBuf[idx] = glint;
      }
    };

    // 1. Splat static bouquet points (paper, ribbon, leaves, roses)
    const { pos, nrm, col, mat, staticCount } = geom;
    for (let i = 0; i < staticCount; i++) {
      const k = i * 3;
      splat(pos[k], pos[k + 1], pos[k + 2], nrm[k], nrm[k + 1], nrm[k + 2], [col[k], col[k + 1], col[k + 2]], mat[i]);
    }

    // 2. Precompute dynamic lily bloom curves
    const rCurve = [new Float32Array(STEPS + 1), new Float32Array(STEPS + 1)];
    const hCurve = [new Float32Array(STEPS + 1), new Float32Array(STEPS + 1)];
    const sCurve = [new Float32Array(STEPS + 1), new Float32Array(STEPS + 1)];
    const cCurve = [new Float32Array(STEPS + 1), new Float32Array(STEPS + 1)];
    const stepLen = LILY_LEN / STEPS;
    for (let kind = 0; kind < 2; kind++) {
      let rr = 0.05,
        hh = 0;
      const openArr = kind ? OPEN_DEG_1 : OPEN_DEG_0;
      for (let i = 0; i <= STEPS; i++) {
        const s = i / STEPS;
        const cDeg = interp1(KNOTS, CLOSED_DEG, s);
        const oDeg = interp1(KNOTS, openArr, s);
        const th = ((cDeg + (oDeg - cDeg) * bloom) * Math.PI) / 180;
        const sn = Math.sin(th),
          cs = Math.cos(th);
        sCurve[kind][i] = sn;
        cCurve[kind][i] = cs;
        rr = Math.max(rr + sn * stepLen, 0.01);
        hh += cs * stepLen;
        rCurve[kind][i] = rr;
        hCurve[kind][i] = hh;
      }
    }

    // 3. Splat blooming lilies & stamens
    const grow = 0.35 + 0.65 * bloom;
    for (const l of geom.lilies) {
      const f = l.frame,
        ox = l.origin[0],
        oy = l.origin[1],
        oz = l.origin[2],
        sz = l.size;
      for (const pet of l.petals) {
        const kind = pet.kind;
        const cp = Math.cos(pet.phi),
          sp = Math.sin(pet.phi);
        for (const p of pet.pts) {
          const si = Math.min(STEPS, Math.round(p.s * STEPS));
          const sn = sCurve[kind][si],
            cs = cCurve[kind][si];
          const rad = rCurve[kind][si] - p.lift * cs;
          const ht = hCurve[kind][si] + p.lift * sn;
          const acr = p.across * (0.55 + 0.45 * bloom);
          const lx = (rad * cp - acr * sp) * sz;
          const ly = ht * sz;
          const lz = (rad * sp + acr * cp) * sz;
          const wp = mulFrame(lx, ly, lz, f);
          const rN = p.tiltS * sn - cs;
          const hN = sn + p.tiltS * cs;
          const wn = mulFrame(rN * cp - p.tiltV * sp, hN, rN * sp + p.tiltV * cp, f);
          splat(ox + wp[0], oy + wp[1], oz + wp[2], wn[0], wn[1], wn[2], p.col, p.mat);
        }
      }
      for (const st of l.stamens) {
        const wp = mulFrame(st.x * grow * grow * sz, st.y * grow * sz, st.z * grow * grow * sz, f);
        splat(ox + wp[0], oy + wp[1], oz + wp[2], f[1][0], f[1][1], f[1][2], st.col, STAMEN_M);
      }
    }

    // 4. Splat hovering & wing-flapping Blue Morpho Butterfly (un-rotated into camera view space lightly hovering!)
    const wingAngle = ((-16 + Math.sin(elapsed * 4.2) * 34) * Math.PI) / 180;
    const wc = Math.cos(wingAngle),
      ws = Math.sin(wingAngle);
    const bx = 1.24 + Math.sin(elapsed * 1.1) * 0.14;
    const by = 2.48 + Math.sin(elapsed * 2.1) * 0.12;
    const bz = 1.6 + Math.cos(elapsed * 0.9) * 0.12;
    for (const wp of geom.wingPts) {
      for (const side of [-1, 1]) {
        const px = bx + side * wp.x * wc;
        const py = by + wp.x * ws;
        const pz = bz + wp.z;
        splat(px, py, pz, -side * ws, wc, 0.1, wp.col, WING_M);
      }
    }

    // 5. Render ASCII cells onto canvas
    ctx.fillStyle = '#050505';
    ctx.fillRect(0, 0, w, h);
    ctx.font = `bold ${cellH}px Consolas, "JetBrains Mono", "DejaVu Sans Mono", Menlo, monospace`;
    ctx.textBaseline = 'top';

    let letters = 0;
    for (let r = 0; r < rows; r++) {
      const py = r * cellH;
      const base = r * cols;
      for (let c = 0; c < cols; c++) {
        const idx = base + c;
        const cnt = cntBuf[idx];
        if (!cnt) continue;
        let rr = (cR[idx] / cnt) * 1.22;
        let gg = (cG[idx] / cnt) * 1.22;
        let bb = (cB[idx] / cnt) * 1.22;
        const gl = Math.min(1, glintBuf[idx]);
        if (gl > 0.15) {
          rr = rr + (255 - rr) * gl;
          gg = gg + (255 - gg) * gl;
          bb = bb + (255 - bb) * gl;
        }
        rr = clamp(rr, 0, 255) | 0;
        gg = clamp(gg, 0, 255) | 0;
        bb = clamp(bb, 0, 255) | 0;
        const lum = rr * 0.3 + gg * 0.59 + bb * 0.11;
        if (lum < 7) continue;

        const matId = gl > 0.45 ? DEW_M : matBuf[idx];
        const tier = (lum > 52 ? 1 : 0) + (lum > 118 ? 1 : 0);
        const tok = (TOKENS[matId] && TOKENS[matId][tier]) || ' ';
        const ch = tok[(c + 5 * r) % tok.length];
        if (ch === ' ') continue;

        // Subtle tinted cell background fill just like CELL_FILL=0.56 in Python script
        ctx.fillStyle = `rgb(${(rr * 0.46) | 0},${(gg * 0.46) | 0},${(bb * 0.46) | 0})`;
        ctx.fillRect(c * cellW, py, cellW, cellH);

        ctx.fillStyle = `rgb(${rr},${gg},${bb})`;
        ctx.fillText(ch, c * cellW, py);
        letters++;
      }
    }

    const rotStr = (((turnDeg % 360) + 360) % 360).toFixed(2).padStart(6, '0');
    metaEl.textContent = `rotation ${rotStr}°   bloom ${Math.round(bloom * 100)}%`;
    lettersEl.textContent = `letters ${letters.toLocaleString()}`;

    rafId = requestAnimationFrame(renderFrame);
  }

  rafId = requestAnimationFrame(renderFrame);
  return { close: cleanup };
}

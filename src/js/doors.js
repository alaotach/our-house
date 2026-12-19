/**
 * Distinct, room-appropriate door builder so every room in Our House
 * has its own architectural style, color palette, glazing, and hardware.
 */

const DOOR_STYLES = {
  bedroom: {
    frame: 0x5c3e2c,
    slab: 0x3b2419,
    panel: 0x4b2f21,
    trim: 0xc99c5b,
    width: 1.72,
    height: 2.74,
    type: 'arched',
    knob: 'brass',
  },
  study: {
    frame: 0x462a1d,
    slab: 0x2c1811,
    panel: 0x3c2319,
    trim: 0xb88b48,
    width: 1.66,
    height: 2.78,
    type: 'library',
    knob: 'lever-brass',
  },
  bath: {
    frame: 0xcbd2cf,
    slab: 0x5e7c7d,
    panel: 0x89a9ab,
    trim: 0xd8dee0,
    width: 1.56,
    height: 2.66,
    type: 'frosted',
    knob: 'bar-silver',
  },
  wc: {
    frame: 0xc5cbca,
    slab: 0x465d63,
    panel: 0x374c52,
    trim: 0xcfd6d8,
    width: 1.38,
    height: 2.62,
    type: 'louver',
    knob: 'silver',
  },
  kitchen: {
    frame: 0x9b7956,
    slab: 0x6c4c34,
    panel: 0x876447,
    trim: 0xd6b078,
    width: 1.98,
    height: 2.78,
    type: 'cottage',
    knob: 'plate-brass',
  },
  lounge: {
    frame: 0x8c694a,
    slab: 0x503324,
    panel: 0x67432e,
    trim: 0xd4a66a,
    width: 2.02,
    height: 2.82,
    type: 'double',
    knob: 'lever-brass',
  },
  garden: {
    frame: 0x2e2a28,
    slab: 0x1e2b33,
    panel: 0x3b586e,
    trim: 0xc2985c,
    width: 2.08,
    height: 2.82,
    type: 'french',
    knob: 'bar-brass',
  },
  museum: {
    frame: 0x3a1c1a,
    slab: 0x5c1d24,
    panel: 0x7a2a33,
    trim: 0xe3b868,
    width: 1.96,
    height: 2.88,
    type: 'gallery',
    knob: 'bar-brass',
  },
  landing: {
    frame: 0xb7a089,
    slab: 0x4d3124,
    panel: 0x63402f,
    trim: 0xd5b07a,
    width: 1.82,
    height: 2.76,
    type: 'arched',
    knob: 'brass',
  },
};

export function buildStyledDoor(helpers, wall, x, targetRoom, labelText, onClick, doorList) {
  const { ut, Q, Kt, wt, Je, f, V, Ye } = helpers;
  const st = DOOR_STYLES[targetRoom] || DOOR_STYLES.bedroom;
  const w = st.width;
  const h = st.height;

  const root = ut(wall, x, 0, 0.084);

  // Outer casing & slab
  Q(root, 0, h / 2, 0, w + 0.16, h + 0.08, 0.11, st.frame);
  Q(root, 0, h / 2 - 0.02, 0.064, w - 0.08, h - 0.06, 0.062, st.slab);

  // Top lintel molding
  Q(root, 0, h + 0.07, 0.055, w + 0.34, 0.13, 0.2, st.frame);
  Q(root, 0, h + 0.015, 0.105, w + 0.22, 0.022, 0.04, st.trim);

  if (st.type === 'frosted') {
    // Frosted glass upper window + clean modern lower panel
    Q(root, 0, h * 0.66, 0.102, w * 0.56, h * 0.34, 0.022, 0xd8e6e8);
    Q(root, 0, h * 0.66, 0.118, w * 0.60, 0.032, 0.016, st.trim);
    Q(root, 0, h * 0.26, 0.102, w * 0.64, h * 0.28, 0.024, st.panel);
    // Frosted horizontal privacy lines
    for (const dy of [-0.18, 0, 0.18]) {
      Q(root, 0, h * 0.66 + dy, 0.118, w * 0.52, 0.016, 0.012, 0xf2f7f8);
    }
  } else if (st.type === 'louver') {
    // Slatted bathroom/powder-room louver slats
    for (let i = 0; i < 8; i++) {
      Q(root, 0, 0.55 + i * 0.22, 0.108, w * 0.62, 0.075, 0.028, st.panel);
    }
    // Small red/green vacant indicator dot above knob
    Kt(root, -w * 0.28, 1.32, 0.118, 0.032, 0.032, 0.016, 0x73c995);
  } else if (st.type === 'french') {
    // Dark bronze French patio glass doors with crisp mullions
    for (const s of [-1, 1]) {
      Q(root, s * w * 0.23, h * 0.52, 0.098, w * 0.38, h * 0.72, 0.02, Ye(0x1f364d));
      for (const my of [0.55, 1.15, 1.75]) {
        Q(root, s * w * 0.23, my, 0.115, w * 0.4, 0.035, 0.02, st.frame);
      }
      Q(root, s * w * 0.23, h * 0.52, 0.115, 0.035, h * 0.72, 0.02, st.frame);
    }
  } else if (st.type === 'cottage') {
    // Upper mullion glass pane + solid paneled lower half
    Q(root, 0, h * 0.68, 0.098, w * 0.66, h * 0.36, 0.02, Ye(0x6b563e));
    Q(root, 0, h * 0.68, 0.116, w * 0.68, 0.038, 0.02, st.frame);
    Q(root, 0, h * 0.68, 0.116, 0.038, h * 0.38, 0.02, st.frame);
    for (const s of [-1, 1]) {
      Q(root, s * w * 0.21, h * 0.25, 0.105, w * 0.32, h * 0.30, 0.026, st.panel);
    }
  } else if (st.type === 'double') {
    // Classic double-leaf living room doors with center astragal
    Q(root, 0, h / 2 - 0.02, 0.108, 0.04, h - 0.12, 0.03, st.trim);
    for (const s of [-1, 1]) {
      for (const py of [0.7, 1.92]) {
        Q(root, s * w * 0.24, py, 0.105, w * 0.32, 0.96, 0.028, st.panel);
        Q(root, s * w * 0.24, py, 0.122, w * 0.26, 0.86, 0.014, st.slab);
      }
    }
  } else if (st.type === 'gallery') {
    // Crimson museum double arch door with gold inlay trim
    for (const s of [-1, 1]) {
      Q(root, s * w * 0.23, h * 0.48, 0.104, w * 0.34, h * 0.72, 0.025, st.panel);
      Q(root, s * w * 0.23, h * 0.48, 0.119, w * 0.28, h * 0.64, 0.012, st.trim);
      Q(root, s * w * 0.23, h * 0.48, 0.124, w * 0.24, h * 0.58, 0.012, st.slab);
    }
  } else if (st.type === 'library') {
    // Warm mahogany paneled library door with vertical brass inlay
    for (const s of [-1, 1]) {
      Q(root, s * w * 0.22, h * 0.5, 0.104, w * 0.3, h * 0.72, 0.022, st.panel);
      Q(root, s * w * 0.22, h * 0.5, 0.119, 0.02, h * 0.62, 0.012, st.trim);
    }
  } else {
    // Arched cozy bedroom/hall door with recessed panels + brass trim
    Q(root, 0, h * 0.66, 0.102, w * 0.6, h * 0.38, 0.024, st.panel);
    Q(root, 0, h * 0.26, 0.102, w * 0.6, h * 0.28, 0.024, st.panel);
    Q(root, 0, h * 0.66, 0.118, w * 0.52, 0.018, 0.012, st.trim);
    // Subtle decorative brass ring/heart accent on bedroom door
    if (targetRoom === 'bedroom') {
      Kt(root, 0, 2.02, 0.124, 0.065, 0.065, 0.018, st.trim);
    }
  }

  // Distinct hardware handle
  const hx = w * 0.34;
  if (st.knob === 'bar-silver') {
    wt(root, hx, 1.12, 0.145, 0.018, 0.46, 0xd8dee4);
  } else if (st.knob === 'bar-brass') {
    wt(root, hx, 1.12, 0.145, 0.02, 0.52, st.trim);
    if (st.type === 'french' || st.type === 'gallery') {
      wt(root, -hx, 1.12, 0.145, 0.02, 0.52, st.trim);
    }
  } else if (st.knob === 'lever-brass') {
    Q(root, hx - 0.055, 1.14, 0.155, 0.16, 0.032, 0.028, st.trim);
    Q(root, hx, 1.14, 0.125, 0.055, 0.16, 0.018, st.trim);
  } else if (st.knob === 'plate-brass') {
    Q(root, hx, 1.12, 0.112, 0.12, 0.34, 0.016, st.trim);
    Kt(root, hx, 1.12, 0.155, 0.04, 0.04, 0.04, 0xe8c78a);
  } else if (st.knob === 'silver') {
    Kt(root, hx, 1.12, 0.155, 0.055, 0.055, 0.055, 0xd9e0e5);
  } else {
    Kt(root, hx, 1.14, 0.16, 0.062, 0.062, 0.062, st.trim);
  }

  // Subtle room plaque mounted slightly higher so it doesn't crowd the design
  const plaqueBg = targetRoom === 'bath' || targetRoom === 'wc' ? '#253c40'
    : targetRoom === 'museum' ? '#4a141c'
    : targetRoom === 'garden' ? '#1c2b33'
    : '#331d16';
  Je(root, labelText, 0, h + 0.08, 0.175, Math.min(1.5, w * 0.85), 0.28, plaqueBg);

  f('to' + targetRoom, 'Go to ' + labelText.toLowerCase(), root, () => onClick(targetRoom), true);
  doorList.push({ pos: root.getWorldPosition(new V()), name: targetRoom });
  return root;
}

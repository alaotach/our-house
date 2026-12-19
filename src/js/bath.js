/**
 * Glass rain shower stall builder for the Bathroom.
 * Features a tiled curb, brushed-silver hardware, frameless glass walls,
 * falling animated rain droplets, and rising warm steam puffs.
 */

export function buildRainShower(helpers, roomRoot, state, pushTick, addAction, addBlock) {
  const { ut, Q, Qt, wt, Kt, Ye, MeshBasicMaterial } = helpers;

  const sx = 3.92;
  const sz = 2.02;
  const stallW = 2.25;
  const stallD = 2.25;
  const stallH = 3.1;

  const root = ut(roomRoot, sx, 0, sz);

  // Stone shower curb & recessed floor pan
  Qt(root, 0, 0.08, 0, stallW + 0.14, 0.16, stallD + 0.14, 0x3b4d52, 0.04);
  Q(root, 0, 0.165, 0, stallW - 0.08, 0.02, stallD - 0.08, 0x26383e);
  // Chrome linear floor drain
  Q(root, 0, 0.178, 0.15, 0.72, 0.012, 0.09, 0xbfc8cc);

  // Frameless glass panels (front & left side, leaving an entry gap on the left-front)
  const glassMat = new MeshBasicMaterial({ color: 0xaed4db, transparent: true, opacity: 0.22, depthWrite: false });
  Q(root, 0, stallH / 2, -stallD / 2, stallW, stallH, 0.035, glassMat);
  Q(root, -stallW / 2, stallH / 2, 0.28, 0.035, stallH, stallD * 0.74, glassMat);
  // Brushed chrome glass frame rails
  Q(root, 0, stallH, -stallD / 2, stallW + 0.06, 0.055, 0.055, 0xc9d2d6);
  Q(root, -stallW / 2, stallH, 0.28, 0.055, 0.055, stallD * 0.74, 0xc9d2d6);
  Q(root, -stallW / 2, stallH / 2, -stallD / 2, 0.055, stallH, 0.055, 0xc9d2d6);
  Q(root, stallW / 2, stallH / 2, -stallD / 2, 0.055, stallH, 0.055, 0xc9d2d6);

  // Shower column & overhead rain showerhead
  wt(root, stallW / 2 - 0.08, 1.55, 0, 0.036, 2.75, 0xcdd6da);
  Q(root, stallW / 2 - 0.34, 2.86, 0, 0.56, 0.045, 0.045, 0xcdd6da);
  wt(root, stallW / 2 - 0.62, 2.81, 0, 0.24, 0.035, 0xd8e0e4);
  // Mixer valve & dial on wall
  Q(root, stallW / 2 - 0.14, 1.24, 0, 0.08, 0.22, 0.16, 0xc5ced4);
  Kt(root, stallW / 2 - 0.20, 1.24, 0, 0.042, 0.042, 0.042, 0xdbe3e6);

  // Small teak corner shampoo shelf
  Qt(root, stallW / 2 - 0.24, 1.48, -stallD / 2 + 0.28, 0.38, 0.045, 0.42, 0x8f623d, 0.02);
  wt(root, stallW / 2 - 0.24, 1.62, -stallD / 2 + 0.22, 0.045, 0.24, 0xd9a88c);
  wt(root, stallW / 2 - 0.24, 1.59, -stallD / 2 + 0.34, 0.04, 0.18, 0x6ba2a6);

  // Animated rain droplets & gentle warm steam puffs
  const drops = [];
  const dropMat = Ye(0xc4ebf2);
  for (let i = 0; i < 34; i++) {
    const ox = (Math.random() - 0.5) * 0.52;
    const oz = (Math.random() - 0.5) * 0.52;
    const m = wt(root, stallW / 2 - 0.62 + ox, 0.4 + Math.random() * 2.35, oz, 0.011, 0.22, dropMat);
    m.visible = false;
    drops.push({ mesh: m, phase: Math.random(), speed: 2.2 + Math.random() * 1.1 });
  }

  const steam = [];
  const steamMat = new MeshBasicMaterial({ color: 0xf0f6f8, transparent: true, opacity: 0.16, depthWrite: false });
  for (let i = 0; i < 9; i++) {
    const m = Kt(root, (Math.random() - 0.5) * 1.2, 0.9 + Math.random() * 1.6, (Math.random() - 0.5) * 1.2, 0.28, 0.22, 0.28, steamMat);
    m.visible = false;
    steam.push({ mesh: m, phase: Math.random() * Math.PI * 2, baseY: 0.9 + Math.random() * 1.1 });
  }

  pushTick((dt, t) => {
    const on = !!state.shower;
    for (const d of drops) {
      d.mesh.visible = on;
      if (on) {
        d.phase = (d.phase + dt * d.speed) % 1;
        d.mesh.position.y = 2.75 - d.phase * 2.52;
      }
    }
    for (const s of steam) {
      s.mesh.visible = on;
      if (on) {
        s.phase += dt * 0.7;
        s.mesh.position.y = s.baseY + Math.sin(s.phase) * 0.28 + 0.15;
        const sc = 0.85 + Math.sin(s.phase * 1.3) * 0.22;
        s.mesh.scale.set(sc * 0.3, sc * 0.22, sc * 0.3);
      }
    }
  });

  addAction('shower', () => (state.shower ? 'Turn off shower' : 'Shower together'), root, () => {
    state.shower = !state.shower;
  });
  // Slight collision block only for the solid glass front-corner so characters can still stand right inside
  addBlock(sx - stallW / 2 - 0.05, sz - stallD / 2 - 0.05, 0.15, 0.15);

  // Wooden wall-mounted bathrobe hook rack beside the shower with two hanging plush robes
  const rack = ut(roomRoot, sx - 1.95, 1.55, sz - stallD / 2 - 0.12);
  Qt(rack, 0, 0.25, 0, 1.15, 0.14, 0.06, 0x6e4a32, 0.02);
  for (const [hx, col] of [[-0.28, 0xf2e8dc], [0.28, 0xcfd4d8]]) {
    wt(rack, hx, 0.25, 0.07, 0.022, 0.08, 0xc9a05d);
    Qt(rack, hx, -0.35, 0.05, 0.34, 1.05, 0.12, col, 0.05);
    Q(rack, hx, -0.18, 0.12, 0.35, 0.06, 0.03, col === 0xf2e8dc ? 0xe5d3c0 : 0xb4bcc2);
  }
  addAction('bathrobes', () => {
    const both = window.__OUR_HOUSE_HER__?.getOutfit() === 'bathrobe' && window.__OUR_HOUSE_HIM__?.getOutfit() === 'bathrobe';
    return both ? 'Take off bathrobes' : 'Put on bathrobes';
  }, rack, () => {
    const both = window.__OUR_HOUSE_HER__?.getOutfit() === 'bathrobe' && window.__OUR_HOUSE_HIM__?.getOutfit() === 'bathrobe';
    if (both) {
      window.__OUR_HOUSE_HER__?.setOutfit('default');
      window.__OUR_HOUSE_HIM__?.setOutfit('default');
    } else {
      window.__OUR_HOUSE_HER__?.setOutfit('bathrobe');
      window.__OUR_HOUSE_HIM__?.setOutfit('bathrobe');
    }
  });

  return { root, x: sx + 0.25, z: sz };
}

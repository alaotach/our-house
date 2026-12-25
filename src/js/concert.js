import { spawnConfetti } from './birthday.js';

const videos = [
  { title: 'Hooligan · Singapore live performance', src: './video/bts-live-performance.mp4' },
  { title: 'BTS · Official music video', src: './video/bts-concert.mp4' },
];

const TAU = Math.PI * 2;
const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);

function cloneActor(actor, scene) {
  const sourceNodes = [];
  const root = actor.root.clone(true);
  const clonedNodes = [];
  actor.root.traverse((node) => sourceNodes.push(node));
  root.traverse((node) => clonedNodes.push(node));
  if (sourceNodes.length !== clonedNodes.length) {
    throw new Error('Could not clone the concert avatars.');
  }
  const nodes = new Map(sourceNodes.map((node, index) => [node, clonedNodes[index]]));
  const rig = {
    root,
    hips: nodes.get(actor.rig.hips),
    chest: nodes.get(actor.rig.chest),
    head: nodes.get(actor.rig.head),
    eyes: actor.rig.eyes.map((eye) => nodes.get(eye)),
    limbs: actor.rig.limbs.map((limb) => ({
      ...limb,
      hip: nodes.get(limb.hip),
      knee: nodes.get(limb.knee),
      foot: nodes.get(limb.foot),
      arm: nodes.get(limb.arm),
      elbow: nodes.get(limb.elbow),
    })),
  };
  scene.add(root);
  return { root, rig };
}

/**
 * Attaches a cute glowing BTS-style ARMY bomb lightstick onto an actor's hand/elbow bone.
 */
function attachArmyBomb(rig, side, tools) {
  const { ut, Q, Kt, Ye } = tools;
  const limb = rig.limbs.find((l) => l.s === side);
  if (!limb) return null;
  const stick = ut(limb.elbow, 0, -0.28, 0.04);
  stick.rotation.x = Math.PI * 0.42;
  // Matte black handle, red power button, metallic silver ring
  Q(stick, 0, 0.06, 0, 0.03, 0.16, 0.03, 0x1d1726);
  Kt(stick, 0, 0.06, 0.017, 0.012, 0.012, 0.008, Ye(0xff5e7e));
  Q(stick, 0, 0.142, 0, 0.04, 0.02, 0.04, 0xd8dce4);
  // Signature clear globe with glowing pulsing purple core + soft aura
  const bulb = Kt(stick, 0, 0.215, 0, 0.088, 0.088, 0.088, Ye(0xdca8ff));
  const core = Kt(stick, 0, 0.215, 0, 0.048, 0.048, 0.048, Ye(0xffffff));
  const halo = Kt(
    stick,
    0,
    0.215,
    0,
    0.16,
    0.16,
    0.16,
    new tools.MeshBasicMaterial({
      color: 0xc98eff,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
    }),
  );
  // Tiny purple wrist strap ribbon
  Q(stick, 0.014, -0.028, 0, 0.01, 0.065, 0.012, 0x9e6ad6).rotation.z = 0.25;
  return { stick, bulb, core, halo };
}

/**
 * Generates a crisp BTS graphic tee canvas texture with logo bars & ARMY 0613 lettering.
 */
function makeBtsShirtTexture(isHer, tools) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = isHer ? '#7a49c4' : '#2a203b';
  ctx.fillRect(0, 0, 512, 512);
  // Subtle collar stripe
  ctx.fillStyle = isHer ? '#f3dcff' : '#9c6ae0';
  ctx.fillRect(0, 0, 512, 26);
  // Minimalist white BTS door-logo geometric bars
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(206, 128);
  ctx.lineTo(250, 152);
  ctx.lineTo(250, 290);
  ctx.lineTo(206, 308);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(306, 128);
  ctx.lineTo(262, 152);
  ctx.lineTo(262, 290);
  ctx.lineTo(306, 308);
  ctx.closePath();
  ctx.fill();
  // Crisp printed lettering
  ctx.fillStyle = isHer ? '#fff5ff' : '#e6c8ff';
  ctx.textAlign = 'center';
  ctx.font = 'bold 54px Georgia, serif';
  ctx.fillText('BTS', 256, 376);
  ctx.fillStyle = '#f5cb78';
  ctx.font = '600 28px DM, sans-serif';
  ctx.fillText(isHer ? 'ARMY  ·  0613' : 'FOR MY LOVE  ·  0613', 256, 420);
  const tex = new tools.CanvasTexture(c);
  tex.colorSpace = tools.SRGBColorSpace || tex.colorSpace;
  return tex;
}

/**
 * Dresses the cloned concert avatar in BTS merch: graphic tee, lanyard & glowing headband!
 */
function attachBtsMerch(rig, isHer, tools) {
  const { ut, Q, Kt, Ye, Mesh, PlaneGeometry, MeshBasicMaterial } = tools;
  const group = ut(rig.chest, 0, 0.25, 0);
  const teeTex = makeBtsShirtTexture(isHer, tools);
  const teeColor = isHer ? 0x7a49c4 : 0x2a203b;
  // Oversized BTS graphic T-shirt shell over torso
  Q(group, 0, 0.01, 0, isHer ? 0.365 : 0.415, isHer ? 0.5 : 0.56, isHer ? 0.245 : 0.275, teeColor);
  // Crisp back print (visible right behind her from the concert camera!)
  const backPrint = new Mesh(
    new PlaneGeometry(isHer ? 0.31 : 0.35, isHer ? 0.36 : 0.4),
    new MeshBasicMaterial({ map: teeTex }),
  );
  backPrint.position.set(0, 0.02, isHer ? -0.128 : -0.143);
  backPrint.rotation.y = Math.PI;
  group.add(backPrint);
  // Matching front print
  const frontPrint = new Mesh(
    new PlaneGeometry(isHer ? 0.28 : 0.32, isHer ? 0.32 : 0.36),
    new MeshBasicMaterial({ map: teeTex }),
  );
  frontPrint.position.set(0, 0.02, isHer ? 0.128 : 0.143);
  group.add(frontPrint);
  // Short T-shirt sleeves
  for (const s of [-1, 1]) {
    Q(group, s * (isHer ? 0.23 : 0.265), 0.15, 0, 0.12, 0.19, 0.135, teeColor).rotation.z = s * 0.22;
  }
  // Golden VIP concert lanyard badge hanging over shirt
  Q(group, 0, -0.05, isHer ? 0.134 : 0.15, 0.08, 0.11, 0.012, 0xf5cb78);

  // Cute glowing purple concert headband perched on top of Kritika's head
  let headband = null;
  if (isHer && rig.head) {
    headband = ut(rig.head, 0, 0.24, 0.01);
    for (let i = -3; i <= 3; i++) {
      const a = i * 0.22;
      Q(headband, Math.sin(a) * 0.14, Math.cos(a) * 0.04, 0, 0.045, 0.02, 0.026, 0x9b6ae0).rotation.z = -a;
    }
    const earMat = Ye(0xe4b8ff);
    for (const s of [-1, 1]) {
      const ear = Kt(headband, s * 0.105, 0.12, 0, 0.055, 0.085, 0.032, earMat);
      ear.rotation.z = -s * 0.24;
    }
  }

  return { group, headband };
}

function makeNebulaTexture(tools, { width = 1024, height = 512, text = '', burst = 'center' } = {}) {
  const c = document.createElement('canvas');
  c.width = width;
  c.height = height;
  const ctx = c.getContext('2d');

  // Deep midnight-indigo cosmic base
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#07041c');
  bg.addColorStop(0.28, '#1b1152');
  bg.addColorStop(0.5, '#3b2482');
  bg.addColorStop(0.75, '#191454');
  bg.addColorStop(1, '#08051c');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Layered cyan-blue, electric violet & rose nebula clouds
  const clouds =
    burst === 'left'
      ? [
          [width * 0.72, height * 0.56, width * 0.65, 'rgba(130, 88, 255, 0.78)'],
          [width * 0.58, height * 0.38, width * 0.48, 'rgba(56, 178, 255, 0.62)'],
          [width * 0.85, height * 0.72, width * 0.5, 'rgba(235, 130, 255, 0.55)'],
        ]
      : burst === 'right'
        ? [
            [width * 0.28, height * 0.56, width * 0.65, 'rgba(130, 88, 255, 0.78)'],
            [width * 0.42, height * 0.38, width * 0.48, 'rgba(56, 178, 255, 0.62)'],
            [width * 0.15, height * 0.72, width * 0.5, 'rgba(235, 130, 255, 0.55)'],
          ]
        : [
            [width * 0.5, height * 0.52, width * 0.42, 'rgba(162, 118, 255, 0.85)'],
            [width * 0.3, height * 0.44, width * 0.32, 'rgba(58, 178, 255, 0.65)'],
            [width * 0.7, height * 0.44, width * 0.32, 'rgba(72, 152, 255, 0.65)'],
            [width * 0.5, height * 0.72, width * 0.34, 'rgba(244, 146, 255, 0.62)'],
          ];

  for (const [cx, cy, r, col] of clouds) {
    const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, r);
    g.addColorStop(0, col);
    g.addColorStop(0.45, col.replace(/0\.\d+\)/, '0.28)'));
    g.addColorStop(1, 'rgba(12, 6, 36, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, width, height);
  }

  // Diagonal light beams / cosmic flare streaks
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const beamCount = burst === 'center' ? 10 : 6;
  for (let i = 0; i < beamCount; i++) {
    const frac = i / Math.max(1, beamCount - 1);
    const x0 = burst === 'left' ? width * 0.92 : burst === 'right' ? width * 0.08 : width * (0.2 + frac * 0.6);
    const y0 = height * 0.96;
    const angle = burst === 'left' ? -2.45 + frac * 0.85 : burst === 'right' ? -0.68 - frac * 0.85 : -2.35 + frac * 1.56;
    const len = width * 0.85;
    const grad = ctx.createLinearGradient(x0, y0, x0 + Math.cos(angle) * len, y0 + Math.sin(angle) * len);
    grad.addColorStop(0, 'rgba(255, 244, 255, 0.52)');
    grad.addColorStop(0.35, 'rgba(148, 128, 255, 0.22)');
    grad.addColorStop(1, 'rgba(56, 120, 255, 0)');
    ctx.strokeStyle = grad;
    ctx.lineWidth = width * 0.018;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x0 + Math.cos(angle) * len, y0 + Math.sin(angle) * len);
    ctx.stroke();
  }
  ctx.restore();

  // Sparkling star dust
  let seed = width * 31 + height * 17 + (burst === 'left' ? 7 : burst === 'right' ? 13 : 3);
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 260; i++) {
    const x = rand() * width;
    const y = rand() * height;
    const r = 0.7 + rand() * 2.2;
    const alpha = 0.35 + rand() * 0.65;
    ctx.fillStyle = i % 5 === 0 ? `rgba(255, 210, 245, ${alpha})` : i % 4 === 0 ? `rgba(170, 224, 255, ${alpha})` : `rgba(255, 255, 255, ${alpha})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
  }

  // Optional giant glowing BTS stadium lettering on the overhead ribbon screen
  if (text) {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const fontSize = Math.round(height * 0.72);
    ctx.font = `900 ${fontSize}px "Arial Black", "Helvetica Neue", Arial, sans-serif`;
    // Outer soft magenta/violet neon bloom
    ctx.shadowColor = '#ff3ea5';
    ctx.shadowBlur = height * 0.24;
    ctx.fillStyle = '#ff92d0';
    ctx.fillText(text, width * 0.5, height * 0.52);
    // Mid white-rose glow
    ctx.shadowColor = '#ffffff';
    ctx.shadowBlur = height * 0.1;
    ctx.fillStyle = '#fff5fb';
    ctx.fillText(text, width * 0.5, height * 0.52);
    ctx.restore();
  }

  const tex = new tools.CanvasTexture(c);
  tex.colorSpace = tools.SRGBColorSpace || tex.colorSpace;
  return tex;
}

function makeStageFloorTexture(tools) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(256, 256, 12, 256, 256, 360);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(0.22, '#f0d8ff');
  g.addColorStop(0.48, '#a06aff');
  g.addColorStop(0.76, '#483fa8');
  g.addColorStop(1, '#1c1848');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  // Diagonal shimmer streaks across LED floor tiles
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * TAU;
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(130, 210, 255, 0.26)' : 'rgba(255, 196, 255, 0.28)';
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.moveTo(256, 256);
    ctx.lineTo(256 + Math.cos(a) * 340, 256 + Math.sin(a) * 340);
    ctx.stroke();
  }
  ctx.restore();

  // Crisp subtle LED tile grid lines
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = 2;
  for (let p = 64; p < 512; p += 64) {
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(512, p);
    ctx.stroke();
  }

  const tex = new tools.CanvasTexture(c);
  tex.colorSpace = tools.SRGBColorSpace || tex.colorSpace;
  return tex;
}

function makeBowlCrowdTexture(tools) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#0d0914';
  ctx.fillRect(0, 0, 1024, 512);

  // Subtle horizontal seating deck shadow bands & warm concourse ribbons
  const bands = [
    { y: 158, h: 12, col: 'rgba(255, 206, 148, 0.62)' },
    { y: 312, h: 14, col: 'rgba(255, 210, 155, 0.72)' },
    { y: 454, h: 10, col: 'rgba(185, 138, 255, 0.45)' },
  ];
  for (const b of bands) {
    const g = ctx.createLinearGradient(0, b.y, 0, b.y + b.h);
    g.addColorStop(0, 'rgba(255, 224, 180, 0.08)');
    g.addColorStop(0.5, b.col);
    g.addColorStop(1, 'rgba(20, 12, 34, 0.1)');
    ctx.fillStyle = g;
    ctx.fillRect(0, b.y, 1024, b.h);
  }

  // Vertical aisle walkways breaking up the seating bowl
  ctx.fillStyle = 'rgba(12, 8, 20, 0.85)';
  for (let x = 32; x < 1024; x += 64) {
    ctx.fillRect(x, 0, 8, 512);
  }

  // Thousands of shimmering purple, white & warm-gold ARMY bomb dots
  let seed = 4207;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 4200; i++) {
    const x = rand() * 1024;
    const y = rand() * 504;
    if (bands.some((b) => y >= b.y - 3 && y <= b.y + b.h + 3)) continue;
    const pick = rand();
    const r = pick > 0.86 ? 2.2 : 1.0 + rand() * 1.1;
    const col =
      pick > 0.9
        ? 'rgba(255, 252, 255, 0.95)'
        : pick > 0.72
          ? 'rgba(255, 214, 168, 0.78)'
          : pick > 0.36
            ? 'rgba(218, 174, 255, 0.8)'
            : 'rgba(164, 118, 232, 0.56)';
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
  }

  const tex = new tools.CanvasTexture(c);
  tex.colorSpace = tools.SRGBColorSpace || tex.colorSpace;
  return tex;
}

function addCurvedBand(scene, tools, { radius, height, y, thetaSpan, segments, material, zOffset = 0, tilt = 0 }) {
  const { Mesh, PlaneGeometry, ut } = tools;
  const group = ut(scene, 0, y, zOffset);
  const segAngle = thetaSpan / segments;
  const segWidth = 2 * radius * Math.sin(segAngle / 2) * 1.015;
  for (let i = 0; i < segments; i++) {
    const u0 = i / segments;
    const u1 = (i + 1) / segments;
    const theta = -thetaSpan / 2 + (i + 0.5) * segAngle;
    const geo = new PlaneGeometry(segWidth, height);
    const uv = geo.attributes.uv;
    // Slice UVs smoothly across the full curved band so text & crowd stretch seamlessly
    uv.setXY(0, u0, 1);
    uv.setXY(1, u1, 1);
    uv.setXY(2, u0, 0);
    uv.setXY(3, u1, 0);
    uv.needsUpdate = true;
    const m = new Mesh(geo, material);
    m.position.set(Math.sin(theta) * radius, 0, -Math.cos(theta) * radius);
    m.rotation.y = -theta;
    m.rotation.x = tilt;
    group.add(m);
  }
  return group;
}

function addStageSlab(scene, tools, { x, z, w, d, rotY = 0, height = 0.9, floorMat }) {
  const { ut, Q, Mesh, PlaneGeometry, Ye } = tools;
  const g = ut(scene, x, 0, z);
  g.rotation.y = rotY;
  // Crisp dark structural stage skirt
  Q(g, 0, height * 0.5, 0, w, height, d, 0x100c1b);
  // Glowing galaxy LED floor surface
  const top = new Mesh(new PlaneGeometry(w - 0.14, d - 0.14), floorMat);
  top.rotation.x = -Math.PI / 2;
  top.position.y = height + 0.015;
  g.add(top);
  // Thin electric-lavender & white LED edge trim around stage perimeter
  const edgeMat = Ye(0xd7c2ff);
  Q(g, 0, height + 0.02, d * 0.5, w, 0.05, 0.09, edgeMat);
  Q(g, 0, height + 0.02, -d * 0.5, w, 0.05, 0.09, edgeMat);
  Q(g, w * 0.5, height + 0.02, 0, 0.09, 0.05, d, edgeMat);
  Q(g, -w * 0.5, height + 0.02, 0, 0.09, 0.05, d, edgeMat);
  return g;
}

function buildVenue(scene, tools, videoCanvas) {
  const { ut, Q, Kt, Ye, Mesh, PlaneGeometry, MeshBasicMaterial, CanvasTexture } = tools;

  // Deep midnight-plum stadium atmosphere matching the epic concert dome
  scene.background = new tools.Color(0x090616);
  scene.add(new tools.HemisphereLight(0xd9c2ff, 0x201628, 2.2));
  const keyLight = new tools.DirectionalLight(0xffe4c4, 1.85);
  keyLight.position.set(-6, 18, 16);
  scene.add(keyLight);
  const backLight = new tools.DirectionalLight(0x9b72ff, 1.75);
  backLight.position.set(8, 14, -20);
  scene.add(backLight);

  // Dark expansive arena floor
  Q(scene, 0, -0.3, -2, 78, 0.6, 82, 0x0b0812);
  // Illuminated central floor aisle leading straight toward the X-stage
  const aisleMat = new MeshBasicMaterial({ color: 0xb7a0d6, transparent: true, opacity: 0.28 });
  const aisle = new Mesh(new PlaneGeometry(2.35, 22), aisleMat);
  aisle.rotation.x = -Math.PI / 2;
  aisle.position.set(0, 0.014, 13.0);
  scene.add(aisle);
  for (const s of [-1, 1]) {
    Q(scene, s * 1.24, 0.02, 13.0, 0.05, 0.02, 22, Ye(0xd9b8ff));
  }

  // Stadium roof steel truss grid high overhead
  for (let x = -28; x <= 28; x += 7) {
    Q(scene, x, 27.2, -10, 0.26, 0.34, 48, 0x262638);
  }
  for (let z = -30; z <= 14; z += 7) {
    Q(scene, 0, 27.4, z, 60, 0.3, 0.26, 0x262638);
  }

  // MASSIVE MULTI-TIERED CURVED STADIUM BOWL WITH THOUSANDS OF TWINKLING ARMY BOMBS
  const bowlTex = makeBowlCrowdTexture(tools);
  const bowlMat = new MeshBasicMaterial({ map: bowlTex, toneMapped: false, side: 2 });
  addCurvedBand(scene, tools, {
    radius: 34.5,
    height: 15.8,
    y: 7.4,
    thetaSpan: Math.PI * 1.48,
    segments: 24,
    material: bowlMat,
    zOffset: -2.0,
    tilt: 0.14,
  });
  // Secondary upper-deck stadium fascia & warm concourse glow ring
  const upperBandMat = new MeshBasicMaterial({ map: bowlTex, toneMapped: false, side: 2, color: 0xd9c9f2 });
  addCurvedBand(scene, tools, {
    radius: 36.2,
    height: 7.5,
    y: 18.2,
    thetaSpan: Math.PI * 1.48,
    segments: 24,
    material: upperBandMat,
    zOffset: -2.0,
    tilt: 0.08,
  });
  // Glowing golden concourse divider strips between stadium tiers
  const concourseMat = new MeshBasicMaterial({ color: 0xffd19c, transparent: true, opacity: 0.42, side: 2 });
  for (const ry of [4.8, 9.6, 14.8]) {
    addCurvedBand(scene, tools, {
      radius: 33.4 + (ry - 4.8) * 0.18,
      height: 0.28,
      y: ry,
      thetaSpan: Math.PI * 1.42,
      segments: 22,
      material: concourseMat,
      zOffset: -2.0,
    });
  }

  // GIANT CURVED OVERHEAD PANORAMIC "BTS" RIBBON SCREEN
  const ribbonTex = makeNebulaTexture(tools, { width: 2048, height: 384, text: 'BTS', burst: 'center' });
  const ribbonMat = new MeshBasicMaterial({ map: ribbonTex, toneMapped: false, side: 2 });
  addCurvedBand(scene, tools, {
    radius: 29.8,
    height: 5.4,
    y: 20.6,
    thetaSpan: Math.PI * 0.64,
    segments: 18,
    material: ribbonMat,
    zOffset: -4.2,
  });
  // Sleek dark steel bezel above and below the overhead BTS ribbon screen
  const bezelMat = new MeshBasicMaterial({ color: 0x07050c, side: 2 });
  addCurvedBand(scene, tools, {
    radius: 30.0,
    height: 0.65,
    y: 23.5,
    thetaSpan: Math.PI * 0.68,
    segments: 18,
    material: bezelMat,
    zOffset: -4.2,
  });
  addCurvedBand(scene, tools, {
    radius: 30.0,
    height: 0.65,
    y: 17.7,
    thetaSpan: Math.PI * 0.68,
    segments: 18,
    material: bezelMat,
    zOffset: -4.2,
  });

  // ICONIC X-SHAPED GALAXY LED STAGE + TWO SATELLITE WING STAGES
  const stageFloorTex = makeStageFloorTexture(tools);
  const stageFloorMat = new MeshBasicMaterial({ map: stageFloorTex, toneMapped: false });
  // Main rear stage deck
  addStageSlab(scene, tools, { x: 0, z: -15.2, w: 28.0, d: 6.4, floorMat: stageFloorMat });
  // Central glowing runway walkway extending straight toward the aisle
  addStageSlab(scene, tools, { x: 0, z: -5.2, w: 4.8, d: 14.4, floorMat: stageFloorMat });
  // Left & Right square satellite stages
  addStageSlab(scene, tools, { x: -13.2, z: -3.6, w: 7.4, d: 7.0, floorMat: stageFloorMat });
  addStageSlab(scene, tools, { x: 13.2, z: -3.6, w: 7.4, d: 7.0, floorMat: stageFloorMat });
  // Diagonal X-catwalk arms connecting the central hub to the satellite wings
  addStageSlab(scene, tools, { x: -6.9, z: -4.5, w: 9.6, d: 3.1, rotY: 0.14, floorMat: stageFloorMat });
  addStageSlab(scene, tools, { x: 6.9, z: -4.5, w: 9.6, d: 3.1, rotY: -0.14, floorMat: stageFloorMat });
  // Rear V-arms sweeping from main rear stage into the central junction
  addStageSlab(scene, tools, { x: -5.6, z: -10.8, w: 8.6, d: 2.8, rotY: -0.52, floorMat: stageFloorMat });
  addStageSlab(scene, tools, { x: 5.6, z: -10.8, w: 8.6, d: 2.8, rotY: 0.52, floorMat: stageFloorMat });

  // Low front barricade separating the central aisle from the front tip of the thrust stage
  for (let i = -3; i <= 3; i++) {
    Q(scene, i * 0.9, 0.45, 2.35, 0.06, 0.9, 0.06, 0x3b2c4e);
  }
  Q(scene, 0, 0.88, 2.35, 5.6, 0.06, 0.08, 0xd8bfff);

  // TRIPTYCH 3-PANEL MASSIVE MAIN STAGE LED SCREENS + LINE-ARRAY SPEAKERS
  // Center giant LED video screen (plays the live concert video!)
  Q(scene, 0, 6.2, -18.6, 17.0, 9.8, 0.4, 0x0b0812);
  const videoTexture = new CanvasTexture(videoCanvas);
  videoTexture.colorSpace = tools.SRGBColorSpace || videoTexture.colorSpace;
  const screen = new Mesh(
    new PlaneGeometry(16.2, 9.0),
    new MeshBasicMaterial({ map: videoTexture, toneMapped: false }),
  );
  screen.position.set(0, 6.2, -18.36);
  scene.add(screen);

  // Left & Right cosmic nebula wing LED screens framing the center screen
  const wingPanels = [];
  for (const side of [-1, 1]) {
    const tex = makeNebulaTexture(tools, {
      width: 768,
      height: 640,
      burst: side < 0 ? 'left' : 'right',
    });
    const wpMat = new MeshBasicMaterial({ map: tex, toneMapped: false, transparent: true, opacity: 0.96 });
    const g = ut(scene, side * 14.3, 6.1, -17.3);
    g.rotation.y = -side * 0.14;
    Q(g, 0, 0, -0.22, 10.2, 9.4, 0.36, 0x0a0710);
    g.add(new Mesh(new PlaneGeometry(9.6, 8.8), wpMat));
    // Outer electric-blue vertical accent LED strip
    Q(g, side * 5.65, 0, 0.05, 1.35, 9.1, 0.18, Ye(0x1f62ff));
    wingPanels.push(wpMat);
  }

  // 4 Vertical black line-array speaker hangs flanking the triptych panels
  for (const sx of [-9.1, 9.1, -19.6, 19.6]) {
    Q(scene, sx, 6.8, sx === -9.1 || sx === 9.1 ? -17.5 : -16.1, 0.85, 8.6, 0.85, 0x0c0b12);
  }

  // Signature red/warm overhead lighting bar above the center screen
  Q(scene, 0, 12.1, -17.9, 13.8, 0.55, 0.55, 0x1a0c18);
  const bulbs = [];
  for (let i = 0; i < 16; i++) {
    const f = i / 15;
    const x = -6.4 + f * 12.8;
    const b = Kt(scene, x, 12.05, -17.55, 0.2, 0.2, 0.2, Ye(i % 2 === 0 ? 0xff4e78 : 0xffdf9c));
    bulbs.push({ mesh: b, phase: i * 0.45 });
  }

  // Animated sweeping cosmic spotlight beams fanning from the main stage rig
  const beams = [];
  for (let i = 0; i < 8; i++) {
    const x = -14 + i * 4.0;
    const beamMat = new MeshBasicMaterial({
      color: i % 3 === 0 ? 0x7db8ff : i % 3 === 1 ? 0xc88cff : 0xffc6ec,
      transparent: true,
      opacity: 0.075,
      depthWrite: false,
      side: 2,
    });
    const beamPivot = ut(scene, x, 12.2, -17.2);
    const cone = new Mesh(new PlaneGeometry(2.8, 19.5), beamMat);
    cone.position.y = -9.6;
    beamPivot.add(cone);
    beams.push({ pivot: beamPivot, mat: beamMat, phase: i * 0.95 });
  }

  // 7 stylized BTS member silhouettes performing gently on the rear & center X-stage
  const performers = [];
  const pCols = [0x1c1228, 0x241736, 0x1e142c, 0x281a3b, 0x1f152e, 0x251836, 0x1c1328];
  for (let i = 0; i < 7; i++) {
    const px = (i - 3) * 1.65;
    const pz = -13.6 + Math.abs(i - 3) * 0.28;
    const perf = ut(scene, px, 0.9, pz);
    const c = pCols[i];
    Q(perf, 0, 0.95, 0, 0.44, 1.0, 0.28, c);
    Kt(perf, 0, 1.68, 0, 0.2, 0.22, 0.2, c);
    const rArm = Q(perf, 0.3, 1.28, 0, 0.11, 0.56, 0.11, c);
    const lArm = Q(perf, -0.3, 1.28, 0, 0.11, 0.56, 0.11, c);
    performers.push({ perf, rArm, lArm, baseX: px, phase: i * 0.85 });
  }

  // Floor standing crowd packed around the X-stage while keeping the central illuminated aisle clear!
  const crowd = [];
  const outfitPalette = [0x2a1f38, 0x231b30, 0x342646, 0x252742, 0x3a2844, 0x2c223c];
  const stickGoldMat = Ye(0xffe099);
  const stickPurpleMat = Ye(0xdca8ff);
  const stickPinkMat = Ye(0xffb4dd);

  const addFan = (x, z, seed) => {
    const person = ut(scene, x, 0, z);
    person.rotation.y = Math.atan2(-x, -8 - z); // face the stage
    const h = 1.42 + (seed % 7) * 0.055;
    const col = outfitPalette[seed % outfitPalette.length];
    Q(person, 0, h * 0.56, 0, 0.46, h * 0.66, 0.32, col);
    Kt(person, 0, h + 0.16, 0, 0.19, 0.21, 0.19, col);
    const waveSide = seed % 2 === 0 ? 1 : -1;
    const arm = ut(person, waveSide * 0.29, h * 0.82, 0.05);
    Q(arm, 0, 0.24, 0, 0.1, 0.52, 0.1, col);
    const bMat = seed % 9 === 0 ? stickGoldMat : seed % 5 === 0 ? stickPinkMat : stickPurpleMat;
    const bomb = Kt(arm, 0, 0.58, 0.02, 0.095, 0.115, 0.095, bMat);
    crowd.push({ person, arm, bomb, waveSide, phase: (seed * 1.37) % TAU });
  };

  let fanIdx = 0;
  // Front/lower floor blocks flanking the clear central aisle (z = 2.6 .. 16.5)
  for (let row = 0; row < 7; row++) {
    const z = 2.8 + row * 2.15;
    for (const side of [-1, 1]) {
      for (let col = 0; col < 8; col++) {
        const x = side * (2.6 + col * 1.55 + ((row + col) % 2) * 0.38);
        const jz = ((fanIdx * 17) % 10) * 0.07 - 0.35;
        addFan(x, z + jz, fanIdx++);
      }
    }
  }
  // Inner pocket crowds tucked neatly between the X-catwalk arms and the main stage
  for (const side of [-1, 1]) {
    for (let row = 0; row < 3; row++) {
      const z = -9.6 + row * 1.55;
      for (let col = 0; col < 4; col++) {
        const x = side * (4.6 + col * 1.55);
        addFan(x, z, fanIdx++);
      }
    }
  }

  let cheerEnergy = 0;

  return {
    videoTexture,
    triggerCheer() {
      cheerEnergy = 1.0;
    },
    tick(time, dt) {
      cheerEnergy = Math.max(0, cheerEnergy - dt * 0.55);
      const jumpBoost = cheerEnergy * 0.55;

      // Sweeping concert spotlight beams
      for (const b of beams) {
        b.pivot.rotation.z = Math.sin(time * 0.68 + b.phase) * 0.52;
        b.pivot.rotation.x = 0.24 + Math.cos(time * 0.52 + b.phase) * 0.14;
        b.mat.opacity = 0.068 + cheerEnergy * 0.085 + 0.022 * Math.sin(time * 2.3 + b.phase);
      }

      // Red/gold overhead truss bar lights pulse gently
      for (const bl of bulbs) {
        const sc = 0.86 + 0.24 * Math.sin(time * 3.4 + bl.phase);
        bl.mesh.scale.set(0.2 * sc, 0.2 * sc, 0.2 * sc);
      }
      for (let i = 0; i < wingPanels.length; i++) {
        wingPanels[i].opacity = 0.88 + 0.1 * Math.sin(time * 2.2 + i) + cheerEnergy * 0.08;
      }

      // 7 performers dancing gently in sync
      for (const p of performers) {
        const sway = Math.sin(time * 3.2 + p.phase);
        p.perf.position.y = 0.9 + Math.abs(Math.sin(time * 3.2 + p.phase)) * 0.08;
        p.perf.position.x = p.baseX + Math.sin(time * 1.2 + p.phase) * 0.14;
        p.rArm.rotation.z = 0.35 + sway * 0.55;
        p.lArm.rotation.z = -0.35 - sway * 0.55;
      }

      // Floor crowd waving ARMY bombs & jumping during cheers
      for (const f of crowd) {
        const w = Math.sin(time * 2.9 + f.phase);
        const hop = Math.abs(Math.sin(time * (4.2 + cheerEnergy * 3.0) + f.phase));
        f.person.position.y = hop * (0.04 + jumpBoost);
        f.person.rotation.z = w * 0.04;
        f.arm.rotation.z = f.waveSide * (0.28 + w * 0.35);
        f.arm.rotation.x = -0.25 + w * 0.2;
        if (cheerEnergy > 0.25) {
          f.bomb.scale.setScalar(1.18 + 0.2 * hop);
        } else {
          f.bomb.scale.setScalar(1.0);
        }
      }
    },
  };
}

function drawScreenSlate(ctx, title) {
  const gradient = ctx.createLinearGradient(0, 0, 960, 540);
  gradient.addColorStop(0, '#0d0728');
  gradient.addColorStop(0.5, '#46268c');
  gradient.addColorStop(1, '#0d0728');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 960, 540);
  const burst = ctx.createRadialGradient(480, 290, 20, 480, 290, 380);
  burst.addColorStop(0, 'rgba(186, 224, 255, 0.55)');
  burst.addColorStop(0.45, 'rgba(164, 108, 255, 0.35)');
  burst.addColorStop(1, 'rgba(15, 8, 42, 0)');
  ctx.fillStyle = burst;
  ctx.fillRect(0, 0, 960, 540);
  ctx.strokeStyle = 'rgba(218, 190, 255, 0.45)';
  ctx.lineWidth = 3;
  ctx.strokeRect(24, 24, 912, 492);
  ctx.fillStyle = '#e7d2ff';
  ctx.textAlign = 'center';
  ctx.font = '600 22px sans-serif';
  ctx.fillText('OUR HOUSE  ·  LIVE TOGETHER', 480, 206);
  ctx.save();
  ctx.shadowColor = '#ff57b9';
  ctx.shadowBlur = 24;
  ctx.fillStyle = '#fff6ff';
  ctx.font = '900 84px "Arial Black", Arial, sans-serif';
  ctx.fillText('BTS', 480, 296);
  ctx.restore();
  ctx.fillStyle = '#d8ebff';
  ctx.font = '500 21px sans-serif';
  ctx.fillText(title, 480, 356);
}

export function openBtsConcert({ actors, ...tools }) {
  const dialog = document.createElement('dialog');
  dialog.className = 'bts-concert';
  dialog.setAttribute('aria-labelledby', 'bts-concert-title');
  dialog.innerHTML = `
    <canvas class="concert-world" aria-label="Walkable 3D BTS concert arena"></canvas>
    <video class="concert-source" playsinline preload="metadata" aria-hidden="true" tabindex="-1"></video>
    <div class="concert-hud">
      <div class="concert-topbar">
        <div class="concert-titlebox">
          <span>OUR HOUSE · PURPLE NIGHT</span>
          <h2 id="bts-concert-title">BTS Concert</h2>
        </div>
        <div class="concert-topbtns">
          <button class="concert-icon-btn concert-zoom-in" type="button" aria-label="Zoom in" title="Zoom in">+</button>
          <button class="concert-icon-btn concert-zoom-out" type="button" aria-label="Zoom out" title="Zoom out">−</button>
          <button class="concert-icon-btn concert-close" type="button" aria-label="Close concert">×</button>
        </div>
      </div>

      <div class="concert-joy" id="concert-joy" aria-label="Move joystick"><i></i></div>

      <div class="concert-actionbar" aria-label="Concert interactions">
        <button type="button" class="ca-btn" data-act="shoulders" aria-pressed="false">Shoulders</button>
        <button type="button" class="ca-btn" data-act="merch" aria-pressed="true">BTS Merch</button>
        <button type="button" class="ca-btn" data-act="wave" aria-pressed="false">Wave</button>
        <button type="button" class="ca-btn" data-act="jump">Jump</button>
        <button type="button" class="ca-btn" data-act="dance" aria-pressed="false">Dance</button>
        <button type="button" class="ca-btn" data-act="kiss" aria-pressed="false">Kiss</button>
        <button type="button" class="ca-btn" data-act="confetti">Confetti</button>
      </div>

      <div class="concert-media">
        <div class="concert-tracks" aria-label="Choose a concert video"></div>
        <button class="concert-play" type="button">Play with sound</button>
        <p class="concert-status" role="status" aria-live="polite">WASD / Joystick to move · Drag to look around</p>
      </div>
    </div>`;

  const canvas = dialog.querySelector('.concert-world');
  const video = dialog.querySelector('.concert-source');
  const playButton = dialog.querySelector('.concert-play');
  const status = dialog.querySelector('.concert-status');
  const trackButtons = dialog.querySelector('.concert-tracks');
  const joyEl = dialog.querySelector('#concert-joy');
  const joyKnob = joyEl.querySelector('i');
  const actBtns = [...dialog.querySelectorAll('.ca-btn')];

  const videoCanvas = document.createElement('canvas');
  videoCanvas.width = 960;
  videoCanvas.height = 540;
  const videoContext = videoCanvas.getContext('2d');

  let selected = 0;
  let playing = false;
  let frame = 0;
  let renderer, scene, camera, venue;
  let pair = [];
  let closed = false;

  // Interactive concert state!
  let onShoulders = true; // start lifted onto Aryan's shoulders for instant magic!
  let merchOn = true; // start dressed in matching BTS concert tees, headband & ARMY bombs!
  let shoulderBlend = 1;
  let mode = 'wave'; // 'wave' | 'dance' | 'kiss' | ''
  let jumpVel = 0;
  let jumpY = 0;

  // Walkable player position along the illuminated central aisle & smooth orbit camera
  const pos = { x: 0, z: 7.4, yaw: Math.PI };
  let camYaw = 0;
  let camPitch = 0.24;
  let camDist = 11.4;
  const keys = {};
  let joyX = 0,
    joyY = 0;

  drawScreenSlate(videoContext, videos[selected].title);

  videos.forEach((track, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'concert-track';
    button.textContent = index === 0 ? 'Hooligan Live' : 'BTS MV';
    button.title = track.title;
    button.setAttribute('aria-pressed', String(index === selected));
    button.addEventListener('click', () => {
      const resume = playing;
      video.pause();
      playing = false;
      selected = index;
      for (const [bi, item] of [...trackButtons.children].entries()) {
        item.setAttribute('aria-pressed', String(bi === selected));
      }
      video.src = videos[selected].src;
      video.load();
      drawScreenSlate(videoContext, videos[selected].title);
      if (venue) venue.videoTexture.needsUpdate = true;
      status.textContent = track.title;
      playButton.textContent = 'Play with sound';
      if (resume) startVideo();
    });
    trackButtons.append(button);
  });

  function startVideo() {
    video
      .play()
      .then(() => {
        playing = true;
        playButton.textContent = 'Pause';
        status.textContent = 'Playing · ' + videos[selected].title;
      })
      .catch(() => {
        playing = false;
        playButton.textContent = 'Retry play';
        status.textContent = 'Tap Play again to start audio/video.';
      });
  }

  playButton.addEventListener('click', () => {
    if (playing) video.pause();
    else startVideo();
  });
  video.addEventListener('pause', () => {
    playing = false;
    if (!video.ended) playButton.textContent = 'Resume';
  });
  video.addEventListener('ended', () => {
    playing = false;
    playButton.textContent = 'Replay';
    status.textContent = 'Song ended · Choose another or replay!';
  });
  video.src = videos[selected].src;

  const syncButtons = () => {
    for (const b of actBtns) {
      const a = b.dataset.act;
      if (a === 'shoulders') b.setAttribute('aria-pressed', String(onShoulders));
      else if (a === 'merch') b.setAttribute('aria-pressed', String(merchOn));
      else if (a === 'wave' || a === 'dance' || a === 'kiss') {
        b.setAttribute('aria-pressed', String(mode === a));
      }
    }
  };
  syncButtons();

  const doAction = (act) => {
    if (act === 'shoulders') {
      onShoulders = !onShoulders;
      status.textContent = onShoulders
        ? 'Right on my shoulders — best view in the whole stadium!'
        : 'Back on the floor together, hand in hand.';
      syncButtons();
    } else if (act === 'merch') {
      merchOn = !merchOn;
      status.textContent = merchOn
        ? 'Matching BTS concert tees, headband & ARMY bombs on!'
        : 'Switched back to your house outfits.';
      syncButtons();
    } else if (act === 'wave' || act === 'dance' || act === 'kiss') {
      mode = mode === act ? '' : act;
      status.textContent =
        mode === 'wave'
          ? 'Waving our ARMY bombs under the purple lights!'
          : mode === 'dance'
            ? 'Dancing together in the middle of the crowd.'
            : mode === 'kiss'
              ? 'A quiet little kiss while the whole stadium sings.'
              : 'Walk anywhere with WASD or the thumbstick.';
      syncButtons();
    } else if (act === 'jump') {
      if (jumpY <= 0.02) jumpVel = 4.6;
      venue?.triggerCheer();
      status.textContent = 'The whole stadium cheered with you!';
    } else if (act === 'confetti') {
      spawnConfetti(58);
      venue?.triggerCheer();
      status.textContent = 'Purple & gold confetti everywhere!';
    }
  };

  actBtns.forEach((b) => (b.onclick = () => doAction(b.dataset.act)));

  // Keyboard controls
  const onKeyDown = (e) => {
    const k = e.key.toLowerCase();
    if (k === 'escape') return dialog.close();
    keys[k] = true;
    if (k === ' ') {
      e.preventDefault();
      doAction('jump');
    } else if (k === 'f') doAction('shoulders');
    else if (k === 'e') doAction('wave');
    else if (k === 'g') doAction('dance');
    else if (k === 'h') doAction('kiss');
    else if (k === 'c') doAction('confetti');
  };
  const onKeyUp = (e) => delete keys[e.key.toLowerCase()];
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  // Touch virtual thumbstick
  let joyId = null;
  const setJoy = (cx, cy) => {
    const r = joyEl.getBoundingClientRect();
    const maxR = r.width * 0.36;
    let dx = cx - (r.left + r.width / 2);
    let dy = cy - (r.top + r.height / 2);
    const d = Math.hypot(dx, dy);
    if (d > maxR) {
      dx = (dx / d) * maxR;
      dy = (dy / d) * maxR;
    }
    joyX = dx / maxR;
    joyY = dy / maxR;
    joyKnob.style.transform = `translate(${dx}px, ${dy}px)`;
  };
  const resetJoy = () => {
    joyId = null;
    joyX = 0;
    joyY = 0;
    joyKnob.style.transform = '';
  };
  joyEl.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    joyId = e.pointerId;
    joyEl.setPointerCapture(e.pointerId);
    setJoy(e.clientX, e.clientY);
  });
  joyEl.addEventListener('pointermove', (e) => {
    if (e.pointerId === joyId) setJoy(e.clientX, e.clientY);
  });
  joyEl.addEventListener('pointerup', resetJoy);
  joyEl.addEventListener('pointercancel', resetJoy);

  // Smooth drag-to-orbit camera on canvas
  let dragId = null,
    dragX = 0,
    dragY = 0;
  canvas.addEventListener('pointerdown', (e) => {
    dragId = e.pointerId;
    dragX = e.clientX;
    dragY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (e.pointerId !== dragId) return;
    camYaw -= (e.clientX - dragX) * 0.0065;
    camPitch = clamp(camPitch + (e.clientY - dragY) * 0.0045, 0.06, 0.72);
    dragX = e.clientX;
    dragY = e.clientY;
  });
  canvas.addEventListener('pointerup', () => (dragId = null));
  canvas.addEventListener('wheel', (e) => {
    camDist = clamp(camDist + e.deltaY * 0.01, 4.8, 28.0);
  }, { passive: true });

  dialog.querySelector('.concert-zoom-in').onclick = () => (camDist = clamp(camDist - 2.0, 4.8, 28.0));
  dialog.querySelector('.concert-zoom-out').onclick = () => (camDist = clamp(camDist + 2.0, 4.8, 28.0));
  dialog.querySelector('.concert-close').onclick = () => dialog.close();

  document.body.append(dialog);
  dialog.showModal();

  try {
    scene = new tools.Scene();
    camera = new tools.Camera(56, 1, 0.1, 180);
    renderer = tools.Renderer(canvas);
    renderer.setPixelRatio(Math.min(1.75, window.devicePixelRatio || 1));
    venue = buildVenue(scene, tools, videoCanvas);
    pair = actors.map((actor) => cloneActor(actor, scene));

    const her = pair[0];
    const him = pair[1];
    const scale = 1.48;
    him.root.scale.setScalar(scale);
    her.root.scale.setScalar(scale);

    // Give BOTH characters glowing handheld ARMY bombs + matching BTS concert merch!
    const herBomb = attachArmyBomb(her.rig, 1, tools);
    const himBomb = attachArmyBomb(him.rig, 1, tools);
    const herMerch = attachBtsMerch(her.rig, true, tools);
    const himMerch = attachBtsMerch(him.rig, false, tools);

    const resize = () => {
      const w = Math.max(1, canvas.clientWidth);
      const h = Math.max(1, canvas.clientHeight);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener('resize', resize);

    let lastNow = performance.now();
    const render = (now) => {
      if (closed) return;
      frame = requestAnimationFrame(render);
      const dt = Math.min(0.05, (now - lastNow) * 0.001);
      lastNow = now;
      const t = now * 0.001;

      if (video.readyState >= 2 && !video.paused && video.videoWidth) {
        videoContext.drawImage(video, 0, 0, videoCanvas.width, videoCanvas.height);
        venue.videoTexture.needsUpdate = true;
      }

      // Compute movement input relative to camera yaw
      let ix = joyX + (keys['d'] || keys['arrowright'] ? 1 : 0) - (keys['a'] || keys['arrowleft'] ? 1 : 0);
      let iy = joyY + (keys['s'] || keys['arrowdown'] ? 1 : 0) - (keys['w'] || keys['arrowup'] ? 1 : 0);
      const mag = Math.hypot(ix, iy);
      let speed = 0;
      if (mag > 0.08) {
        ix /= Math.max(1, mag);
        iy /= Math.max(1, mag);
        const s = Math.sin(camYaw),
          c = Math.cos(camYaw);
        const vx = ix * c + iy * s;
        const vz = -ix * s + iy * c;
        const moveSpd = 4.6;
        pos.x = clamp(pos.x + vx * moveSpd * dt, -1.65, 1.65);
        pos.z = clamp(pos.z + vz * moveSpd * dt, 3.1, 18.5);
        pos.yaw = Math.atan2(vx, vz);
        speed = Math.min(1, mag);
      }

      // Jump physics
      if (jumpY > 0 || jumpVel > 0) {
        jumpY += jumpVel * dt;
        jumpVel -= 14.5 * dt;
        if (jumpY <= 0) {
          jumpY = 0;
          jumpVel = 0;
        }
      }

      // Smooth shoulder lift blend (0 = standing hand-in-hand, 1 = seated right on Aryan's shoulders!)
      shoulderBlend += ((onShoulders ? 1 : 0) - shoulderBlend) * (1 - Math.exp(-dt * 6.5));

      const walkSwing = speed > 0.05 ? Math.sin(t * 9.5) * speed : 0;
      const danceSway = mode === 'dance' ? Math.sin(t * 2.8) : 0;
      const kissT = mode === 'kiss' ? 1 : 0;

      // Aryan position & smooth facing
      him.root.position.set(pos.x - (1 - shoulderBlend) * 0.48, jumpY, pos.z);
      const targetYaw = speed > 0.05 ? pos.yaw : Math.PI;
      him.root.rotation.y += Math.atan2(Math.sin(targetYaw - him.root.rotation.y), Math.cos(targetYaw - him.root.rotation.y)) * (1 - Math.exp(-dt * 8));

      // Kritika rides RIGHT on top of Aryan's shoulders (y = +1.36) when lifted, or walks beside him!
      const sideOff = (1 - shoulderBlend) * 0.48;
      const seatY = shoulderBlend * 1.42;
      const bounceY = shoulderBlend * Math.abs(Math.sin(t * (mode === 'wave' ? 4.4 : 2.6))) * 0.06;
      her.root.position.set(pos.x + sideOff, jumpY + seatY + bounceY, pos.z - shoulderBlend * 0.04);
      her.root.rotation.y = him.root.rotation.y + kissT * (1 - shoulderBlend) * -0.9;

      // Animate Aryan limbs cleanly
      him.rig.chest.rotation.z = danceSway * 0.07;
      him.rig.chest.rotation.x = kissT * 0.14 + speed * 0.06;
      for (const l of him.rig.limbs) {
        l.hip.rotation.x = walkSwing * l.s * 0.45;
        l.knee.rotation.x = Math.max(0, -walkSwing * l.s) * 0.35;
        if (onShoulders) {
          // Holding her legs comfortably forward on his shoulders!
          l.arm.rotation.x = -0.82;
          l.arm.rotation.z = l.s * 0.24;
          l.elbow.rotation.x = -0.95;
        } else if (mode === 'wave' && l.s > 0) {
          l.arm.rotation.x = -2.25 + Math.sin(t * 5.2) * 0.28;
          l.arm.rotation.z = 0.28 + Math.cos(t * 5.2) * 0.2;
          l.elbow.rotation.x = -0.25;
        } else {
          l.arm.rotation.x = -walkSwing * l.s * 0.4 - kissT * 0.9;
          l.arm.rotation.z = l.s * 0.14;
          l.elbow.rotation.x = -0.35 - kissT * 0.6;
        }
      }

      // Animate Kritika limbs cleanly
      her.rig.chest.rotation.z = danceSway * 0.08 + Math.sin(t * 2.2) * 0.04 * shoulderBlend;
      her.rig.chest.rotation.x = kissT * 0.12;
      her.rig.head.rotation.y = Math.sin(t * 1.1) * 0.12 * (1 - kissT);
      for (const l of her.rig.limbs) {
        if (shoulderBlend > 0.3) {
          // Seated naturally straddling shoulders
          l.hip.rotation.x = -1.28;
          l.hip.rotation.z = l.s * 0.36;
          l.knee.rotation.x = 1.48;
        } else {
          l.hip.rotation.x = -walkSwing * l.s * 0.45;
          l.hip.rotation.z = l.s * 0.05;
          l.knee.rotation.x = Math.max(0, walkSwing * l.s) * 0.35;
        }
        if (mode === 'wave') {
          l.arm.rotation.x = -2.35 + Math.sin(t * 5.6 + l.s) * 0.26;
          l.arm.rotation.z = l.s * (0.34 + Math.cos(t * 5.6) * 0.24);
          l.elbow.rotation.x = -0.22;
        } else if (mode === 'dance') {
          l.arm.rotation.x = -1.1 + Math.sin(t * 2.8 + l.s) * 0.3;
          l.arm.rotation.z = l.s * 0.45;
          l.elbow.rotation.x = -0.65;
        } else if (mode === 'kiss') {
          l.arm.rotation.x = -1.15;
          l.arm.rotation.z = l.s * 0.15;
          l.elbow.rotation.x = -1.0;
        } else {
          l.arm.rotation.x = -0.35;
          l.arm.rotation.z = l.s * 0.18;
          l.elbow.rotation.x = -0.5;
        }
      }

      if (herMerch) {
        herMerch.group.visible = merchOn;
        if (herMerch.headband) herMerch.headband.visible = merchOn;
      }
      if (himMerch) himMerch.group.visible = merchOn;

      // Always keep her ARMY bomb glowing in her hand at the concert!
      const pulse = 0.92 + 0.2 * Math.sin(t * 5.2);
      if (herBomb) {
        herBomb.stick.visible = true;
        herBomb.halo.scale.setScalar(pulse);
      }
      if (himBomb) {
        himBomb.stick.visible = !onShoulders || mode === 'wave';
        himBomb.halo.scale.setScalar(pulse);
      }

      venue.tick(t, dt);

      // Smooth orbit camera trailing behind the couple showing the X-stage, triptych screens & BTS ring!
      const lookY = 3.2 + shoulderBlend * 0.7 + jumpY * 0.5;
      const cx = pos.x + Math.sin(camYaw) * Math.cos(camPitch) * camDist;
      const cy = lookY + Math.sin(camPitch) * camDist;
      const cz = pos.z + Math.cos(camYaw) * Math.cos(camPitch) * camDist;
      camera.position.set(cx, Math.max(1.6, cy), cz);
      camera.lookAt(pos.x, lookY + 3.2, pos.z - 14.5);

      renderer.render(scene, camera);
    };
    frame = requestAnimationFrame(render);

    dialog.addEventListener(
      'close',
      () => {
        closed = true;
        cancelAnimationFrame(frame);
        window.removeEventListener('resize', resize);
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('keyup', onKeyUp);
        renderer.dispose();
        video.pause();
        video.removeAttribute('src');
        video.load();
        dialog.remove();
      },
      { once: true },
    );
  } catch (err) {
    console.error('Concert error:', err);
    status.textContent = 'Could not start the 3D concert scene.';
    dialog.addEventListener('close', () => dialog.remove(), { once: true });
  }
}

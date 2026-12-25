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

function buildVenue(scene, tools, videoCanvas) {
  const { ut, Q, Kt, Ye, Mesh, PlaneGeometry, MeshBasicMaterial, CanvasTexture } = tools;

  // Warm plum-twilight stadium atmosphere blended with Our House gold
  scene.background = new tools.Color(0x110b1c);
  scene.add(new tools.HemisphereLight(0xe6d2ff, 0x281c24, 2.2));
  const keyLight = new tools.DirectionalLight(0xffe1b5, 2.0);
  keyLight.position.set(-4, 13, 12);
  scene.add(keyLight);
  const backLight = new tools.DirectionalLight(0xc28cff, 1.5);
  backLight.position.set(6, 10, -14);
  scene.add(backLight);

  // Arena floor with subtle stage-facing purple/gold aisle lines
  Q(scene, 0, -0.3, 0, 44, 0.6, 52, 0x161120);
  Q(scene, 0, 0.01, 4, 38, 0.02, 0.1, 0x8b62b5);
  for (let i = -8; i <= 8; i++) {
    Q(scene, i * 2.4, 0.012, -2, 0.035, 0.02, 34, i === 0 ? 0xf2c97a : 0x35254a);
  }

  // Twinkling starry stadium dome backdrop
  const starMatGold = Ye(0xffe7aa);
  const starMatLilac = Ye(0xe2c7ff);
  for (let i = 0; i < 95; i++) {
    const x = ((i * 73) % 44) - 22;
    const y = 7 + ((i * 29) % 16);
    const z = -22 + ((i * 19) % 20) * 0.2;
    Kt(scene, x, y, z, 0.09, 0.09, 0.09, i % 3 === 0 ? starMatGold : starMatLilac);
  }

  // Main raised stage + extended thrust runway catwalk
  Q(scene, 0, 0.45, -13.2, 24, 0.9, 6.4, 0x2a1d36);
  Q(scene, 0, 0.92, -10.0, 24.2, 0.08, 0.16, 0xf2c87a); // gold edge trim
  Q(scene, 0, 0.91, -10.2, 24.1, 0.05, 0.22, 0xc38eff);

  // Thrust catwalk extending toward crowd (walk right up to z = -3.8!)
  Q(scene, 0, 0.42, -6.9, 4.4, 0.84, 6.2, 0x2d1f3a);
  for (const s of [-1, 1]) {
    Q(scene, s * 2.22, 0.86, -6.9, 0.1, 0.08, 6.2, 0xf2c87a);
    Q(scene, s * 2.1, 0.84, -6.9, 0.1, 0.06, 6.2, 0xb982ff);
  }
  // Low cozy front barricade rail separating floor from thrust stage
  for (let i = -3; i <= 3; i++) {
    Q(scene, i * 0.85, 0.45, -3.55, 0.06, 0.9, 0.06, 0x5c4669);
  }
  Q(scene, 0, 0.88, -3.55, 5.4, 0.06, 0.08, 0xd9b8ff);

  // Overhead truss + warm Our House golden string lights across the stage
  Q(scene, 0, 12.6, -15.2, 23, 0.34, 0.42, 0x4b3c5e);
  for (const x of [-11.2, 11.2]) {
    Q(scene, x, 6.5, -15.2, 0.4, 12.2, 0.4, 0x4b3c5e);
  }
  const bulbs = [];
  for (let i = 0; i < 16; i++) {
    const f = i / 15;
    const x = -10.8 + f * 21.6;
    const y = 12.35 - Math.sin(f * Math.PI) * 0.95;
    const b = Kt(scene, x, y, -14.5, 0.16, 0.16, 0.16, Ye(i % 2 === 0 ? 0xffe09c : 0xd9a8ff));
    bulbs.push({ mesh: b, phase: i * 0.5 });
  }

  // Main giant LED video screen
  const frame = new Mesh(
    new PlaneGeometry(19.2, 10.6),
    new MeshBasicMaterial({ color: 0x1d102c }),
  );
  frame.position.set(0, 6.95, -14.96);
  scene.add(frame);

  const videoTexture = new CanvasTexture(videoCanvas);
  videoTexture.colorSpace = tools.SRGBColorSpace || videoTexture.colorSpace;
  const screen = new Mesh(
    new PlaneGeometry(18.4, 9.8),
    new MeshBasicMaterial({ map: videoTexture, toneMapped: false }),
  );
  screen.position.set(0, 6.95, -14.8);
  scene.add(screen);

  // Angled purple/gold LED side wing panels framing the stage
  const wingPanels = [];
  for (const side of [-1, 1]) {
    const wpMat = new MeshBasicMaterial({
      color: side < 0 ? 0x7a42b8 : 0x9953c7,
      transparent: true,
      opacity: 0.42,
    });
    const wp = new Mesh(new PlaneGeometry(4.4, 9.2), wpMat);
    wp.position.set(side * 12.2, 6.5, -13.1);
    wp.rotation.y = -side * 0.46;
    scene.add(wp);
    wingPanels.push(wpMat);
  }

  // Animated sweeping spotlight beams fanning from the overhead truss
  const beams = [];
  for (let i = 0; i < 6; i++) {
    const x = -8.5 + i * 3.4;
    const beamMat = new MeshBasicMaterial({
      color: i % 2 === 0 ? 0xc48cff : 0xffd794,
      transparent: true,
      opacity: 0.085,
      depthWrite: false,
      side: 2,
    });
    const beamPivot = ut(scene, x, 12.3, -14.2);
    const cone = new Mesh(new PlaneGeometry(2.6, 15.5), beamMat);
    cone.position.y = -7.6;
    beamPivot.add(cone);
    beams.push({ pivot: beamPivot, mat: beamMat, phase: i * 1.15 });
  }

  // 7 stylized BTS member silhouettes performing gently on the stage front
  const performers = [];
  const pCols = [0x1b1226, 0x221730, 0x1e142b, 0x251936, 0x1f152e, 0x241733, 0x1c1328];
  for (let i = 0; i < 7; i++) {
    const px = (i - 3) * 1.45;
    const pz = -11.4 + Math.abs(i - 3) * 0.25;
    const perf = ut(scene, px, 0.9, pz);
    const c = pCols[i];
    Q(perf, 0, 0.95, 0, 0.42, 0.98, 0.28, c);
    Kt(perf, 0, 1.66, 0, 0.2, 0.22, 0.2, c);
    const rArm = Q(perf, 0.29, 1.28, 0, 0.11, 0.56, 0.11, c);
    const lArm = Q(perf, -0.29, 1.28, 0, 0.11, 0.56, 0.11, c);
    performers.push({ perf, rArm, lArm, baseX: px, phase: i * 0.85 });
  }

  // Packed, organic, lively stadium audience WITH real handheld ARMY bombs!
  const crowd = [];
  const outfitPalette = [0x352445, 0x2b223b, 0x422e52, 0x2c2e4c, 0x4e3350, 0x382848];
  const stickGoldMat = Ye(0xffdd88);
  const stickPurpleMat = Ye(0xd7a3ff);
  const stickPinkMat = Ye(0xffadd4);

  const addFan = (x, z, seed) => {
    const person = ut(scene, x, 0, z);
    person.rotation.y = Math.atan2(-x, -11 - z); // face the stage!
    const h = 1.42 + (seed % 7) * 0.055;
    const col = outfitPalette[seed % outfitPalette.length];
    Q(person, 0, h * 0.56, 0, 0.46, h * 0.66, 0.32, col);
    Kt(person, 0, h + 0.16, 0, 0.19, 0.21, 0.19, col);
    const waveSide = seed % 2 === 0 ? 1 : -1;
    const arm = ut(person, waveSide * 0.29, h * 0.82, 0.05);
    Q(arm, 0, 0.24, 0, 0.1, 0.52, 0.1, col);
    // Real handheld ARMY bomb attached directly to the waving arm!
    const bMat = seed % 9 === 0 ? stickGoldMat : seed % 5 === 0 ? stickPinkMat : stickPurpleMat;
    const bomb = Kt(arm, 0, 0.58, 0.02, 0.095, 0.115, 0.095, bMat);
    crowd.push({
      person,
      arm,
      bomb,
      waveSide,
      phase: (seed * 1.37) % TAU,
      baseY: 0,
    });
  };

  let fanIdx = 0;
  // Side stadium wings flanking the walkable center aisle & thrust stage
  for (let row = 0; row < 9; row++) {
    const z = -9.0 + row * 2.35;
    for (let side of [-1, 1]) {
      for (let col = 0; col < 7; col++) {
        const minX = z < -2.6 ? 3.5 : 3.2;
        const x = side * (minX + col * 1.55 + ((row + col) % 2) * 0.42);
        const jz = ((fanIdx * 17) % 10) * 0.08 - 0.4;
        addFan(x, z + jz, fanIdx++);
      }
    }
  }
  // Back standing rows behind the couple spawn zone (z > 13.8)
  for (let row = 0; row < 3; row++) {
    const z = 14.5 + row * 2.1;
    for (let col = -7; col <= 7; col++) {
      addFan(col * 1.52 + (row % 2) * 0.5, z, fanIdx++);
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
        b.pivot.rotation.z = Math.sin(time * 0.72 + b.phase) * 0.48;
        b.pivot.rotation.x = 0.22 + Math.cos(time * 0.55 + b.phase) * 0.14;
        b.mat.opacity = 0.075 + cheerEnergy * 0.08 + 0.025 * Math.sin(time * 2.4 + b.phase);
      }

      // Stage string lights & wing panels pulse gently
      for (const bl of bulbs) {
        const sc = 0.88 + 0.22 * Math.sin(time * 3.1 + bl.phase);
        bl.mesh.scale.set(0.16 * sc, 0.16 * sc, 0.16 * sc);
      }
      for (let i = 0; i < wingPanels.length; i++) {
        wingPanels[i].opacity = 0.34 + 0.18 * Math.sin(time * 2.2 + i) + cheerEnergy * 0.25;
      }

      // 7 performers dancing gently in sync
      for (const p of performers) {
        const sway = Math.sin(time * 3.2 + p.phase);
        p.perf.position.y = 0.9 + Math.abs(Math.sin(time * 3.2 + p.phase)) * 0.08;
        p.perf.position.x = p.baseX + Math.sin(time * 1.2 + p.phase) * 0.14;
        p.rArm.rotation.z = 0.35 + sway * 0.55;
        p.lArm.rotation.z = -0.35 - sway * 0.55;
      }

      // Crowd ocean waving ARMY bombs & jumping during cheers!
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
  gradient.addColorStop(0, '#180f28');
  gradient.addColorStop(0.5, '#59337d');
  gradient.addColorStop(1, '#180f28');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 960, 540);
  ctx.strokeStyle = 'rgba(242,200,122,0.55)';
  ctx.lineWidth = 4;
  ctx.strokeRect(24, 24, 912, 492);
  ctx.fillStyle = '#f5d48a';
  ctx.textAlign = 'center';
  ctx.font = '600 22px sans-serif';
  ctx.fillText('OUR HOUSE  ·  LIVE TOGETHER', 480, 212);
  ctx.fillStyle = '#fff6ff';
  ctx.font = 'italic 600 70px Georgia, serif';
  ctx.fillText('BTS', 480, 298);
  ctx.fillStyle = '#e7caff';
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

  // Walkable player position & smooth orbit camera
  const pos = { x: 0, z: 3.4, yaw: Math.PI };
  let camYaw = 0;
  let camPitch = 0.24;
  let camDist = 9.2;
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
    camDist = clamp(camDist + e.deltaY * 0.008, 4.2, 16.5);
  }, { passive: true });

  dialog.querySelector('.concert-zoom-in').onclick = () => (camDist = clamp(camDist - 1.4, 4.2, 16.5));
  dialog.querySelector('.concert-zoom-out').onclick = () => (camDist = clamp(camDist + 1.4, 4.2, 16.5));
  dialog.querySelector('.concert-close').onclick = () => dialog.close();

  document.body.append(dialog);
  dialog.showModal();

  try {
    scene = new tools.Scene();
    camera = new tools.Camera(48, 1, 0.1, 100);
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
        pos.x = clamp(pos.x + vx * moveSpd * dt, -2.55, 2.55);
        pos.z = clamp(pos.z + vz * moveSpd * dt, -2.75, 13.0);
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

      // Smooth orbit camera trailing behind/around the couple facing the big stage!
      const lookY = 2.6 + shoulderBlend * 0.8 + jumpY * 0.5;
      const cx = pos.x + Math.sin(camYaw) * Math.cos(camPitch) * camDist;
      const cy = lookY + Math.sin(camPitch) * camDist;
      const cz = pos.z + Math.cos(camYaw) * Math.cos(camPitch) * camDist;
      camera.position.set(cx, Math.max(1.4, cy), cz);
      camera.lookAt(pos.x, lookY + 0.5, pos.z - 5.2);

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

/**
 * Circular GPS / Radar-Style Live Minimap for Our House.
 * Renders a crisp high-DPI top-down architectural floorplan centered on the player,
 * with clean walkways, sage-green garden lawns, water/bath accents, furniture footprints,
 * stairs treads, a companion marker for Aryan, and a bold orange-gold directional arrow.
 */

const FLOOR_LABELS = {
  '-1': 'Basement',
  '0': 'Ground',
  '1': 'Upstairs',
};

/**
 * Architectural floorplans in local map coordinates (1 unit = 1 meter-ish).
 * Each floor defines rooms with colors, optional grass/water accents, doorways/paths,
 * stairs treads, and furniture footprint blocks so the map reads like a real house GPS.
 */
const FLOOR_PLANS = {
  '-1': {
    bg: '#e2e0da',
    rooms: [
      {
        id: 'gaming',
        label: 'Gaming',
        x: -11.8,
        z: -5.8,
        w: 11.8,
        d: 11.6,
        fill: '#d9d5ce',
        accent: '#c5bdd2',
        furniture: [
          { x: -9.8, z: -4.8, w: 3.4, d: 1.0, c: '#9b968e' }, // desk
          { x: -4.6, z: 0.4, w: 3.0, d: 1.2, c: '#9e97a8' },  // lounge couch
          { x: -9.4, z: 2.2, w: 1.6, d: 2.2, c: '#8e8a84' },  // arcade cabs
        ],
      },
      {
        id: 'lounge',
        label: 'Stairs',
        x: 0.4,
        z: -2.6,
        w: 4.8,
        d: 5.2,
        fill: '#eceae4',
        stairs: true,
        furniture: [],
      },
    ],
    paths: [
      // White hallway corridor connecting gaming room to staircase
      { x1: -1.4, z1: 0, x2: 1.4, z2: 0, w: 2.4 },
    ],
    water: [],
    lawns: [],
  },
  '0': {
    bg: '#e4e1db',
    rooms: [
      {
        id: 'lounge',
        label: 'Living',
        x: -5.9,
        z: -5.8,
        w: 11.8,
        d: 11.6,
        fill: '#eeebe5',
        furniture: [
          { x: -2.3, z: -5.5, w: 4.6, d: 0.86, c: '#9d9890' }, // TV console
          { x: -5.1, z: -5.2, w: 2.4, d: 0.9, c: '#a8a299' },  // shelf
          { x: -2.0, z: -0.45, w: 3.4, d: 1.05, c: '#9b968e' }, // sofa
          { x: -4.0, z: -3.2, w: 1.05, d: 2.4, c: '#9b968e' },  // armchair
          { x: -1.5, z: -2.8, w: 2.3, d: 1.1, c: '#b3ada3' },  // coffee table
          { x: 2.28, z: -2.72, w: 1.35, d: 1.35, c: '#e8a8b8', round: true }, // 19th Birthday cake table!
        ],
      },
      {
        id: 'museum',
        label: 'Museum',
        x: -5.9,
        z: -18.2,
        w: 11.8,
        d: 11.6,
        fill: '#e9e4dc',
        furniture: [
          { x: -2.8, z: -13.2, w: 5.6, d: 1.2, c: '#a8a299' },
          { x: -4.6, z: -16.8, w: 1.2, d: 3.2, c: '#9d9890' },
          { x: 3.4, z: -16.8, w: 1.2, d: 3.2, c: '#9d9890' },
        ],
      },
      {
        id: 'kitchen',
        label: 'Kitchen',
        x: 6.7,
        z: -11.8,
        w: 11.0,
        d: 10.6,
        fill: '#eceae4',
        furniture: [
          { x: 7.4, z: -11.0, w: 5.2, d: 1.1, c: '#9c9890' }, // counter
          { x: 10.0, z: -6.8, w: 3.6, d: 1.8, c: '#b2ada4' }, // dining table
        ],
      },
      {
        id: 'gaming',
        label: 'Basement',
        x: -10.8,
        z: -2.4,
        w: 4.5,
        d: 4.8,
        fill: '#eceae4',
        stairs: true,
        furniture: [],
      },
      {
        id: 'landing',
        label: 'Upstairs',
        x: 6.3,
        z: -2.4,
        w: 4.5,
        d: 4.8,
        fill: '#eceae4',
        stairs: true,
        furniture: [],
      },
      {
        id: 'garden',
        label: 'Garden',
        x: -6.5,
        z: 6.6,
        w: 13.0,
        d: 12.6,
        fill: '#90b46b',
        furniture: [
          { x: -1.8, z: 10.2, w: 3.6, d: 1.2, c: '#a49d92' }, // garden bench
        ],
      },
    ],
    lawns: [
      { x: -6.5, z: 6.6, w: 13.0, d: 12.6 },
      { x: -14.2, z: 5.2, w: 6.8, d: 9.0 },
      { x: 7.6, z: 5.4, w: 7.5, d: 9.4 },
    ],
    water: [
      // Winding garden brook / koi pond stream accent
      [
        { x: 4.2, z: 6.8 },
        { x: 3.2, z: 9.6 },
        { x: 4.0, z: 12.8 },
        { x: 3.4, z: 16.4 },
        { x: 4.2, z: 19.0 },
      ],
    ],
    paths: [
      // Clean white architectural walkways linking rooms & garden
      { x1: -7.2, z1: 0, x2: 7.2, z2: 0, w: 2.3 },
      { x1: 0, z1: -12.6, x2: 0, z2: 14.0, w: 2.1 },
      { x1: 5.2, z1: -5.4, x2: 9.2, z2: -5.4, w: 1.8 },
    ],
  },
  '1': {
    bg: '#e2e0da',
    rooms: [
      {
        id: 'landing',
        label: 'Hall',
        x: 5.9,
        z: -5.8,
        w: 11.8,
        d: 11.6,
        fill: '#eeebe5',
        furniture: [
          { x: 7.8, z: -4.4, w: 2.0, d: 0.9, c: '#a8a299' }, // console
          { x: 14.2, z: -1.8, w: 1.4, d: 2.4, c: '#9b968e' }, // reading chair
        ],
      },
      {
        id: 'bedroom',
        label: 'Bedroom',
        x: -6.4,
        z: -11.4,
        w: 11.6,
        d: 10.6,
        fill: '#ede6e8',
        furniture: [
          { x: -2.6, z: -10.4, w: 3.8, d: 3.4, c: '#b89ea6' }, // bed
          { x: -5.4, z: -6.0, w: 2.4, d: 1.1, c: '#a09896' },  // wardrobe
        ],
      },
      {
        id: 'study',
        label: 'Reading',
        x: 18.2,
        z: -11.2,
        w: 10.4,
        d: 10.2,
        fill: '#e6e8e2',
        furniture: [
          { x: 19.2, z: -10.4, w: 4.2, d: 0.9, c: '#9b968e' }, // bookshelves
          { x: 21.8, z: -6.6, w: 2.4, d: 1.2, c: '#a8a299' },  // desk
        ],
      },
      {
        id: 'bath',
        label: 'Bath',
        x: 18.2,
        z: 0.4,
        w: 10.0,
        d: 9.6,
        fill: '#e2ecf2',
        furniture: [
          { x: 19.4, z: 1.6, w: 4.0, d: 2.0, c: '#65b4ea' }, // bathtub water
          { x: 24.4, z: 1.6, w: 2.2, d: 2.2, c: '#9ad0f2' }, // rain shower
        ],
      },
      {
        id: 'wc',
        label: 'WC',
        x: 18.2,
        z: 10.8,
        w: 6.4,
        d: 6.8,
        fill: '#e8eef2',
        furniture: [
          { x: 19.6, z: 12.2, w: 1.2, d: 1.4, c: '#a8b0b6' },
        ],
      },
      {
        id: 'lounge',
        label: 'Down',
        x: 1.1,
        z: -2.4,
        w: 4.4,
        d: 4.8,
        fill: '#eceae4',
        stairs: true,
        furniture: [],
      },
    ],
    lawns: [],
    water: [
      [
        { x: 20.0, z: 2.4 },
        { x: 22.8, z: 2.4 },
      ],
    ],
    paths: [
      { x1: 4.2, z1: 0, x2: 19.2, z2: 0, w: 2.3 },
      { x1: 11.8, z1: -7.2, x2: 11.8, z2: 6.2, w: 2.0 },
      { x1: 17.2, z1: -4.4, x2: 19.2, z2: -4.4, w: 1.8 },
    ],
  },
};

export function createMinimap({ onSelectRoom }) {
  let el = document.getElementById('minimap');
  if (!el) {
    el = document.createElement('div');
    el.id = 'minimap';
    el.setAttribute('aria-label', 'House minimap');
    document.body.appendChild(el);
  }
  el.replaceChildren();

  const canvas = document.createElement('canvas');
  canvas.className = 'mm-canvas';
  canvas.title = 'Click to open rooms map';
  el.appendChild(canvas);

  const badge = document.createElement('button');
  badge.type = 'button';
  badge.className = 'mm-badge';
  badge.title = 'Open Rooms map';
  badge.textContent = 'Ground';
  el.appendChild(badge);

  // Clicking the minimap opens the room switcher / home floor
  const openRooms = (e) => {
    e.stopPropagation();
    const mapBtn = document.getElementById('map');
    if (mapBtn) mapBtn.click();
    else onSelectRoom?.('lounge');
  };
  canvas.onclick = openRooms;
  badge.onclick = openRooms;

  const ctx = canvas.getContext('2d');
  let lastDpr = 0;
  let sizePx = 156;

  function ensureSize() {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(96, Math.round(rect.width || 156));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (w !== sizePx || dpr !== lastDpr) {
      sizePx = w;
      lastDpr = dpr;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(w * dpr);
    }
  }

  /**
   * Computes a consistent world-space position on the floorplan canvas so rooms
   * sit next to each other seamlessly as you walk or look around.
   */
  function getRoomOrigin(room, floorKey) {
    if (floorKey === '-1') {
      if (room === 'gaming') return { x: -5.9, z: 0 };
      return { x: 2.8, z: 0 };
    }
    if (floorKey === '1') {
      if (room === 'bedroom') return { x: -0.6, z: -6.1 };
      if (room === 'study') return { x: 23.4, z: -6.1 };
      if (room === 'bath') return { x: 23.2, z: 5.2 };
      if (room === 'wc') return { x: 21.4, z: 14.2 };
      if (room === 'lounge') return { x: 3.3, z: 0 };
      return { x: 11.8, z: 0 }; // landing
    }
    // Ground floor ('0')
    if (room === 'museum') return { x: 0, z: -12.4 };
    if (room === 'kitchen') return { x: 12.2, z: -6.5 };
    if (room === 'garden') return { x: 0, z: 12.9 };
    if (room === 'gaming') return { x: -8.5, z: 0 };
    if (room === 'landing') return { x: 8.5, z: 0 };
    return { x: 0, z: 0 }; // lounge
  }

  function update({
    room,
    floor,
    onStairs,
    you,
    him,
    yaw = 0,
    centerX = 0,
    halfW = 5.9,
    halfD = 5.8,
  }) {
    ensureSize();
    const dpr = lastDpr || 1;
    const S = sizePx;
    const R = S * 0.5;
    const fKey = String(floor);
    const plan = FLOOR_PLANS[fKey] || FLOOR_PLANS['0'];

    badge.textContent = onStairs ? 'Stairs' : FLOOR_LABELS[fKey] || 'House';

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, S, S);

    // Compute world-space coordinates for player & companion
    const origin = getRoomOrigin(room, fKey);
    const pwx = you ? origin.x + (you.x - centerX) : origin.x;
    const pwz = you ? origin.z + you.z : origin.z;
    const hwx = him ? origin.x + (him.x - centerX) : origin.x + 0.8;
    const hwz = him ? origin.z + him.z : origin.z;

    const scale = S / 22; // crisp zoom showing current room + neighboring rooms & paths

    // Clip to crisp circle
    ctx.beginPath();
    ctx.arc(R, R, R - 4.5, 0, Math.PI * 2);
    ctx.clip();

    // Base map background (soft daylight cartographic gray-parchment)
    ctx.fillStyle = plan.bg;
    ctx.fillRect(0, 0, S, S);

    // Transform into player-centered rotating radar space (forward = up!)
    ctx.save();
    ctx.translate(R, R);
    ctx.rotate(yaw);
    ctx.scale(scale, scale);
    ctx.translate(-pwx, -pwz);

    // 1. Soft sage-green garden lawns
    ctx.fillStyle = '#8db368';
    for (const l of plan.lawns || []) {
      ctx.beginPath();
      ctx.roundRect(l.x, l.z, l.w, l.d, 0.8);
      ctx.fill();
    }

    // 2. Room architectural footprints
    for (const r of plan.rooms) {
      ctx.fillStyle = r.fill;
      ctx.strokeStyle = r.id === room ? '#8d877e' : '#bbb5ac';
      ctx.lineWidth = r.id === room ? 0.34 : 0.22;
      ctx.beginPath();
      ctx.roundRect(r.x, r.z, r.w, r.d, 0.45);
      ctx.fill();
      ctx.stroke();

      // Stairs treads
      if (r.stairs) {
        ctx.strokeStyle = '#9c958c';
        ctx.lineWidth = 0.14;
        const steps = 6;
        for (let i = 1; i < steps; i++) {
          const sx = r.x + (r.w * i) / steps;
          ctx.beginPath();
          ctx.moveTo(sx, r.z + 0.35);
          ctx.lineTo(sx, r.z + r.d - 0.35);
          ctx.stroke();
        }
      }

      // Furniture silhouettes inside each room
      for (const f of r.furniture || []) {
        ctx.fillStyle = f.c || '#9f9a92';
        if (f.round) {
          ctx.beginPath();
          ctx.arc(f.x + f.w / 2, f.z + f.d / 2, f.w / 2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.roundRect(f.x, f.z, f.w, f.d, 0.18);
          ctx.fill();
        }
      }
    }

    // 3. Crisp white architectural pathways / corridors
    ctx.strokeStyle = '#ffffff';
    ctx.lineCap = 'round';
    for (const p of plan.paths || []) {
      ctx.lineWidth = p.w;
      ctx.beginPath();
      ctx.moveTo(p.x1, p.z1);
      ctx.lineTo(p.x2, p.z2);
      ctx.stroke();
    }

    // 4. Water stream / bath accent line (matches crisp blue line accent)
    ctx.strokeStyle = '#2d96e3';
    ctx.lineWidth = 0.38;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const line of plan.water || []) {
      if (line.length < 2) continue;
      ctx.beginPath();
      ctx.moveTo(line[0].x, line[0].z);
      for (let i = 1; i < line.length; i++) {
        ctx.lineTo(line[i].x, line[i].z);
      }
      ctx.stroke();
    }

    // 5. Companion dot (Aryan) in soft rose with white outline
    ctx.fillStyle = '#f06292';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 0.28;
    ctx.beginPath();
    ctx.arc(hwx, hwz, 0.62, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 6. Subtle tiny room labels (kept upright by un-rotating)
    ctx.font = '600 1.25px DM, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#5c5852b8';
    for (const r of plan.rooms) {
      if (r.stairs) continue;
      const cx = r.x + r.w / 2;
      const cz = r.z + r.d / 2;
      ctx.save();
      ctx.translate(cx, cz);
      ctx.rotate(-yaw);
      ctx.fillText(r.label, 0, 0);
      ctx.restore();
    }

    ctx.restore();

    // Soft subtle inner vignette for depth
    const vig = ctx.createRadialGradient(R, R, R * 0.68, R, R, R - 3);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(38,34,30,0.14)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, S, S);

    ctx.restore();

    // Draw crisp circular outer bezel ring (NOT clipped)
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.beginPath();
    ctx.arc(R, R, R - 3.5, 0, Math.PI * 2);
    ctx.strokeStyle = '#6f6c68';
    ctx.lineWidth = 5.5;
    ctx.stroke();

    // Subtle North indicator tick on the rotating rim
    const na = -Math.PI / 2 + yaw;
    const nx = R + Math.cos(na) * (R - 3.5);
    const ny = R + Math.sin(na) * (R - 3.5);
    ctx.fillStyle = '#e88b3a';
    ctx.beginPath();
    ctx.arc(nx, ny, 3.2, 0, Math.PI * 2);
    ctx.fill();

    // Bold orange-gold directional player arrow chevron pinned at center!
    ctx.translate(R, R);
    ctx.shadowColor = 'rgba(0,0,0,0.28)';
    ctx.shadowBlur = 4;
    ctx.shadowOffsetY = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, -10.5);
    ctx.lineTo(7.8, 8.5);
    ctx.lineTo(0, 4.8);
    ctx.lineTo(-7.8, 8.5);
    ctx.closePath();
    ctx.fillStyle = '#ffa726';
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = '#b9690b';
    ctx.lineWidth = 1.4;
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.restore();
  }

  return { update };
}

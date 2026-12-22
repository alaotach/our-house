import { drawValley, places } from './land.js';
import { pathX } from './wisteria.js';
// Door positions and furniture bounds come from the same scene data as movement.
// The three linked rooms already share X/Z. Side rooms have local coordinates.
const names = {
  gaming: 'Arcade',
  lounge: 'Living',
  landing: 'Hall',
  museum: 'Gallery',
  study: 'Books',
  castle: 'Library',
  garden: 'Meadow',
  kitchen: 'Kitchen',
  bedroom: 'Bed',
  wc: 'WC',
  bath: 'Bath',
};
const floors = ['Basement', 'Ground', 'Upstairs'];
const TAU = 2 * Math.PI;
const inside = (x, y, radius) => x * x + y * y < radius * radius;

export function createMinimap({ onSelectRoom }) {
  const root = document.createElement('div');
  root.id = 'minimap';
  const canvas = document.createElement('canvas');
  canvas.className = 'mm-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  const badge = document.createElement('button');
  badge.type = 'button';
  badge.className = 'mm-badge';
  root.append(canvas, badge);
  root.title = 'Open rooms';
  root.onclick = () => {
    const button = document.getElementById('map');
    if (button) button.click();
    else onSelectRoom?.('lounge');
  };
  document.body.append(root);
  const ctx = canvas.getContext('2d');
  let size,
    dpr,
    previous = '';
  function resize() {
    size = canvas.clientWidth;
    dpr = Math.min(3, window.devicePixelRatio || 1);
    canvas.width = Math.round(size * dpr);
    canvas.height = canvas.width;
    previous = '';
  }
  resize();
  window.addEventListener('resize', resize);
  document.fonts?.ready.then(() => {
    previous = '';
  });
  function disc(x, y, r, fill, stroke, width = 1) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke();
    }
  }
  function box(x, z, w, h, r, fill, stroke, width = 0.14) {
    ctx.beginPath();
    ctx.roundRect(x, z, w, h, r);
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke();
    }
  }
  function roomShape(id, data, x, labels) {
    if (!data) return;
    const w = id === 'garden' ? 120 : data.w || 8;
    const h = id === 'garden' ? 120 : data.d || 8;
    const garden = id === 'garden';
    const museum = id === 'museum';
    const tile = id === 'bath' || id === 'wc';
    box(
      x - w,
      -h,
      w * 2,
      garden ? 240 : h * 2 + (museum ? 2 : 0),
      0.22,
      garden ? '#abbf9e' : tile ? '#c7d9d7' : id === 'gaming' ? '#d5cade' : '#efe4d3',
      '#60524a',
      0.26,
    );
    if (garden) {
      drawValley(ctx);
      for (const [name, u, v] of places.slice(1)) labels.push([u, v, name]);
      labels.push([7.7, 3.5, 'Wisteria']);
      for (let z = -4; z <= 10; z += 0.22) disc(x + pathX(z), z, 1.46, '#af86c7');
      for (let z = -4; z <= 10; z += 0.22) disc(x + pathX(z), z, 0.61, '#ecd5b6');
      labels.push([4.9, 14.7, 'Home'], [-3.1, 7.2, 'Horses'], [-2.98, -1.9, 'Bench']);
      for (let z = -5; z < 17; z += 0.24)
        disc(x + 1.8 * Math.sin(0.43 * z) - 0.31 * z + 0.45, z, 0.52, '#d3be94');
    }
    for (const [left, right, top, bottom] of data.blocks) {
      const margin = museum ? 0.1 : 0.24;
      const width = Math.max(0.2, right - left - 2 * margin);
      const depth = Math.max(0.2, bottom - top - 2 * margin);
      const cx = (left + right) / 2;
      const cz = (top + bottom) / 2;
      if (id === 'lounge' && Math.abs(cx - 2.95) < 0.1 && Math.abs(cz + 2.05) < 0.1) {
        disc(x + cx, cz, 1, '#be6475', '#8b3b53', 0.12);
        disc(x + cx, cz, 0.49, '#ffd8b2');
      } else {
        const color = garden
          ? width > 4
            ? '#906747'
            : '#638567'
          : tile
            ? '#76a5b5'
            : id === 'gaming'
              ? cx < 0
                ? '#8061a5'
                : '#ab8bcb'
              : '#b5a08c';
        box(x + left + margin, top + margin, width, depth, 0.13, color, '#6a584e75', 0.08);
      }
    }
    if (id === 'lounge') box(x - 1.92, -5.68, 3.84, 0.4, 0.1, '#655858');
    for (const { pos, name } of data.doors || []) {
      const vertical = Math.abs(pos.x - x) > w - 0.65;
      box(
        pos.x - (vertical ? 0.29 : 0.74),
        pos.z - (vertical ? 0.74 : 0.29),
        vertical ? 0.58 : 1.48,
        vertical ? 1.48 : 0.58,
        0.09,
        '#ffc167',
        '#83552b',
        0.1,
      );
      labels.push([pos.x, pos.z, names[name] || name]);
    }
  }

  function flight(x, span, labels) {
    const start = 5.9;
    const run = span - 2 * start;
    ctx.save();
    ctx.scale(x, 1);
    box(start - 0.3, -1.56, run + 0.6, 3.12, 0.14, '#e3d4bf');
    box(start, -1.12, run, 2.24, 0.1, x > 0 ? '#9c5055' : '#735985');
    for (let i = 0; i < 24; i++) {
      const step = start + 0.3 + i * 0.3 + (i >= 12 ? 1 : 0);
      box(step, -1.12, 0.07, 2.24, 0, '#f1d4af');
    }
    ctx.restore();
    labels.push([(x * span) / 2, 0, x > 0 ? 'Up' : 'B1']);
  }

  function update({
    room,
    floor,
    onStairs,
    you,
    him,
    apart = false,
    yaw = 0,
    layout,
    linked,
    path = [],
    span,
  }) {
    if (!size || !you || !him || !layout) return;
    const key = [
      room,
      onStairs,
      you.x,
      you.z,
      apart,
      him.x,
      him.z,
      yaw,
      path.length,
      path.at(-1)?.x,
      path.at(-1)?.z,
    ].join('/');
    if (key === previous) return;
    previous = key;
    const caption = onStairs ? 'Stairs' : floors[floor + 1];
    if (badge.textContent !== caption) {
      badge.textContent = caption;
      badge.setAttribute('aria-label', caption + ' · Open Rooms');
    }
    const R = size / 2;
    const unit = size / (room === 'castle' ? 26 : room === 'museum' ? 23 : 18.8);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);
    ctx.translate(R, R);
    ctx.save();
    disc(0, 0, R - 4, '#3b302e');
    ctx.clip();
    const cos = Math.cos(yaw),
      sin = Math.sin(yaw);
    const project = (x, z) => [
      ((x - you.x) * cos - (z - you.z) * sin) * unit,
      ((x - you.x) * sin + (z - you.z) * cos) * unit,
    ];
    const labels = [];
    ctx.save();
    ctx.rotate(yaw);
    ctx.scale(unit, unit);
    ctx.translate(-you.x, -you.z);
    if (['lounge', 'gaming', 'landing'].includes(room)) {
      roomShape('lounge', linked.lounge, 0, labels);
      roomShape('gaming', linked.gaming, -span, labels);
      roomShape('landing', linked.landing, span, labels);
      flight(-1, span, labels);
      flight(1, span, labels);
    } else roomShape(room, layout, 0, labels);
    if (path.length) {
      ctx.beginPath();
      ctx.moveTo(you.x, you.z);
      for (const p of path) ctx.lineTo(p.x, p.z);
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#98472e';
      ctx.lineWidth = 0.27;
      ctx.setLineDash([0.17, 0.55]);
      ctx.stroke();
      ctx.setLineDash([]);
      const end = path.at(-1);
      disc(end.x, end.z, 0.4, '#f49c46', '#733820', 0.14);
    }
    ctx.restore();

    const [hx, hy] = project(him.x, him.z);
    ctx.font = '600 ' + (size < 140 ? 9 : 10) + 'px DM, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const used = [];
    for (const [x, z, text] of labels) {
      let [px, py] = project(x, z);
      const width = ctx.measureText(text).width + 9;
      if (Math.hypot(px, py) > R + 8 || Math.hypot(px, py) < 21) continue;
      const factor = Math.min(1, (R - 9) / Math.hypot(Math.abs(px) + width / 2, Math.abs(py) + 8));
      px *= factor;
      py *= factor;
      if (used.some(([tx, ty, w]) => Math.abs(ty - py) < 16 && Math.abs(tx - px) < (w + width) / 2))
        continue;
      if (Math.abs(px - hx) < width / 2 + 4 && Math.abs(py - hy) < 12) continue;
      used.push([px, py, width]);
      box(px - width / 2, py - 7, width, 14, 5, '#392722ea');
      ctx.fillStyle = '#ffe6ba';
      ctx.fillText(text, px, py + 0.3);
    }
    const edge = Math.min(1, (R - 12) / Math.max(1, Math.hypot(hx, hy)));
    const near = inside(hx, hy, 12);
    if (!apart) disc(hx * edge, hy * edge, near ? 7 : 5.5, '#c34067', '#fff3df', 1.7);
    ctx.beginPath();
    ctx.moveTo(0, -12);
    ctx.lineTo(8, 9);
    ctx.lineTo(0, 5);
    ctx.lineTo(-8, 9);
    ctx.closePath();
    ctx.fillStyle = '#ff9b33';
    ctx.fill();
    ctx.strokeStyle = '#6a3619';
    ctx.lineWidth = 1.65;
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.restore();

    disc(0, 0, R - 4, null, '#271c1b', 6);
    disc(0, 0, R - 1.4, null, '#deb279', 1.2);
    disc(0, 0, R - 6.5, null, '#e4b57e', 0.9);
    const nx = sin * (R - 9),
      ny = -cos * (R - 9);
    disc(nx, ny, 8, '#3c241e', '#ffbf72', 1.3);
    ctx.fillStyle = '#ffd38c';
    ctx.font = 'bold 9px DM, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('N', nx, ny + 0.4);
  }
  return { update };
}

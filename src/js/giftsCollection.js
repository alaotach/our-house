/**
 * Interactive Birthday Gifts Collection for Our House.
 * Includes:
 * - moon: A Piece of the Moon certificate (25 December 2007)
 * - asciiPortrait: High-detail upright ASCII portrait of Kritika
 * - heartMachine: Press-and-hold heart inflator bursting into love notes
 * - snowGlobe: Shakeable Christmas snow globe with names & glowing house
 * - aquarium: Two animated clownfish swimming together (+ why clownfish)
 * - newspaper: Vintage 25 Dec 2007 Daily Chronicle announcing her birth
 * - redThread: Two draggable stars tied by an unbreakable red thread
 * - mangoFactory: Silly animated conveyor-belt tiny mango factory
 * - bouquetBuilder: Build-your-own bouquet (+ link to live 3D ASCII bouquet)
 * - treasury: Velvet jewellery box with engraved K / K&A necklace
 */

const LOVE_BURSTS = [
  'My favourite person',
  '19 years of magic',
  'I love you, kakes',
  'Always my mango',
  'Ovyo forever',
  'Best cold coffee chef',
  'Seven tiny dolls',
  '11:09 PM forever',
  'My butterfly effect',
  'So proud of you',
];

function makeGiftModal(id, title, onCleanup) {
  const old = document.getElementById('gift-modal');
  if (old) old.remove();
  const modal = document.createElement('div');
  modal.id = 'gift-modal';
  modal.className = `gm-${id}`;
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-label', title);
  modal.innerHTML = `
    <div class="gm-card">
      <header class="gm-head">
        <h2>${title}</h2>
        <button type="button" class="gm-close" aria-label="Close">Close</button>
      </header>
      <div class="gm-body"></div>
    </div>
  `;
  document.body.appendChild(modal);

  let closed = false;
  const close = () => {
    if (closed) return;
    closed = true;
    window.removeEventListener('keydown', onKey);
    onCleanup?.();
    modal.remove();
  };
  const onKey = (e) => {
    if (e.key === 'Escape') close();
  };
  window.addEventListener('keydown', onKey);
  modal.querySelector('.gm-close').onclick = close;
  modal.addEventListener('pointerdown', (e) => {
    if (e.target === modal) close();
  });
  return { modal, body: modal.querySelector('.gm-body'), close };
}

export function openGiftExperience(id, { onOpenAsciiBouquet } = {}) {
  if (id === 'moon') {
    const { body } = makeGiftModal('moon', 'A Piece of the Moon');
    body.innerHTML = `
      <div class="gm-cert">
        <div class="gm-cert-kicker">OFFICIAL LUNAR CERTIFICATE</div>
        <img src="./images/gifts/moon-2007-12-25.png" alt="Moon on 25 December 2007" class="gm-moon-img" />
        <h3>25 December 2007</h3>
        <p class="gm-moon-phase">Waning Gibbous · 97% Illuminated</p>
        <p class="gm-cert-copy">This certifies that the moon shining above the earth on the exact night <strong>Kritika</strong> was born belongs forever to her — a quiet reminder that even the sky looked a little brighter the day you arrived.</p>
        <div class="gm-cert-sign"><span>Registered for: <b>Kritika</b></span><span>Given by: <b>Aryan</b></span></div>
      </div>
    `;
    return;
  }

  if (id === 'asciiPortrait') {
    const { body } = makeGiftModal('ascii', 'An ASCII Portrait of You');
    body.innerHTML = `
      <div class="gm-toolbar">
        <button type="button" class="gm-pill active" data-mode="color">Color ASCII</button>
        <button type="button" class="gm-pill" data-mode="mono">Rose-Gold</button>
      </div>
      <pre class="gm-ascii-box" id="gm-ascii-pre">Rendering portrait…</pre>
      <p class="gm-note">Every single character on this screen was mapped straight from your photo — because even in plain text, you’re still breathtaking.</p>
    `;
    const pre = body.querySelector('#gm-ascii-pre');
    let data = null;
    function render(mode) {
      if (!data) return;
      pre.replaceChildren();
      for (let r = 0; r < data.rows; r++) {
        const line = data.lines[r];
        const crow = data.colors[r];
        const rowEl = document.createElement('div');
        rowEl.className = 'gm-ascii-row';
        if (mode === 'mono') {
          rowEl.style.color = '#f5bdd2';
          rowEl.textContent = line;
        } else {
          for (let c = 0; c < line.length; c++) {
            const sp = document.createElement('span');
            sp.textContent = line[c];
            sp.style.color = crow[c];
            rowEl.appendChild(sp);
          }
        }
        pre.appendChild(rowEl);
      }
    }
    fetch('./data/kritika-ascii.json')
      .then((r) => r.json())
      .then((j) => {
        data = j;
        render('color');
      })
      .catch(() => {
        pre.textContent = 'Could not load portrait.';
      });
    body.querySelectorAll('.gm-pill').forEach((btn) => {
      btn.onclick = () => {
        body.querySelectorAll('.gm-pill').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        render(btn.dataset.mode);
      };
    });
    return;
  }

  if (id === 'heartMachine') {
    let raf = 0,
      holding = false,
      scale = 1,
      bursts = 0;
    const { body } = makeGiftModal('heart', 'The Heart Machine', () => cancelAnimationFrame(raf));
    body.innerHTML = `
      <div class="gm-heart-stage" id="gm-heart-stage">
        <div class="gm-heart-obj" id="gm-heart-obj"></div>
        <div class="gm-heart-notes" id="gm-heart-notes"></div>
      </div>
      <button type="button" class="gm-action-btn" id="gm-pump">Press &amp; hold to inflate</button>
      <small class="gm-sub">Hearts burst: <b id="gm-burst-count">0</b></small>
    `;
    const heart = body.querySelector('#gm-heart-obj');
    const notes = body.querySelector('#gm-heart-notes');
    const pump = body.querySelector('#gm-pump');
    const count = body.querySelector('#gm-burst-count');

    const popBurst = () => {
      bursts++;
      count.textContent = String(bursts);
      scale = 0.85;
      for (let i = 0; i < 6; i++) {
        const el = document.createElement('span');
        el.className = 'gm-burst-note';
        el.textContent = LOVE_BURSTS[(bursts * 3 + i) % LOVE_BURSTS.length];
        el.style.left = `${18 + Math.random() * 64}%`;
        el.style.top = `${30 + Math.random() * 35}%`;
        notes.appendChild(el);
        setTimeout(() => el.remove(), 2200);
      }
    };
    const tick = () => {
      if (holding) {
        scale += 0.022;
        if (scale >= 2.1) popBurst();
      } else {
        scale += (1 - scale) * 0.08;
      }
      heart.style.transform = `scale(${scale.toFixed(3)}) rotate(-45deg)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    pump.onpointerdown = () => (holding = true);
    window.addEventListener('pointerup', () => (holding = false));
    pump.onpointerleave = () => (holding = false);
    return;
  }

  if (id === 'snowGlobe') {
    let raf = 0;
    const { body } = makeGiftModal('globe', 'A Snow Globe', () => cancelAnimationFrame(raf));
    body.innerHTML = `
      <div class="gm-globe-wrap">
        <canvas id="gm-globe-canvas" width="320" height="320"></canvas>
        <div class="gm-globe-base">Aryan &amp; Kritika · 25 Dec</div>
      </div>
      <button type="button" class="gm-action-btn" id="gm-shake">Shake the snow globe</button>
    `;
    const canvas = body.querySelector('#gm-globe-canvas');
    const ctx = canvas.getContext('2d');
    const flakes = Array.from({ length: 85 }, () => ({
      x: 40 + Math.random() * 240,
      y: 40 + Math.random() * 240,
      r: 1.3 + Math.random() * 2.4,
      vy: 0.4 + Math.random() * 0.9,
      vx: (Math.random() - 0.5) * 0.4,
    }));
    let swirl = 0.6;
    body.querySelector('#gm-shake').onclick = () => {
      swirl = 4.2;
      flakes.forEach((f) => {
        f.vx = (Math.random() - 0.5) * 4;
        f.vy = -1.5 - Math.random() * 2;
      });
    };
    const draw = () => {
      swirl += (0.4 - swirl) * 0.02;
      ctx.clearRect(0, 0, 320, 320);
      ctx.save();
      ctx.beginPath();
      ctx.arc(160, 160, 136, 0, Math.PI * 2);
      ctx.clip();
      const sky = ctx.createLinearGradient(0, 20, 0, 290);
      sky.addColorStop(0, '#131d36');
      sky.addColorStop(0.7, '#273c63');
      sky.addColorStop(1, '#dce8f5');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, 320, 320);
      // Snowy ground mound
      ctx.fillStyle = '#eef5fb';
      ctx.beginPath();
      ctx.ellipse(160, 272, 145, 58, 0, 0, Math.PI * 2);
      ctx.fill();
      // Little cozy house
      ctx.fillStyle = '#5c3a31';
      ctx.fillRect(126, 178, 68, 48);
      ctx.fillStyle = '#a83c52';
      ctx.beginPath();
      ctx.moveTo(116, 180);
      ctx.lineTo(160, 142);
      ctx.lineTo(204, 180);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ffda7a';
      ctx.fillRect(140, 194, 14, 14);
      ctx.fillRect(166, 194, 14, 14);
      // Pine tree
      ctx.fillStyle = '#1f5c43';
      ctx.beginPath();
      ctx.moveTo(96, 224);
      ctx.lineTo(108, 176);
      ctx.lineTo(120, 224);
      ctx.closePath();
      ctx.fill();
      // Falling swirling snow
      ctx.fillStyle = '#ffffff';
      for (const f of flakes) {
        f.x += f.vx;
        f.y += f.vy;
        f.vy += 0.04;
        f.vy = Math.min(f.vy, 1.35 + swirl * 0.25);
        f.vx *= 0.985;
        if (f.y > 290) {
          f.y = 32;
          f.x = 40 + Math.random() * 240;
          f.vy = 0.5 + Math.random() * 0.8;
        }
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      ctx.strokeStyle = 'rgba(255,255,255,0.6)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(160, 160, 136, 0, Math.PI * 2);
      ctx.stroke();
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return;
  }

  if (id === 'aquarium') {
    let raf = 0;
    const { body } = makeGiftModal('aqua', 'A Tiny Aquarium', () => cancelAnimationFrame(raf));
    body.innerHTML = `
      <canvas id="gm-aqua-canvas" width="460" height="240" class="gm-canvas"></canvas>
      <p class="gm-note"><strong>Why clownfish?</strong> Because clownfish are hopelessly loyal little partners — they choose one home together, stay side by side through every tide, and never stop coming back to each other. Just like us. ♡</p>
    `;
    const canvas = body.querySelector('#gm-aqua-canvas');
    const ctx = canvas.getContext('2d');
    let t = 0;
    const bubbles = Array.from({ length: 18 }, (_, i) => ({ x: 40 + (i * 23) % 390, y: (i * 37) % 240, r: 2 + (i % 3) * 1.5 }));
    const drawFish = (x, y, dir, scale) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(dir * scale, scale);
      ctx.fillStyle = '#ff7d2e';
      ctx.beginPath();
      ctx.ellipse(0, 0, 22, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      // Tail
      ctx.beginPath();
      ctx.moveTo(-18, 0);
      ctx.lineTo(-32, -10);
      ctx.lineTo(-32, 10);
      ctx.closePath();
      ctx.fill();
      // White clownfish stripes
      ctx.fillStyle = '#fffaf4';
      ctx.fillRect(-6, -12, 6, 24);
      ctx.fillRect(7, -10, 4, 20);
      ctx.fillStyle = '#191418';
      ctx.beginPath();
      ctx.arc(14, -3, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };
    const draw = () => {
      t += 0.025;
      const g = ctx.createLinearGradient(0, 0, 0, 240);
      g.addColorStop(0, '#135f8c');
      g.addColorStop(1, '#082742');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 460, 240);
      // Sand floor
      ctx.fillStyle = '#c8ae82';
      ctx.fillRect(0, 214, 460, 26);
      // Swaying anemone
      for (let i = 0; i < 9; i++) {
        ctx.strokeStyle = i % 2 ? '#e38ca6' : '#c971a4';
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(60 + i * 8, 216);
        ctx.quadraticCurveTo(60 + i * 8 + Math.sin(t * 2 + i) * 12, 182, 56 + i * 9 + Math.sin(t * 2 + i) * 16, 158);
        ctx.stroke();
      }
      // Bubbles
      ctx.strokeStyle = 'rgba(210,245,255,0.6)';
      ctx.lineWidth = 1.2;
      for (const b of bubbles) {
        b.y -= 0.7;
        if (b.y < 8) b.y = 220;
        ctx.beginPath();
        ctx.arc(b.x + Math.sin(t * 2 + b.r) * 3, b.y, b.r, 0, Math.PI * 2);
        ctx.stroke();
      }
      const x1 = 230 + Math.sin(t * 0.9) * 115;
      const y1 = 104 + Math.cos(t * 1.4) * 28;
      const x2 = x1 - Math.cos(t * 0.9) * 48;
      const y2 = y1 + 18 + Math.sin(t * 1.6) * 14;
      drawFish(x1, y1, Math.cos(t * 0.9) >= 0 ? 1 : -1, 1.0);
      drawFish(x2, y2, Math.cos(t * 0.9) >= 0 ? 1 : -1, 0.86);
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return;
  }

  if (id === 'newspaper') {
    const { body } = makeGiftModal('news', 'The 2007 Daily Chronicle');
    body.innerHTML = `
      <article class="gm-paper">
        <div class="gm-paper-top">EST. 2007 &nbsp;·&nbsp; TUESDAY, 25 DECEMBER 2007 &nbsp;·&nbsp; SPECIAL EDITION</div>
        <h3 class="gm-paper-mast">The Daily Miracle</h3>
        <div class="gm-paper-rule"></div>
        <h4>EXTRA! A LITTLE GODDESS HAS ARRIVED</h4>
        <p class="gm-paper-lead">Sources across the universe confirm the arrival of <b>Kritika</b> on Christmas Day, bringing an unexplained rise in warmth, laughter, brown-eyed magic, and future 14-hour phone calls.</p>
        <div class="gm-paper-cols">
          <p><b>Weather Forecast:</b> Mostly starry with a 100% chance of a certain boy spending the rest of his life falling in love with her.</p>
          <p><b>Arts &amp; Culture:</b> Experts already predict an obsession with seven talented men, thick romance novels, Maggi, and the word “ovyo”.</p>
        </div>
        <div class="gm-paper-foot">Archived with love · 19th Birthday Edition</div>
      </article>
    `;
    return;
  }

  if (id === 'redThread') {
    let raf = 0;
    const { body } = makeGiftModal('thread', 'The Red Thread of Fate', () => cancelAnimationFrame(raf));
    body.innerHTML = `
      <canvas id="gm-thread-canvas" width="460" height="260" class="gm-canvas"></canvas>
      <p class="gm-note">Drag the two stars as far apart as you want — the red thread stretches, glows, and <strong>never breaks</strong>.</p>
    `;
    const canvas = body.querySelector('#gm-thread-canvas');
    const ctx = canvas.getContext('2d');
    const s1 = { x: 115, y: 130 },
      s2 = { x: 345, y: 130 };
    let drag = null;
    const getPos = (e) => {
      const r = canvas.getBoundingClientRect();
      return { x: ((e.clientX - r.left) / r.width) * 460, y: ((e.clientY - r.top) / r.height) * 260 };
    };
    canvas.onpointerdown = (e) => {
      const p = getPos(e);
      if (Math.hypot(p.x - s1.x, p.y - s1.y) < 32) drag = s1;
      else if (Math.hypot(p.x - s2.x, p.y - s2.y) < 32) drag = s2;
    };
    canvas.onpointermove = (e) => {
      if (!drag) return;
      const p = getPos(e);
      drag.x = Math.max(24, Math.min(436, p.x));
      drag.y = Math.max(24, Math.min(236, p.y));
    };
    window.addEventListener('pointerup', () => (drag = null));
    const draw = () => {
      ctx.fillStyle = '#09060c';
      ctx.fillRect(0, 0, 460, 260);
      const dist = Math.hypot(s2.x - s1.x, s2.y - s1.y);
      const sag = Math.max(6, 54 - dist * 0.12);
      ctx.shadowColor = '#ff4d6d';
      ctx.shadowBlur = 12;
      ctx.strokeStyle = '#ff4d6d';
      ctx.lineWidth = Math.max(1.8, 3.6 - dist / 240);
      ctx.beginPath();
      ctx.moveTo(s1.x, s1.y);
      ctx.quadraticCurveTo((s1.x + s2.x) / 2, (s1.y + s2.y) / 2 + sag, s2.x, s2.y);
      ctx.stroke();
      for (const [s, col, lbl] of [
        [s1, '#f4cb7e', 'A'],
        [s2, '#d5a8ff', 'K'],
      ]) {
        ctx.shadowColor = col;
        ctx.shadowBlur = 18;
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#180f14';
        ctx.font = 'bold 12px Georgia';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(lbl, s.x, s.y);
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return;
  }

  if (id === 'mangoFactory') {
    let raf = 0,
      speed = 1.6,
      count = 0;
    const { body } = makeGiftModal('mango', 'The Mango Factory', () => cancelAnimationFrame(raf));
    body.innerHTML = `
      <canvas id="gm-mango-canvas" width="460" height="220" class="gm-canvas"></canvas>
      <div class="gm-toolbar">
        <button type="button" class="gm-pill" id="gm-turbo">Turbo Speed</button>
        <span class="gm-count">Tiny mangoes made: <b id="gm-mango-n">0</b></span>
      </div>
      <p class="gm-note">Working overtime 24/7 producing certified-sweet tiny mangoes exclusively for <strong>my mango</strong>.</p>
    `;
    const canvas = body.querySelector('#gm-mango-canvas');
    const ctx = canvas.getContext('2d');
    const nEl = body.querySelector('#gm-mango-n');
    const mangoes = Array.from({ length: 6 }, (_, i) => ({ x: i * 82 - 40 }));
    body.querySelector('#gm-turbo').onclick = (e) => {
      speed = speed > 2 ? 1.6 : 4.2;
      e.target.classList.toggle('active', speed > 2);
    };
    const draw = () => {
      ctx.fillStyle = '#1a151c';
      ctx.fillRect(0, 0, 460, 220);
      // Conveyor belt
      ctx.fillStyle = '#3a343f';
      ctx.fillRect(0, 152, 460, 26);
      // Factory stamp press
      ctx.fillStyle = '#7e5578';
      ctx.fillRect(192, 16, 76, 62);
      ctx.fillStyle = '#f4c76b';
      ctx.font = 'bold 11px DM, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('MANGO CO.', 230, 50);
      for (const m of mangoes) {
        m.x += speed;
        if (m.x > 490) {
          m.x = -30;
          count++;
          nEl.textContent = String(count);
        }
        ctx.save();
        ctx.translate(m.x, 134);
        ctx.rotate(-0.3);
        const mg = ctx.createRadialGradient(-4, -5, 2, 0, 0, 20);
        mg.addColorStop(0, '#ffe375');
        mg.addColorStop(0.65, '#f59c2f');
        mg.addColorStop(1, '#d45a2a');
        ctx.fillStyle = mg;
        ctx.beginPath();
        ctx.ellipse(0, 0, 18, 13, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#4e9e4a';
        ctx.beginPath();
        ctx.ellipse(12, -11, 7, 3.5, -0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return;
  }

  if (id === 'bouquetBuilder') {
    const { body, close } = makeGiftModal('bbuild', 'Build Your Own Bouquet');
    body.innerHTML = `
      <div class="gm-bb-preview" id="gm-bb-preview">
        <div class="gm-bb-flowers" id="gm-bb-flowers"></div>
        <div class="gm-bb-wrap" id="gm-bb-wrap"></div>
        <div class="gm-bb-ribbon" id="gm-bb-ribbon"></div>
      </div>
      <div class="gm-bb-opts">
        <label>Flowers
          <select id="gm-bb-f">
            <option value="#f598b8">Pink Lilies &amp; Roses</option>
            <option value="#b898f2">Lavender Wisteria</option>
            <option value="#ffda75">Warm Sunflowers</option>
            <option value="#fff2e8">Cream Peonies</option>
          </select>
        </label>
        <label>Wrapping paper
          <select id="gm-bb-w">
            <option value="#f0b6c8">Blush Paper</option>
            <option value="#e6d3b8">Kraft Linen</option>
            <option value="#cbb8eb">Soft Violet</option>
            <option value="#281d24">Midnight Velvet</option>
          </select>
        </label>
        <label>Ribbon
          <select id="gm-bb-r">
            <option value="#f5cb78">Satin Gold</option>
            <option value="#d94e72">Rose Silk</option>
            <option value="#ffffff">Pearl White</option>
          </select>
        </label>
      </div>
      <button type="button" class="gm-action-btn" id="gm-open-ascii">Open Living 3D ASCII Bouquet</button>
    `;
    const fl = body.querySelector('#gm-bb-flowers');
    const wr = body.querySelector('#gm-bb-wrap');
    const rb = body.querySelector('#gm-bb-ribbon');
    const fSel = body.querySelector('#gm-bb-f');
    const wSel = body.querySelector('#gm-bb-w');
    const rSel = body.querySelector('#gm-bb-r');
    const update = () => {
      fl.innerHTML = Array.from({ length: 7 }, (_, i) => `<i style="background:${fSel.value};transform:rotate(${(i - 3) * 14}deg)"></i>`).join('');
      wr.style.borderTopColor = wSel.value;
      rb.style.background = rSel.value;
    };
    fSel.onchange = wSel.onchange = rSel.onchange = update;
    update();
    body.querySelector('#gm-open-ascii').onclick = () => {
      close();
      onOpenAsciiBouquet?.();
    };
    return;
  }

  if (id === 'treasury') {
    const { body } = makeGiftModal('treasury', 'The Royal Treasury');
    body.innerHTML = `
      <div class="gm-box-wrap" id="gm-box">
        <div class="gm-box-lid"></div>
        <div class="gm-box-inside">
          <div class="gm-chain"></div>
          <div class="gm-pendant" id="gm-pendant">K</div>
        </div>
      </div>
      <div class="gm-toolbar">
        <button type="button" class="gm-pill active" data-eng="K">Engrave: K</button>
        <button type="button" class="gm-pill" data-eng="K &amp; A">Engrave: K &amp; A</button>
      </div>
      <button type="button" class="gm-action-btn" id="gm-box-toggle">Open jewellery box</button>
    `;
    const box = body.querySelector('#gm-box');
    const pend = body.querySelector('#gm-pendant');
    const btn = body.querySelector('#gm-box-toggle');
    btn.onclick = () => {
      const open = box.classList.toggle('open');
      btn.textContent = open ? 'Close jewellery box' : 'Open jewellery box';
    };
    body.querySelectorAll('.gm-pill').forEach((p) => {
      p.onclick = () => {
        body.querySelectorAll('.gm-pill').forEach((b) => b.classList.remove('active'));
        p.classList.add('active');
        pend.innerHTML = p.dataset.eng;
      };
    });
  }
}

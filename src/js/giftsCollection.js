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
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const GLYPHS = '@#%&*+=-:.<>/\\♥';
    const MONO = '#f5bdd2';
    let mode = 'color';
    let previousMode = 'color';
    let start = null; // set once the portrait has loaded

    function setup(data) {
      // Read the font and line height your CSS already gives a row, so proportions match.
      const probe = document.createElement('div');
      probe.className = 'gm-ascii-row';
      probe.textContent = 'M';
      pre.replaceChildren(probe);
      const css = getComputedStyle(probe);
      const family = css.fontFamily || 'monospace';
      const ratio = parseFloat(css.lineHeight) / parseFloat(css.fontSize) || 1.1;

      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      ctx.font = `100px ${family}`;
      const advance = ctx.measureText('M').width / 100;
      const cols = Math.max(...data.lines.slice(0, data.rows).map((l) => l.length));

      const box = getComputedStyle(pre);
      const inner = pre.clientWidth - parseFloat(box.paddingLeft) - parseFloat(box.paddingRight);
      const size = Math.min(
        (inner > 0 ? inner : 320) / (cols * advance),
        (window.innerHeight * 0.6) / (data.rows * ratio)
      );
      const cw = size * advance;
      const lh = size * ratio;
      const W = cols * cw;
      const H = data.rows * lh;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.ceil(W * dpr);
      canvas.height = Math.ceil(H * dpr);
      canvas.style.cssText = `display:block;margin:0 auto;width:${W}px;height:${H}px;cursor:pointer;touch-action:pan-y`;
      canvas.setAttribute('role', 'img');
      canvas.setAttribute('aria-label', 'Animated ASCII portrait. Tap to replay.');
      pre.replaceChildren(canvas);

      const dots = [];
      for (let r = 0; r < data.rows; r++) {
        const line = data.lines[r];
        for (let c = 0; c < line.length; c++) {
          if (line[c] === ' ') continue;
          dots.push({ ch: line[c], color: data.colors[r][c], hx: c * cw, hy: r * lh, x: 0, y: 0, vx: 0, vy: 0, wake: 0, swap: 0 });
        }
      }

      let pointer = null;
      let down = null;
      let seen = false;

      const scatter = () => {
        const now = performance.now();
        dots.forEach((d) => {
          d.x = d.hx + (Math.random() - 0.5) * W * 0.6;
          d.y = -Math.random() * H * 0.7 - lh;
          d.vx = d.vy = 0;
          d.wake = now + (d.hy / H) * 900 + Math.random() * 500; // top rows land first
        });
      };

      const draw = (now) => {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, W, H);
        ctx.font = `${size}px ${family}`;
        ctx.textBaseline = 'top';
        const band = ((now % 4200) / 4200) * (W + H) * 1.8; // diagonal shine

        for (const d of dots) {
          let flying = false;
          if (!reduced) {
            if (now < d.wake) continue;
            d.vx = (d.vx + (d.hx - d.x) * 0.022) * 0.84;
            d.vy = (d.vy + (d.hy - d.y) * 0.022) * 0.84;
            if (pointer) {
              const dx = d.x - pointer.x, dy = d.y - pointer.y;
              const dist = Math.hypot(dx, dy) || 1;
              const reach = W * 0.13;
              if (dist < reach) {
                const force = (1 - dist / reach) * 3.2;
                d.vx += (dx / dist) * force;
                d.vy += (dy / dist) * force;
              }
            }
            d.x += d.vx;
            d.y += d.vy;
            flying = Math.abs(d.x - d.hx) + Math.abs(d.y - d.hy) > size * 2;
          } else {
            d.x = d.hx;
            d.y = d.hy;
          }

          const shown = now < d.swap ? previousMode : mode;
          const wave = reduced ? 0 : Math.sin(now / 700 + d.hx / 38 + d.hy / 55) * size * 0.12;
          const glyph = flying ? GLYPHS[(Math.random() * GLYPHS.length) | 0] : d.ch;
          ctx.fillStyle = shown === 'mono' ? MONO : d.color;
          ctx.fillText(glyph, d.x, d.y + wave);

          const shine = reduced ? 0 : 1 - Math.abs(d.hx + d.hy - band) / (size * 7);
          if (shine > 0) {
            ctx.globalAlpha = shine * 0.7;
            ctx.fillStyle = '#fff';
            ctx.fillText(glyph, d.x, d.y + wave);
            ctx.globalAlpha = 1;
          }
        }
      };

      const loop = (now) => {
        if (canvas.isConnected) seen = true;
        else if (seen) return; // modal closed
        draw(now);
        requestAnimationFrame(loop);
      };

      const at = (e) => {
        const b = canvas.getBoundingClientRect();
        return { x: ((e.clientX - b.left) / b.width) * W, y: ((e.clientY - b.top) / b.height) * H };
      };
      canvas.onpointerdown = (e) => { down = at(e); pointer = down; };
      canvas.onpointermove = (e) => { pointer = at(e); };
      canvas.onpointerup = (e) => {
        const p = at(e);
        if (down && Math.hypot(p.x - down.x, p.y - down.y) < 6) scatter();
        down = null;
        if (e.pointerType !== 'mouse') pointer = null;
      };
      canvas.onpointerleave = canvas.onpointercancel = () => { pointer = down = null; };

      // Called by the color / mono pills: the change ripples across left to right.
      start = () => {
        const now = performance.now();
        if (reduced) { draw(now); return; }
        dots.forEach((d) => {
          d.swap = now + (d.hx / W) * 700;
          d.vy -= Math.random() * 2.5;
        });
      };

      scatter();
      if (reduced) draw(0);
      else requestAnimationFrame(loop);
    }

    fetch('./data/kritika-ascii.json')
      .then((r) => r.json())
      .then(setup)
      .catch(() => {
        pre.textContent = 'Could not load portrait.';
      });

    body.querySelectorAll('.gm-pill').forEach((btn) => {
      btn.onclick = () => {
        body.querySelectorAll('.gm-pill').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        if (btn.dataset.mode === mode) return;
        previousMode = mode;
        mode = btn.dataset.mode;
        start?.();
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
    let vid = null;
    const { body } = makeGiftModal('news', 'The 2007 Daily Chronicle', () => {
      if (vid) {
        vid.pause();
        vid.removeAttribute('src');
        vid.load();
      }
    });

    const VIDEO = './video/newspaper-portrait.mp4';

    if (!document.getElementById('wp-style')) {
      document.head.insertAdjacentHTML('beforeend', `
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700&family=IM+Fell+English:ital@0;1&family=IM+Fell+English+SC&family=UnifrakturMaguntia&display=swap">
<style id="wp-style">
.wp{container-type:inline-size;position:relative;text-align:center;color:#2b1d0e;
  font-family:'IM Fell English',Georgia,serif;line-height:1.45;padding:22px 20px 16px;
  background:
    radial-gradient(circle at 12% 18%,rgba(120,75,25,.20),transparent 22%),
    radial-gradient(circle at 88% 72%,rgba(120,75,25,.16),transparent 26%),
    radial-gradient(circle at 70% 8%,rgba(255,250,225,.6),transparent 30%),
    repeating-linear-gradient(0deg,rgba(90,60,20,.035) 0 1px,transparent 1px 3px),
    #ead9ac;
  box-shadow:inset 0 0 60px rgba(100,60,15,.55),inset 0 0 12px rgba(70,40,10,.5),0 10px 30px rgba(0,0,0,.35);}
.wp::before{content:'';position:absolute;inset:9px;border:3px double #4a3216;pointer-events:none}
.wp *{box-sizing:border-box}
.wp h3,.wp h4,.wp p{margin:0;padding:0;color:inherit;letter-spacing:normal;text-transform:none}
.wp-top,.wp-foot{font-family:'IM Fell English SC',serif;font-size:12px;letter-spacing:.08em}
.wp-top{display:flex;justify-content:space-between;flex-wrap:wrap;gap:4px;padding:0 4px 6px}
.wp h3.wp-mast{font-family:'UnifrakturMaguntia',serif;font-weight:400;font-size:clamp(34px,12cqw,70px);
  line-height:1.05;text-shadow:1px 1px 0 rgba(255,245,210,.8)}
.wp-motto{font-style:italic;font-size:13px;margin-bottom:8px!important}
.wp-bar{border-block:3px double #2b1d0e;padding:3px;font-family:'IM Fell English SC',serif;font-size:12px}
.wp h4.wp-head{font-family:'Cinzel Decorative',serif;font-weight:700;font-size:clamp(20px,6.4cqw,36px);
  line-height:1.15;margin:14px 0 10px;text-wrap:balance}
.wp-frame{margin:0 auto 12px;max-width:340px;padding:7px;border:2px solid #2b1d0e;
  outline:1px solid #2b1d0e;outline-offset:3px;background:#d9c48e}
.wp-photo{position:relative;aspect-ratio:4/3;overflow:hidden;display:grid;place-items:center;
  background:radial-gradient(circle at 50% 40%,#8a744c,#241a0d 80%)}
.wp-photo video,.wp-photo img{width:100%;height:100%;object-fit:cover;filter:sepia(.78) contrast(1.08) brightness(.96)}
.wp-photo img{animation:wp-move 7s ease-in-out infinite alternate}
.wp-moon{font-size:74px;color:#f3e3b0;text-shadow:0 0 24px #f3e3b0;animation:wp-float 4s ease-in-out infinite alternate}
.wp-star{position:absolute;color:#fff3c4;animation:wp-twinkle 2.2s ease-in-out infinite;pointer-events:none}
.wp-frame figcaption{font-style:italic;font-size:12px;padding-top:6px}
.wp p.wp-lead{font-size:17px;text-align:justify;hyphens:auto;padding:0 4px}
.wp p.wp-lead::first-letter{float:left;font-family:'UnifrakturMaguntia',serif;font-size:3.4em;line-height:.85;padding:4px 6px 0 0}
.wp-orn{margin:10px 0;letter-spacing:.5em;font-size:13px}
.wp-cols{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid #2b1d0e;border-bottom:1px solid #2b1d0e}
.wp-cols section{padding:10px 12px}
.wp-cols section+section{border-left:1px solid #2b1d0e}
.wp-cols b{display:block;font-family:'IM Fell English SC',serif;font-size:16px;font-weight:400;margin-bottom:4px;border-bottom:1px dotted #2b1d0e}
.wp-cols p{font-size:14.5px}
.wp-notice{margin:12px auto;padding:8px 12px;border:2px dashed #5a3b18;font-family:'IM Fell English SC',serif;font-size:14px}
.wp-seal{width:58px;height:58px;margin:0 auto 6px;border-radius:47% 53% 50% 50%;display:grid;place-items:center;
  background:radial-gradient(circle at 35% 30%,#b23a2e,#6b120e);color:#f3d9a0;
  font-family:'Cinzel Decorative',serif;font-size:24px;transform:rotate(-8deg);
  box-shadow:0 3px 6px rgba(50,10,0,.45),inset 0 0 0 5px rgba(60,0,0,.25)}
@container (max-width:420px){
  .wp-cols{grid-template-columns:1fr}
  .wp-cols section+section{border-left:0;border-top:1px solid #2b1d0e}
}
@keyframes wp-move{from{transform:scale(1)}to{transform:scale(1.12) translate(2%,-2%)}}
@keyframes wp-float{to{transform:translateY(-8px)}}
@keyframes wp-twinkle{50%{opacity:.15;transform:scale(.6)}}
@media (prefers-reduced-motion:reduce){.wp *{animation:none!important}}
</style>`);
    }

    const stars = [[12,18,0],[24,68,.7],[78,22,1.1],[86,60,.3],[66,80,1.5],[38,12,1.8],[55,70,.9]]
      .map(([x, y, d]) => `<span class="wp-star" style="left:${x}%;top:${y}%;animation-delay:${d}s">✦</span>`)
      .join('');

    body.innerHTML = `
      <article class="wp">
        <div class="wp-top"><span>Est. 2007</span><span>Tuesday, 25 December 2007</span><span>Price: One Hug</span></div>
        <h3 class="wp-mast">The Daily Miracle</h3>
        <p class="wp-motto">All the magic that's fit to print</p>
        <div class="wp-bar">✦ Special Christmas Edition ✦ Delivered by Owl ✦</div>
        <h4 class="wp-head">EXTRA! A Little Goddess Has Arrived</h4>
        <figure class="wp-frame">
          <div class="wp-photo">
            <video src="${VIDEO}" autoplay muted playsinline aria-label="Moving newspaper portrait of Kritika"></video>
            <span aria-hidden="true">${stars}</span>
          </div>
          <figcaption>The little goddess herself — caught stepping out of the frame.</figcaption>
        </figure>
        <p class="wp-lead">Sources across the universe confirm the arrival of <b>Kritika</b> on Christmas Day, bringing an unexplained rise in warmth, laughter, brown-eyed magic, and future 14-hour phone calls.</p>
        <div class="wp-orn" aria-hidden="true">❦ ✧ ❦</div>
        <div class="wp-cols">
          <section><b>Weather Forecast</b><p>Mostly starry with a 100% chance of a certain boy spending the rest of his life falling in love with her.</p></section>
          <section><b>Arts &amp; Culture</b><p>Experts already predict an obsession with seven talented men, thick romance novels, Maggi, and the word “ovyo”.</p></section>
        </div>
        <div class="wp-notice">Notice: One extraordinary girl. No returns, no replacements.</div>
        <div class="wp-seal" aria-hidden="true">K</div>
        <div class="wp-foot">Archived with love · 19th Birthday Edition</div>
      </article>
    `;
    vid = body.querySelector('video');
    vid?.play().catch(() => {});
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

    const FLOWERS = {
      rose:     { name: 'Rose',      color: '#e4597f' },
      lily:     { name: 'Lily',      color: '#f7a8c4' },
      wisteria: { name: 'Wisteria',  color: '#b898f2' },
      sun:      { name: 'Sunflower', color: '#ffc94a' },
      peony:    { name: 'Peony',     color: '#ffe6d8' },
    };
    const WRAPS = { Blush: '#f0b6c8', Kraft: '#d9bf98', Violet: '#bda9e6', Midnight: '#4a3449' };
    const RIBBONS = { Gold: '#f5cb78', Rose: '#d94e72', Pearl: '#fdf8f4' };
    const MAX = 15;
    const TAU = Math.PI * 2;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const make = (type) => ({ type, born: performance.now() });

    let stems = ['rose', 'lily', 'peony', 'rose', 'wisteria', 'lily', 'sun'].map((t, i) => ({ type: t, born: performance.now() + i * 130 }));
    let wrap = 'Blush';
    let ribbon = 'Gold';

    if (!document.getElementById('bq-style')) {
      const style = document.createElement('style');
      style.id = 'bq-style';
      style.textContent = `
        .bq{display:flex;flex-direction:column;gap:14px}
        .bq-stage{position:relative;overflow:hidden;border-radius:140px 140px 18px 18px;
          background:radial-gradient(circle at 50% 35%,#5a3650,#24151f 75%)}
        .bq-stage canvas{display:block;width:100%;height:min(50vh,400px);cursor:grab;touch-action:pan-y}
        .bq-stage canvas:active{cursor:grabbing}
        .bq-tag{position:absolute;right:12px;bottom:14px;max-width:42%;padding:6px 10px;
          background:#fff8ef;color:#4a2b3a;border-radius:3px 12px 12px 3px;transform:rotate(-5deg);
          font:italic 13px Georgia,serif;overflow-wrap:anywhere}
        .bq-tag:empty{display:none}
        .bq-petal{position:absolute;width:9px;height:13px;border-radius:80% 0 80% 0;pointer-events:none}
        .bq-row{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center}
        .bq button.bq-chip,.bq button.bq-link{font:inherit;font-size:13px;color:inherit;cursor:pointer;
          background:transparent;border:1px solid rgba(217,78,114,.35);border-radius:999px;padding:6px 11px}
        .bq button.bq-chip:hover{border-color:#d94e72;transform:translateY(-1px)}
        .bq button:disabled{opacity:.4;cursor:default}
        .bq-dot{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:6px}
        .bq button.bq-sw{width:28px;height:28px;border-radius:50%;cursor:pointer;padding:0;
          border:2px solid rgba(128,128,128,.35)}
        .bq button.bq-sw[aria-pressed="true"]{outline:2px solid #d94e72;outline-offset:2px}
        .bq button:focus-visible,.bq input:focus-visible{outline:2px solid #d94e72;outline-offset:2px}
        .bq-label{font-size:13px;min-width:52px}
        .bq input{font:inherit;color:inherit;background:transparent;width:100%;box-sizing:border-box;
          border:0;border-bottom:1px solid rgba(217,78,114,.45);padding:6px 2px;text-align:center}
        .bq-status{font-size:12px;opacity:.75;text-align:center;margin:0}
      `;
      document.head.appendChild(style);
    }

    body.innerHTML = `
      <div class="bq">
        <div class="bq-stage">
          <canvas role="img" aria-label="Your 3D bouquet. Drag to rotate."></canvas>
          <div class="bq-tag"></div>
        </div>
        <p class="bq-status" aria-live="polite"></p>
        <div class="bq-row">
          ${Object.entries(FLOWERS).map(([k, f]) =>
            `<button type="button" class="bq-chip" data-add="${k}"><span class="bq-dot" style="background:${f.color}"></span>${f.name}</button>`).join('')}
        </div>
        <div class="bq-row">
          <button type="button" class="bq-link" data-act="undo">Undo stem</button>
          <button type="button" class="bq-link" data-act="shuffle">Shuffle</button>
          <button type="button" class="bq-link" data-act="surprise">Surprise me</button>
          <button type="button" class="bq-link" data-act="clear">Clear</button>
        </div>
        ${[['Paper', 'wrap', WRAPS], ['Ribbon', 'ribbon', RIBBONS]].map(([label, key, set]) => `
          <div class="bq-row"><span class="bq-label">${label}</span>
            ${Object.entries(set).map(([n, c]) =>
              `<button type="button" class="bq-sw" data-${key}="${n}" style="background:${c}" aria-label="${n} ${label.toLowerCase()}" title="${n}"></button>`).join('')}
          </div>`).join('')}
        <input class="bq-note" maxlength="40" placeholder="Add a little note to the tag" aria-label="Gift note">
        <button type="button" class="gm-action-btn" id="gm-open-ascii">Open Living 3D ASCII Bouquet</button>
      </div>
    `;

    const $ = (s) => body.querySelector(s);
    const stage = $('.bq-stage');
    const canvas = $('canvas');
    const ctx = canvas.getContext('2d');

    /* ---------- 3D geometry ---------- */
    const add3 = (...v) => v.reduce((a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]);
    const mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
    const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const norm = (a) => mul(a, 1 / (Math.hypot(...a) || 1));

    // Fixed golden-angle dome slots, so adding a stem never moves the others.
    const slot = (i) => {
      const a = i * 2.39996 + 0.6;
      const th = 1.15 * Math.sqrt(i / MAX);
      return [85 * Math.sin(th) * Math.sin(a), 50 + 85 * Math.cos(th), 85 * Math.sin(th) * Math.cos(a)];
    };

    // bloom: 0 is a closed bud, 1 is fully open.
    const flower = (type, c, bloom) => {
      const axis = norm(add3(c, [0, -20, 18]));
      const u = norm(cross(axis, [0.3, 0.1, 1]));
      const v = cross(axis, u);
      const out = [];
      const size = 0.35 + 0.65 * bloom;
      const petals = (n, len, w, lift, curl, color, turn = 0) => {
        for (let i = 0; i < n; i++) {
          const a = (TAU * i) / n + turn;
          const radial = add3(mul(u, Math.cos(a)), mul(v, Math.sin(a)));
          const side = cross(axis, radial);
          const edge = (dir) => [0, 0.25, 0.5, 0.75, 0.95].map((t) => {
            const L = 1.5 + (lift + curl * t - 1.5) * bloom;
            const half = w * Math.sin(Math.PI * (0.1 + 0.85 * t)) * size * dir;
            return add3(c, mul(radial, len * t * Math.cos(L) * size), mul(side, half),
              mul(axis, len * t * Math.sin(L) * size + Math.abs(half) * 0.25));
          });
          const L = 1.5 + (lift + curl - 1.5) * bloom;
          const tip = add3(c, mul(radial, len * Math.cos(L) * size), mul(axis, len * Math.sin(L) * size));
          out.push({ pts: [...edge(1), tip, ...edge(-1).reverse()], color });
        }
      };
      const ball = (p, r, color) => out.push({ pts: [p], r: r * size, color });
      const at = (x, y, z) => add3(c, mul(u, x * size), mul(v, y * size), mul(axis, z * size));

      if (type === 'rose') {
        petals(5, 29, 17, 0.25, 0.55, '#c93f68');
        petals(5, 23, 14, 0.7, 0.55, '#e4597f', 0.63);
        petals(4, 17, 11, 1.05, 0.55, '#f07896', 0.2);
        ball(at(0, 0, 9), 7, '#d94a72');
      } else if (type === 'lily') {
        petals(3, 39, 10, 0.95, -0.85, '#f7a8c4');
        petals(3, 36, 9, 1.05, -0.8, '#fcd0df', TAU / 6);
        for (let i = 0; i < 5; i++) {
          const end = at(9 * Math.cos(i * 1.26), 9 * Math.sin(i * 1.26), 24);
          out.push({ pts: [c, end], w: 1.2, color: '#d8b48a' });
          ball(end, 2.6, '#c8722f');
        }
      } else if (type === 'sun') {
        petals(14, 33, 6, 0.1, 0.25, '#f2ab27');
        petals(14, 28, 5, 0.35, 0.25, '#ffd45c', 0.22);
        ball(at(0, 0, 6), 12, '#5b3320');
        for (let i = 0; i < 9; i++) ball(at(7 * Math.cos(i * 0.7), 7 * Math.sin(i * 0.7), 14), 2.4, '#8a5a2b');
      } else if (type === 'peony') {
        petals(8, 30, 15, 0.2, 0.45, '#f6cfc4');
        petals(7, 23, 13, 0.6, 0.6, '#ffe6d8', 0.35);
        petals(6, 16, 10, 0.95, 0.6, '#fff3ea', 0.8);
        ball(at(0, 0, 8), 5, '#f4b98a');
      } else {
        const tones = ['#e0d2fd', '#c7abf6', '#a988e8', '#8b68d0'];
        const out2 = norm([c[0] + 0.01, 0, c[2]]);
        [[0, 0, 64], [-13, -5, 46], [11, 7, 36]].forEach(([dx, dz, len], n) => {
          const path = (t) => add3(c, [dx * size, (8 - len * t) * size, dz * size], mul(out2, (6 + 22 * Math.sin(t * 1.7)) * size));
          for (let j = 0; j < 7; j++) out.push({ pts: [path(j / 7), path((j + 1) / 7)], w: 1.1, color: '#7d9a62' });
          for (let i = 0; i < 12; i++) {
            const t = 0.03 + i / 14;
            const a = i * 2.4 + n;
            const d = [Math.cos(a), 0, Math.sin(a)], side = [-Math.sin(a), 0, Math.cos(a)];
            const q = add3(path(t), mul(d, (6 - 3.5 * t) * size));
            const z = (7.5 - 4 * t) * size;
            const at2 = (x, y, o) => add3(q, mul(side, x * z), [0, y * z, 0], mul(d, o * z));
            const tone = Math.floor(t * 2.6);
            out.push({ color: tones[tone], pts: [[-1, 0.1], [-0.8, 0.85], [0, 0.55], [0.8, 0.85], [1, 0.1], [0, -0.35]].map(([x, y]) => at2(x, y, y * 0.35)) });
            out.push({ color: tones[tone + 1], pts: [at2(-0.45, 0, 0.3), at2(0.45, 0, 0.3), at2(0, -1, 0.65)] });
            if (i < 8) ball(at2(0, 0.08, 0.45), 1, '#ffe38a');
          }
          for (let j = 0; j < 4; j++) ball(path(0.88 + j * 0.045), 2.4 - j * 0.4, '#8b68d0');
        });
      }
      return out;
    };

    const wrapping = () => {
      const out = [];
      const paper = WRAPS[wrap];
      const ring = (a, r, y) => [r * Math.sin(a), y, r * Math.cos(a)];
      const rim = (a) => 70 + 17 * Math.abs(Math.sin(a * 3)) - 22 * Math.max(0, Math.cos(a));
      const band = (r0, r1, y0, y1, color, paperSide = true) => {
        for (let j = 0; j < 18; j++) {
          const a = (j / 18) * TAU, b = ((j + 1) / 18) * TAU;
          out.push({ pts: [ring(a, r0, y0(a)), ring(b, r0, y0(b)), ring(b, r1, y1(b)), ring(a, r1, y1(a))], color, paperSide });
        }
      };
      for (let k = 0; k < 3; k++) {
        band(15 + 73 * (k / 3), 15 + 73 * ((k + 1) / 3), (a) => rim(a) * (k / 3), (a) => rim(a) * ((k + 1) / 3), paper);
      }
      band(15, 26, () => 0, () => -38, paper);
      band(26, 36, () => -38, () => -74, paper);
      band(19.5, 22.5, () => -4, () => -16, RIBBONS[ribbon], false);

      const color = RIBBONS[ribbon];
      [-1, 1].forEach((s) => {
        out.push({ color, pts: [[0, -10, 28], [15 * s, 4, 32], [31 * s, 1, 30], [30 * s, -19, 30], [15 * s, -20, 32]] });
        out.push({ color, pts: [[2 * s, -13, 30], [18 * s, -58, 44], [11 * s, -53, 44], [5 * s, -60, 44], [-3 * s, -15, 30]] });
      });
      out.push({ color, pts: [[0, -10, 35]], r: 7 });
      return out;
    };

    /* ---------- renderer ---------- */
    let yaw = 0, pitch = 0.32, drag = null, heads = [], shell = wrapping(), seen = false;
    const rgb = {};
    const shade = (hex, s) => {
      const c = rgb[hex] || (rgb[hex] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)));
      return `rgb(${c.map((n) => Math.min(255, (n * s) | 0)).join(',')})`;
    };
    const light = norm([-0.4, 0.7, 0.6]);

    const frame = (now) => {
      if (canvas.isConnected) seen = true;
      else if (seen) return; // modal closed: stop the loop
      requestAnimationFrame(frame);

      const W = canvas.clientWidth, H = canvas.clientHeight;
      if (!W || !H) return;
      const dpr = window.devicePixelRatio || 1;
      if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(H * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      if (!drag && !reduced) yaw += 0.004;

      const k = Math.min(W / 290, H / 300);
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      const view = ([x, y, z]) => {
        const x1 = x * cy + z * sy, z1 = z * cy - x * sy, y1 = y - 45;
        return [x1, y1 * cp - z1 * sp, y1 * sp + z1 * cp];
      };
      const project = (p) => {
        const s = 600 / (600 - p[2]);
        return [W / 2 + p[0] * s * k, H / 2 - p[1] * s * k, s * k];
      };

      const faces = [];
      const push = (f, offset) => {
        const pts = f.pts.map((p) => view(offset ? add3(p, offset) : p));
        faces.push({ ...f, pts, z: pts.reduce((t, p) => t + p[2], 0) / pts.length });
      };
      shell.forEach((f) => push(f));
      heads = [];

      stems.forEach((s, i) => {
        const t = reduced ? 1 : Math.max(0, Math.min(1, (now - s.born) / 900));
        if (!t) return;
        const bloom = 1 - Math.pow(1 - t, 3);
        if (s.slot !== i || bloom < 1 || !s.geo) {
          s.geo = flower(s.type, slot(i), bloom);
          s.slot = i;
        }
        const sway = reduced ? [0, 0, 0] : [Math.sin(now / 900 + i) * 2.5, 0, Math.cos(now / 1100 + i * 2) * 2];
        const c = slot(i), mid = [c[0] * 0.3, c[1] * 0.55, c[2] * 0.3];
        push({ pts: [[0, 0, 0], mid], w: 3, color: '#5f8a5a' });
        push({ pts: [mid, add3(c, sway)], w: 3, color: '#5f8a5a' });
        push({ pts: [mid, add3(mid, [c[0] * 0.5 - 8, 12, c[2] * 0.5]), add3(mid, [c[0] * 0.8, 34, c[2] * 0.8]), add3(mid, [c[0] * 0.3 + 9, 17, c[2] * 0.3])], color: '#6f9e66' });
        s.geo.forEach((f) => push(f, sway));
        const h = view(add3(c, sway, [0, s.type === 'wisteria' ? -16 : 0, 0]));
        heads.push({ i, z: h[2], p: project(h) });
      });

      faces.sort((a, b) => a.z - b.z);
      ctx.lineCap = ctx.lineJoin = 'round';
      for (const f of faces) {
        const pts = f.pts.map(project);
        if (f.r) {
          const [x, y, s] = pts[0], r = f.r * s;
          const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
          g.addColorStop(0, shade(f.color, 1.3));
          g.addColorStop(1, shade(f.color, 0.75));
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, TAU);
          ctx.fill();
          continue;
        }
        ctx.beginPath();
        pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        if (f.w) {
          ctx.strokeStyle = shade(f.color, 0.95);
          ctx.lineWidth = f.w * k;
          ctx.stroke();
          continue;
        }
        const [a, b, c] = [f.pts[0], f.pts[f.pts.length >> 1], f.pts[f.pts.length - 1]];
        const n = norm(cross([b[0] - a[0], b[1] - a[1], b[2] - a[2]], [c[0] - a[0], c[1] - a[1], c[2] - a[2]]));
        let s = 0.62 + 0.45 * Math.abs(n[0] * light[0] + n[1] * light[1] + n[2] * light[2]);
        if (f.paperSide && f.z < 0) s *= 0.75; // inside of the paper
        ctx.closePath();
        ctx.fillStyle = shade(f.color, s);
        ctx.fill();
        ctx.strokeStyle = f.paperSide ? ctx.fillStyle : 'rgba(70,15,40,.25)';
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }
    };

    /* ---------- interaction ---------- */
    const render = () => {
      shell = wrapping();
      body.querySelectorAll('[data-wrap]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.wrap === wrap));
      body.querySelectorAll('[data-ribbon]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.ribbon === ribbon));
      body.querySelectorAll('[data-add]').forEach((b) => { b.disabled = stems.length >= MAX; });
      $('.bq-status').textContent = !stems.length
        ? 'Pick a flower to start your bouquet'
        : `${stems.length} ${stems.length === 1 ? 'stem' : 'stems'}. Drag to spin, tap a flower to remove it`;
    };

    canvas.addEventListener('pointerdown', (e) => {
      drag = { x: e.clientX, y: e.clientY, moved: 0 };
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      yaw += dx * 0.012;
      pitch = Math.max(-0.05, Math.min(0.9, pitch + dy * 0.006));
      drag = { x: e.clientX, y: e.clientY, moved: drag.moved + Math.abs(dx) + Math.abs(dy) };
    });
    canvas.addEventListener('pointerup', (e) => {
      if (drag && drag.moved < 6) {
        const box = canvas.getBoundingClientRect();
        const x = e.clientX - box.left, y = e.clientY - box.top;
        const hit = heads
          .filter(({ p }) => Math.hypot(p[0] - x, p[1] - y) < 28 * p[2])
          .sort((a, b) => b.z - a.z)[0];
        if (hit) { stems.splice(hit.i, 1); render(); }
      }
      drag = null;
    });
    canvas.addEventListener('pointercancel', () => { drag = null; });

    const burst = (color) => {
      if (reduced) return;
      for (let i = 0; i < 9; i++) {
        const p = document.createElement('i');
        p.className = 'bq-petal';
        p.style.cssText = `background:${color};left:${20 + Math.random() * 60}%;top:12%`;
        stage.appendChild(p);
        p.animate(
          [{ transform: 'none', opacity: 1 },
           { transform: `translate(${Math.random() * 80 - 40}px,${160 + Math.random() * 100}px) rotate(${Math.random() * 540}deg)`, opacity: 0 }],
          { duration: 1100 + Math.random() * 800, easing: 'ease-in' }
        ).onfinish = () => p.remove();
      }
    };

    const pick = (list) => list[Math.floor(Math.random() * list.length)];

    $('.bq').addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      const { add, act, wrap: w, ribbon: r } = btn.dataset;
      if (add && stems.length < MAX) { stems.push(make(add)); burst(FLOWERS[add].color); }
      if (w) wrap = w;
      if (r) ribbon = r;
      if (act === 'undo') stems.pop();
      if (act === 'clear') stems = [];
      if (act === 'shuffle') {
        const types = stems.map((s) => s.type).sort(() => Math.random() - 0.5);
        stems = types.map(make);
      }
      if (act === 'surprise') {
        const mix = [0, 1, 2].map(() => pick(Object.keys(FLOWERS)));
        stems = Array.from({ length: 7 + Math.floor(Math.random() * 7) }, (_, i) => ({ type: pick(mix), born: performance.now() + i * 90 }));
        wrap = pick(Object.keys(WRAPS));
        ribbon = pick(Object.keys(RIBBONS));
        burst(FLOWERS[mix[0]].color);
      }
      render();
    });

    $('.bq-note').addEventListener('input', (e) => { $('.bq-tag').textContent = e.target.value; });

    $('#gm-open-ascii').onclick = () => {
      const bouquet = { stems: stems.map((s) => s.type), wrap: WRAPS[wrap], ribbon: RIBBONS[ribbon], note: $('.bq-note').value };
      close();
      onOpenAsciiBouquet?.(bouquet);
    };

    render();
    requestAnimationFrame(frame);
    return;
  }

  if (id === 'treasury') {
    const { body } = makeGiftModal('treasury', 'The Royal Treasury');

    if (!document.getElementById('tr-style')) {
      document.head.insertAdjacentHTML('beforeend', `<style id="tr-style">
.tr-stage{width:min(100%,340px);margin:0 auto 14px;padding-top:12px;perspective:900px;transition:padding-top 1.1s cubic-bezier(.6,0,.2,1)}
.tr-stage:has(.open){padding-top:140px}
.tr-box{position:relative;aspect-ratio:1/1;transform-style:preserve-3d;transform:rotateX(8deg)}
.tr-base{position:absolute;inset:0;border-radius:22px;padding:12px;
  background:linear-gradient(145deg,#6d1830,#2e0713);
  box-shadow:0 18px 34px rgba(0,0,0,.45),inset 0 0 0 2px #c9a24b}
.tr-base svg{display:block;width:100%;height:100%;border-radius:14px}
.tr-lid{position:absolute;inset:0;transform-origin:50% 0;transform-style:preserve-3d;transform:translateZ(2px);
  transition:transform 1.1s cubic-bezier(.6,0,.2,1)}
.tr-face{position:absolute;inset:0;border-radius:22px;display:grid;place-content:center;text-align:center;
  backface-visibility:hidden;-webkit-backface-visibility:hidden;font-family:Georgia,serif;font-style:italic}
.tr-front{background:linear-gradient(145deg,#8a2140,#3d0a1a);color:#e8c878;font-size:24px;
  box-shadow:inset 0 0 0 2px #c9a24b,inset 0 0 0 10px #5a1228,inset 0 0 0 11px #c9a24b}
.tr-back{transform:rotateX(180deg);color:#7a2a3e;font-size:21px;
  background:radial-gradient(circle,#fff6ee,#e9cfc6);box-shadow:inset 0 0 0 9px #4d0f22}
.tr-box.open .tr-lid{transform:translateZ(2px) rotateX(108deg)}
.tr-pendant{transform-origin:150px 150px;animation:tr-sway 4s ease-in-out infinite alternate}
.tr-glint{opacity:0;transform-box:fill-box;transform-origin:center}
.tr-box.open .tr-glint{animation:tr-glint 2.4s ease-in-out infinite}
@keyframes tr-sway{from{transform:rotate(-2.2deg)}to{transform:rotate(2.2deg)}}
@keyframes tr-glint{0%,60%,100%{opacity:0;transform:scale(.2)}80%{opacity:1;transform:scale(1)}}
@media (prefers-reduced-motion:reduce){.tr-pendant,.tr-glint{animation:none!important}.tr-lid{transition:none}}
</style>`);
    }

    const heart = 'M150 262 C128 244 94 222 94 190 C94 170 109 158 125 158 C137 158 146 165 150 175 C154 165 163 158 175 158 C191 158 206 170 206 190 C206 222 172 244 150 262Z';
    const chain = 'M22 14 C40 92 100 146 150 148 C200 146 260 92 278 14';
    const glint = (x, y, d) =>
      `<g transform="translate(${x} ${y})"><path class="tr-glint" style="animation-delay:${d}s" fill="#fff" d="M0-11Q1-1 11 0Q1 1 0 11Q-1 1-11 0Q-1-1 0-11Z"/></g>`;

    body.innerHTML = `
      <div class="tr-stage">
        <div class="tr-box" id="gm-box">
          <div class="tr-base">
            <svg viewBox="0 0 300 300" role="img" aria-label="Gold heart pendant on a chain">
              <defs>
                <radialGradient id="tr-velvet" cx="50%" cy="55%" r="70%">
                  <stop offset="0" stop-color="#3a2a52"/><stop offset="1" stop-color="#110b1e"/>
                </radialGradient>
                <linearGradient id="tr-gold" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stop-color="#fff3bf"/><stop offset=".35" stop-color="#e3b44f"/>
                  <stop offset=".6" stop-color="#a8751f"/><stop offset="1" stop-color="#f6d98a"/>
                </linearGradient>
                <radialGradient id="tr-gem" cx="35%" cy="30%" r="75%">
                  <stop offset="0" stop-color="#ffd6e0"/><stop offset=".45" stop-color="#d8305c"/><stop offset="1" stop-color="#62071f"/>
                </radialGradient>
              </defs>
              <rect width="300" height="300" fill="url(#tr-velvet)"/>
              <path d="${chain}" fill="none" stroke="#000" stroke-opacity=".4" stroke-width="7" transform="translate(3 6)"/>
              <path d="${chain}" fill="none" stroke="url(#tr-gold)" stroke-width="5.5" stroke-linecap="round" stroke-dasharray="3 6"/>
              <path d="${chain}" fill="none" stroke="#f3d27a" stroke-width="1.6"/>
              <g class="tr-pendant">
                <circle cx="150" cy="154" r="7" fill="none" stroke="url(#tr-gold)" stroke-width="3.5"/>
                <path d="${heart}" fill="#000" opacity=".4" transform="translate(4 8)"/>
                <path d="${heart}" fill="url(#tr-gold)" stroke="#8a5d12" stroke-width="1.5"/>
                <path d="${heart}" fill="none" stroke="#fff6cf" stroke-width="3.5" stroke-linecap="round" stroke-dasharray=".1 8"
                      transform="translate(150 208) scale(.85) translate(-150 -208)"/>
                <text id="gm-pendant" x="150" y="207" text-anchor="middle" font-family="Georgia,serif" font-style="italic"
                      font-size="38" fill="#5a3606" style="text-shadow:0 1px 0 #fff0b8">K</text>
                <circle cx="150" cy="228" r="8" fill="url(#tr-gem)" stroke="#fff3bf" stroke-width="2.5"/>
              </g>
              ${glint(116, 174, 0)}${glint(194, 214, .9)}${glint(72, 100, 1.6)}
            </svg>
          </div>
          <div class="tr-lid">
            <div class="tr-face tr-front">for Kritika</div>
            <div class="tr-face tr-back">yours, always<br>♡</div>
          </div>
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
        pend.textContent = p.dataset.eng;
        pend.setAttribute('font-size', p.dataset.eng.length > 1 ? 24 : 38);
      };
    });
    return;
  }
}

/**
 * The Butterfly Effect — How My Universe Led Me to You
 * A self-contained, 7-chapter interactive cinematic gift module for Our House.
 * - Deep black sky with lavender, violet, and soft gold luminous trails.
 * - Animated lavender butterfly with glowing wing edges via requestAnimationFrame.
 * - Tap-to-continue, swipe navigation, Replay, Skip, Close (Esc).
 * - Respects prefers-reduced-motion and cleans up all loops & listeners on close.
 */

const KEEPSAKES = [
  { id: 'dolls', label: 'Seven BTS chibi dolls', note: 'The first gift you gave me.', x: 20, y: 30, glyph: 'VII' },
  { id: 'chai', label: 'A steaming cup of chai', note: 'Our little cooking adventures.', x: 52, y: 21, glyph: 'C' },
  { id: 'maggi', label: 'A Maggi packet', note: 'Somehow, a recurring character in our love story.', x: 80, y: 32, glyph: 'M' },
  { id: 'bubble', label: 'A bubble blower', note: 'The happiness I love seeing on your face.', x: 16, y: 56, glyph: 'o' },
  { id: 'rose', label: 'A paper rose with lipstick marks', note: 'A little piece of you that I get to keep.', x: 84, y: 57, glyph: 'R' },
  { id: 'coffee', label: 'A coffee cup', note: 'The best cold coffee I’ve ever tasted, made by you.', x: 26, y: 74, glyph: 'K' },
  { id: 'penguin', label: 'A penguin plushie', note: 'Another little companion you’ve given me.', x: 50, y: 79, glyph: 'P' },
  { id: 'sunmoon', label: 'The sun and moon', note: 'The night you turned our faces into art.', x: 74, y: 74, glyph: 'S' },
  { id: 'bracelets', label: 'Matching bracelets', note: 'Little reminders of each other, even from far away.', x: 50, y: 42, glyph: '∞' },
];

const CHAPTERS = [
  {
    num: 'I',
    title: 'Two Separate Universes',
    date: '25 Sep · 25 Dec 2007',
    lines: [
      '25 September, a little boy came into this world.',
      '25 December 2007, somewhere else, a little girl opened her beautiful brown eyes for the very first time.',
      'Neither knew of the other’s existence. Yet every passing day was unknowingly bringing their stories closer.',
    ],
  },
  {
    num: 'II',
    title: 'An Ordinary January Day',
    date: '15 January 2024',
    lines: [
      'Of all the people we could have spoken to, of all the conversations we could have had, somehow, on an ordinary January day, we found each other.',
      'Neither of us knew what that little conversation was about to become.',
    ],
  },
  {
    num: 'III',
    title: 'When Hours Became Minutes',
    date: '14–15 hours a day',
    lines: [
      'One conversation became another.',
      'Soon, fourteen to fifteen hours of talking in a single day somehow didn’t feel like enough.',
      'I was learning about her little world — her seven favourite men, her novels, her thoughts, her dreams, and even a strange little word called “ovyo” that would eventually become part of my own vocabulary.',
    ],
  },
  {
    num: 'IV',
    title: '11:09 PM',
    date: '28 April 2024 — 11:09 PM',
    lines: [
      '“Okay. Let’s start our relationship… I’ll try… please accept my proposal.”',
      'And because your boyfriend was apparently a very demanding little human, he asked for a love letter before accepting.',
      'You laughed. You wrote it. And somewhere between that proposal and that little letter, a beautiful new chapter began.',
    ],
  },
  {
    num: 'V',
    title: 'The Little Things That Became Our World',
    date: 'Tap any star to remember',
    lines: ['Every small memory floats around us like its own constellation.'],
    interactive: 'keepsakes',
  },
  {
    num: 'VI',
    title: 'Five Months',
    date: 'September · Rain',
    lines: [
      'Five months of waiting. Five months of wishing that the person on the other side of my screen was sitting beside me instead.',
      'And then September finally arrived. The rain ruined our Shimla plans, but it couldn’t ruin the moment I saw you again.',
      'I had spent months imagining what I’d say when I finally saw you. And then you stood there, looking so unbelievably beautiful that my tiny brain forgot every single word.',
    ],
    rain: true,
  },
  {
    num: 'VII',
    title: 'The Beautiful Consequence',
    date: '25 December 2026',
    lines: [
      'Sometimes I wonder what would have happened if even one little thing had gone differently. If we had never had that first conversation. If our paths had crossed a little earlier, or a little later.',
      'There are countless ways my life could have unfolded, countless people I could have met, and countless stories I could have lived.',
      'Yet somehow, I ended up in this particular little corner of the universe, writing birthday letters, making presents and falling in love with the same beautiful human over and over again.',
      'And of all the possible consequences of every little decision I’ve ever made, you are my favourite.',
      'Happy nineteenth birthday, my sweet lil kakes. You are my beautiful butterfly effect.',
    ],
    finale: true,
  },
];

const CHAT_SNIPPETS = ['hi', 'ovyo!', 'wait listen', '14 hrs??', 'did u eat', 'goodnight', '7 men', 'miss u'];

const CSS = `
#bf-modal{position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;overflow:hidden;background:#05030a;color:#efe7ff;
  font-family:'Cormorant Garamond','Iowan Old Style',Georgia,serif;touch-action:pan-y;outline:none;animation:bf-in .8s ease both}
#bf-modal *{box-sizing:border-box}
#bf-modal [hidden]{display:none!important}
#bf-modal canvas{position:absolute;inset:0;pointer-events:none}
.bf-top,.bf-stage,.bf-foot{position:relative}
.bf-top{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:max(12px,env(safe-area-inset-top)) 16px 4px}
.bf-brand{font-style:italic;font-size:17px;color:#f4d697;letter-spacing:.04em;white-space:nowrap}
#bf-modal .bf-btn{font:inherit;font-size:14px;color:#e9ddff;background:rgba(190,150,255,.09);border:1px solid rgba(200,170,255,.28);
  border-radius:99px;padding:5px 12px;margin-left:6px;cursor:pointer;backdrop-filter:blur(6px)}
#bf-modal button:focus-visible{outline:2px solid #f4d697;outline-offset:3px}
.bf-stage{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;align-items:center;text-align:center;padding:8px 22px}
.bf-inner{width:min(100%,620px);margin:auto 0;padding-top:18vh}
.bf-inner.keeps{padding-top:0}
.bf-kicker{font-size:12px;letter-spacing:.38em;color:#bda3e8}
#bf-modal .bf-title{margin:6px 0;padding:0;font:italic 600 clamp(29px,7.4vw,48px)/1.12 'Cormorant Garamond',Georgia,serif;text-wrap:balance;
  background:linear-gradient(100deg,#fff 10%,#d9bfff 45%,#f6d58f 75%,#fff);background-size:220% 100%;
  -webkit-background-clip:text;background-clip:text;color:transparent;animation:bf-shine 9s linear infinite}
.bf-date{display:inline-block;font-size:14px;color:#f4d697;border-block:1px solid rgba(244,214,151,.35);padding:3px 14px;margin-bottom:14px}
#bf-modal .bf-copy p{margin:0 0 13px;font-size:clamp(17px,4.5vw,21px);line-height:1.5;text-shadow:0 1px 10px #05030a;
  opacity:0;animation:bf-line 1s ease forwards}
#bf-modal .bf-copy.now p{animation:none;opacity:1}
#bf-modal .bf-copy p.love{font-style:italic;font-size:clamp(20px,5.4vw,26px);color:#ffe3a8;margin-top:18px}
.bf-keeps{position:relative;width:100%;height:min(52vh,430px);min-height:350px}
.bf-keeps svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#bf-modal .bf-knode{position:absolute;width:106px;margin:-20px 0 0 -53px;padding:0;background:none;border:0;color:#e6dafa;font:inherit;cursor:pointer;
  display:flex;flex-direction:column;align-items:center;gap:3px;animation:bf-float 5s ease-in-out infinite alternate}
.bf-kglyph{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;font-size:18px;color:#2a1546;
  background:radial-gradient(circle at 35% 30%,#fff,#d6bbff 45%,#8c62d8);box-shadow:0 0 18px rgba(190,145,255,.65);transition:.3s}
.bf-knode small{font-size:12px;line-height:1.15;text-shadow:0 1px 6px #05030a}
.bf-knode.seen .bf-kglyph{background:radial-gradient(circle at 35% 30%,#fff,#ffe2a0 45%,#c68f31);box-shadow:0 0 20px rgba(244,203,126,.8)}
.bf-knode.active .bf-kglyph{transform:scale(1.22)}
.bf-toast{margin:8px auto 0;max-width:380px;padding:11px 16px;border-radius:16px;background:rgba(38,22,62,.85);
  border:1px solid rgba(244,214,151,.4);animation:bf-line .5s ease both}
.bf-toast strong{display:block;color:#f4d697;font-size:17px}.bf-toast span{font-size:17px;font-style:italic}
.bf-count{font-size:13px;color:#bda3e8;margin-top:6px}
.bf-finale{margin:16px 0 4px;font-style:italic;font-size:19px;color:#cdb2ff;opacity:0;animation:bf-line 1.4s ease 4s forwards}
.bf-foot{text-align:center;padding:6px 16px max(10px,env(safe-area-inset-bottom))}
.bf-dots{display:flex;justify-content:center;gap:4px}
#bf-modal .bf-dot{width:22px;height:22px;padding:0;border:0;background:none;cursor:pointer;display:grid;place-items:center}
.bf-dot::after{content:'';width:7px;height:7px;border-radius:9px;background:rgba(200,170,255,.32);transition:.35s}
#bf-modal .bf-dot.active{width:36px}
.bf-dot.active::after{width:26px;background:linear-gradient(90deg,#d0adff,#f4cb7e);box-shadow:0 0 10px #c7a6ff}
.bf-hint{font-size:13px;color:#9686b8}
@media (max-width:420px){.bf-brand{font-size:15px}.bf-top{padding-left:12px;padding-right:10px}
  #bf-modal .bf-btn{font-size:13px;padding:4px 9px;margin-left:3px}}
@keyframes bf-in{from{opacity:0}}
@keyframes bf-line{from{opacity:0;transform:translateY(10px);filter:blur(5px)}to{opacity:1;transform:none;filter:none}}
@keyframes bf-shine{to{background-position:-220% 0}}
@keyframes bf-float{from{transform:translateY(-4px)}to{transform:translateY(5px)}}
@media (prefers-reduced-motion:reduce){#bf-modal,#bf-modal *{animation:none!important;transition:none!important}
  #bf-modal .bf-copy p,.bf-finale{opacity:1}}
`;

function injectStyles() {
  if (document.getElementById('bf-style')) return;
  const font = document.createElement('link');
  font.rel = 'stylesheet';
  font.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;1,500;1,600&display=swap';
  const style = document.createElement('style');
  style.id = 'bf-style';
  style.textContent = CSS;
  document.head.append(font, style);
}

export function openButterflyEffect({ onClose } = {}) {
  // Close any earlier instance properly so its loop and listeners go too
  document.getElementById('bf-modal')?.bfClose?.();
  injectStyles();

  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const opener = document.activeElement;
  const modal = document.createElement('div');
  modal.id = 'bf-modal';
  modal.tabIndex = -1;
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-label', 'The Butterfly Effect — How My Universe Led Me to You');
  modal.innerHTML = `
    <canvas></canvas>
    <div class="bf-top">
      <div class="bf-brand">The Butterfly Effect</div>
      <div>
        <button type="button" class="bf-btn" data-act="replay">Replay</button>
        <button type="button" class="bf-btn" data-act="next">Next</button>
        <button type="button" class="bf-btn" data-act="close" aria-label="Close">✕</button>
      </div>
    </div>
    <main class="bf-stage">
      <div class="bf-inner">
        <div class="bf-kicker"></div>
        <h1 class="bf-title"></h1>
        <div class="bf-date"></div>
        <div class="bf-copy" aria-live="polite"></div>
        <div class="bf-keeps"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"></svg></div>
        <div class="bf-toast" role="status"></div>
        <div class="bf-count"></div>
        <div class="bf-finale">And our story continues…</div>
      </div>
    </main>
    <footer class="bf-foot">
      <div class="bf-dots"></div>
      <small class="bf-hint">Tap anywhere or swipe to continue</small>
    </footer>`;
  document.body.appendChild(modal);
  const prevOverflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden';

  const $ = (s) => modal.querySelector(s);
  const canvas = $('canvas');
  const ctx = canvas.getContext('2d');
  const stageEl = $('.bf-stage'), inner = $('.bf-inner'), copyEl = $('.bf-copy'), titleEl = $('.bf-title');
  const keepsEl = $('.bf-keeps'), toastEl = $('.bf-toast'), countEl = $('.bf-count'), finaleEl = $('.bf-finale');
  const nextBtn = $('[data-act="next"]');

  let chapter = 0, t = 0, chapterTime = 0, lastNow = performance.now(), rafId = 0, closed = false;
  let w = 0, h = 0, revealAt = 0, trail = [];

  // Constellation lines between keepsakes, all tied to the bracelets in the middle
  const hub = KEEPSAKES.find((k) => k.id === 'bracelets');
  keepsEl.querySelector('svg').innerHTML = KEEPSAKES.filter((k) => k !== hub)
    .map((k) => `<line x1="${hub.x}" y1="${hub.y}" x2="${k.x}" y2="${k.y}" stroke="rgba(200,170,255,.22)" stroke-width="1" vector-effect="non-scaling-stroke" stroke-dasharray="3 5"/>`)
    .join('');

  const seen = new Set();
  const updateCount = () => {
    countEl.textContent = seen.size === KEEPSAKES.length ? 'Every little memory, remembered ♡' : `${seen.size} of ${KEEPSAKES.length} memories`;
  };
  const kNodes = KEEPSAKES.map((k, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'bf-knode';
    btn.style.left = `${k.x}%`;
    btn.style.top = `${k.y}%`;
    btn.style.animationDelay = `${-i * 0.6}s`;
    btn.innerHTML = `<span class="bf-kglyph">${k.glyph}</span><small>${k.label}</small>`;
    btn.onclick = () => {
      kNodes.forEach((n) => n.classList.remove('active'));
      btn.classList.add('active', 'seen');
      seen.add(k.id);
      updateCount();
      toastEl.hidden = false;
      toastEl.innerHTML = `<strong>${k.label}</strong><span>${k.note}</span>`;
      toastEl.scrollIntoView({ block: 'nearest', behavior: reduceMotion ? 'auto' : 'smooth' });
    };
    keepsEl.appendChild(btn);
    return btn;
  });

  const dotBtns = CHAPTERS.map((c, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'bf-dot';
    b.title = c.title;
    b.setAttribute('aria-label', `Chapter ${c.num}: ${c.title}`);
    b.onclick = () => goChapter(i);
    $('.bf-dots').appendChild(b);
    return b;
  });

  function goChapter(idx) {
    chapter = Math.max(0, Math.min(CHAPTERS.length - 1, idx));
    chapterTime = 0;
    trail = [];
    follow = true;
    const c = CHAPTERS[chapter];
    $('.bf-kicker').textContent = `CHAPTER ${c.num}`;
    titleEl.textContent = c.title;
    $('.bf-date').textContent = c.date;
    copyEl.classList.remove('now');
    copyEl.replaceChildren(...c.lines.map((line, i) => {
      const p = document.createElement('p');
      p.textContent = line;
      p.style.animationDelay = `${0.2 + i * 0.9}s`;
      if (c.finale && i === c.lines.length - 1) p.className = 'love';
      return p;
    }));
    revealAt = performance.now() + (reduceMotion ? 0 : (c.lines.length - 1) * 900 + 1200);
    const keeps = c.interactive === 'keepsakes';
    inner.classList.toggle('keeps', keeps);
    keepsEl.hidden = countEl.hidden = !keeps;
    toastEl.hidden = true;
    finaleEl.hidden = !c.finale;
    updateCount();
    dotBtns.forEach((b, i) => {
      b.classList.toggle('active', i === chapter);
      b.setAttribute('aria-current', i === chapter ? 'step' : 'false');
    });
    nextBtn.textContent = chapter === CHAPTERS.length - 1 ? 'Restart' : 'Next';
    stageEl.scrollTop = 0;
    if (reduceMotion) draw(0);
  }

  // Keep the line that is appearing in view on short screens, unless she has scrolled herself
  let follow = true;
  for (const type of ['wheel', 'touchstart']) stageEl.addEventListener(type, () => { follow = false; }, { passive: true });
  copyEl.addEventListener('animationstart', (e) => {
    if (follow) e.target.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });

  // First tap finishes the text, second tap turns the page
  function advance() {
    if (performance.now() < revealAt) {
      copyEl.classList.add('now');
      revealAt = 0;
    } else if (chapter < CHAPTERS.length - 1) goChapter(chapter + 1);
  }

  modal.addEventListener('click', (e) => {
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (act === 'close') cleanup();
    else if (act === 'replay') goChapter(0);
    else if (act === 'next') goChapter(chapter === CHAPTERS.length - 1 ? 0 : chapter + 1);
    else if (!swiped && !e.target.closest('button, .bf-toast, .bf-keeps')) advance();
  });

  let sx = 0, sy = 0, swiped = false;
  modal.addEventListener('pointerdown', (e) => { sx = e.clientX; sy = e.clientY; swiped = false; });
  modal.addEventListener('pointerup', (e) => {
    const dx = e.clientX - sx, dy = e.clientY - sy;
    swiped = Math.hypot(dx, dy) > 12; // a drag or scroll is not a tap
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) goChapter(chapter + (dx < 0 ? 1 : -1));
  });

  const onKey = (e) => {
    if (e.key === 'Escape') cleanup();
    else if (e.key === 'ArrowRight') goChapter(chapter + 1);
    else if (e.key === 'ArrowLeft') goChapter(chapter - 1);
    else if ((e.key === ' ' || e.key === 'Enter') && e.target === modal) { e.preventDefault(); advance(); }
  };
  window.addEventListener('keydown', onKey);

  // ---------- Canvas ----------
  const rnd = (a, b) => a + Math.random() * (b - a);
  const stars = Array.from({ length: 170 }, (_, i) => ({ x: Math.random(), y: Math.random(), r: rnd(0.3, i % 17 ? 1.3 : 2.2), ph: rnd(0, 7) }));
  const petals = Array.from({ length: 22 }, () => ({ x: Math.random(), y: Math.random(), vy: rnd(0.022, 0.05), vx: rnd(-0.012, 0.012), sz: rnd(3, 7), ph: rnd(0, 7) }));
  const rain = Array.from({ length: 130 }, () => ({ x: Math.random(), y: Math.random(), l: rnd(12, 30), v: rnd(0.55, 1) }));

  // Pre-rendered glow sprites are far cheaper than shadowBlur on phones
  const glowSprite = (rgb) => {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, `rgba(${rgb},1)`);
    grad.addColorStop(0.25, `rgba(${rgb},.45)`);
    grad.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = grad;
    g.fillRect(0, 0, 64, 64);
    return c;
  };
  const GOLD = glowSprite('248,208,132'), VIOLET = glowSprite('190,145,255'), ROSE = glowSprite('255,160,200');
  const glow = (img, x, y, r, a = 1) => {
    ctx.globalAlpha = Math.max(0, Math.min(1, a));
    ctx.drawImage(img, x - r, y - r, r * 2, r * 2);
    ctx.globalAlpha = 1;
  };

  function butterfly(x, y, flap, rot = 0, scale = 1) {
    glow(VIOLET, x, y, 62 * scale, 0.4);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(scale, scale);
    const spread = 0.22 + 0.78 * Math.abs(Math.cos(flap));
    const grad = ctx.createRadialGradient(0, 0, 2, 0, 0, 36);
    grad.addColorStop(0, '#fff6ff');
    grad.addColorStop(0.45, '#c39bff');
    grad.addColorStop(1, '#5a34a8');
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.scale(side * spread, 1);
      ctx.fillStyle = grad;
      ctx.strokeStyle = 'rgba(248,212,140,.9)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(1, -3);
      ctx.bezierCurveTo(14, -30, 42, -30, 34, -9);
      ctx.bezierCurveTo(30, 3, 14, 4, 1, 1);
      ctx.moveTo(1, 2);
      ctx.bezierCurveTo(20, 2, 30, 18, 17, 25);
      ctx.bezierCurveTo(7, 30, 2, 16, 1, 6);
      ctx.fill();
      ctx.stroke();
      // veins and wing dots
      ctx.strokeStyle = 'rgba(255,240,255,.45)';
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      for (const [ex, ey] of [[29, -19], [30, -8], [22, -1], [18, 18], [10, 21]]) {
        ctx.moveTo(1, 1);
        ctx.quadraticCurveTo(ex * 0.4, ey * 0.7, ex, ey);
      }
      ctx.stroke();
      ctx.fillStyle = '#fff1cc';
      for (const [dx, dy, r] of [[31, -16, 1.5], [28, -5, 1], [18, 20, 1.3]]) {
        ctx.beginPath();
        ctx.arc(dx, dy, r, 0, 7);
        ctx.fill();
      }
      ctx.restore();
    }
    ctx.strokeStyle = ctx.fillStyle = '#f7dc9e';
    ctx.beginPath();
    ctx.ellipse(0, 2, 1.8, 10, 0, 0, 7);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(0, -7); ctx.quadraticCurveTo(-3, -16, -8, -17);
    ctx.moveTo(0, -7); ctx.quadraticCurveTo(3, -16, 8, -17);
    ctx.lineWidth = 0.8;
    ctx.stroke();
    ctx.restore();
  }

  // The leading butterfly leaves a gold dust trail behind it
  function leader(x, y, scale = 1, speed = 8) {
    if (!reduceMotion) trail.push({ x: x + rnd(-5, 5), y: y + rnd(2, 14), a: 1 });
    if (trail.length > 45) trail.shift();
    for (const p of trail) {
      p.y += 0.35;
      p.a *= 0.955;
      glow(GOLD, p.x, p.y, 5, p.a);
    }
    butterfly(x, y, t * speed, Math.sin(t * 1.1) * 0.22, scale);
  }

  function heartPoint(a, size) {
    return [16 * Math.sin(a) ** 3 * size, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * size];
  }

  function draw(dt) {
    ctx.clearRect(0, 0, w, h);
    const bg = ctx.createRadialGradient(w * 0.5, h * 0.3, 10, w * 0.5, h * 0.5, Math.max(w, h) * 0.8);
    bg.addColorStop(0, chapter === 5 ? '#101630' : '#1b0e30');
    bg.addColorStop(0.55, '#0a0512');
    bg.addColorStop(1, '#030206');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // drifting nebula
    glow(VIOLET, w * 0.12 + Math.sin(t * 0.12) * 40, h * 0.2, Math.max(w, h) * 0.34, 0.16);
    glow(ROSE, w * 0.9, h * 0.72 + Math.cos(t * 0.1) * 40, Math.max(w, h) * 0.3, 0.09);

    ctx.fillStyle = '#f2eaff';
    for (const s of stars) {
      ctx.globalAlpha = 0.15 + 0.55 * (0.5 + 0.5 * Math.sin(t * 1.6 + s.ph));
      ctx.beginPath();
      ctx.arc(s.x * w, s.y * h, s.r, 0, 7);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // a shooting star every few seconds
    const s = (t % 7) / 0.9;
    if (s < 1 && !reduceMotion) {
      const n = Math.floor(t / 7);
      const x = w * (0.15 + ((n * 0.37) % 0.6)) + s * 220, y = h * (0.08 + ((n * 0.23) % 0.25)) + s * 90;
      const g = ctx.createLinearGradient(x - 90, y - 37, x, y);
      g.addColorStop(0, 'rgba(255,230,180,0)');
      g.addColorStop(1, `rgba(255,240,210,${1 - s})`);
      ctx.strokeStyle = g;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(x - 90, y - 37);
      ctx.lineTo(x, y);
      ctx.stroke();
    }

    for (const p of petals) {
      p.y = (p.y + p.vy * dt) % 1.05;
      p.x = (p.x + p.vx * dt + 1) % 1;
      ctx.save();
      ctx.translate(p.x * w + Math.sin(t + p.ph) * 12, p.y * h);
      ctx.rotate(Math.sin(t + p.ph));
      ctx.fillStyle = 'rgba(208,176,252,.22)';
      ctx.beginPath();
      ctx.ellipse(0, 0, p.sz, p.sz * 0.48, 0, 0, 7);
      ctx.fill();
      ctx.restore();
    }

    // Scene area sits above the text
    const cx = w / 2, sy0 = Math.max(105, h * 0.17), span = Math.min(w * 0.4, 260);
    const ct = reduceMotion ? 9 : chapterTime;

    if (chapter === 0) {
      // two little universes, still apart
      for (const [side, img, col] of [[-1, GOLD, '248,208,132'], [1, VIOLET, '200,160,255']]) {
        const x = cx + side * span * 0.82, y = sy0 + Math.sin(t * 0.7 + side) * 9;
        glow(img, x, y, 52, 0.95);
        for (let i = 1; i <= 3; i++) {
          const rx = 13 + i * 9, a = t * (1.5 - i * 0.3) * side + i * 2;
          ctx.strokeStyle = `rgba(${col},.22)`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.ellipse(x, y, rx, rx * 0.4, side * 0.4, 0, 7);
          ctx.stroke();
          const ex = Math.cos(a) * rx, ey = Math.sin(a) * rx * 0.4, c = Math.cos(side * 0.4), sn = Math.sin(side * 0.4);
          glow(img, x + ex * c - ey * sn, y + ex * sn + ey * c, 6);
        }
      }
      leader(cx + Math.sin(t * 0.8) * 34, sy0 + Math.cos(t * 1.3) * 16, 0.85);
    } else if (chapter === 1) {
      // a thread of light slowly joins them
      const k = Math.min(1, ct / 3.5);
      const a = [cx - span, sy0 + 28], b = [cx + span, sy0 + 28], m = [cx, sy0 - 55];
      const at = (u) => [0, 1].map((i) => (1 - u) ** 2 * a[i] + 2 * (1 - u) * u * m[i] + u * u * b[i]);
      for (let u = 0; u <= k; u += 0.02) glow(u < 0.5 ? GOLD : VIOLET, ...at(u), 4, 0.8);
      glow(GOLD, ...a, 34);
      glow(VIOLET, ...b, 34);
      const [x, y] = at(k < 1 ? k : 0.5 + 0.46 * Math.sin((t * 0.9)));
      leader(x, y, 0.95);
    } else if (chapter === 2) {
      // a racing clock and all those tiny messages
      const r = Math.min(52, h * 0.065);
      glow(GOLD, cx, sy0, r * 1.8, 0.18);
      ctx.strokeStyle = 'rgba(248,212,140,.6)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(cx, sy0, r, 0, 7);
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ctx.moveTo(cx + Math.cos(a) * r * 0.84, sy0 + Math.sin(a) * r * 0.84);
        ctx.lineTo(cx + Math.cos(a) * r * 0.95, sy0 + Math.sin(a) * r * 0.95);
      }
      for (const [speed, len] of [[4.2, 0.72], [0.35, 0.48]]) {
        ctx.moveTo(cx, sy0);
        ctx.lineTo(cx + Math.cos(t * speed) * r * len, sy0 + Math.sin(t * speed) * r * len);
      }
      ctx.stroke();
      ctx.font = 'italic 13px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      CHAT_SNIPPETS.forEach((txt, i) => {
        const a = (i / CHAT_SNIPPETS.length) * Math.PI * 2 + t * 0.25;
        const x = cx + Math.cos(a) * Math.min(span, r + 92), y = sy0 + Math.sin(a) * (r + 6);
        const tw = ctx.measureText(txt).width + 18;
        ctx.fillStyle = i % 2 ? 'rgba(130,90,200,.38)' : 'rgba(190,145,70,.3)';
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x - tw / 2, y - 11, tw, 22, 11);
        else ctx.rect(x - tw / 2, y - 11, tw, 22);
        ctx.fill();
        ctx.fillStyle = '#efe4ff';
        ctx.fillText(txt, x, y + 1);
      });
    } else if (chapter === 3) {
      // two trails intertwining, little lights drifting up
      for (const [img, ph] of [[GOLD, 0], [VIOLET, Math.PI]]) {
        for (let i = 0; i <= 90; i++) {
          const u = i / 90, x = cx - span + u * span * 2;
          glow(img, x, sy0 + Math.sin(u * 9 + t * 1.5 + ph) * 26 * Math.sin(u * Math.PI), 5, Math.sin(u * Math.PI));
        }
      }
      for (let i = 0; i < 12; i++) {
        const u = (t * 0.07 + i / 12) % 1;
        const [hx, hy] = [w * ((i * 0.618) % 1) + Math.sin(t + i) * 12, h * (1 - u)];
        ctx.fillStyle = `rgba(255,170,205,${0.55 * Math.sin(u * Math.PI)})`;
        ctx.beginPath();
        for (let a = 0; a < 6.3; a += 0.25) {
          const [px, py] = heartPoint(a, 0.34);
          ctx.lineTo(hx + px, hy + py);
        }
        ctx.fill();
      }
      butterfly(cx, sy0 - 42 + Math.sin(t * 2) * 4, t * 3, -0.1, 1);
    } else if (chapter === 4) {
      leader(cx + Math.sin(t * 0.5) * w * 0.36, h * 0.5 + Math.sin(t * 0.83) * h * 0.3, 0.6);
    } else if (chapter === 5) {
      ctx.strokeStyle = 'rgba(180,196,255,.25)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const r of rain) {
        r.y = (r.y + r.v * dt) % 1;
        const x = r.x * w, y = r.y * h;
        ctx.moveTo(x, y);
        ctx.lineTo(x - r.l * 0.22, y + r.l);
      }
      ctx.stroke();
      // two of them, together at last
      const gap = 30 + 90 * Math.max(0, 1 - ct / 5);
      glow(GOLD, cx, sy0, 75, 0.25);
      butterfly(cx - gap, sy0 + Math.sin(t * 1.6) * 7, t * 6, 0.22, 0.85);
      butterfly(cx + gap, sy0 + Math.cos(t * 1.6) * 7, t * 6 + 1, -0.22, 0.85);
    } else {
      // finale: a heart of 19 stars, one for each year
      const size = Math.min(4.6, span / 34, h / 170);
      const n = reduceMotion ? 19 : Math.min(19, Math.floor(ct * 7));
      ctx.strokeStyle = 'rgba(210,175,255,.4)';
      ctx.beginPath();
      const pts = Array.from({ length: 19 }, (_, i) => {
        const [x, y] = heartPoint((i / 19) * Math.PI * 2, size);
        return [cx + x, sy0 + y];
      });
      pts.slice(0, n).forEach((p) => ctx.lineTo(...p));
      if (n === 19) ctx.closePath();
      ctx.stroke();
      glow(ROSE, cx, sy0, size * 22, 0.22);
      pts.slice(0, n).forEach((p, i) => glow(GOLD, ...p, 10 + 3 * Math.sin(t * 2.5 + i)));
      butterfly(cx, sy0 + Math.sin(t * 1.5) * 4, t * 3.2, 0, 0.95);
      if (ct > 3) {
        for (let i = 0; i < 9; i++) {
          const u = ((ct - 3) * 0.07 + i * 0.137) % 1;
          const side = i % 2 ? 1 : -1;
          butterfly(cx + side * (w * 0.38 + Math.sin(t + i) * w * 0.07), h * (1.05 - u * 1.15), t * 7 + i, side * -0.25, 0.3 + (i % 3) * 0.09);
        }
      }
    }

    // Dim the scene as text scrolls up over it
    const dim = Math.min(0.72, stageEl.scrollTop / 160);
    if (dim > 0) {
      ctx.fillStyle = `rgba(6,3,12,${dim})`;
      ctx.fillRect(0, 0, w, h);
    }
  }

  function resize() {
    w = modal.clientWidth;
    h = modal.clientHeight;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (reduceMotion) draw(0);
  }

  function frame(now) {
    const dt = Math.max(0, Math.min(0.05, (now - lastNow) / 1000));
    lastNow = now;
    t += dt;
    chapterTime += dt;
    draw(dt);
    rafId = requestAnimationFrame(frame);
  }

  function cleanup() {
    if (closed) return;
    closed = true;
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resize);
    window.removeEventListener('keydown', onKey);
    document.body.style.overflow = prevOverflow;
    modal.remove();
    opener?.focus?.();
    onClose?.();
  }
  modal.bfClose = cleanup;

  window.addEventListener('resize', resize);
  resize();
  goChapter(0);
  modal.focus();
  if (!reduceMotion) rafId = requestAnimationFrame(frame);
  return { close: cleanup };
}

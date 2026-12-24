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

export function openButterflyEffect({ onClose } = {}) {
  const old = document.getElementById('be-modal');
  if (old) old.remove();

  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const modal = document.createElement('div');
  modal.id = 'be-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-label', 'The Butterfly Effect — How My Universe Led Me to You');

  modal.innerHTML = `
    <canvas id="be-canvas"></canvas>
    <div class="be-top">
      <div class="be-brand">The Butterfly Effect</div>
      <div class="be-top-btns">
        <button type="button" id="be-replay" class="be-btn">Replay</button>
        <button type="button" id="be-skip" class="be-btn">Next</button>
        <button type="button" id="be-close" class="be-btn be-close">Close</button>
      </div>
    </div>
    <main class="be-stage" id="be-stage">
      <div class="be-kicker" id="be-kicker"></div>
      <h1 class="be-title" id="be-title"></h1>
      <div class="be-date" id="be-date"></div>
      <div class="be-copy" id="be-copy"></div>
      <div class="be-keepsakes" id="be-keepsakes" hidden></div>
      <div class="be-memory-toast" id="be-toast" hidden></div>
      <div class="be-finale" id="be-finale" hidden>And our story continues…</div>
    </main>
    <footer class="be-foot">
      <div class="be-dots" id="be-dots"></div>
      <small class="be-hint">Tap anywhere or swipe to continue</small>
    </footer>
  `;
  document.body.appendChild(modal);

  const canvas = modal.querySelector('#be-canvas');
  const ctx = canvas.getContext('2d', { alpha: false });
  const stageEl = modal.querySelector('#be-stage');
  const kickerEl = modal.querySelector('#be-kicker');
  const titleEl = modal.querySelector('#be-title');
  const dateEl = modal.querySelector('#be-date');
  const copyEl = modal.querySelector('#be-copy');
  const keepsEl = modal.querySelector('#be-keepsakes');
  const toastEl = modal.querySelector('#be-toast');
  const finaleEl = modal.querySelector('#be-finale');
  const dotsEl = modal.querySelector('#be-dots');
  const replayBtn = modal.querySelector('#be-replay');
  const skipBtn = modal.querySelector('#be-skip');
  const closeBtn = modal.querySelector('#be-close');

  // Build chapter indicator dots
  const dotBtns = CHAPTERS.map((c, idx) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'be-dot';
    b.title = c.title;
    b.setAttribute('aria-label', `Chapter ${c.num}: ${c.title}`);
    b.onclick = (e) => {
      e.stopPropagation();
      goChapter(idx);
    };
    dotsEl.appendChild(b);
    return b;
  });

  // Build floating interactive constellation keepsakes for Chapter 5
  const kNodes = KEEPSAKES.map((k, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'be-knode';
    btn.style.left = `${k.x}%`;
    btn.style.top = `${k.y}%`;
    btn.style.animationDelay = `${-i * 0.6}s`;
    btn.innerHTML = `<span class="be-kglyph">${k.glyph}</span><small>${k.label}</small>`;
    btn.onclick = (e) => {
      e.stopPropagation();
      kNodes.forEach((n) => n.classList.remove('active'));
      btn.classList.add('active');
      toastEl.hidden = false;
      toastEl.innerHTML = `<strong>${k.label}</strong><span>${k.note}</span>`;
    };
    keepsEl.appendChild(btn);
    return btn;
  });

  let chapter = 0;
  let chapterTime = 0;
  let globalTime = 0;
  let lastNow = performance.now();
  let rafId = 0;
  let closed = false;
  let w = 0,
    h = 0;

  // Ambient starfield, wisteria petals, and rain drops
  const stars = Array.from({ length: 120 }, (_, i) => ({
    x: ((i * 197.31) % 100) / 100,
    y: ((i * 131.73) % 100) / 100,
    r: 0.7 + (i % 3) * 0.55,
    ph: i * 1.1,
  }));
  const petals = Array.from({ length: 18 }, (_, i) => ({
    x: Math.random(),
    y: Math.random(),
    vy: 0.025 + Math.random() * 0.025,
    vx: -0.012 + Math.random() * 0.024,
    sz: 3 + Math.random() * 4,
    ph: i * 0.9,
  }));
  const rain = Array.from({ length: 90 }, () => ({
    x: Math.random(),
    y: Math.random(),
    l: 12 + Math.random() * 18,
    v: 0.55 + Math.random() * 0.45,
  }));
  // Butterfly-shaped constellation points for Chapter 7
  const butterflyStars = [];
  for (let i = 0; i < 19; i++) {
    const t = (i / 18) * Math.PI * 2;
    const r = Math.exp(Math.sin(t)) - 2 * Math.cos(4 * t) + Math.pow(Math.sin((2 * t - Math.PI) / 24), 5);
    butterflyStars.push({
      x: Math.cos(t) * r * 0.11,
      y: -Math.sin(t) * r * 0.11,
    });
  }

  function resize() {
    w = window.innerWidth;
    h = window.innerHeight;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  function goChapter(idx) {
    chapter = Math.max(0, Math.min(CHAPTERS.length - 1, idx));
    chapterTime = 0;
    const c = CHAPTERS[chapter];
    kickerEl.textContent = `CHAPTER ${c.num}`;
    titleEl.textContent = c.title;
    dateEl.textContent = c.date;
    copyEl.replaceChildren();
    c.lines.forEach((line, i) => {
      const p = document.createElement('p');
      p.textContent = line;
      p.style.animationDelay = `${0.15 + i * 0.45}s`;
      copyEl.appendChild(p);
    });
    keepsEl.hidden = !c.interactive;
    toastEl.hidden = true;
    finaleEl.hidden = !c.finale;
    dotBtns.forEach((b, i) => b.classList.toggle('active', i === chapter));
    skipBtn.textContent = chapter === CHAPTERS.length - 1 ? 'Restart' : 'Next';
    stageEl.classList.remove('be-fade');
    void stageEl.offsetWidth;
    stageEl.classList.add('be-fade');
  }
  goChapter(0);

  // Navigation: tap, swipe, buttons, keyboard
  let sx = 0;
  const onDown = (e) => {
    if (e.target.closest('button')) return;
    sx = e.clientX;
  };
  const onUp = (e) => {
    if (e.target.closest('button')) return;
    const dx = e.clientX - sx;
    if (Math.abs(dx) > 48) goChapter(dx < 0 ? chapter + 1 : chapter - 1);
    else if (chapter < CHAPTERS.length - 1) goChapter(chapter + 1);
  };
  modal.addEventListener('pointerdown', onDown);
  modal.addEventListener('pointerup', onUp);

  replayBtn.onclick = (e) => {
    e.stopPropagation();
    goChapter(0);
  };
  skipBtn.onclick = (e) => {
    e.stopPropagation();
    goChapter(chapter === CHAPTERS.length - 1 ? 0 : chapter + 1);
  };

  function cleanup() {
    if (closed) return;
    closed = true;
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resize);
    window.removeEventListener('keydown', onKey);
    modal.remove();
    onClose?.();
  }
  const onKey = (e) => {
    if (e.key === 'Escape') cleanup();
    else if (e.key === 'ArrowRight') goChapter(chapter + 1);
    else if (e.key === 'ArrowLeft') goChapter(chapter - 1);
  };
  window.addEventListener('keydown', onKey);
  closeBtn.onclick = (e) => {
    e.stopPropagation();
    cleanup();
  };

  // Smooth glowing lavender butterfly renderer
  function drawButterfly(bx, by, flap, rot = 0, scale = 1) {
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(rot);
    ctx.scale(scale, scale);
    const wSpread = 0.25 + 0.75 * Math.abs(Math.cos(flap));
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.scale(side * wSpread, 1);
      // Soft outer violet glow
      ctx.shadowColor = '#c7a6ff';
      ctx.shadowBlur = 18;
      // Upper forewing
      ctx.beginPath();
      ctx.moveTo(0, -2);
      ctx.bezierCurveTo(18, -28, 38, -20, 28, 2);
      ctx.bezierCurveTo(22, 8, 8, 6, 0, 2);
      ctx.closePath();
      const g1 = ctx.createLinearGradient(0, -20, 30, 6);
      g1.addColorStop(0, '#f3e8ff');
      g1.addColorStop(0.55, '#b68cff');
      g1.addColorStop(1, '#5e3ba8');
      ctx.fillStyle = g1;
      ctx.fill();
      ctx.strokeStyle = 'rgba(244,203,126,0.75)';
      ctx.lineWidth = 0.9;
      ctx.stroke();
      // Lower hindwing
      ctx.beginPath();
      ctx.moveTo(0, 2);
      ctx.bezierCurveTo(16, 4, 24, 20, 12, 24);
      ctx.bezierCurveTo(4, 26, 2, 14, 0, 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    ctx.shadowBlur = 6;
    ctx.fillStyle = '#f5d999';
    ctx.beginPath();
    ctx.ellipse(0, 2, 1.8, 8.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function frame(now) {
    if (closed) return;
    const dt = Math.min(0.05, (now - lastNow) * 0.001);
    lastNow = now;
    if (!reduceMotion) {
      globalTime += dt;
      chapterTime += dt;
    }

    // Velvet black background with subtle radial violet aura
    const bg = ctx.createRadialGradient(w * 0.5, h * 0.45, 20, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
    bg.addColorStop(0, '#130b20');
    bg.addColorStop(0.6, '#07040b');
    bg.addColorStop(1, '#020103');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle twinkling starfield
    for (const s of stars) {
      const a = 0.22 + 0.55 * (0.5 + 0.5 * Math.sin(globalTime * 1.8 + s.ph));
      ctx.fillStyle = `rgba(240,228,255,${a * 0.55})`;
      ctx.beginPath();
      ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Soft floating wisteria petals
    for (const p of petals) {
      if (!reduceMotion) {
        p.y = (p.y + p.vy * dt) % 1.05;
        p.x = (p.x + p.vx * dt + 1) % 1;
      }
      ctx.save();
      ctx.translate(p.x * w, p.y * h);
      ctx.rotate(Math.sin(globalTime + p.ph) * 0.6);
      ctx.fillStyle = 'rgba(205,172,250,0.22)';
      ctx.beginPath();
      ctx.ellipse(0, 0, p.sz, p.sz * 0.45, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Chapter-specific luminous trails & storytelling canvas
    const cx = w * 0.5,
      cy = h * 0.46;
    const flap = globalTime * 6.5;

    if (chapter === 0) {
      // Two distant stars travelling independently
      const sx1 = w * 0.2 + Math.sin(globalTime * 0.55) * 26;
      const sy1 = h * 0.34 + Math.cos(globalTime * 0.45) * 18;
      const sx2 = w * 0.8 + Math.cos(globalTime * 0.5) * 26;
      const sy2 = h * 0.38 + Math.sin(globalTime * 0.6) * 20;
      for (const [x, y, col] of [[sx1, sy1, '#f4cb7e'], [sx2, sy2, '#d5a8ff']]) {
        ctx.shadowColor = col;
        ctx.shadowBlur = 22;
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(x, y, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      drawButterfly(cx + Math.sin(globalTime * 0.8) * 30, h * 0.24, flap, Math.sin(globalTime) * 0.2, 0.9);
    } else if (chapter === 1) {
      // Butterfly connects the two star trails
      const p1 = [w * 0.22, h * 0.28];
      const p2 = [w * 0.78, h * 0.28];
      ctx.strokeStyle = 'rgba(202,168,255,0.45)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(p1[0], p1[1]);
      ctx.quadraticCurveTo(cx, h * 0.16, p2[0], p2[1]);
      ctx.stroke();
      const t = 0.5 + 0.46 * Math.sin(globalTime * 0.9);
      const bx = (1 - t) * (1 - t) * p1[0] + 2 * (1 - t) * t * cx + t * t * p2[0];
      const by = (1 - t) * (1 - t) * p1[1] + 2 * (1 - t) * t * (h * 0.16) + t * t * p2[1];
      drawButterfly(bx, by, flap, Math.cos(globalTime * 0.9) * 0.25, 1.0);
    } else if (chapter === 2) {
      // Accelerating clock ring + floating tiny message words
      const r = Math.min(w, h) * 0.14;
      ctx.strokeStyle = 'rgba(244,203,126,0.35)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(cx, h * 0.24, r, 0, Math.PI * 2);
      ctx.stroke();
      const hand = globalTime * 3.8;
      ctx.beginPath();
      ctx.moveTo(cx, h * 0.24);
      ctx.lineTo(cx + Math.cos(hand) * r * 0.72, h * 0.24 + Math.sin(hand) * r * 0.72);
      ctx.stroke();
      ctx.font = 'italic 12px Georgia, serif';
      ctx.textAlign = 'center';
      CHAT_SNIPPETS.forEach((txt, i) => {
        const ang = (i / CHAT_SNIPPETS.length) * Math.PI * 2 + globalTime * 0.35;
        const a = 0.25 + 0.45 * Math.sin(globalTime * 2 + i);
        ctx.fillStyle = `rgba(218,190,255,${a})`;
        ctx.fillText(txt, cx + Math.cos(ang) * (r + 56), h * 0.24 + Math.sin(ang) * (r * 0.75 + 16));
      });
      drawButterfly(cx + Math.cos(globalTime) * (r + 12), h * 0.24 + Math.sin(globalTime) * 18, flap, 0.2, 0.85);
    } else if (chapter === 3) {
      // Two luminous intertwined sine trails
      for (const [col, ph] of [['#f4cb7e', 0], ['#cfa8ff', Math.PI]]) {
        ctx.strokeStyle = col;
        ctx.globalAlpha = 0.55;
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let x = w * 0.1; x <= w * 0.9; x += 10) {
          const y = h * 0.22 + Math.sin(x * 0.012 + globalTime * 1.4 + ph) * 18;
          if (x === w * 0.1) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      drawButterfly(cx, h * 0.2 + Math.sin(globalTime * 2) * 4, globalTime * 2.4, -0.1, 1.15);
    } else if (chapter === 4) {
      // Gentle butterfly orbiting inside the constellation of keepsakes
      const bx = cx + Math.sin(globalTime * 0.55) * w * 0.18;
      const by = cy + Math.cos(globalTime * 0.75) * h * 0.14;
      drawButterfly(bx, by, flap, Math.cos(globalTime * 0.55) * 0.3, 1.0);
    } else if (chapter === 5) {
      // Rain streaks + gentle drifting girl silhouette aura
      ctx.strokeStyle = 'rgba(195,180,240,0.22)';
      ctx.lineWidth = 1;
      for (const r of rain) {
        if (!reduceMotion) r.y = (r.y + r.v * dt) % 1;
        const rx = r.x * w,
          ry = r.y * h;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - 4, ry + r.l);
        ctx.stroke();
      }
      drawButterfly(cx + Math.sin(globalTime * 0.9) * 40, h * 0.22, flap * 0.85, 0.15, 0.95);
    } else {
      // Finale: giant butterfly-shaped constellation + 19 glowing stars
      ctx.save();
      ctx.translate(cx, h * 0.25);
      const scale = Math.min(w, h) * 0.65;
      ctx.strokeStyle = 'rgba(202,168,255,0.28)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      butterflyStars.forEach((pt, i) => {
        const px = pt.x * scale,
          py = pt.y * scale;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.closePath();
      ctx.stroke();
      butterflyStars.forEach((pt, i) => {
        const tw = 0.6 + 0.4 * Math.sin(globalTime * 2.5 + i);
        ctx.shadowColor = '#f4cb7e';
        ctx.shadowBlur = 12;
        ctx.fillStyle = `rgba(255,232,175,${tw})`;
        ctx.beginPath();
        ctx.arc(pt.x * scale, pt.y * scale, 2.8, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.shadowBlur = 0;
      ctx.restore();
      drawButterfly(cx, h * 0.25 + Math.sin(globalTime * 1.5) * 6, globalTime * 3.2, 0, 1.1);
    }

    rafId = requestAnimationFrame(frame);
  }

  rafId = requestAnimationFrame(frame);
  return { close: cleanup };
}

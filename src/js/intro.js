/**
 * Scrapbook Birthday Loading Intro for Our House.
 * Warm cream polka-dot & blush gingham collage aesthetic with cutout magazine
 * lettering, a taped real polaroid memory, swaying top ribbons, a rose-gold
 * loading progress bar, and a seamless curtain-fade transition into the 3D house.
 */

const LETTER_STYLES = [
  { bg: '#2c1e24', fg: '#fff6ee', rot: -6 },
  { bg: '#e67da4', fg: '#ffffff', rot: 4 },
  { bg: '#f5cb78', fg: '#331e18', rot: -3 },
  { bg: '#fff9f2', fg: '#782842', rot: 5 },
  { bg: '#9b7ec8', fg: '#ffffff', rot: -4 },
];

function makeCutoutWord(word, offset = 0) {
  const wrap = document.createElement('span');
  wrap.className = 'intro-cutout-word';
  [...word].forEach((ch, idx) => {
    const span = document.createElement('span');
    if (ch === ' ') {
      span.className = 'intro-cutout-space';
      wrap.appendChild(span);
      return;
    }
    const st = LETTER_STYLES[(idx + offset) % LETTER_STYLES.length];
    span.className = 'intro-cutout-letter';
    span.textContent = ch;
    span.style.background = st.bg;
    span.style.color = st.fg;
    span.style.setProperty('--rot', `${st.rot}deg`);
    span.style.animationDelay = `${0.55 + (idx + offset) * 0.055}s`;
    wrap.appendChild(span);
  });
  return wrap;
}

export function mountScrapbookIntro(gift) {
  const existing = document.getElementById('scrapbook-intro');
  if (existing) existing.remove();

  const fromName = gift?.from || 'Aryan';
  const toName = gift?.to || 'My Love';
  const photoUrl = (gift?.pics && gift.pics[0]) || './images/gallery/photo-01.webp';

  const overlay = document.createElement('div');
  overlay.id = 'scrapbook-intro';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-label', 'Welcome to Our House');

  overlay.innerHTML = `
    <div class="intro-gingham intro-gingham-tl" aria-hidden="true"></div>
    <div class="intro-gingham intro-gingham-br" aria-hidden="true"></div>
    <div class="intro-ribbon intro-ribbon-l" aria-hidden="true"><i></i><i></i></div>
    <div class="intro-ribbon intro-ribbon-r" aria-hidden="true"><i></i><i></i></div>
    <div class="intro-stage">
      <figure class="intro-polaroid">
        <span class="intro-tape intro-tape-l" aria-hidden="true"></span>
        <span class="intro-tape intro-tape-r" aria-hidden="true"></span>
        <div class="intro-photo-frame">
          <img src="${photoUrl}" alt="A favourite memory together" />
        </div>
        <figcaption class="intro-polaroid-cap"></figcaption>
      </figure>
      <div class="intro-copy">
        <div class="intro-stamp">OUR HOUSE &nbsp;·&nbsp; FOR</div>
        <div class="intro-title-row" id="intro-row-1"></div>
        <div class="intro-title-row" id="intro-row-2"></div>
        <p class="intro-sub"></p>
        <div class="intro-progress-wrap">
          <div class="intro-progress-bar"><span class="intro-progress-fill"></span></div>
          <small class="intro-status">Turning on the lights…</small>
        </div>
        <button type="button" class="intro-enter">Enter Our House</button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  // Set user strings safely via textContent
  overlay.querySelector('.intro-polaroid-cap').textContent = `For ${toName} ♡`;
  overlay.querySelector('.intro-stamp').textContent = `OUR HOUSE  ·  ${toName.toUpperCase()}`;
  overlay.querySelector('.intro-sub').textContent = `Made with love by ${fromName} for your 19th birthday`;

  const row1 = overlay.querySelector('#intro-row-1');
  const row2 = overlay.querySelector('#intro-row-2');
  row1.appendChild(makeCutoutWord('HAPPY', 0));
  row2.appendChild(makeCutoutWord('19TH', 2));
  const gap = document.createElement('span');
  gap.className = 'intro-cutout-space';
  row2.appendChild(gap);
  row2.appendChild(makeCutoutWord('DAY', 6));

  const fill = overlay.querySelector('.intro-progress-fill');
  const status = overlay.querySelector('.intro-status');
  const enterBtn = overlay.querySelector('.intro-enter');

  const steps = [
    [0.2, 'Setting out the warm lights…'],
    [0.48, 'Hanging our photos on the walls…'],
    [0.76, 'Lighting the 19 candles…'],
    [1.0, 'Welcome home ♡'],
  ];

  let dismissed = false;
  const timers = [];

  function dismiss() {
    if (dismissed) return;
    dismissed = true;
    timers.forEach((id) => clearTimeout(id));
    overlay.classList.add('intro-leaving');
    setTimeout(() => overlay.remove(), 920);
  }

  enterBtn.onclick = () => {
    if (window.matchMedia('(pointer: coarse)').matches) {
      window.__enterFullscreen__?.();
    }
    dismiss();
  };
  overlay.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === 'Escape') dismiss();
  });

  // Smooth progress milestones
  steps.forEach(([pct, label], i) => {
    timers.push(
      setTimeout(() => {
        fill.style.width = `${pct * 100}%`;
        status.textContent = label;
      }, 450 + i * 780),
    );
  });

  // Reveal CTA cleanly near completion & auto-transition into the 3D house
  timers.push(
    setTimeout(() => {
      overlay.classList.add('intro-ready');
    }, 2600),
  );
  timers.push(setTimeout(dismiss, 4500));

  return { dismiss };
}

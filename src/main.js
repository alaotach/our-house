import './styles/main.css';
import { startOurHouse } from './js/app.js';
import { mountScrapbookIntro } from './js/intro.js';

async function loadGiftConfig() {
  try {
    const res = await fetch('./data/gift.json', { cache: 'no-cache' });
    if (!res.ok) return null;
    return await res.json();
  } catch (err) {
    console.warn('Could not load ./data/gift.json, falling back to browser editor mode.', err);
    return null;
  }
}

async function boot() {
  const gift = await loadGiftConfig();
  window.__OUR_HOUSE_GIFT__ = gift;
  const rp = document.getElementById('rotate-prompt');
  const rpBtn = document.getElementById('rp-dismiss');
  if (rp && rpBtn) {
    rpBtn.onclick = () => {
      document.body.classList.add('rp-dismissed');
      rp.hidden = true;
    };
    const syncRotate = () => {
      const coarse = window.matchMedia('(pointer: coarse)').matches;
      const portrait = window.innerHeight > window.innerWidth && window.innerWidth < 820;
      rp.hidden = !(coarse && portrait && !document.body.classList.contains('rp-dismissed'));
    };
    window.addEventListener('resize', syncRotate);
    window.addEventListener('orientationchange', syncRotate);
    syncRotate();
  }
  mountScrapbookIntro(gift);
  startOurHouse();
}

boot();

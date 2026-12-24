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
  mountScrapbookIntro(gift);
  startOurHouse();
}

boot();

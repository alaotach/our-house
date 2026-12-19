import { dancePose } from './motion.js';

export const BEAT = 0.64;
export const COUNT = 19;
const notes = [60, 64, 67, 71, 69, 67, 64, 62, 57, 60, 64, 67, 65, 64, 62, 59, 60, 67, 72];

export function scoreBeat(beat, lastHit) {
  const index = Math.round(beat);
  if (index < 1 || index > COUNT || index <= lastHit) return null;
  const error = Math.abs(index - beat) * BEAT;
  return error > 0.195 ? null : { index, perfect: error <= 0.086 };
}

export function createDuet(her, him, { chime, burst, save, load, stop }) {
  const tray = document.createElement('section');
  tray.id = 'duet';
  tray.hidden = true;
  tray.innerHTML = `
    <div class="duet-title"><span>Our duet</span><output></output></div>
    <button class="beat-pad" type="button">
      <i class="target"></i><i class="runner"></i>
      <span>Tap on the beat</span>
    </button>
    <div class="duet-feedback" role="status"></div>
    <button class="duet-close" type="button" aria-label="Stop dancing">×</button>`;
  document.body.append(tray);
  const pad = tray.querySelector('.beat-pad');
  const label = pad.querySelector('span');
  const cursor = pad.querySelector('.runner');
  const info = tray.querySelector('.duet-feedback');
  const score = tray.querySelector('output');
  let best = Number(load('duet-best', 0)) || 0;
  let beat, previous, lastHit, hits, streak, accent, ended;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  function reset() {
    beat = previous = lastHit = hits = streak = accent = 0;
    ended = false;
    tray.hidden = false;
    document.body.classList.add('dancing');
    info.textContent = 'Tap or press Space when the rings meet';
    label.textContent = 'Tap';
    score.textContent = '0 / 19';
    pad.classList.remove('complete');
  }
  function hide() {
    tray.hidden = true;
    document.body.classList.remove('dancing');
  }
  function hit() {
    if (tray.hidden) return;
    if (ended) return reset();
    const result = scoreBeat(beat, lastHit);
    if (!result) {
      if (Math.round(beat) !== lastHit) info.textContent = 'Wait for the gold ring';
      return;
    }
    streak = lastHit === result.index - 1 ? streak + 1 : 1;
    lastHit = result.index;
    hits++;
    accent = 1;
    chime([notes[lastHit - 1] + 12]);
    info.textContent =
      (result.perfect ? 'Perfect' : 'In time') + (streak > 1 ? '  ·  ' + streak + ' in a row' : '');
    score.textContent = hits + ' / 19';
    if (streak % 5 === 0 && !reduced.matches) burst(10);
  }
  function finish() {
    ended = true;
    best = Math.max(hits, best);
    save('duet-best', best);
    label.textContent = 'Again';
    pad.classList.add('complete');
    info.textContent =
      (hits === COUNT ? 'All 19 together!' : 'Best  ' + best + ' / 19') + '   ·   G to stop';
    if (hits >= 10) {
      chime([60, 64, 67, 72]);
      if (!reduced.matches) burst(40);
    }
  }
  function update(dt, mode) {
    if (mode !== 'dance') {
      if (!tray.hidden) hide();
      return;
    }
    if (tray.hidden) reset();
    beat += dt / BEAT;
    accent = Math.max(0, accent - dt * 3.5);
    dancePose(her.rig, 1, beat, accent);
    dancePose(him.rig, -1, beat, accent);
    if (ended) return;
    if (beat > COUNT + 0.44) return finish();
    const index = Math.floor(beat);
    if (index > previous && index <= COUNT) {
      chime([notes[index - 1]]);
      previous = index;
    }
    const delta = Math.abs(beat - Math.round(beat));
    const progress = (beat + 0.24) % 1;
    cursor.style.transform = 'scale(' + (reduced.matches ? 1 : 1 + (0.24 - progress) * 0.67) + ')';
    pad.classList.toggle('now', beat > 0.65 && delta < 0.24);
    pad.classList.toggle('scored', accent > 0.25);
  }
  pad.onclick = hit;
  tray.querySelector('.duet-close').onclick = stop;
  window.addEventListener('keydown', (event) => {
    if (tray.hidden || document.querySelector('dialog[open]')) return;
    if (event.code === 'Space') {
      event.preventDefault();
      if (!event.repeat) hit();
    } else if (event.key === 'Escape') stop();
  });
  return { update, hide };
}

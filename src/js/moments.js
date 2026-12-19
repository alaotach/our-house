/**
 * Couple interaction bar & floating heart/bubble particles for the
 * Bathtub and Rain Shower in Our House.
 */

const BATH_MOMENTS = [
  { id: 'splash', label: 'Splash', line: 'Hey! Not my hair! Okay, now you’re getting it ♡', notes: [72, 76, 79, 84], fx: 'bubble' },
  { id: 'hug', label: 'Hug', line: 'Warm water, warm arms. Perfect.', notes: [64, 67, 71, 76], fx: 'heart' },
  { id: 'kiss', label: 'Kiss', line: 'Come here, you ♡', notes: [67, 71, 74, 79, 83], fx: 'heart' },
  { id: 'cuddle', label: 'Lean on shoulder', line: 'Could stay right here forever.', notes: [60, 64, 67, 72], fx: 'heart' },
  { id: 'wash', label: 'Wash hair', line: 'Close your eyes, I got the bubbles ♡', notes: [65, 69, 72, 76], fx: 'bubble' },
  { id: 'sleep', label: 'Sleep side by side', line: 'Just five more minutes like this...', notes: [57, 60, 64, 69], fx: 'zzz' },
];

const SHOWER_MOMENTS = [
  { id: 'hug', label: 'Warm hug', line: 'Warmest place in the world ♡', notes: [64, 67, 71, 76], fx: 'heart' },
  { id: 'kiss', label: 'Kiss', line: 'Kissing in the rain, right at home ♡', notes: [67, 71, 74, 79, 83], fx: 'heart' },
  { id: 'splash', label: 'Playful splash', line: 'Hey! You’re hogging the warm water!', notes: [72, 76, 79, 84], fx: 'bubble' },
  { id: 'wash', label: 'Wash hair', line: 'Hold still, look at all that foam.', notes: [65, 69, 72, 76], fx: 'bubble' },
  { id: 'sway', label: 'Slow sway', line: 'One slow dance in the steam ♡', notes: [62, 66, 69, 74], fx: 'heart' },
];

export function createCoupleMomentsBar({ onMoment, onExit }) {
  let bar = document.getElementById('couple-bar');
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'couple-bar';
    bar.hidden = true;
    bar.setAttribute('aria-label', 'Couple moments');
    document.body.appendChild(bar);
  }

  let fxLayer = document.getElementById('couple-fx');
  if (!fxLayer) {
    fxLayer = document.createElement('div');
    fxLayer.id = 'couple-fx';
    fxLayer.setAttribute('aria-hidden', 'true');
    document.body.appendChild(fxLayer);
  }

  let currentMode = '';
  let activeMoment = '';

  function spawnFx(type = 'heart', count = 10) {
    const glyphs = type === 'bubble' ? ['○', '◌', '◦'] : type === 'zzz' ? ['z', 'Z', '·'] : ['♥', '♡'];
    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.className = 'cfx cfx-' + type;
      el.textContent = glyphs[i % glyphs.length];
      el.style.left = (36 + Math.random() * 28) + '%';
      el.style.top = (38 + Math.random() * 20) + '%';
      el.style.animationDelay = (i * 90) + 'ms';
      el.style.fontSize = (type === 'bubble' ? 18 + Math.random() * 14 : 16 + Math.random() * 14) + 'px';
      fxLayer.appendChild(el);
      setTimeout(() => el.remove(), 2400);
    }
  }

  function render(mode) {
    currentMode = mode;
    if (!mode) {
      bar.hidden = true;
      bar.replaceChildren();
      activeMoment = '';
      return;
    }

    const list = mode === 'shower' ? SHOWER_MOMENTS : BATH_MOMENTS;
    bar.replaceChildren();

    const title = document.createElement('span');
    title.className = 'cb-title';
    title.textContent = mode === 'shower' ? 'In the shower' : 'In the bathtub';
    bar.appendChild(title);

    for (const m of list) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cb-btn' + (activeMoment === m.id ? ' active' : '');
      btn.textContent = m.label;
      btn.onclick = () => {
        activeMoment = m.id;
        spawnFx(m.fx, m.id === 'splash' ? 14 : 9);
        onMoment?.(mode, m);
        render(mode);
      };
      bar.appendChild(btn);
    }

    const exit = document.createElement('button');
    exit.type = 'button';
    exit.className = 'cb-btn cb-exit';
    exit.textContent = 'Step out';
    exit.onclick = () => {
      activeMoment = '';
      render('');
      onExit?.(mode);
    };
    bar.appendChild(exit);

    bar.hidden = false;
  }

  return { show: render, hide: () => render(''), spawnFx, getMode: () => currentMode };
}

import '../styles/play.css';
export function weather(vn) {
  const c = document.createElement('canvas');
  c.width = 384;
  c.height = 256;
  const ctx = c.getContext('2d'),
    glass = vn(c, 0.96);
  const drops = Array.from({ length: 180 }, () => [
    Math.random() * 400,
    Math.random() * 300,
    Math.random() ** 3,
  ]);
  let mode = 'Clear',
    next = 0,
    flash = 0,
    thunder = 10,
    crackle = 1,
    audio;
  function setup(ac) {
    const buffer = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate),
      data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    function layer(freq) {
      const src = ac.createBufferSource(),
        filter = ac.createBiquadFilter(),
        gain = ac.createGain();
      filter.frequency.value = freq;
      gain.gain.value = 0;
      src.buffer = buffer;
      src.loop = true;
      src.connect(filter).connect(gain).connect(ac.destination);
      src.start(0, Math.random());
      return gain.gain;
    }
    return { rain: layer(2900), fire: layer(480), pop: layer(5400), rumble: layer(95) };
  }
  return {
    glass,
    get mode() {
      return mode;
    },
    set(value) {
      if (['Clear', 'Rain', 'Storm'].includes(value)) {
        mode = value;
        next = 0;
        thunder = 2;
        flash = 0;
      }
    },
    tick(t, ac, sound, fire) {
      const wet = mode !== 'Clear',
        storm = mode === 'Storm';
      if (t < next) return;
      next = t + (wet ? 0.05 : 0.12);
      if (storm && t > thunder) {
        flash = t;
        thunder = t + 9 + Math.random() * 13;
      }
      glass.visible = wet;
      if (wet) {
        const dt = t - flash;
        ctx.fillStyle = storm ? '#071630b8' : '#233b5655';
        ctx.clearRect(0, 0, 384, 256);
        ctx.fillRect(0, 0, 384, 256);
        if (flash && dt < 0.24) {
          ctx.fillStyle = 'rgba(203,218,255,' + 0.27 * (1 - dt / 0.24) + ')';
          ctx.fillRect(0, 0, 384, 256);
        }
        ctx.strokeStyle = '#b4daf490';
        ctx.beginPath();
        for (const [x, y, s] of drops) {
          const h = (y + t * (6 + 190 * s) * (storm ? 1.55 : 1)) % 300;
          ctx.moveTo(x - h * 0.05, h);
          ctx.lineTo(x - h * 0.05 + s, h - 1 - 16 * s);
        }
        ctx.stroke();
        glass.map.needsUpdate = true;
      }
      if (!ac || ac.state !== 'running') return;
      if (!audio) audio = setup(ac);
      const now = ac.currentTime;
      const level = (gain, v) => gain.setTargetAtTime(sound ? v : 0, now, 0.08);
      level(audio.rain, wet ? (storm ? 0.087 : 0.052) : 0);
      level(audio.fire, fire ? 0.09 : 0);
      level(audio.rumble, flash && t > flash + 0.58 ? 0.48 * Math.exp(-(t - flash - 0.58) * 1.6) : 0);
      if (fire && sound && t > crackle) {
        crackle = t + 0.1 + Math.random() ** 2 * 0.83;
        audio.pop.setValueAtTime(0.027 + Math.random() * 0.069, now);
        audio.pop.setTargetAtTime(0, now, 0.012);
      }
    },
  };
}
export function controls({ net, climate, room, actions, visit, run, weatherChange, load, save }) {
  const pad = document.createElement('div');
  pad.id = 'play-pad';
  pad.innerHTML =
    '<button id="sprint" aria-pressed="false">» Sprint</button><button id="play-menu">Play</button>';
  document.body.append(pad);
  const [sprint, play] = pad.children;
  let surprises = load('surprises', 'on') !== 'off';
  sprint.onclick = () =>
    sprint.setAttribute('aria-pressed', String(sprint.getAttribute('aria-pressed') !== 'true'));
  const menu = document.createElement('dialog');
  menu.id = 'activities';
  document.body.append(menu);
  function open() {
    menu.innerHTML = '<button class="close" aria-label="Close">×</button><h2></h2>';
    menu.firstChild.onclick = () => menu.close();
    menu.lastChild.textContent = net.online
      ? net.guest
        ? 'Playing as Aryan'
        : 'Playing as My Love'
      : 'Single player';
    let grid;
    function row(title) {
      const h = document.createElement('h3');
      h.textContent = title;
      grid = document.createElement('section');
      menu.append(h, grid);
    }
    function add(title, fn, selected) {
      const b = document.createElement('button');
      b.textContent = title;
      b.onclick = () => {
        menu.close();
        fn();
      };
      if (selected != null) b.setAttribute('aria-pressed', selected);
      grid.append(b);
    }
    row(room());
    add(net.online ? 'Connection · Solo' : 'Play together', net.open);
    if (net.online && net.remote) add('Meet partner', () => visit(net.remote.room));
    add('Forehead kiss', () => run('kiss'));
    for (const id of [
      'hug',
      'dance',
      'sit',
      'map',
      'wardrobe-btn',
      'bday-btn',
      'music',
      'effects',
      'help',
    ]) {
      const b = document.getElementById(id);
      if (b && !b.hidden)
        add(
          {
            hug: 'Hug',
            dance: 'Dance',
            sit: 'Sit together',
            map: 'Rooms',
            'wardrobe-btn': 'Outfits',
            'bday-btn': 'Birthday',
            music: 'Music',
            effects: 'Sound effects',
            help: 'Controls',
          }[id] ||
            b.textContent.trim() ||
            id,
          () => b.click(),
        );
    }
    row('Around the house');
    for (const [label, fn] of actions()) add(label, fn);
    row('Weather');
    for (const mode of ['Clear', 'Rain', 'Storm'])
      add(mode, () => weatherChange(mode), climate.mode === mode);
    if (!net.online)
      add(
        'Surprise hugs & kisses ' + (surprises ? '· On' : '· Off'),
        () => {
          surprises = !surprises;
          save('surprises', surprises ? 'on' : 'off');
        },
        surprises,
      );
    row('In this room');
    for (const item of actions(true)) add(...item);
    menu.showModal();
  }
  play.onclick = open;
  return {
    get sprint() {
      return sprint.getAttribute('aria-pressed') === 'true';
    },
    get surprises() {
      return surprises;
    },
    wish(launch) {
      const d = document.createElement('dialog');
      d.className = 'letter-paper';
      d.innerHTML =
        '<button class="close">×</button><h2>Under the same sky</h2><textarea maxlength="240" placeholder="Write a wish…"></textarea><p>Saved only on this device.</p><button>Send a shooting star</button>';
      const input = d.querySelector('textarea');
      d.firstChild.onclick = () => d.close();
      const wishes = load('wishes', []);
      d.lastChild.onclick = () => {
        if (input.value.trim()) save('wishes', [...wishes, input.value.trim()].slice(-30));
        d.close();
        launch();
      };
      for (const note of wishes.slice().reverse()) {
        const p = document.createElement('p');
        p.textContent = note;
        d.append(p);
      }
      d.onclose = () => d.remove();
      document.body.append(d);
      d.showModal();
    },
  };
}

import tracks from '../data/bts.json' with { type: 'json' };

export function nextReady(index, ready) {
  for (let n = 1; n <= tracks.length; n++) {
    const i = (index + n) % tracks.length;
    if (ready(i)) return i;
  }
  return -1;
}
function art(i, disc = false) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 512;
  const c = canvas.getContext('2d'),
    color = tracks[i].color;
  function dot(x, y, r, ink) {
    c.fillStyle = ink;
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
  }
  if (disc) {
    dot(256, 256, 255, '#111016');
    const shine = c.createConicGradient(0, 256, 256);
    [
      '#17161c',
      '#524853',
      '#15141a',
      '#09080d',
      '#17161c',
      '#524853',
      '#15141a',
      '#09080d',
      '#17161c',
    ].forEach((v, j) => shine.addColorStop(j / 8, v));
    dot(256, 256, 251, shine);
    for (let j = 120; j < 250; j += 5) {
      c.strokeStyle = '#0007';
      c.beginPath();
      c.arc(256, 256, j, 0, Math.PI * 2);
      c.stroke();
    }
    dot(256, 256, 115, color);
    c.fillStyle = '#2a172b';
    for (const s of [-1, 1]) {
      c.beginPath();
      c.moveTo(256 + s * 8, 217);
      c.lineTo(256 + s * 49, 195);
      c.lineTo(256 + s * 49, 305);
      c.lineTo(256 + s * 8, 321);
      c.fill();
    }
    dot(256, 256, 10, '#ffdea5');
  } else {
    const sky = c.createLinearGradient(0, 0, 0, 420);
    sky.addColorStop(0, '#1d193b');
    sky.addColorStop(0.65, color);
    sky.addColorStop(1, '#ffcb83');
    c.fillStyle = sky;
    c.fillRect(0, 0, 512, 512);
    for (let j = 1; j < 134; j++) dot((j * 173) % 510, (j * j * 43) % 324, j % 7 === 0 ? 2 : 1, '#ffeed5');
    dot(95 + ((i * 61) % 322), 109, 45, '#ffe5af');
    for (let j = 0; j < 4; j++) {
      c.fillStyle = ['#76496888', '#533357ca', '#35213f', '#21162c'][j];
      c.beginPath();
      c.moveTo(0, 512);
      for (let x = 0; x <= 512; x++)
        c.lineTo(x, 325 + j * 45 + 35 * Math.sin(x / 60 + j + i) + 12 * Math.cos(x / 29 + j));
      c.lineTo(512, 512);
      c.fill();
    }
  }
  return canvas;
}
export function createMagnet({ ut, Qt, ne, vn, Ve, Et, load, save, stopAmbient, open }) {
  const audio = new Audio(),
    files = new Map();
  const path = (i) => files.get(i) || tracks[i].src;
  let index = Math.max(
      0,
      tracks.findIndex((t) => t.title === load('bts-record', '')),
    ),
    ui,
    platter,
    sleeve,
    face,
    error = '',
    flip = 0;
  const mini = document.createElement('button');
  mini.id = 'bts-mini';
  mini.hidden = true;
  mini.onclick = open;
  document.body.append(mini);
  function mount(door) {
    const body = ut(door, 0.65, 1.38, 0.09);
    Qt(body, 0, 0, 0.035, 0.79, 0.91, 0.09, Ve(0xffc676), 0.035);
    Qt(body, 0, 0, 0.083, 0.752, 0.872, 0.018, Ve(0xffe3ac), 0.009);
    for (const x of [-0.34, 0.34])
      for (const y of [-0.399, 0.399])
        Et(body, x, y, 0.098, 0.016, 0.012, 0x855834).rotation.x = Math.PI / 2;
    sleeve = ne(body, 0, 0.02, 0.095, 0.614, 0.614, vn(art(index)));
    platter = ut(body, 0, 0.02, 0.115);
    Et(platter, 0, 0, 0, 0.215, 0.035, 0x211a1a).rotation.x = Math.PI / 2;
    face = ne(platter, 0, 0, 0.02, 0.434, 0.434, vn(art(index, true), 0.999));
    const strip = document.createElement('canvas');
    strip.width = 512;
    strip.height = 80;
    const c = strip.getContext('2d');
    c.textAlign = 'center';
    c.fillStyle = '#382435';
    c.font = 'bold 44px serif';
    c.fillText('◂◂      ▸      ▸▸', 256, 56);
    ne(body, 0, -0.359, 0.1, 0.51, 0.08, vn(strip, 0.999));
    const header = document.createElement('canvas');
    header.width = 512;
    header.height = 80;
    const title = header.getContext('2d');
    title.textAlign = 'center';
    title.fillStyle = '#382435';
    title.font = 'bold 42px Georgia';
    title.fillText('B T S   •   0 6 1 3', 256, 55);
    ne(body, 0, 0.37, 0.1, 0.52, 0.08, vn(header, 0.999));

    for (let j = 0; j < 8; j++) {
      const x = 1.19 + (j % 2) * 0.271,
        y = 1.79 - Math.floor(j / 2) * 0.273;
      Et(door, x, y, 0.108, 0.122, 0.043, 0x141113).rotation.x = Math.PI / 2;
      const record = ne(door, x, y, 0.132, 0.242, 0.242, vn(art(j, true), 0.999));
      record.userData.action = {
        key: 'record',
        label: () => tracks[j].title,
        fn: () => {
          open();
          select(j, true);
        },
      };
    }
    return body;
  }
  function redraw() {
    for (const [mesh, disc] of [
      [sleeve, false],
      [face, true],
    ]) {
      if (!mesh) continue;
      const map = mesh.material.map;
      map.image = art(index, disc);
      map.needsUpdate = true;
    }
    flip = 1;
  }
  function update(dt) {
    if (!platter) return;
    if (!audio.paused) platter.rotation.z -= dt * 1.65;
    if (flip > 0) {
      flip = Math.max(0, flip - dt * 2.2);
      platter.position.z = 0.115 + 0.14 * Math.sin(Math.PI * flip);
    }
  }
  const clock = (t) =>
    Number.isFinite(t) ? Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0') : '–:––';
  function progress() {
    if (!ui?.isConnected) return;
    const slider = ui.querySelector('input[type=range]');
    slider.disabled = !audio.duration || !Number.isFinite(audio.duration);
    slider.value = slider.disabled ? 0 : (audio.currentTime / audio.duration) * 1000;
    ui.querySelector('time').textContent = clock(audio.currentTime) + ' / ' + clock(audio.duration);
  }
  function sync() {
    const song = tracks[index],
      playing = !audio.paused;
    mini.hidden = !playing;
    mini.textContent = '♫  ' + song.title;
    if (!ui?.isConnected) return;
    ui.classList.toggle('spinning', playing);
    ui.querySelector('h3').textContent = song.title;
    ui.querySelector('small').textContent = song.album;
    ui.querySelector('.deck-play').textContent = playing ? 'Ⅱ' : '▸';
    ui.querySelector('.deck-play').setAttribute('aria-label', playing ? 'Pause' : 'Play');
    ui.querySelector('output').textContent =
      error ||
      (!path(index)
        ? 'Choose an audio file to play this record.'
        : playing
          ? 'Now playing'
          : audio.ended
            ? 'Finished'
            : 'Ready to play');
    ui.querySelectorAll('.track-row').forEach((b, i) => {
      b.setAttribute('aria-pressed', i === index);
      b.lastChild.textContent =
        playing && index === i ? '♫' : path(i) ? '▸' : String(i + 1).padStart(2, '0');
    });
    progress();
  }
  async function play() {
    if (!path(index)) {
      ui?.querySelector('input[type=file]').click();
      return;
    }
    const current = index;
    error = '';
    if (audio.getAttribute('src') !== path(index)) audio.src = path(index);
    try {
      await audio.play();
    } catch (e) {
      if (index === current && e.name !== 'AbortError') {
        error = 'Couldn’t play this file. Check its path or choose another.';
        sync();
      }
    }
  }
  function select(i, start) {
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
    index = (i + tracks.length) % tracks.length;
    save('bts-record', tracks[index].title);
    error = '';
    redraw();
    sync();
    if (ui?.isConnected) {
      ui.querySelector('.album-art').replaceChildren(art(index), art(index, true));
      ui.querySelector('[aria-pressed=true]').scrollIntoView({ block: 'nearest' });
    }
    if (start && path(index)) play();
  }
  audio.onplay = () => {
    stopAmbient();
    sync();
  };
  audio.onpause = audio.onloadedmetadata = sync;
  audio.ontimeupdate = progress;
  audio.onended = () => {
    const next = nextReady(index, path);
    if (next !== index && next >= 0) select(next, true);
    else sync();
  };
  function menu(host) {
    ui = document.createElement('div');
    ui.className = 'bts-deck';
    host.append(ui);
    ui.innerHTML = `<div class="deck-side"><div class="magnet-case"><b>B T S　 •　 0 6 1 3</b><div class="album-art"></div><div class="transport">
   <button aria-label="Previous record">◂◂</button><button class="deck-play"></button><button aria-label="Next record">▸▸</button></div></div>
   <h3></h3><small></small><input type="range" min="0" max="1000" aria-label="Seek"><time></time><output aria-live="polite"></output>
   <button class="local-song">Choose local audio</button><input type="file" accept="audio/*" hidden></div>
   <div class="record-rack"><div class="rack-title">Record collection · ${tracks.length}</div><div class="record-list"></div></div>`;
    const buttons = ui.querySelectorAll('.transport button'),
      file = ui.querySelector('input[type=file]');
    buttons[0].onclick = () => select(index - 1, true);
    buttons[1].onclick = () => (audio.paused ? play() : audio.pause());
    buttons[2].onclick = () => select(index + 1, true);
    ui.querySelector('.local-song').onclick = () => file.click();
    file.onchange = () => {
      if (!file.files.length) return;
      if (files.has(index)) URL.revokeObjectURL(files.get(index));
      files.set(index, URL.createObjectURL(file.files[0]));
      file.value = '';
      select(index, true);
    };
    ui.querySelector('input[type=range]').oninput = (e) => {
      audio.currentTime = (audio.duration * e.target.value) / 1000;
    };
    tracks.forEach((song, i) => {
      const b = document.createElement('button');
      b.className = 'track-row';
      b.append(art(i, true), document.createTextNode(song.title), document.createElement('span'));
      b.onclick = () => select(i, true);
      ui.querySelector('.record-list').append(b);
    });
    ui.querySelector('.album-art').append(art(index), art(index, true));
    sync();
    ui.querySelector('[aria-pressed=true]').scrollIntoView({ block: 'nearest' });
  }
  return { menu, mount, update, pause: () => audio.pause() };
}

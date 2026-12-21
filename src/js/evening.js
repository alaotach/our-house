import { reach } from './choreography.js';

const point = (node, x, y, z) => node.localToWorld(node.position.clone().set(x, y, z));
const ease = (value, target, dt) => value + (target - value) * (1 - Math.exp(-dt * 6));
const { PI, sin } = Math;

export function bedroomTV(root, { ut, Qt, ne, vn }) {
  const frame = ut(root, 0, 0, -1.12);
  frame.rotation.y = PI;
  Qt(frame, 0, 0, 0, 2.52, 1.46, 0.09, 0x19151f, 0.04);
  Qt(frame, 0, -0.96, 0, 0.17, 0.54, 0.066, 0x413035);
  const canvas = document.createElement('canvas');
  canvas.width = 896;
  canvas.height = 504;
  const screen = vn(canvas);
  ne(frame, 0, 0, 0.05, 2.44, 1.3725, screen);
  frame.visible = false;
  const ctx = canvas.getContext('2d');
  function draw(image, progress) {
    const w = image.videoWidth || image.width,
      h = image.videoHeight || image.height;
    if (!w || !h) return;
    const scale = Math.min(896 / w, 504 / h);
    ctx.fillStyle = '#120e1a';
    ctx.fillRect(0, 0, 896, 504);
    ctx.drawImage(image, (896 - w * scale) / 2, (504 - h * scale) / 2, w * scale, h * scale);
    ctx.fillStyle = '#f3b16b';
    ctx.fillRect(0, 499, 896 * progress, 5);
    screen.map.needsUpdate = true;
  }
  return { frame, draw };
}

function preserve(actors) {
  const reset = actors.map(({ root, rig }) => {
    const pos = root.position.clone(),
      rot = root.rotation.clone();
    const shadows = root.children.filter((n) => n !== rig.hips && n.isMesh && n.visible);
    shadows.forEach((m) => (m.visible = false));
    return () => {
      root.position.copy(pos);
      root.rotation.copy(rot);
      shadows.forEach((m) => (m.visible = true));
    };
  });
  return () => reset.forEach((fn) => fn());
}

export function bedtime({ actors, room, pics, film, button, bar, notify }) {
  const restore = preserve(actors),
    { frame, draw } = room.tv;
  const movie = document.createElement('video');
  movie.playsInline = true;
  movie.loop = true;
  const file = document.createElement('input');
  file.type = 'file';
  file.accept = 'video/*';
  let mode = 'cuddle',
    close = 1,
    upright = 0,
    paused = false,
    elapsed = 0,
    index = 0,
    source = '',
    local = '',
    last = -1,
    alive = true;
  function photos() {
    movie.pause();
    source = '';
    paused = false;
    elapsed = 0;
    last = -1;
    if (alive) controls();
  }
  function play() {
    paused = false;
    if (source)
      movie.play().catch(() => {
        if (alive && source && !paused && mode === 'tv') {
          photos();
          notify('Video unavailable. Showing your photos.');
        }
      });
  }
  function video(src) {
    source = src;
    movie.src = src;
    play();
    controls();
  }
  file.onchange = () => {
    if (!file.files.length || !alive) return;
    if (local) URL.revokeObjectURL(local);
    local = URL.createObjectURL(file.files[0]);
    file.value = '';
    video(local);
  };
  function controls() {
    bar.replaceChildren();
    for (const [key, text] of [
      ['cuddle', 'Cuddle'],
      ['sleep', 'Sleep'],
      ['tv', 'Watch TV'],
    ]) {
      button(text, () => {
        mode = key;
        if (mode !== 'tv') movie.pause();
        else if (source && !paused) play();
        controls();
      });
      bar.lastChild.setAttribute('aria-pressed', key === mode);
    }
    if (mode === 'tv') {
      button(paused ? 'Resume' : 'Pause', () => {
        if (paused) play();
        else {
          paused = true;
          movie.pause();
        }
        controls();
      });
      if (source) button('Photos', photos);
      else {
        button('Next photo', () => {
          index = (index + 1) % pics.length;
          elapsed = 0;
          last = -1;
        });
        if (film) button('Our film', () => video(film));
      }
      button('Local video', () => file.click());
    }
    document.body.classList.toggle('sleep', mode === 'sleep');
  }
  controls();
  room.sleep = true;
  const exit = document.getElementById('exitDetail'),
    old = exit.textContent;
  exit.textContent = 'Get up';
  return {
    pose(dt, time, detail, mobile) {
      close = ease(close, mode === 'sleep' ? 0 : 1, dt);
      upright = ease(upright, mode === 'tv' ? 1 : 0, dt);
      detail.eye = mode === 'tv' ? [0, 2.69, -5.69, 0, 1.31, -1.14] : [0.24, 4.05, -2.85, 0, 1.28, -4.16];
      detail.fov = mode === 'tv' ? (mobile ? 77 : 49) : mobile ? 71 : 46;
      frame.visible = mode === 'tv';
      frame.position.y = 1.4 + upright * 0.79;
      if (frame.visible) {
        if (!paused) elapsed += dt;
        if (source) {
          if (movie.readyState >= 2 && Math.abs(last - movie.currentTime) > 0.035) {
            last = movie.currentTime;
            draw(movie, last / movie.duration || 0);
          }
        } else if (pics.length) {
          if (elapsed >= 5) {
            elapsed = 0;
            index = (index + 1) % pics.length;
          }
          if (Math.abs(last - elapsed) > 0.09) {
            draw(pics[index], elapsed / 5);
            last = elapsed;
          }
        }
      }
      const [her, him] = actors;
      actors.forEach(({ root, rig }, i) => {
        const sign = i ? 1 : -1,
          breathe = 0.013 * sin(time * 1.9 + i * 0.44);
        root.position.set(sign * (0.57 - 0.355 * close), 1.38 + breathe, -3.07 - 0.24 * upright);
        root.rotation.set(-PI / 2, 0, 0);
        rig.chest.rotation.set(
          0.09 + 1.12 * upright,
          -sign * 0.68 * close * (1 - upright),
          sign * 0.049 * close,
        );
        rig.head.rotation.set(
          0.068 + 0.16 * upright,
          -sign * 0.22 * close * (1 - upright),
          sign * 0.14 * close,
        );
        if (mode === 'sleep') rig.eyes.forEach((eye) => (eye.scale.y = 0.045));
      });
      const cuddle = close * (1 - upright);
      reach(him.rig, -1, point(her.rig.chest, -0.09, 0.17, 0.14), cuddle, 'wide');
      reach(her.rig, 1, point(him.rig.chest, -0.03, 0.24, 0.17), cuddle);
      reach(him.rig, 1, point(him.rig.chest, -0.12, 0.15, 0.2), 0.8 * (1 - upright));
      reach(her.rig, -1, point(her.rig.chest, 0.02, 0.21, 0.21), 0.88 * (1 - upright));
    },
    stop() {
      alive = false;
      movie.pause();
      movie.removeAttribute('src');
      movie.load();
      if (local) URL.revokeObjectURL(local);
      frame.visible = false;
      room.sleep = false;
      restore();
      exit.textContent = old;
    },
  };
}

export function kitchenHug(actors, meals) {
  const restore = preserve(actors);
  let amount = 0;
  return {
    pose(dt, time, detail, mobile) {
      const [her, him] = actors;
      amount = ease(amount, 1, dt);
      detail.eye = [-2.92, 2.05, -3.02, -0.72, 1.26, -4.19];
      detail.fov = mobile ? 78 : 46;
      her.root.position.set(-0.59, 0, -4.38);
      him.root.position.set(-0.71, 0, -3.66 - 0.39 * amount);
      her.root.rotation.set(0, PI, 0);
      him.root.rotation.set(0, PI - 0.06, 0);
      const sway = 0.045 * sin(time * 1.9);
      her.rig.chest.rotation.set(0.13, 0, sway);
      her.rig.head.rotation.set(0.21, -0.22, 0.08 + sway);
      him.rig.chest.rotation.set(0.16 * amount, 0, sway - 0.095);
      him.rig.head.rotation.set(0.22, 0.21, -0.16);
      for (const sign of [-1, 1])
        reach(him.rig, sign, point(her.rig.chest, sign * 0.085, 0.105, 0.14), amount, 'wide');
      reach(her.rig, 1, point(meals.spoon, 0, 0.306, 0));
      reach(her.rig, -1, point(her.rig.chest, -0.14, 0.09, 0.24));
    },
    stop: restore,
  };
}

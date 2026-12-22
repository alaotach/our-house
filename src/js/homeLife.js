import { reach } from './choreography.js';
import { elevation } from './valley.js';
const { sin, cos, PI } = Math;
const pt = (node, x, y, z) => node.localToWorld(node.position.clone().set(x, y, z));
const letters = {
  lounge: [
    -1.85,
    1.12,
    5.57,
    'The ordinary days',
    'Kakes, I keep imagining a completely ordinary Tuesday. You’re choosing a song, I’m making chai, and neither of us has to check the time for the last ride home.',
  ],
  kitchen: [
    -2.53,
    1.53,
    -4.76,
    'Two minutes',
    'We could learn a hundred recipes and I’d still want Maggi with you every time we meet. You can have the last forkful. I’ll probably steal one before that.',
  ],
  bedroom: [
    -2.64,
    1.37,
    -4.51,
    'Before you sleep',
    'My mango, on the days you’re too tired to tell me everything, just come lie down. The story can wait till morning.',
  ],
  gaming: [
    0,
    1.22,
    5.53,
    'Player two',
    'One purple desk, one lavender desk. I’m going to spend half the game looking sideways at you.',
  ],
  garden: [
    -3.88,
    0.59,
    -1.56,
    'At the centre of it all',
    'Of all the things I wanted in this little world, the one I kept coming back to was a bench with enough room for both of us.',
  ],
  study: [
    -1.78,
    1.4,
    5.51,
    'A bookmark',
    'If this house were a book, I’d put a bookmark here. Right where you’re about to discover something you love.',
  ],
};
export const titles = {
  ride: 'Mountain ride',
  balcony: 'Sunrise chai',
  stars: 'Shooting stars',
  feed: 'Counter picnic',
  kiss: 'Forehead kiss',
};
export function decorate(id, root, action, tools) {
  const { ut, Q, ne, vn, Et, bn, Ve } = tools;
  if (letters[id]) {
    const [x, y, z, title, note] = letters[id],
      env = ut(root, x, y, z);
    env.rotation.y = z > 4 ? PI : 0;
    Q(env, 0, 0, 0, 0.43, 0.28, 0.036, 0xe8ad78);
    for (const s of [-1, 1])
      Q(env, s * 0.1, 0.07, 0.024, 0.244, 0.012, 0.012, 0x944630).rotation.z = s * 0.55;
    Et(env, 0, 0, 0.044, 0.054, 0.034, 0x9d2437).rotation.x = PI / 2;
    action('letter', 'Read the sealed letter', env, () => tools.read(id, title, note));
  }
}
export function readLetter(id, title, note, save, load) {
  const found = new Set(load('letters', []));
  found.add(id);
  save('letters', [...found]);
  const d = document.createElement('dialog');
  d.className = 'letter-paper';
  d.innerHTML = '<button class="close">×</button><small></small><h2></h2><p></p><em>Yours, Aryan ♡</em>';
  d.querySelector('small').textContent =
    found.size + ' of ' + Object.keys(letters).length + ' letters found';
  d.querySelector('h2').textContent = title;
  d.querySelector('p').textContent = note;
  d.querySelector('button').onclick = () => d.close();
  d.onclose = () => d.remove();
  document.body.append(d);
  d.showModal();
}
export function scenery(root, { ut, Q, ne, vn, Et, bn, Ve, ball }) {
  const layer = ut(root),
    props = ut(root);
  layer.visible = props.visible = false;
  const canvas = document.createElement('canvas');
  canvas.width = 1536;
  canvas.height = 768;
  const ctx = canvas.getContext('2d'),
    material = vn(canvas);
  const sky = ne(layer, 4, 9, -19, 100, 33.5, material);
  const upper = ne(layer, 4, 36, -19.1, 100, 21, Ve(0x070a29));
  const sun = ut(layer, 0, 0, 0);
  const cups = [-1, 1].map((s) => {
    const mug = ut(sun);
    Et(mug, 0, 0, 0, 0.058, 0.15, s < 0 ? 0x992a45 : 0x307477, 0.085);
    Et(mug, 0, 0.076, 0, 0.078, 0.007, 0xba6c32);
    bn(mug, s * 0.083, 0, 0, 0.044, 0.012, 0xc59151);
    return mug;
  });
  const spoon = ut(props);
  Et(spoon, 0, 0.09, 0, 0.009, 0.19, 0xd6a756);
  const bite = ball(spoon, 0, 0.194, 0, 0.043, 0.032, 0.036, 0xffac39);
  Et(props, 2.44, 1.247, -4.95, 0.18, 0.12, 0xb85438, 0.248);
  for (let j = 0; j < 14; j++)
    bn(
      props,
      2.44 + 0.13 * sin(j * 2.4),
      1.32 + (j % 3) * 0.009,
      -4.95 + 0.1 * cos(j * 2.4),
      0.068,
      0.014,
      0xffbf41,
    ).rotation.x = 1.5;
  const meteors = [];
  for (let j = 0; j < 6; j++) {
    const streak = ut(layer);
    meteors.push(streak);
    for (let k = 0; k < 7; k++)
      Q(
        streak,
        k * 0.23,
        0,
        0,
        0.235,
        0.043 - k * 0.006,
        0.01,
        Ve([0xffffdd, 0xffdf97, 0xd1bbe2, 0x9d90c0, 0x645a90, 0x383863, 0x24204c][k]),
      );
    streak.rotation.z = 0.54;
  }
  function paint(night) {
    upper.material.color.set(night ? 0x070a29 : 0x505c91);
    const grad = ctx.createLinearGradient(0, 0, 0, 630);
    (night
      ? ['#070a29', '#1c1843', '#453673', '#bb7183']
      : ['#505c91', '#cd839a', '#ffc088', '#fff4bb']
    ).forEach((v, i) => grad.addColorStop(i / 3, v));
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1536, 768);
    if (night)
      for (let i = 0; i < 1300; i++) {
        ctx.fillStyle = 'rgba(254,241,214,' + (0.25 + Math.random() * 0.75) + ')';
        const w = Math.random() * 2.3;
        ctx.fillRect(Math.random() * 1536, Math.random() * 530, w, w);
      }
    ctx.fillStyle = '#fff0c0';
    ctx.beginPath();
    ctx.arc(night ? 856 : 830, night ? 291 : 416, night ? 24 : 58, 0, PI * 2);
    ctx.fill();
    for (let j = 0; j < 5; j++) {
      ctx.fillStyle = (
        night
          ? ['#403662', '#312a54', '#211e42', '#171934', '#101428']
          : ['#b87677', '#9c696d', '#655671', '#45405c', '#233343']
      )[j];
      ctx.beginPath();
      ctx.moveTo(0, 768);
      for (let x = 0; x <= 1536; x += 3)
        ctx.lineTo(
          x,
          437 + j * 51 + 36 * sin(x * 0.012 + j) + 16 * sin(x * 0.04 + j * 3) + Math.random() * 6,
        );
      ctx.lineTo(1536, 768);
      ctx.fill();
    }
    material.map.needsUpdate = true;
  }
  return { props, layer, spoon, bite, sky, sun, cups, meteors, paint };
}
export function activity(mode, { actors, tools, detail, root, button, notify, chime, wish, send }) {
  const [a, b] = actors;
  const reset = actors.map(({ rig, root }) => {
    const pos = root.position.clone(),
      rot = root.rotation.clone(),
      shadows = root.children.filter((x) => x.isMesh && x.visible);
    shadows.forEach((n) => (n.visible = false));
    return () => {
      root.position.copy(pos);
      root.rotation.copy(rot);
      shadows.forEach((n) => (n.visible = true));
    };
  });
  let clock = 0,
    elapsed = 9,
    side = 0,
    speed = 1,
    angle = 0;
  const outside = mode === 'stars' || mode === 'balcony',
    night = mode === 'stars';
  let sc;
  if (outside || mode === 'feed') {
    sc = root.userData.life || (root.userData.life = scenery(root, tools));
    sc.layer.visible = outside;
    sc.props.visible = !outside;
    sc.sun.visible = !night;
    if (outside) {
      sc.paint(night);
      sc.meteors.forEach((m) => (m.visible = night));
      document.body.classList.toggle('star-night', night);
    }
  }
  const horses = root.userData.horses;
  const add = (name, id) =>
    button(name, () => {
      perform(id);
      send(id);
    });
  function perform(id) {
    if (id === 'faster') speed = speed === 1 ? 1.8 : 1;
    if (id === 'pause') speed = speed === 0 ? 1 : 0;
    if (id === 'view') angle = (angle + 1) % 3;
    if (['sip', 'her', 'him'].includes(id)) {
      elapsed = 0;
      side = id === 'her' ? 1 : 0;
      chime([69, 76]);
    }
    if (id === 'wish') {
      elapsed = 0;
      chime([72, 76, 79, 83]);
      notify('Two wishes under the same sky ♡');
    }
  }
  if (mode === 'ride') {
    add('Walk / trot', 'faster');
    add('Pause / ride', 'pause');
    add('Camera', 'view');
  }
  if (mode === 'feed') {
    add('Feed her', 'her');
    add('Feed Aryan', 'him');
  }
  if (mode === 'balcony') add('Sip together', 'sip');
  if (night)
    button('Make a wish', () =>
      wish(() => {
        perform('wish');
        send('wish');
      }),
    );
  if (mode === 'kiss')
    button('One more', () => {
      clock = 0;
      send('again');
    });
  function face(actor, x, y, z, yaw) {
    actor.root.position.set(x, y, z);
    actor.root.rotation.set(0, yaw, 0);
  }
  return {
    perform(id) {
      if (id === 'again') clock = 0;
      else perform(id);
    },
    pose(dt, time, d, mobile) {
      elapsed += dt;
      clock += dt * (mode === 'ride' ? speed : 1);
      const lift = elapsed < 2.4 ? sin((elapsed * PI) / 2.4) ** 2 : 0;
      if (mode === 'ride') {
        const path = clock * 0.205;
        actors.forEach(({ rig, root }, i) => {
          const animal = horses[i],
            r = 4.4 + i * 1.65;
          const x = -2.7 + r * cos(path),
            z = 5 + r * 0.88 * sin(path),
            yaw = Math.atan2(-sin(path), 0.88 * cos(path));
          const y = elevation(x, z);
          animal.position.set(x, y, z);
          animal.rotation.y = yaw - PI / 2;
          root.position.set(x, y + 0.99 + 0.033 * sin(clock * 10 + i), z);
          root.rotation.set(0, yaw, 0);
          rig.chest.rotation.x = 0.21 + 0.06 * sin(clock * 5 + i);
          rig.limbs.forEach((l) => {
            l.hip.rotation.set(-1.13, 0, l.s * 0.63);
            l.knee.rotation.x = 1.45;
            l.foot.rotation.x = -0.23;
            reach(rig, l.s, pt(rig.chest, l.s * 0.16, 0.11, 0.46));
          });
          animal.userData.stride(clock * 5 + i, speed > 0);
        });
        const x = (a.root.position.x + b.root.position.x) / 2,
          z = (a.root.position.z + b.root.position.z) / 2;
        const yaw = a.root.rotation.y + [PI, 1.5, 0.23][angle];
        d.eye = [
          x + 5.6 * sin(yaw),
          elevation(x, z) + 3.4,
          Math.min(10.4, z + 5.6 * cos(yaw)),
          x,
          elevation(x, z) + 1.63,
          z,
        ];
        d.fov = mobile ? 72 : 45;
      } else if (outside) {
        actors.forEach((actor, i) => {
          const s = i ? 1 : -1;
          face(actor, 4.9 + s * 0.272, 3.98, 11.37, PI + s * 0.12);
          actor.rig.head.rotation.set(night ? -0.37 : 0.04 - lift * 0.18, -s * 0.094, s * 0.086);
          if (!night) {
            const mug = sc.cups[i],
              rig = actor.rig;
            mug.position
              .copy(pt(rig.chest, -s * 0.38, 0.22, 0.22))
              .lerp(pt(rig.head, 0, -0.021, 0.225), lift);
            mug.rotation.x = lift * 0.85;
            reach(rig, -s, mug.position);
          }
        });
        sc.meteors.forEach((m, i) => {
          const f = (clock * 0.42 + i * 0.373) % 1;
          m.position.set(13 - i * 0.93 - 14 * f, 18 - i * 0.74 - 9 * f, -15);
          m.visible = night && (elapsed < 4 || i < 2) && f < 0.86;
        });
        // Clip the cabin wall before it reaches the camera behind the couple.
        d.near = 1.94;
        d.eye = [4.9, 5.82, 13.57, 4.9, 5.76, 3];
        d.fov = mobile ? 81 : 59;
      } else if (mode === 'feed') {
        const giver = actors[side],
          other = actors[1 - side];
        actors.forEach((actor, i) => {
          const s = i ? 1 : -1;
          face(actor, 2.36 + s * 0.397, 0.72, -4.59, -s * 0.54);
          actor.rig.hips.position.y = 0.64;
          actor.rig.head.rotation.y = -s * 0.45;
          actor.rig.chest.rotation.x = 0.07 + lift * 0.18;
          actor.rig.limbs.forEach((l) => {
            l.hip.rotation.x = -1.49;
            l.knee.rotation.x = 1.46 + 0.12 * sin(time * 2 + i);
            l.foot.rotation.x = 0;
          });
        });
        const hand = pt(giver.rig.chest, side ? -0.22 : 0.22, 0.115, 0.19);
        const mouth = pt(other.rig.head, 0, -0.032, 0.173);
        mouth.x += side ? 0.175 : -0.175;
        mouth.z -= 0.08;
        hand.lerp(mouth, lift);
        sc.spoon.position.copy(hand);
        sc.spoon.rotation.set(PI * 0.46, side ? -1.13 : 1.13, 0, 'YXZ');
        sc.bite.visible = elapsed < 1.08 || elapsed > 2.3;
        reach(giver.rig, side ? -1 : 1, hand);
        if (lift > 0.8) other.rig.eyes.forEach((e) => (e.scale.y = 0.1));
        d.eye = [2.35, 1.94, -2.57, 2.35, 1.47, -4.64];
        d.fov = mobile ? 83 : 48;
      } else {
        const k = Math.min(1, clock / 0.95) * Math.min(1, Math.max(0, (3.8 - clock) / 0.9));
        const x = (a.root.position.x + b.root.position.x) / 2,
          z = (a.root.position.z + b.root.position.z) / 2;
        face(a, x - 0.223, a.root.position.y, z, PI / 2);
        face(b, x + 0.223, b.root.position.y, z, -PI / 2);
        b.rig.chest.rotation.x = 0.185 * k;
        b.rig.head.rotation.x = 0.34 * k;
        a.rig.head.rotation.x = -0.1 * k;
        for (const actor of actors)
          for (const l of actor.rig.limbs)
            reach(
              actor.rig,
              l.s,
              pt(actor === a ? b.rig.chest : a.rig.chest, -l.s * 0.18, 0.21, -0.05),
              0.9,
              'wide',
            );
        if (k > 0.7) actors.forEach((actor) => actor.rig.eyes.forEach((e) => (e.scale.y = 0.07)));
        d.eye = [x + 0.36, a.root.position.y + 1.51, z + 2.1, x, a.root.position.y + 1.26, z];
        d.fov = mobile ? 70 : 44;
      }
    },
    stop() {
      reset.forEach((fn) => fn());
      if (sc) {
        sc.props.visible = sc.layer.visible = false;
      }
      if (mode === 'ride') horses.forEach((h) => h.userData.home());
      document.body.classList.remove('star-night');
    },
  };
}

import { reach } from './choreography.js';
const { sin, cos, PI } = Math;
const pt = (node, x, y, z) => node.localToWorld(node.position.clone().set(x, y, z));
const letters = {
  lounge: [
    -1.85,
    1.12,
    5.57,
    'A Tuesday with you',
    `Yk, whenever I imagine living with you, I rarely imagine anything extraordinary. I imagine you sitting on this couch, talking about random things around the globe or trekking me how your day went. I'll probably be making chai for you, and you'll have some song playing in the background. Perhaps we'll argue over what to watch and spend more time choosing something than actually watching it. But the most beautiful part? Neither of us will have to check the time, book a ticket or calculate how many hours we have left together. There won't be a goodbye waiting at the end of the evening. It'll just be a Tuesday. And I've never wanted an ordinary Tuesday so desperately in my life.`,
  ],
  kitchen: [
    -2.53,
    1.53,
    -4.76,
    'A little too much haldi',
    `Welcome to our little kitchen, chef Kritika! I've made sure we have enough Maggi cuz ovyo it's no less than a ritual to cook Maggi together and perhaps someday I'll learn to make cold coffee as good as yours (although I highly doubt it). I want music playing while we cook, little dance breaks in between, you complaining abt smtgg I'm doing incorrectly, and me occasionally abandoning my responsibilities just to hug you tightly and when we're finally done cooking I hope you'll still feed me that first little bite with your own hands cuz food always tastes better when u do that`,
  ],
  bedroom: [
    -2.64,
    1.37,
    -4.51,
    'Five more minutes',
    `there's smtg abt having my head in ur lap while u gently pat my hair that no amount of sleep could ever replicate my brain which usually has a hundred unnecessary thoughts running simultaneously suddenly decides it has nothing important to do so I made this little room for those moments for watching smtg together until one of us falls asleep for conversations that make absolutely no sense at 4 in the morning and for those 5 more minutes that somehow become an entire hour and on the days when the world demands a little too much from you I hope this room reminds u that u don't always have to be doing smtgg u can simply exist wrapped in a blanket and my arms with absolutely nothing to prove to anyone aaram se sojaoooo my sweet lil kakes`,
  ],
  gaming: [
    0,
    1.22,
    5.53,
    'My favourite distraction',
    `2 PCs one purple for uu one lavender for mee although knowing myself I'll probably spend more time looking at the person sitting beside me than at my own screen yk one of the things I really look forward to is being together without necessarily doing everything together you could be playing smtg watching rotten mango or reading manhwas or Just scrolling while I'm sitting beside u trying to fix some stupid bug lol occasionally I'll turn towards u and ask for ur opinion on smtgg u have absolutely no context abtt and you'll still listen I want us to have our own little worlds our own interests and our own things to be excited abtt while sharing the same room I think there's smtgg incredibly intimate about being able to do absolutely different things and still enjoy each other's company`,
  ],
  garden: [
    -3.88,
    0.59,
    -1.56,
    'Somewhere beneath the wisteria',
    `I wonder how many people walk past a butterfly without giving it a second thought I probably used to be one of them but now whenever I see one there's a little part of my brain that immediately thinks of uu you've unintentionally changed the associations my brain makes with the world around me there's actually a beautiful psychological concept called associative memory and I think u've managed to occupy a rather unreasonable amount of mine so when I was making this garden I wanted to fill it with things that remind me of you the flowers the butterflies the horses the little paths we could walk along. and somewhere beneath all that wisteria there's a bench for us to relax and talk abt everything and nothing and watch the evening turn into night`,
  ],
  study: [
    -1.78,
    1.4,
    5.51,
    'To the girl who lives a thousand lives',
    `there's a beautiful thing abt people who love reading they get to live so many lives within the span of a single lifetime they've walked through kingdoms that never existed loved characters they've never met and mourned people who were made entirely of words and I find it fascinating that behind those beautiful eyes of urs exists an entire collection of worlds that I may never completely understand so ovyoban ordinary bookshelf wasn't going to be enough for you a girl who loves fictional worlds deserves a little world of her own I hope you never run out of stories that make you feel smtg characters that stay with u long after the final page or books that make u stare at the ceiling for ten minutes after finishing them and among all those extraordinary stories I hope the one you're writing through ur own life becomes one of ur favourites\n\nP.S. I wonder if there's more to this bookshelf than meets the eye hehe`,
  ],
};
export const titles = {
  ride: 'Horse riding',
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
    side = 0;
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

  const add = (name, id) =>
    button(name, () => {
      perform(id);
      send(id);
    });
  function perform(id) {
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
      clock += dt;
      const lift = elapsed < 2.4 ? sin((elapsed * PI) / 2.4) ** 2 : 0;
      if (outside) {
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

      document.body.classList.remove('star-night');
    },
  };
}

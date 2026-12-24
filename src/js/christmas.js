// The array order is the permanent number on each parcel.
export const gifts = [
  [
    'BTS Surprise (Coming Later)',
    'Something purple and BTS-shaped is on its way to you. Consider this your official hint — you’ll be getting it later. ♡',
  ],
  [
    'A Video For You',
    'Tell him to send the video and he will. He’s already waiting to hit send. ♡',
  ],
  [
    'Custom Dance Video',
    'One custom dance video, no excuses. You pick the song and the moves — you can make me do anything. ♡',
  ],
  [
    'Something I’m Terrible At',
    'A thing I’ve done for you which I’m completely terrible at — loving you makes me try anyway. ♡',
  ],
  [
    'Another Thing I’m Terrible At',
    'Round two of me attempting something I have zero natural talent for, purely to see you smile. ♡',
  ],
  [
    'Chef’s Voucher',
    'Choose anything you want me to cook for you. Extra cheese, zero complaints, and I’ll do the dishes after. ♡',
  ],
  [
    'A Piece of the Moon',
    'The actual moon shining on the night you were born — 25 December 2007 — presented as your official lunar certificate. ♡',
    'moon',
  ],
  [
    'An ASCII Drawing of You',
    'A portrait of you built character by character, because even in plain text you’re breathtaking. ♡',
    'asciiPortrait',
  ],
  [
    'The Heart Machine',
    'Press and hold to inflate a heart until it bursts into little love messages for you. ♡',
    'heartMachine',
  ],
  [
    'A Snow Globe',
    'A little interactive Christmas snow globe holding our names and a cozy glowing house. Shake it anytime. ♡',
    'snowGlobe',
  ],
  [
    'The Butterfly Effect',
    'How my universe led me to you — an interactive seven-chapter love story from 2007 to 25 December 2026. ♡',
    'butterflyEffect',
  ],
  [
    'A Tiny Aquarium',
    'Two little animated clownfish swimming together — and a note about why clownfish remind me of us. ♡',
    'aquarium',
  ],
  [
    'A Newspaper from 2007',
    'A vintage special edition from Tuesday, 25 December 2007 announcing the birth of a little goddess. ♡',
    'newspaper',
  ],
  [
    'A Poetry Video',
    'A little poetry video recorded just for you. Ask him to send it and he’ll send it straight away. ♡',
  ],
  [
    'The Red Thread of Fate',
    'Two glowing stars connected by a crimson thread that never breaks, no matter how far you drag them apart. ♡',
    'redThread',
  ],
  [
    'The Mango Factory',
    'A silly little factory running overtime to manufacture tiny golden mangoes exclusively for my mango. ♡',
    'mangoFactory',
  ],
  [
    'Build Your Own Bouquet',
    'Pick your flowers, wrapping paper, and ribbon — plus open your living 3D ASCII lily, rose & morpho bouquet. ♡',
    'bouquetBuilder',
  ],
  [
    'The Royal Treasury',
    'Open a velvet jewellery box containing a digitally engraved gold necklace with your initials. ♡',
    'treasury',
  ],
  [
    'My Christmas Letter',
    'My love, I put nineteen presents here because you’re nineteen. In every language, it is always you. Merry Christmas. ♡',
    'languageOfLove',
  ],
];
export function openedGifts(value) {
  return new Set(
    Array.isArray(value) ? value.filter((i) => Number.isInteger(i) && i >= 0 && i < gifts.length) : [],
  );
}

export function christmas(
  parent,
  {
    ut,
    Q,
    Qt,
    Et,
    bn,
    ball,
    Ve,
    ne,
    glow,
    Je,
    Geo,
    Attr,
    Mesh,
    Mat,
    Color,
    action,
    block,
    ticks,
    save,
    load,
    chime,
    visit,
    launch,
    exit,
  },
) {
  const { PI, sin, cos } = Math;
  const tree = ut(parent, 4.44, 0, -4.4);
  tree.rotation.y = -1.43;
  block(4.31, -4.4, 2.33, 2.31);
  const opened = openedGifts(load('christmas19', []));
  const gold = Ve(0xffcb62),
    light = Ve(0xffefaa);
  // Batch by tint so the canvas fallback and WebGL both show evergreen branches.
  const batches = new Map();
  function triangle(a, b, c, color) {
    const tint = color.getHex();
    if (!batches.has(tint)) batches.set(tint, []);
    batches.get(tint).push(...a, ...b, ...c);
  }
  function finish(parent) {
    const layer = ut(parent);
    for (const [color, points] of batches) {
      const geo = new Geo();
      geo.setAttribute('position', new Attr(new Float32Array(points), 3));
      layer.add(new Mesh(geo, new Mat({ color, side: 2 })));
    }
    batches.clear();
    return layer;
  }
  const greens = [0x0a382a, 0x11543b, 0x1a6545, 0x267453, 0x398359].map((c) => new Color(c));
  const polar = (a, r, y) => [sin(a) * r, y, cos(a) * r];
  Et(tree, 0, 0.035, 0, 1.28, 0.046, 0x802338);
  bn(tree, 0, 0.064, 0, 1.2, 0.018, gold).rotation.x = PI / 2;
  Et(tree, 0, 0.46, 0, 0.14, 0.87, 0x603620);
  for (let j = 0; j < 10; j++) {
    const y = 0.58 + j * 0.298,
      r = 1.045 - 0.085 * j;
    const count = 22 - j;
    for (let k = 0; k < count; k++) {
      const a = (2 * PI * k) / count + j * 0.8,
        w = PI / count;
      const tip = polar(a, r * (0.98 + 0.057 * sin(k * 17 + j)), y + 0.05 * sin(k * 39));
      const crown = polar(a, 0, y + (j === 9 ? 0.53 : 0.81));
      for (const s of [-1, 1]) {
        const edge = polar(a + s * w, r * 0.91, y + 0.105);
        triangle(crown, edge, tip, greens[(j + k) % 3]);
        for (let n = 0; n < 6; n++) {
          const f = n / 7;
          triangle(
            polar(a, r * (0.68 - 0.34 * f), y + 0.11 + f * 0.26),
            polar(a + s * w, r * (0.86 - f * 0.28), y + 0.18 + f * 0.26),
            polar(a + s * w * (0.25 + 0.7 * f), r * (1.035 - 0.24 * f), y - 0.026 + 0.28 * f),
            greens[1 + ((k + n + j) % 4)],
          );
        }
      }
    }
  }
  const fir = finish(tree);
  const star = ut(tree, 0, 3.81, 0);
  for (let i = 0; i < 10; i++) {
    const point = (k) => [
      sin((k * PI) / 5) * (k % 2 ? 0.123 : 0.267),
      cos((k * PI) / 5) * (k % 2 ? 0.123 : 0.267),
      0,
    ];
    for (const s of [-1, 1])
      triangle([0, 0, s * 0.087], point(i), point(i + 1), new Color(i % 2 ? 0xffae2f : 0xffed85));
  }
  finish(star);
  ne(star, 0, 0, 0.05, 1.45, 1.45, glow);
  const lights = [];
  for (let i = 0; i < 106; i++) {
    const t = i / 106,
      a = t * PI * 13,
      y = 0.71 + t * 2.87,
      r = 1.1 - 0.94 * t;
    const [x, , z] = polar(a, r, y);
    const bulb = ball(tree, x, y, z, 0.033, 0.033, 0.033, i % 4 ? light : gold);
    if (cos(a) > -0.3) lights.push(ne(tree, x, y, z + 0.03, 0.39, 0.39, glow));
    if (i % 3 === 0) {
      const [u, , v] = polar(a + 0.29, r + 0.016, y);
      ball(tree, u, y + 0.08, v, 0.074, 0.088, 0.074, [0xe23346, 0xffae37, 0xa774df, 0x2da99c][i % 4]);
      Et(tree, u, y + 0.168, v, 0.027, 0.037, gold);
      ball(tree, u - 0.021, y + 0.117, v + 0.06, 0.015, 0.016, 0.015, light);
    }
  }
  const paper = [0xa71533, 0x834fa4, 0x167269, 0xd7882c, 0x314d92, 0xd44b61];
  const boxes = gifts.map((gift, i) => {
    const outer = i >= 8,
      a = outer ? (i - 13) * 0.365 : (i - 3.5) * 0.49,
      r = outer ? 1.135 : 0.74;
    const base = ut(tree, ...polar(a, r, 0.065));
    base.rotation.y = a * 0.6;
    const w = outer ? 0.333 : 0.305,
      h = outer ? 0.213 + (i % 3) * 0.036 : 0.35 + (i % 3) * 0.062;
    const ribbon = i % 3 === 0 ? light : gold,
      color = paper[i % 6];
    Qt(base, 0, h / 2, 0, w, h, w, color, 0.018);
    Q(base, 0, h / 2, 0, w + 0.004, h, 0.054, ribbon);
    Q(base, 0, h / 2, 0, 0.054, h, w + 0.005, ribbon);
    const lid = ut(base, 0, h, 0);
    Qt(lid, 0, 0, 0, w + 0.024, 0.072, w + 0.024, color, 0.012);
    Q(lid, 0, 0, 0, w + 0.026, 0.076, 0.057, ribbon);
    Q(lid, 0, 0, 0, 0.057, 0.077, w + 0.026, ribbon);
    for (const s of [-1, 1]) {
      const loop = bn(lid, s * 0.047, 0.073, 0, 0.047, 0.011, ribbon);
      loop.scale.y = 0.55;
      loop.rotation.z = 0.42 * s;
    }
    Je(base, String(i + 1).padStart(2, '0'), 0.07, h * 0.6, w * 0.5 + 0.007, 0.112, 0.079, '#572130');
    const gem = ball(base, 0, h + 0.05, 0, 0.062, 0.07, 0.062, light);
    base.userData.action = {
      key: 'parcel',
      fn: () => {
        selected = i;
        visit();
      },
    };
    return { base, lid, gem, h, home: base.position.clone(), angle: base.rotation.y };
  });
  let selected = -1;
  action(
    'christmas',
    () => 'Open presents · ' + opened.size + ' / 19',
    [tree, fir, star],
    () => {
      selected = -1;
      visit();
    },
  );
  ticks.push((dt, time) => {
    star.rotation.y = 0.42 * sin(time * 1.3);
    lights.forEach((m, i) => m.scale.setScalar(0.34 + 0.16 * (1 + sin(time * 2.3 + i * 7))));
    boxes.forEach(({ lid, gem, h }, i) => {
      const open = opened.has(i);
      const t = open ? 1 : 0;
      lid.position.y += (h + 0.145 * t - lid.position.y) * dt;
      lid.position.z += (-0.14 * t - lid.position.z) * dt;
      lid.rotation.x += (-1.1 * t - lid.rotation.x) * dt;
      gem.visible = open;
      gem.position.y = h + 0.094 + 0.025 * sin(time * 3 + i);
    });
  });
  return function view(detail) {
    if (selected < 0)
      selected = Math.max(
        0,
        gifts.findIndex((_, i) => !opened.has(i)),
      );
    const ui = document.createElement('div');
    ui.id = 'xmas';
    ui.innerHTML =
      '<div class="xmas-title"><b>Christmas for you</b><small></small></div><article><small></small><h2></h2><p></p><button id="giftTrip"></button></article><div class="ribbons"><button aria-label="Previous gift">‹</button><button></button><button aria-label="Next gift">›</button><button>Back</button></div>';
    document.body.append(ui);
    const [prev, unwrap, next, back] = ui.querySelectorAll('.ribbons button'),
      card = ui.querySelector('article'),
      trip = ui.querySelector('#giftTrip');
    const count = ui.querySelector('small');
    function show() {
      const open = opened.has(selected),
        [title, text, id] = gifts[selected];
      count.textContent =
        opened.size === 19 ? 'All 19 opened · Merry Christmas ♡' : opened.size + ' of 19 opened';
      unwrap.textContent = (open ? 'Read again · ' : 'Unwrap · ') + (selected + 1) + '/19';
      card.hidden = !open;
      card.firstChild.textContent = 'FOR YOU   /   ' + String(selected + 1).padStart(2, '0');
      card.querySelector('h2').textContent = title;
      card.querySelector('p').textContent = text;
      trip.hidden = !id;
      trip.textContent = 'Enjoy together';
      trip.onclick = () => {
        exit();
        launch(id);
      };
    }
    function choose(delta) {
      selected = (selected + delta + 19) % 19;
      show();
      chime([72, 76]);
    }
    prev.onclick = () => choose(-1);
    next.onclick = () => choose(1);
    back.onclick = exit;
    unwrap.onclick = () => {
      opened.add(selected);
      save('christmas19', [...opened]);
      show();
      card.animate(
        [
          { opacity: 0, transform: 'translate(-50%,36px) scale(.88)' },
          { opacity: 1, transform: 'translateX(-50%)' },
        ],
        { duration: 540, easing: 'ease-out' },
      );
      chime(opened.size === 19 ? [60, 64, 67, 72, 76, 79, 84] : [67, 72, 76, 79]);
    };
    show();
    const camera = tree.localToWorld(tree.position.clone().set(0, 1.98, 4.02));
    detail.eye = [camera.x, camera.y, camera.z, 4.44, 1.96, -4.4];
    function pose(dt, time, d, mobile) {
      d.fov = mobile ? 75 : 66;
      boxes.forEach(({ base, home, angle }, i) => {
        const picked = selected === i;
        const target = picked
          ? home.clone().set(0, (opened.has(i) ? 1.26 : 0.84) + 0.034 * sin(time * 2), 1.86)
          : home;
        const k = 1 - Math.exp(-dt * 9);
        base.position.lerp(target, k);
        base.rotation.y += ((picked ? 0.18 * sin(time) : angle) - base.rotation.y) * k;
        base.scale.setScalar(base.scale.x + ((picked ? 1.52 : 1) - base.scale.x) * k);
      });
    }
    return {
      pose,
      stop() {
        ui.remove();
        selected = -1;
        boxes.forEach(({ base, home, angle }) => {
          base.position.copy(home);
          base.rotation.y = angle;
          base.scale.setScalar(1);
        });
      },
    };
  };
}

// Local +X points toward the nose. Sections run along each muscle or bone.
export function addHorses({ root, group, batch, ball, lit, shadow, block, action, elevation, notify }) {
  root.userData.horses = [];
  const horse = (white, x, z, yaw) => {
    const base = elevation(x, z);
    const animal = group(root, x, base, z);
    const legs = [];
    root.userData.horses.push(animal);
    animal.rotation.y = yaw;
    const coat = white ? 0xfff9ea : 0x292735,
      mane = white ? 0xd8cdb5 : 0x11101a,
      hoof = white ? 0x514137 : 0x15151a;
    const hair = white ? 0xe7dec9 : 0x1a1925;
    // Tapered elliptical sections allow a curved silhouette and narrow joints.
    function form(parent, color, rings, axis = 'x') {
      const p = [],
        f = [],
        n = 12;
      for (const [cx, cy, cz, r, d] of rings) {
        const off = p.length / 3;
        for (let j = 0; j < n; j++) {
          const a = (2 * Math.PI * j) / n,
            u = Math.cos(a) * r;
          p.push(cx + (axis === 'y' ? u : 0), cy + (axis === 'x' ? u : 0), cz + Math.sin(a) * d);
          if (!off) continue;
          const i = off + j,
            k = off + ((j + 1) % n);
          if (axis === 'x') f.push(i - n, k - n, i, k - n, k, i);
          else f.push(i - n, i, k - n, k - n, i, k);
        }
      }
      const m = batch(parent, p, f, null, null, lit(color));
      m.geometry.computeVertexNormals();
      return m;
    }
    const body = group(animal);
    form(body, coat, [
      [-1, 1.27, 0, 0.02, 0.02],
      [-0.94, 1.29, 0, 0.24, 0.22],
      [-0.8, 1.29, 0, 0.36, 0.304],
      [-0.59, 1.3, 0, 0.39, 0.343],
      [-0.32, 1.27, 0, 0.36, 0.31],
      [0.03, 1.245, 0, 0.395, 0.363],
      [0.31, 1.28, 0, 0.4, 0.36],
      [0.54, 1.34, 0, 0.41, 0.32],
      [0.75, 1.32, 0, 0.32, 0.256],
      [0.88, 1.33, 0, 0.1, 0.11],
      [0.89, 1.34, 0, 0, 0],
    ]);
    shadow(animal, 0, 0, 2.9, 1.32, 0.63);
    for (const s of [-1, 1]) {
      for (const front of [true, false]) {
        const side = 0.186 * s,
          step = (front ? 0.61 : -0.7) + s * (front ? 0.085 : 0.13);
        const y =
          elevation(
            x + step * Math.cos(yaw) + side * Math.sin(yaw),
            z - step * Math.sin(yaw) + side * Math.cos(yaw),
          ) - base;
        const leg = group(animal, step, 0, side);
        legs.push({ leg, step, offset: (s > 0 ? Math.PI : 0) + (front ? Math.PI * 0.76 : 0) });
        const joint = front ? -0.03 : -0.15;
        form(
          leg,
          coat,
          [
            [0, y + 0.085, 0, 0.058, 0.058],
            [-0.015, y + 0.19, 0, 0.062, 0.06],
            [joint, 0.54 + y * 0.46, 0, 0.046, 0.05],
            [joint, 0.62 + y * 0.42, 0, 0.075, 0.068],
            [front ? -0.05 : 0.07, 0.94, 0, front ? 0.108 : 0.16, 0.1],
            [front ? -0.06 : 0.045, 1.22, 0, 0.192, 0.145],
            [0, 1.49, 0, 0.076, 0.065],
          ],
          'y',
        );
        form(
          leg,
          hoof,
          [
            [0.025, y - 0.005, 0, 0, 0],
            [0.025, y, 0, 0.098, 0.077],
            [0.005, y + 0.105, 0, 0.068, 0.065],
            [0, y + 0.12, 0, 0, 0],
          ],
          'y',
        );
      }
    }
    const neck = group(body, 0.55, 1.45, 0);
    form(
      neck,
      coat,
      [
        [0.015, -0.27, 0, 0.185, 0.146],
        [0.06, -0.04, 0, 0.272, 0.22],
        [0.21, 0.25, 0, 0.255, 0.18],
        [0.36, 0.53, 0, 0.199, 0.155],
        [0.5, 0.71, 0, 0.14, 0.126],
        [0.59, 0.79, 0, 0.035, 0.06],
      ],
      'y',
    );
    for (let j = 0; j < 11; j++) {
      const t = j / 10;
      const lock = ball(
        neck,
        -0.14 + 0.56 * t,
        0.18 + 0.53 * t,
        0.008,
        0.096,
        0.17 + 0.04 * Math.sin(j),
        0.112,
        hair,
      );
      lock.rotation.z = -0.57;
    }
    const head = group(neck, 0.51, 0.655, 0);
    animal.userData.bridleAnchor = () => head;
    form(head, coat, [
      [-0.15, 0.027, 0, 0.042, 0.07],
      [-0.075, 0.03, 0, 0.175, 0.138],
      [0.063, 0.016, 0, 0.2, 0.161],
      [0.2, 0, 0, 0.139, 0.124],
      [0.405, -0.044, 0, 0.104, 0.108],
      [0.5, -0.05, 0, 0.061, 0.077],
    ]);
    ball(head, 0.453, -0.047, 0, 0.113, 0.101, 0.124, white ? 0xbea9a0 : 0x3b3439);
    for (const s of [-1, 1]) {
      ball(head, 0.125, 0.073, 0.141 * s, 0.031, 0.026, 0.018, 0x0f0d0c);
      ball(head, 0.133, 0.08, 0.158 * s, 0.008, 0.008, 0.005, 0xffefcc);
      ball(head, 0.49, -0.024, 0.11 * s, 0.031, 0.019, 0.012, 0x19151a);
      form(
        head,
        coat,
        [
          [-0.05, 0.134, s * 0.078, 0.049, 0.04],
          [-0.055, 0.22, s * 0.1, 0.052, 0.033],
          [-0.082, 0.353, s * 0.142, 0.003, 0.004],
        ],
        'y',
      );
    }
    ball(head, 0.025, 0.19, 0, 0.144, 0.048, 0.098, mane);
    const tail = group(body, -0.9, 1.48, 0);
    form(
      tail,
      mane,
      [
        [-0.26, -1.29, 0.03, 0, 0],
        [-0.226, -1.14, 0, 0.082, 0.08],
        [-0.2, -0.87, 0, 0.107, 0.104],
        [-0.21, -0.46, 0, 0.084, 0.086],
        [-0.16, -0.18, 0, 0.089, 0.072],
        [0, 0.05, 0, 0.07, 0.07],
      ],
      'y',
    );
    let last = -100,
      time = 0;
    const id = white ? 'white' : 'black';
    action(id + 'Horse', 'Call the ' + id + ' horse', animal, () => {
      last = time;
      notify('The ' + id + ' horse looks up at you.');
    });
    block(x, z, 2.23, 0.73);
    animal.userData.stride = (t, moving, jump = 0) => {
      neck.rotation.z = -0.2 + 0.06 * Math.sin(t);
      head.rotation.z = -0.88;
      for (const { leg, step, offset } of legs) {
        const angle = moving ? 0.29 * Math.sin(t + offset) : 0;
        leg.rotation.z = angle * (1 - jump) + Math.sign(step) * jump * 0.56;
        leg.position.x = step + Math.sin(angle) * 1.25;
        leg.position.y = jump * 0.21 + (moving ? 0.085 * Math.max(0, Math.cos(t + offset)) : 0);
      }
    };
    animal.userData.home = () => {
      animal.position.set(x, base, z);
      animal.rotation.y = yaw;
      animal.userData.stride(0, false);
    };
    return (t) => {
      time = t;
      const phase = t + (white ? 0 : 4.2);
      const graze =
        Math.min(1, Math.max(0, 0.52 + 0.85 * Math.sin(0.64 * phase))) *
        Math.min(1, Math.max(0, (t - last - 3) * 1.8));
      neck.rotation.z = -0.06 - 1.77 * graze + 0.025 * Math.sin(phase * 3);
      head.rotation.z = -0.91 + graze * 0.82 + 0.035 * Math.cos(phase * 4);
      neck.rotation.y = 0.09 * Math.sin(phase * 0.9) + (t - last < 3 ? 0.37 : 0) * (white ? 1 : -1);
      tail.rotation.x =
        0.105 * Math.sin(phase * 2) +
        0.27 * Math.sin(phase * 3.5) * Math.pow(Math.max(0, Math.sin(phase)), 4);
      body.scale.y = 1 + 0.005 * Math.sin(phase * 2);
    };
  };
  const first = horse(true, -2.03, 6.32, 0.23),
    second = horse(false, -5.65, 9.45, 0.46);
  return (t) => {
    first(t);
    second(t);
  };
}

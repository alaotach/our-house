import { HER_OUTFITS, ARYAN_OUTFITS } from './outfits.js';

const colors = {
  Original: null,
  Onyx: 0x272133,
  Merlot: 0x94253f,
  Lavender: 0xaa88de,
  Honey: 0xeea244,
  Sage: 0x6d9377,
};
const extras = ['Glasses', 'Beret', 'Scarf', 'Headphones'];
const sets = [
  ['Date night', 'midnight-velvet', 'crimson-velvet', 'Merlot'],
  ['Winter walk', 'cream-fur-coat', 'cream-fleece', 'Honey'],
  ['Arcade', 'varsity-tee', 'maroon-puffer', 'Lavender'],
  ['Sunday', 'striped-skirt', 'default', 'Onyx'],
];
export function accessories(head, chest, style, { ut, Q, ball, line }) {
  const tint = colors[style.tint] ?? 0x944462;
  const gold = 0xefbc68;
  const has = (item) => style.extras?.includes(item);
  if (has('Glasses')) {
    const group = ut(head, 0, 0.088, 0.17);
    for (const s of [-1, 1]) {
      const points = Array.from({ length: 21 }, (_, i) => [
        0.065 * s + 0.054 * Math.cos((i * Math.PI) / 10),
        0.045 * Math.sin((i * Math.PI) / 10),
        -0.008 * s * Math.cos((i * Math.PI) / 10),
      ]);
      line(group, gold, points, 0.004);
      line(
        group,
        gold,
        [
          [s * 0.118, 0, -0.008],
          [s * 0.15, 0.004, -0.06],
          [s * 0.157, 0.002, -0.15],
        ],
        0.004,
      );
    }
    Q(group, 0, 0.008, 0.007, 0.032, 0.006, 0.007, gold);
  }
  if (has('Beret')) {
    const hat = ut(head, 0, 0.298, -0.01);
    hat.rotation.z = 0.16;
    ball(hat, 0, 0, 0, 0.186, 0.061, 0.186, tint);
    ball(hat, 0.023, 0.047, -0.016, 0.207, 0.072, 0.195, tint);
    ball(hat, 0.023, 0.123, -0.02, 0.017, 0.017, 0.017, gold);
  }
  if (has('Scarf')) {
    ball(chest, 0, 0.468, 0.02, 0.161, 0.059, 0.14, tint);
    Q(chest, 0.079, 0.327, 0.159, 0.079, 0.255, 0.035, tint).rotation.z = 0.085;
    for (let i = 0; i < 2; i++) Q(chest, 0.089, 0.218 + i * 0.025, 0.178, 0.078, 0.009, 0.007, gold);
  }
  if (has('Headphones')) {
    line(
      head,
      tint,
      Array.from({ length: 21 }, (_, i) => [
        0.209 * Math.cos((i * Math.PI) / 20),
        0.063 + 0.296 * Math.sin((i * Math.PI) / 20),
        -0.014,
      ]),
      0.018,
    );
    for (const s of [-1, 1]) {
      ball(head, s * 0.19, 0.067, 0, 0.05, 0.092, 0.081, 0x282032);
      ball(head, s * 0.221, 0.067, 0, 0.035, 0.076, 0.067, tint);
      ball(head, s * 0.254, 0.067, 0, 0.006, 0.024, 0.023, gold);
    }
  }
}

export function createCloset({ actors, Scene, Camera, Renderer, Color, scene, make, save, load, chime }) {
  let preview;
  function prepare() {
    if (preview) return preview;
    const room = new Scene();
    room.background = new Color(0x39262f);
    for (const light of scene.children.filter((x) => x.isLight)) room.add(light.clone());
    const camera = new Camera(34, 1, 0.05, 15);
    const canvas = document.createElement('canvas');
    canvas.className = 'fit-preview';
    canvas.setAttribute('aria-label', 'Drag to rotate both outfits');
    const renderer = Renderer(canvas);
    renderer.setSize(640, 640, false);
    const pair = [make(room, true, true), make(room, false, true)];
    preview = { pair, renderer, camera, room, canvas };
    return preview;
  }
  return function open(host, who, close, go) {
    const { pair, renderer, camera, room, canvas } = prepare();
    let index = who === 'him' ? 1 : 0,
      angle = 0,
      near = false;
    const read = () => actors.map((a) => ({ id: a.getOutfit(), ...a.style() }));
    let looks = read();
    let saved = load('saved-pairs', []);
    host.insertAdjacentHTML(
      'beforeend',
      `
      <div class="fitting"><div class="model-pane"><div class="spin">
      <button data-spin="-1" aria-label="Rotate left">↶</button>
      <button data-zoom>Closer</button><button data-spin="1" aria-label="Rotate right">↷</button></div>
      <div class="pair-sets"></div></div><div class="options"><div class="people"></div>
      <div class="garments"></div><h4>Shoes & accessories</h4><div class="tints"></div><div class="extras"></div>
      <div class="saved"></div></div></div>
      <div class="fit-bottom"><button class="restore">Reset</button><button class="save-look">Save pair</button>
      <button class="wear">Wear outfits</button></div>`,
    );
    const find = (s) => host.querySelector('.' + s);
    find('model-pane').prepend(canvas);
    function btn(target, label, fn, on) {
      const button = document.createElement('button');
      button.textContent = label;
      if (on != null) button.setAttribute('aria-pressed', on);
      button.onclick = fn;
      find(target).append(button);
      return button;
    }
    function render() {
      camera.position.set(0, near ? 1.48 : 1.12, near ? 1.65 : 3.38);
      camera.lookAt(0, near ? 1.405 : 0.91, 0);
      pair.forEach((actor, j) => {
        actor.root.visible = !near || index === j;
        actor.root.position.x = near ? 0 : j ? 0.44 : -0.44;
        actor.root.rotation.y = angle + (near ? 0 : j ? -0.15 : 0.15);
      });
      renderer.render(room, camera);
    }
    let drag;
    canvas.onpointerdown = (e) => {
      canvas.setPointerCapture(e.pointerId);
      drag = e.clientX;
    };
    canvas.onpointermove = (e) => {
      if (drag != null) {
        angle += (e.clientX - drag) * 0.018;
        drag = e.clientX;
        render();
      }
    };
    canvas.onlostpointercapture = () => (drag = null);
    host.querySelectorAll('[data-spin]').forEach(
      (b) =>
        (b.onclick = () => {
          angle += Number(b.dataset.spin) * 0.65;
          render();
        }),
    );
    const zoom = host.querySelector('[data-zoom]');
    zoom.onclick = () => {
      near = !near;
      zoom.textContent = near ? 'Full look' : 'Closer';
      render();
    };
    function refresh() {
      for (const key of ['people', 'garments', 'tints', 'extras', 'saved']) find(key).replaceChildren();
      const look = looks[index];
      for (const [i, label] of ['My Love', 'Aryan'].entries())
        btn(
          'people',
          label,
          () => {
            index = i;
            refresh();
          },
          i === index,
        );
      const list = index ? ARYAN_OUTFITS : HER_OUTFITS;
      for (const item of list) {
        const b = btn(
          'garments',
          item.name,
          () => {
            look.id = item.id;
            refresh();
          },
          item.id === look.id,
        );
        b.title = item.desc;
        if (item.thumb) {
          const img = new Image();
          img.alt = '';
          img.src = item.thumb;
          b.prepend(img);
        }
      }
      for (const [label, color] of Object.entries(colors)) {
        const b = btn(
          'tints',
          '',
          () => {
            look.tint = label;
            refresh();
          },
          look.tint === label,
        );
        b.title = label;
        b.setAttribute('aria-label', label);
        b.style.background = color
          ? '#' + color.toString(16).padStart(6, '0')
          : 'linear-gradient(135deg,#fbc878 50%,#452a38 50%)';
      }
      for (const label of extras)
        btn(
          'extras',
          label,
          () => {
            const list = new Set(look.extras);
            if (list.has(label)) list.delete(label);
            else {
              if (label === 'Beret') list.delete('Headphones');
              if (label === 'Headphones') list.delete('Beret');
              list.add(label);
            }
            look.extras = [...list];
            refresh();
          },
          look.extras.includes(label),
        );
      saved.forEach((set, i) => {
        btn('saved', 'Pair ' + (i + 1), () => {
          looks = structuredClone(set);
          refresh();
        });
        btn('saved', '×', () => {
          saved.splice(i, 1);
          save('saved-pairs', saved);
          refresh();
        }).ariaLabel = 'Remove saved pair ' + (i + 1);
      });
      pair.forEach((a, i) => {
        a.setOutfit(looks[i].id, looks[i]);
        a.pose(0.62, 0.1, 0, '');
      });
      render();
    }
    for (const [label, a, b, tint] of sets)
      btn('pair-sets', label, () => {
        looks = [a, b].map((id) => ({
          id,
          tint,
          extras: label === 'Arcade' ? ['Headphones'] : label === 'Winter walk' ? ['Scarf'] : [],
        }));
        refresh();
      });
    find('restore').onclick = () => {
      looks = read();
      refresh();
    };
    find('save-look').onclick = () => {
      saved = [
        structuredClone(looks),
        ...saved.filter((s) => JSON.stringify(s) !== JSON.stringify(looks)),
      ].slice(0, 4);
      save('saved-pairs', saved);
      refresh();
      chime([72, 79]);
    };
    find('wear').onclick = () => {
      actors.forEach((a, i) => a.setOutfit(looks[i].id, looks[i]));
      close();
      chime([69, 74, 79]);
    };
    btn('pair-sets', 'Bedroom mirror', () => {
      close();
      go('bedroom');
    });
    refresh();
  };
}
export const shoeColor = (style) => colors[style.tint];

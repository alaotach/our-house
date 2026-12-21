// The stove and the carried cups share one serving, separate from fridge stock.
export function chaiStation(counter, state, pantry, { ut, Et, bn, Ve, ball }) {
  const cup = ut(counter, -1.1, 1.375, 0.23);
  const gold = Ve(0xffcc78);
  Et(cup, 0, 0, 0, 0.112, 0.237, 0x993f54, 0.145);
  for (const y of [-0.083, 0.074, 0.108])
    bn(cup, 0, y, 0, 0.128 + 0.135 * y, 0.007, gold).rotation.x = Math.PI / 2;
  bn(cup, 0.143, 0.013, 0, 0.073, 0.018, 0xb85351);
  const tea = Et(cup, 0, 0.12, 0, 0.129, 0.006, 0xc57332);
  tea.name = 'masala';
  const vapor = ut(cup, 0, 0.125, 0);
  vapor.name = 'steam';
  const mist = Ve(0xffdfac);
  mist.transparent = true;
  mist.opacity = 0.32;
  mist.depthWrite = false;
  for (let n = 0; n < 6; n++) ball(vapor, 0, 0, 0, 0.02, 0.046, 0.018, mist);
  const serving = {
    name: 'Masala chai',
    stock: cup,
    drink: true,
    sips: 3,
    available: () => cup.visible,
    finish() {
      state.tea = false;
      serving.sips = 3;
    },
    animate(mesh, time) {
      const steam = mesh.getObjectByName('steam');
      steam.children.forEach((p, j) => {
        const f = (time * 0.67 + j / 6) % 1;
        p.position.set(0.057 * Math.sin(f * 6 + time + (j % 2) * 3), f * 0.31, 0);
        p.scale.set(0.018 * (1 - f), 0.05 * (1 - f), 0.017 * (1 - f));
      });
      mesh.getObjectByName('masala').position.y = 0.12 - (3 - serving.sips) * 0.002;
    },
  };
  cup.visible = false;
  return {
    label: () => (!state.tea ? 'Brew chai' : cup.visible ? 'Pick up chai' : 'Chai in hand'),
    brew() {
      if (!state.tea) {
        state.tea = true;
        cup.visible = true;
      }
      pantry.take(serving);
    },
    tick(time) {
      if (cup.visible) serving.animate(cup, time);
    },
  };
}

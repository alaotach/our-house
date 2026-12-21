export const recipes = ['Masala Maggi', 'Paneer bhurji', 'Red sauce pasta'];
function packetLabel(vn) {
  const el = document.createElement('canvas');
  el.width = 256;
  el.height = 320;
  const c = el.getContext('2d');
  c.fillStyle = '#ffd520';
  c.fillRect(0, 0, 256, 320);
  for (let j = 0; j < 256; j += 7) {
    c.fillStyle = '#eaae12';
    c.fillRect(j, 0, 3, 14);
    c.fillRect(j, 306, 3, 14);
  }
  c.fillStyle = '#ce2124';
  c.beginPath();
  c.ellipse(92, 66, 87, 49, -0.12, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = '#ffeb48';
  c.font = 'italic bold 53px Arial';
  c.fillText('Maggi', 13, 83);
  c.fillStyle = '#233f71';
  c.font = 'bold 28px Arial';
  c.fillText('2-Minute Noodles', 9, 147, 237);
  c.fillStyle = '#b63318';
  c.font = 'bold 21px Arial';
  c.fillText('MASALA', 152, 114);
  c.fillStyle = '#cf3620';
  c.beginPath();
  c.ellipse(128, 242, 110, 60, 0, 0, Math.PI * 2);
  c.fill();
  c.lineWidth = 5;
  for (let j = 0; j < 20; j++) {
    c.beginPath();
    c.strokeStyle = j % 2 ? '#ffc435' : '#f8e078';
    for (let k = 0; k < 190; k++) c.lineTo(33 + k, 190 + j * 4 + 7 * Math.sin(k * 0.17 + j * 3));
    c.stroke();
  }
  for (let j = 0; j < 16; j++) {
    c.fillStyle = j % 2 ? '#489434' : '#e34c28';
    c.fillRect(51 + ((j * 43) % 155), 184 + ((j * 9) % 80), 10, 10);
  }
  return vn(el);
}
export function kitchenMeals(O, { ut, Q, Qt, ne, vn, Et, bn, ball, action, focus, pantry, chime, notify }) {
  const rack = ut(O),
    label = packetLabel(vn),
    packets = [];
  Q(rack, -0.61, 1.797, -0.294, 1.14, 0.069, 0.41, 0x683e29);
  for (let i = 0; i < 12; i++) {
    const p = ut(
      rack,
      i < 3 ? -0.93 + i * 0.322 : 2.99 + ((i - 3) % 3) * 0.33,
      i < 3 ? 2.035 : 1.425 + Math.floor((i - 3) / 3) * 0.413,
      i < 3 ? -0.25 : 0.31,
    );
    p.rotation.y = 0.12 * Math.cos(i * 3);
    p.rotation.z = 0.046 * Math.sin(i * 4);
    Qt(p, 0, 0, 0, 0.319, 0.397, 0.129, 0xfac918, 0.041);
    ne(p, 0, 0, 0.067, 0.315, 0.393, label);
    packets.push(p);
  }
  const pot = ut(O, -0.77, 1.24, 0.195);
  Et(pot, 0, 0.072, 0, 0.236, 0.145, 0x383138, 0.305);
  bn(pot, 0, 0.15, 0, 0.306, 0.015, 0xc99655).rotation.x = Math.PI / 2;
  Q(pot, 0.48, 0.102, 0, 0.403, 0.061, 0.079, 0x613320);
  const fire = bn(pot, 0, 0.013, 0, 0.221, 0.019, 0xff752e);
  fire.rotation.x = Math.PI / 2;
  const spoon = ut(pot);
  Et(spoon, 0, 0.31, 0, 0.022, 0.525, 0x984e22);
  ball(spoon, 0, 0.066, 0, 0.065, 0.112, 0.027, 0x9b5222);
  const mist = vnSmoke(),
    steam = ut(pot);
  function vnSmoke() {
    const el = document.createElement('canvas');
    el.width = el.height = 64;
    const c = el.getContext('2d'),
      g = c.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, '#fff3ce');
    g.addColorStop(1, '#ffeecb00');
    c.fillStyle = g;
    c.fillRect(0, 0, 64, 64);
    return vn(el, 0.33);
  }
  for (let i = 0; i < 7; i++) ne(steam, 0, 0, 0, 0.126, 0.21, mist);
  const dishes = recipes.map((name, i) => {
    const food = ut(pot, 0, 0.145, 0);
    Et(food, 0, 0, 0, 0.276, 0.032, [0xe7a223, 0xb96318, 0xb93119][i]);
    for (let j = 0; j < 26; j++) {
      const a = j * 2.4,
        r = 0.207 * Math.sqrt(j / 26),
        x = Math.cos(a) * r,
        z = Math.sin(a) * r;
      if (!i) {
        const curl = bn(food, x, 0.032 + (j % 3) * 0.009, z, 0.058, 0.013, j % 2 ? 0xffcd42 : 0xffe48e);
        curl.rotation.x = 1.37 + 0.35 * Math.sin(j);
      } else if (i === 1)
        Q(food, x, 0.032, z, 0.066, 0.054, 0.063, j % 3 ? 0xffdaa2 : 0xe5a34c).rotation.y = a;
      else Et(food, x, 0.041, z, 0.027, 0.11, 0xff8741).rotation.set(1.45, a, a);
      if (j % 3 === 0) Q(food, x, 0.076, z, 0.028, 0.021, 0.032, j % 2 ? 0x60902d : 0xe6351d);
    }
    food.visible = false;
    const bowl = ut(O, 2.1 + i * 0.46, 1.27, 0.095);
    Et(bowl, 0, 0, 0, 0.134, 0.151, [0xb93e38, 0x228985, 0x4f468f][i], 0.217);
    bn(bowl, 0, 0.082, 0, 0.215, 0.012, 0xeab563).rotation.x = Math.PI / 2;
    const serving = food.clone();
    serving.position.y = 0.085;
    serving.scale.setScalar(0.76);
    serving.visible = true;
    bowl.add(serving);
    bowl.visible = false;
    const slot = {
      stock: bowl,
      name,
      available: () => bowl.visible,
      finish() {
        slot.inHand = false;
      },
      inHand: false,
    };
    return { food, slot };
  });
  let current = -1,
    stirs = 0,
    spin = 0,
    phase = 0;
  const open = () => focus('cook');
  action('cook', 'Cook together', [rack, pot, ...dishes.map((d) => d.slot.stock)], open);
  function show(node, button, hugging = false) {
    node.replaceChildren();
    if (current < 0) {
      node.append('Our kitchen');
      dishes.forEach(({ slot }, i) =>
        button((slot.stock.visible ? 'Pick up ' : '') + slot.name, () => {
          if (slot.stock.visible) {
            pantry.take(slot);
            return;
          }
          if (slot.inHand) {
            notify('Finish your bowl first');
            return;
          }
          current = i;
          stirs = 0;
          spin = 0;
          phase = 0;
          dishes[i].food.visible = true;
          if (i === 0) packets[2].visible = false;
          chime([62, 66]);
          show(node, button, hugging);
        }),
      );
    } else {
      node.append(recipes[current] + ' · ' + stirs + '/3');
      if (stirs < 3)
        button('Stir', () => {
          stirs++;
          spin += Math.PI * 2;
          chime([60 + stirs * 2]);
          show(node, button, hugging);
        });
      else
        button('Serve', () => {
          const { food, slot } = dishes[current];
          food.visible = false;
          slot.stock.visible = true;
          slot.inHand = true;
          packets[2].visible = true;
          current = -1;
          chime([64, 69, 76]);
          pantry.take(slot);
        });
      button(hugging ? 'Let go' : 'Back hug', () => focus(hugging ? 'cook' : 'embrace'));
      button('Start over', () => {
        dishes[current].food.visible = false;
        current = -1;
        packets[2].visible = true;
        focus('cook');
      });
    }
  }
  function tick(dt, time) {
    fire.visible = steam.visible = spoon.visible = current >= 0;
    if (current < 0) return;
    phase += (spin - phase) * Math.min(dt * 1.32, 1);
    spoon.position.set(0.136 * Math.sin(phase), 0.104, 0.136 * Math.cos(phase));
    spoon.rotation.z = -0.46 - 0.28 * Math.sin(phase);
    dishes[current].food.rotation.y = phase * 0.4;
    steam.children.forEach((v, j) => {
      const f = (time * 0.64 + j / 7) % 1;
      v.position.set(0.14 * Math.sin(time * 2 + j), 0.24 + f * 0.55, 0.05);
      v.scale.set(0.134 * (1 - f), 0.22, 1);
    });
  }
  tick(0, 0);
  return { show, tick, spoon };
}

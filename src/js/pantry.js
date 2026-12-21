const names = [
  ['Grapes', 'Cherries', 'Peaches', 'Grapes', 'Cherries', 'Peaches', 'Grapes'],
  ['Cola', 'Mango soda', 'Lime soda', 'Iced coffee', 'Cherry cola', 'Orange juice', 'Apple fizz'],
  ['Strawberry cake', null, null, 'Chocolate cake', null, null, 'Cheesecake'],
  ['Dark chocolate', null, 'Hazelnut chocolate', null, 'Milk chocolate', null, 'Caramel chocolate'],
  ['Cola', 'Mango soda', 'Lime soda', 'Iced coffee', 'Cherry cola', 'Orange juice', 'Apple fizz'],
];
export function createPantry({ hero, partner, group, notify, say, chime, exit, close, save, load, reach }) {
  const slots = [];
  const used = new Set(load('eaten', []));
  let held = null,
    elapsed = 0,
    eating = false,
    steamTime = 0;
  const tray = document.createElement('div');
  tray.id = 'carry';
  tray.hidden = true;
  document.body.append(tray);
  function button(parent, label, fn) {
    const b = document.createElement('button');
    b.textContent = label;
    b.onclick = fn;
    parent.appendChild(b);
    return b;
  }
  function shelf(root, start, row, col, x, y, z) {
    const items = root.children.slice(start);
    if (!items.length) return;
    const id = row + '-' + col;
    const stock = group(root, x, y, z);
    for (const item of items) {
      stock.add(item);
      item.position.sub(stock.position);
    }
    stock.visible = !used.has(id);
    const slot = {
      id,
      stock,
      name: names[row][col],
      drink: row === 1 || row === 4,
      available: () => stock.visible,
    };
    stock.userData.pick = () => take(slot);
    slots.push(slot);
  }
  function arrange() {
    tray.replaceChildren();
    tray.hidden = !held;
    if (!held) return;
    const label = document.createElement('strong');
    label.textContent = held.sips ? 'Chai · ' + held.sips + ' left' : held.name;
    tray.append(label);
    button(tray, held.sips ? 'Sip' : held.drink ? 'Drink' : 'Eat', () => consume(false));
    button(tray, 'Share', () => consume(true));
    button(tray, held.sips ? 'Set down' : 'Put back', () => release(true));
  }
  function take(slot) {
    if (eating || !slot.available()) return;
    if (held) release(true);
    close();
    exit();
    const mesh = slot.stock.clone();
    mesh.userData = {};
    slot.stock.visible = false;
    held = { ...slot, mesh, slot };
    const arm = hero.rig.limbs.find((l) => l.s === -1);
    arm.elbow.add(mesh);
    mesh.scale.setScalar(0.55);
    mesh.position.set(0, -0.31, 0.02);
    arrange();
    chime([69, 76]);
    if (!held.sips) notify('Picked up ' + slot.name.toLowerCase());
  }
  function release(putBack) {
    if (!held) return;
    held.mesh.removeFromParent();
    if (putBack) held.stock.visible = true;
    else if (held.finish) held.finish();
    else {
      used.add(held.id);
      save('eaten', [...used]);
    }
    held = null;
    eating = false;
    arrange();
  }
  function consume(both) {
    if (!held || eating) return;

    eating = true;
    elapsed = 0;
    tray.hidden = true;
    if (both) {
      held.second = held.mesh.clone();
      partner.rig.limbs.find((l) => l.s === 1).elbow.add(held.second);
      held.second.position.set(0, -0.31, 0.02);
      say(held.sips ? 'One cup for you, one for me ♡' : 'Half for you, half for me ♡');
    }
    chime([64, 71, 76]);
  }
  function update(dt, busy) {
    if (!held) return;
    tray.hidden = busy || eating;
    held.mesh.visible = !busy;
    if (held.second) held.second.visible = !busy;
    if (busy) return;
    steamTime += dt;
    if (eating) elapsed += dt;
    const lift = Math.sin(Math.min(1, elapsed / 1.65) * Math.PI) ** 2;
    for (const [actor, mesh, sign] of [
      [hero, held.mesh, -1],
      [partner, held.second, 1],
    ]) {
      if (!mesh) continue;
      const { chest, head } = actor.rig;
      const point = chest.localToWorld(chest.position.clone().set(sign * 0.245, 0.11, 0.32));
      const mouth = head.localToWorld(head.position.clone().set(sign * 0.035, -0.048, 0.226));
      const elbow = reach(actor.rig, sign, point.lerp(mouth, lift));
      mesh.quaternion.copy(elbow.getWorldQuaternion(mesh.quaternion.clone())).invert();
      mesh.rotation.x -= held.drink ? lift * 0.98 : 0;
      if (held.animate) held.animate(mesh, steamTime);
      else mesh.scale.setScalar(0.55 * Math.max(0, 1 - Math.max(0, elapsed - 0.79) * 1.4));
      if (lift > 0.85) for (const eye of actor.rig.eyes) eye.scale.y = 0.1;
    }
    if (elapsed >= 1.65) {
      held.second?.removeFromParent();
      held.second = null;
      if (held.sips > 1) {
        held.slot.sips = --held.sips;
        eating = false;
        arrange();
      } else release(false);
      elapsed = 0;
      chime([76, 81]);
    }
  }
  function menu(host) {
    const line = document.createElement('p');
    line.textContent = 'Choose something to carry. Picking another treat returns the first one.';
    host.append(line);
    const grid = document.createElement('div');
    grid.className = 'stock-list';
    host.append(grid);
    const labels = [...new Set(slots.map((s) => s.name))];
    for (const name of labels) {
      const supply = slots.filter((s) => s.name === name && s.available());
      const b = button(grid, name + '  ×' + supply.length, () => take(supply[0]));
      b.disabled = !supply.length || eating;
    }
    if (used.size)
      button(host, 'Restock shelf', () => {
        for (const s of slots) if (used.has(s.id)) s.stock.visible = true;
        used.clear();
        save('eaten', []);
        close();
        notify('Fridge restocked');
      }).className = 'linebutton';
  }
  function pick(hits) {
    for (const hit of hits) {
      let obj = hit.object;
      while (obj) {
        if (obj.visible && obj.userData.pick) {
          obj.userData.pick();
          return;
        }
        obj = obj.parent;
      }
    }
  }
  return { shelf, update, menu, pick, take };
}

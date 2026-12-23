import { racer, lane, lift, duration, tickRace } from './downs.js';
import { drawValley, circuit, places, passable, area, routeTo, cameraBlock } from './land.js';
import { elevation } from './valley.js';
import { reach } from './choreography.js';
const { sin, cos, PI, abs, hypot, atan2 } = Math;
const turn = (from, to) => atan2(sin(to - from), cos(to - from));
const limit = (v, cap = 1) => Math.max(-cap, Math.min(v, cap));
const speeds = [2, 4, 8];
const names = ['Walk', 'Trot', 'Gallop'];
export function clearTrail(x, z) {
  return (
    passable(x, z) &&
    !(x > 4.57 && x < 10.8 && z > -5.1 && z < 9.59) &&
    !(x > -0.98 && x < 11.6 && z > 10.08 && z < 19.1) &&
    !(x > -5.65 && x < -0.6 && z > -3.36 && z < -0.36) &&
    hypot(x + 9, z - 9) > 1.75
  );
}
export function advance(p, throttle, steer, speed, dt, obstacle) {
  p.yaw = turn(0, p.yaw - limit(steer) * dt * (abs(p.v) > 3 ? 1.65 : 2.22));
  const target = limit(throttle) * (throttle < 0 ? 1.08 : speed);
  p.v += limit(target - p.v, dt * (abs(target) < abs(p.v) ? 9 : 5));
  const dx = sin(p.yaw) * p.v * dt,
    dz = cos(p.yaw) * p.v * dt;
  const valid = (x, z) =>
    clearTrail(x, z) &&
    (!obstacle ||
      hypot(x - obstacle.x, z - obstacle.z) >= 1.13 ||
      hypot(x - obstacle.x, z - obstacle.z) > hypot(p.x - obstacle.x, p.z - obstacle.z));
  const x = p.x,
    z = p.z;
  if (valid(p.x + dx, p.z)) p.x += dx;
  if (valid(p.x, p.z + dz)) p.z += dz;
  const distance = hypot(p.x - x, p.z - z);
  if (distance < 0.0001 && dt > 0) p.v = 0;
  return distance;
}
export function decodeRide(id) {
  if (typeof id !== 'string' || !id.startsWith('r:') || id.length > 90) return;
  const fields = id.slice(2).split(',');
  if (fields.some((s) => !s.trim())) return;
  const values = fields.map(Number);
  if (values.length !== 4 || !values.every(Number.isFinite)) return;
  const [x, z, yaw, v] = values;
  if (clearTrail(x, z) && abs(yaw) <= 3.15 && abs(v) <= 8) return { x, z, yaw, v };
}
function saddle(animal, { ut, Qt, bn, ball, Q }) {
  if (animal.userData.tack) return animal.userData.tack;
  const tack = ut(animal);
  const bridle = ut(animal.userData.bridleAnchor());
  bn(bridle, 0.353, -0.031, 0, 0.116, 0.018, 0x552728).rotation.y = PI / 2;
  const reins = new Map();
  for (const side of [-1, 1]) {
    const ring = bn(bridle, 0.34, -0.043, -side * 0.123, 0.033, 0.009, 0xffba51);
    Q(bridle, 0.16, 0.006, -side * 0.144, 0.4, 0.023, 0.023, 0x462421).rotation.z = -0.3;
    const straps = [0, 1].map(() => Q(tack, 0, 0, 0, 0.019, 0.019, 1, 0x462421));
    reins.set(side, (hand) => {
      const end = tack.worldToLocal(ring.getWorldPosition(hand.clone()));
      const start = tack.worldToLocal(hand);
      const middle = start.clone().lerp(end, 0.54);
      middle.y -= 0.09;
      middle.z -= side * 0.084;
      const anchors = [start, middle, end];
      straps.forEach((strap, j) => {
        const from = anchors[j],
          to = anchors[j + 1];
        strap.position.copy(from).lerp(to, 0.5);
        strap.scale.z = from.distanceTo(to) + 0.014;
        strap.quaternion.setFromUnitVectors(hand.clone().set(0, 0, 1), to.clone().sub(from).normalize());
      });
    });
  }
  tack.reins = reins;
  tack.bridle = bridle;
  Qt(tack, -0.11, 1.6, 0, 0.77, 0.115, 0.61, 0x662546, 0.05);
  ball(tack, -0.14, 1.65, 0, 0.32, 0.079, 0.24, 0x593423);
  for (const s of [-1, 1]) {
    Qt(tack, -0.11, 1.4, 0.324 * s, 0.74, 0.413, 0.054, 0x702645, 0.022);
    Qt(tack, -0.11, 1.23, 0.355 * s, 0.72, 0.033, 0.016, 0xe5b166, 0.006);
    Qt(tack, -0.04, 1.16, 0.371 * s, 0.066, 0.63, 0.036, 0x41221a, 0.01);
    bn(tack, -0.04, 0.84, 0.375 * s, 0.103, 0.017, 0xdeac62);
  }
  animal.userData.tack = tack;
  return tack;
}
export function ride({
  actors,
  root,
  tools,
  stick,
  reset,
  guest,
  online,
  send,
  exit,
  canWalk,
  sound,
  horse = 0,
}) {
  const horses = root.userData.horses;
  const me = guest ? 1 : 0;
  const riders = [
    { x: -2.03, z: 5.12 },
    { x: -3.71, z: 5.9 },
  ].map((p) => ({ ...p, yaw: PI, v: 0, phase: 0, air: 0 }));
  actors.forEach(({ root }, i) => {
    const { x, z } = root.position;
    if (hypot(x, z) > 12 && clearTrail(x, z)) Object.assign(riders[i], { x, z, yaw: root.rotation.y });
  });
  if (!online && hypot(riders[0].x - riders[1].x, riders[0].z - riders[1].z) > 6) {
    const { x, z } = riders[0];
    for (const dx of [1.8, -1.8])
      if (clearTrail(x + dx, z)) {
        Object.assign(riders[1], { x: x + dx, z });
        break;
      }
  }
  const self = riders[me],
    other = riders[1 - me];
  const saved = actors.map(({ root, rig }) => {
    const marks = root.children.filter((m) => m !== rig.hips && m.isMesh && m.visible);
    marks.forEach((m) => (m.visible = false));
    return () => marks.forEach((m) => (m.visible = true));
  });
  const tack = horses.map((h) => saddle(h, tools));
  tack.forEach((m) => (m.bridle.visible = m.visible = true));
  let route = [],
    destination = '',
    loop = false;
  let pace = 1,
    view = 0,
    guide = false,
    waypoint = 0,
    remote = null,
    elapsed = 0,
    last = -1,
    camera = self.yaw,
    steps = 0;
  const keys = new Set(),
    events = new AbortController();
  const hud = document.createElement('div');
  hud.id = 'riding';
  hud.innerHTML =
    '<div class="trailInfo"><strong></strong><span></span></div><div class="rideButtons"><button id="gait"></button><button id="autoride">Trail ride</button><button id="mount"></button><button id="rideView">Camera</button><button id="halt">Stop</button><button id="offHorse">Dismount</button><button id="race">Race</button><button id="horseJump">Jump</button></div>';
  document.body.append(hud);
  document.body.classList.add('riding');
  const [gait, auto, mount, cam, halt, off] = hud.querySelectorAll('button');
  const nav = document.createElement('div');
  nav.className = 'rideNav';
  nav.innerHTML = '<button id="rideMap">Trail map</button><span></span><section hidden></section>';
  hud.append(nav);
  const [mapBtn, readout, panel] = nav.children;
  const chart = document.createElement('canvas');
  chart.width = chart.height = 480;
  panel.append(chart);
  const ctx = chart.getContext('2d');
  function draw() {
    ctx.setTransform(2, 0, 0, 2, 240, 240);
    ctx.clearRect(-120, -120, 240, 240);
    drawValley(ctx, [self, other]);
  }
  mapBtn.onclick = () => {
    panel.hidden = !panel.hidden;
    if (!panel.hidden) draw();
  };
  const title = hud.querySelector('strong'),
    hint = hud.querySelector('span');
  const show = () => {
    gait.textContent = names[pace];
    mount.textContent = horse === me ? 'White horse' : 'Black horse';
    mount.hidden = online;
    auto.setAttribute('aria-pressed', guide);
    auto.textContent = guide ? 'Take reins' : 'Trail ride';
    title.textContent = guide ? destination : area(self.x, self.z);
    hint.textContent = guide ? 'Steer to take over' : 'Stick or WASD to ride · Release to slow down';
  };
  const manual = () => {
    face = null;
    if (guide) {
      guide = false;
      show();
    }
  };
  function stop() {
    keys.clear();
    reset();
    self.v = 0;
    manual();
  }
  gait.onclick = () => {
    pace = (pace + 1) % 3;
    show();
  };
  function navigate(name, x, z, trail = false) {
    stop();
    panel.hidden = true;
    loop = trail;
    route = routeTo(self, [x, z], clearTrail);
    if (!route.length) {
      hint.textContent = 'Move into the open and try again';
      return;
    }
    if (loop) route.push(...circuit.slice(1), circuit[0]);
    destination = name;
    waypoint = 0;
    guide = true;
    show();
  }
  for (const place of places) {
    const btn = document.createElement('button');
    btn.textContent = place[0];
    btn.onclick = () => navigate(...place);
    panel.append(btn);
  }
  auto.onclick = () => (guide ? stop() : navigate('Valley loop', 0, -64, true));
  mount.onclick = () => {
    horse = 1 - horse;
    show();
  };
  cam.onclick = () => {
    view = (view + 1) % 3;
  };
  let match = null;
  const raceBtn = hud.querySelector('#race'),
    jump = hud.querySelector('#horseJump');
  function endRace() {
    if (!match) return;
    match = null;
    hud.classList.remove('racing');
    raceBtn.textContent = 'Race';
    for (const b of [mapBtn, auto, gait, halt, mount]) b.disabled = false;
    stop();
    show();
  }
  function startRace() {
    if (match) return;
    const start = lane(0, me);
    navigate('Race field', start.x, start.z);
    if (!guide) return;
    pace = 2;
    show();
    hud.classList.add('racing');
    match = { approach: true, ready: !online, clock: -3, run: [racer(), racer()] };
    raceBtn.textContent = 'Quit race';
    for (const b of [mapBtn, auto, gait, halt, mount]) b.disabled = true;
    hint.textContent = 'Riding to the start';
  }
  raceBtn.onclick = () => {
    if (match) {
      if (online) send('race-end');
      endRace();
    } else {
      startRace();
      if (match && online) send('race-start');
    }
  };
  jump.onclick = () => {
    if (match && (match.approach || match.clock < 0 || match.run[me].finish)) return;
    const runner = match ? match.run[me] : self;
    if (runner.air > 0) return;
    runner.air = duration;
    if (online) send('jump');
    sound('step', 0.35, 1.3);
  };
  function runRace(dt) {
    const m = match;
    if (m.ready) m.clock += dt;
    const mine = m.run[me],
      rival = m.run[1 - me];
    riders.forEach((p, i) => {
      const state = m.run[i];
      if (i !== me && online) {
        if (remote) {
          const k = 1 - Math.exp(-18 * dt);
          p.x += (remote.x - p.x) * k;
          p.z += (remote.z - p.z) * k;
          p.yaw += turn(p.yaw, remote.yaw) * k;
          p.v = remote.v;
        }
        return;
      }
      tickRace(state, dt, m.clock, i !== me);
      Object.assign(p, lane(state.progress, i), {
        air: state.air,
        v: m.clock < 0 || state.finish ? 0 : state.penalty ? 2 : 7.6,
      });
    });
    if (online && elapsed - last > 0.07) {
      send('r:' + [self.x, self.z, self.yaw, self.v].map((n) => n.toFixed(4)).join(','));
      last = elapsed;
    }
    if (online && mine.finish && !m.reported) {
      send('finish:' + mine.finish);
      m.reported = true;
    }
    if (mine.finish && rival.finish) raceBtn.textContent = 'Done';
  }
  function raceDisplay() {
    const { clock, run, ready } = match,
      a = run[me],
      b = run[1 - me];
    const until = (0.125 + a.gate * 0.25 - a.progress) * 12;
    const result =
      Math.abs(a.finish - b.finish) < 0.01 ? 'Tie' : a.finish < b.finish ? 'You won!' : 'Second place';
    title.textContent = !ready
      ? 'Waiting for partner'
      : clock < 0
        ? 'Ready · ' + Math.ceil(-clock)
        : a.finish
          ? b.finish
            ? result
            : 'Finished'
          : 'Lap ' + (a.progress < 1 ? '1' : '2') + ' / 2 · ' + clock.toFixed(1) + ' s';
    hint.textContent = a.finish
      ? a.finish.toFixed(2) + ' s · ' + (b.finish ? b.finish.toFixed(2) + ' s' : 'Waiting for finish')
      : clock < 0
        ? 'Auto gallop · Jump at each striped rail'
        : a.cleared +
          ' / 8 cleared · ' +
          (a.penalty
            ? 'Missed rail'
            : a.gate === 8
              ? 'Home stretch'
              : until < 0.73
                ? 'Jump now!'
                : 'Rail in ' + until.toFixed(1) + ' s');
    jump.classList.toggle('cue', !a.finish && clock >= 0 && until < 0.73 && a.gate < 8);
    readout.textContent = 'Willow Downs';
  }
  halt.onclick = stop;
  off.onclick = exit;
  show();
  window.addEventListener(
    'keydown',
    (e) => {
      const k = e.key.toLowerCase();
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'shift'].includes(k)) {
        keys.add(k);
        e.preventDefault();
      }
      if (k === ' ' && !document.querySelector('dialog[open]')) {
        e.preventDefault();
        if (!e.repeat) jump.click();
      }
      if (!e.repeat && k === 'c') cam.click();
    },
    { signal: events.signal },
  );
  window.addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()), { signal: events.signal });
  window.addEventListener(
    'blur',
    () => {
      keys.clear();
      reset();
      if (!match) stop();
    },
    { signal: events.signal },
  );
  const down = (a, b) => Number(keys.has(a) || keys.has(b));
  let face = null,
    detour = [],
    reroute = 0;
  function update(dt) {
    for (const p of riders) p.air = Math.max(0, (p.air || 0) - dt);
    if (match && !match.approach) {
      runRace(dt);
      return;
    }
    const [sx, sy] = stick();
    let steer = sx + down('d', 'arrowright') - down('a', 'arrowleft'),
      gas = -sy + down('w', 'arrowup') - down('s', 'arrowdown');
    if (!match && abs(gas) + abs(steer) > 0.08) manual();
    if (guide) {
      const [x, z] = route[waypoint],
        error = turn(self.yaw, atan2(x - self.x, z - self.z));
      const dist = hypot(x - self.x, z - self.z);
      if (dist < 0.93 && ++waypoint === route.length) {
        if (loop) waypoint = route.length - circuit.length;
        else {
          stop();
          if (match) {
            match.approach = false;
            if (online) send('race-ready');
            return;
          }
          face = destination === 'Home' ? atan2(4.9 - self.x, 14.7 - self.z) : atan2(x, z);
          hint.textContent = 'Arrived · ' + destination;
          return;
        }
      }
      steer = -error * 1.65;
      gas = Math.min(1, dist * 0.21) * Math.max(0, cos(error * 1.22));
    }
    if (face !== null) steer = -turn(self.yaw, face) * 1.7;
    const dist = advance(
      self,
      gas,
      steer,
      keys.has('shift') ? speeds[2] : speeds[pace],
      dt,
      match || (!online && guide) ? null : other,
    );
    steps += dist;
    if (steps > 0.74) {
      steps -= 0.74;
      sound('foot', 0.28, (steps % 2) + 0.78);
      sound('step', 0.16, 0.75);
    }
    if (online) {
      if (elapsed - last > 0.09) {
        send('r:' + [self.x, self.z, self.yaw, self.v].map((n) => n.toFixed(4)).join(','));
        last = elapsed;
      }
      if (remote) {
        const k = 1 - Math.exp(-14 * dt);
        other.x += (remote.x - other.x) * k;
        other.z += (remote.z - other.z) * k;
        other.yaw += turn(other.yaw, remote.yaw) * k;
        other.v = remote.v;
      }
    } else {
      const targets = [-1, 1].map((s) => [
        self.x + 1.68 * s * cos(self.yaw) - 0.78 * sin(self.yaw),
        self.z - 1.68 * s * sin(self.yaw) - 0.78 * cos(self.yaw),
      ]);
      let [x, z] = targets
        .filter((p) => clearTrail(...p))
        .sort(
          (a, b) => hypot(a[0] - other.x, a[1] - other.z) - hypot(b[0] - other.x, b[1] - other.z),
        )[0] || [self.x, self.z];
      // Follow around obstacles when the side-by-side formation breaks up.
      reroute -= dt;
      if (hypot(self.x - other.x, self.z - other.z) < 3.6) detour = [];
      else if (reroute <= 0) {
        detour = routeTo(other, [self.x, self.z], clearTrail).slice(0, -1);
        reroute = 1.25;
      }
      if (detour.length && hypot(detour[0][0] - other.x, detour[0][1] - other.z) < 0.85) detour.shift();
      if (detour.length) [x, z] = detour[0];
      const gap = hypot(x - other.x, z - other.z);
      const error = turn(other.yaw, gap > 0.36 ? atan2(x - other.x, z - other.z) : self.yaw);
      advance(
        other,
        gap > 0.36 ? Math.max(0, cos(error)) * Math.min(1, gap * 0.85) : 0,
        -error * 2,
        Math.min(9, abs(self.v) + 2.1),
        dt,
        self,
      );
    }
  }
  return {
    perform(id) {
      if (online) {
        if (id === 'jump' && !other.air) other.air = duration;
        if (id === 'race-start') startRace();
        if (id === 'race-end') endRace();
        if (id === 'race-ready' && match) match.ready = true;
        if (match && id.startsWith('finish:')) {
          const n = Number(id.slice(7));
          if (n >= 23.9 && n < 40) match.run[1 - me].finish = n;
        }
        const v = decodeRide(id);
        if (v) remote = v;
      }
    },
    pose(dt, time, detail, mobile) {
      elapsed += dt;
      for (let remain = dt; remain > 0; remain -= 0.02) update(Math.min(0.02, remain));
      actors.forEach(({ rig, root }, i) => {
        const p = riders[i],
          animal = horses[i ^ horse];
        const speed = abs(p.v),
          moving = speed > 0.045;
        p.phase += dt * (moving ? 3.3 + speed * 1.65 : 0);
        const height = lift(p.air || 0),
          y = elevation(p.x, p.z) + height * 1.15,
          dx = sin(p.yaw) * 0.6,
          dz = cos(p.yaw) * 0.6;
        const pitch = limit(
          Math.atan((elevation(p.x + dx, p.z + dz) - elevation(p.x - dx, p.z - dz)) / 1.2),
          0.3,
        );
        animal.position.set(p.x, y, p.z);
        animal.rotation.set(0, p.yaw - PI / 2, pitch + height * (p.air / duration - 0.5) * 0.7, 'YXZ');
        animal.userData.stride(p.phase, moving, height);
        const bounce = moving ? 0.034 * sin(p.phase * 2) : 0.005 * sin(time * 2);
        root.position.set(p.x - 0.12 * sin(p.yaw), y + 1.065 + bounce, p.z - 0.12 * cos(p.yaw));
        root.rotation.set(0, p.yaw, 0);
        rig.chest.rotation.x = 0.135 + 0.045 * speed + bounce + height * 0.22;
        for (const l of rig.limbs) {
          l.hip.rotation.set(-1.13, 0, l.s * 0.63);
          l.knee.rotation.x = 1.45;
          l.foot.rotation.x = -0.23;
          const elbow = reach(
            rig,
            l.s,
            rig.chest.localToWorld(root.position.clone().set(l.s * 0.16, 0.11, 0.46)),
          );
          tack[i ^ horse].reins.get(l.s)(elbow.localToWorld(root.position.clone().set(0, -0.306, 0)));
        }
      });
      if (!panel.hidden) draw();
      if (!guide) title.textContent = area(self.x, self.z);
      const [label, gx, gz] = guide ? [destination, ...route[waypoint]] : places[0];
      const bearing = turn(self.yaw, atan2(gx - self.x, gz - self.z));
      readout.textContent =
        ['↑', '↖', '←', '↙', '↓', '↘', '→', '↗'][(Math.round((bearing * 4) / PI) + 8) % 8] +
        ' ' +
        (guide ? 'Trail' : label) +
        ' · ' +
        Math.round(hypot(gx - self.x, gz - self.z)) +
        ' m';
      if (match && !match.approach) raceDisplay();
      else jump.classList.remove('cue');
      camera += turn(camera, self.yaw) * (1 - Math.exp(-dt * 6));
      const a = camera + [PI, 1.45, 0.08][view],
        dist = mobile ? 5.2 : 5.9;
      const pair = hypot(self.x - other.x, self.z - other.z);
      const share = 0.5 * limit(Math.max(0, (4 - pair) / 1.6));
      const tx = self.x + (other.x - self.x) * share,
        tz = self.z + (other.z - self.z) * share;
      let x = tx + dist * sin(a),
        z = tz + dist * cos(a);
      if (cameraBlock(x, z)) {
        for (const angle of [1, -1, 1.8, -1.8, PI]) {
          const u = tx + dist * sin(a + angle),
            v = tz + dist * cos(a + angle);
          if (!cameraBlock(u, v)) {
            x = u;
            z = v;
            break;
          }
        }
      }
      const y = elevation(self.x, self.z);
      detail.eye = [x, Math.max(y + 3.69, elevation(x, z) + 2.5), z, tx, y + 1.68, tz];
      detail.fov = mobile ? 73 : 49;
    },
    stop() {
      events.abort();
      reset();
      hud.remove();
      document.body.classList.remove('riding');
      horses.forEach((h, i) => {
        tack[i].bridle.visible = tack[i].visible = false;
        h.rotation.z = 0;
        h.userData.home();
        saved[i]();
        const p = riders[i];
        for (let j = 0; j <= 24; j++) {
          const x = p.x + (j ? 0.98 : 0) * sin((j * PI) / 12),
            z = p.z + (j ? 0.98 : 0) * cos((j * PI) / 12);
          if (canWalk(x, z)) {
            actors[i].root.position.set(x, elevation(x, z), z);
            break;
          }
        }
      });
    },
  };
}

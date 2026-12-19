// Targets are in the head, chest or table frame. Resolve them after both
// characters have posed, so a partner's moving mouth is never a frame behind.
const TAU = Math.PI * 2;
const clamp = (x) => Math.max(0, Math.min(1, x));
const mix = (a, b, t) => a + (b - a) * t;
function ramp(a, b, t) {
  const x = clamp((t - a) / (b - a));
  return x * x * (3 - 2 * x);
}

const point = (node, x, y, z) => node.localToWorld(node.position.clone().set(x, y, z));

/** Two-link IK. Work in chest space so different avatar scales are respected.
 *  A pole below and outside the rib cage keeps the elbow on its natural side.
 *  The wrist is the centre of the palm geometry in outfits.js.
 */
export function reach(rig, side, target, weight = 1, pole = 'low') {
  const { arm, elbow } = rig.limbs.find((l) => l.s === side);
  const q = arm.quaternion.clone();
  const lower = elbow.quaternion.clone();
  const down = arm.position.clone().set(0, -1, 0);
  const dir = arm.parent.worldToLocal(target.clone()).sub(arm.position);
  const length = Math.min(0.581, Math.max(0.045, dir.length()));
  dir.normalize();
  const upper = elbow.position.length();
  const fore = 0.306;
  const along = (length ** 2 + upper ** 2 - fore ** 2) / (2 * length);
  const bend = Math.sqrt(Math.max(0, upper ** 2 - along ** 2));
  const out = down.clone().set(side * (pole === 'wide' ? 1.5 : 0.58), -1, -0.14);
  out.addScaledVector(dir, -dir.dot(out)).normalize();
  const joint = dir.clone().multiplyScalar(along).addScaledVector(out, bend);
  const upperQ = q.clone().setFromUnitVectors(down, joint.clone().normalize());
  const local = dir.multiplyScalar(length).sub(joint).applyQuaternion(upperQ.clone().invert());
  const lowerQ = lower.clone().setFromUnitVectors(down, local.normalize());
  arm.quaternion.slerpQuaternions(q, upperQ, weight);
  elbow.quaternion.slerpQuaternions(lower, lowerQ, weight);
  return elbow;
}

function forkMotion(rig, side, fork, targetRig, clock, feed, table) {
  const contact = feed ? 0.65 : 0.54;
  const lift = ramp(0.19, contact - 0.06, clock) - ramp(contact + 0.04, 0.96, clock);
  const dip = ramp(0, 0.12, clock) - ramp(0.16, 0.29, clock);
  const mouth = point(targetRig.head, 0, 0.015, 0.168);
  const dessert = point(table, side * 0.55, 1.14 - 0.105 * dip, -0.64);
  const tip = dessert.lerp(mouth, lift);
  tip.y += Math.sin(Math.PI * lift) * 0.082;
  // Point the fork from the guest's hand into the bite. Solve for the palm
  // first and express the chosen fork direction in the moving forearm frame.
  const start = tip.clone().set(0, -0.64, 0.77);
  const finish = feed ? start.clone().set(-1, 0.38, -0.15) : start.clone().set(-side * 0.64, 0.7, -0.35);
  const direction = start.lerp(finish, lift).normalize();
  const palm = tip.clone().addScaledVector(direction, -0.185 * rig.root.scale.x);
  const joint = reach(rig, side, palm);
  const actual = point(joint, 0, -0.306, 0);
  const local = joint.worldToLocal(tip.clone()).sub(joint.worldToLocal(actual));
  fork.position.set(0, -0.306, 0);
  fork.quaternion.setFromUnitVectors(direction.set(0, 1, 0), local.normalize());
}

function clap(rig, t, beat) {
  const phase = (t / beat) * TAU;
  const spread = (1 - Math.cos(phase)) * 0.096;
  for (const side of [-1, 1]) {
    reach(
      rig,
      side,
      point(rig.chest, side * (0.034 + spread), 0.37 + Math.sin(phase) * 0.024, 0.35 - spread * 0.4),
    );
  }
}

function partnerContact(a, b, time) {
  const close = ramp(0.1, 1.18, time);
  const kiss = ramp(1.1, 1.94, time) - ramp(2.4, 3.3, time);
  for (const [self, other, sign] of [
    [a, b, 1],
    [b, a, -1],
  ]) {
    self.head.rotation.z = sign * (0.11 + kiss * 0.17);
    self.chest.rotation.x = close * (0.06 + kiss * 0.055);
    self.head.rotation.x = -sign * (0.07 + 0.15 * kiss);
    for (const eye of self.eyes) eye.scale.y = 1 - 0.93 * close;
    for (const side of [-1, 1]) {
      reach(self, side, point(other.chest, -side * 0.17, sign > 0 ? 0.16 : 0.32, -0.08), close);
    }
  }
}

export function directHands(ctrl, a, b) {
  const t = ctrl.actionTime;
  const table = ctrl.stage?.table;
  if (!table) return;
  const fade = ramp(0, 0.32, t);
  switch (ctrl.activeAction) {
    case 'crown':
      for (const side of [-1, 1]) {
        const lower = ramp(1.48, 2.42, t);
        const target = point(a.head, side * 0.175, 0.27, 0.066).lerp(
          point(a.chest, side * 0.215, -0.12, 0.16),
          lower,
        );
        reach(a, side, target, fade, 'wide');
      }
      clap(b, t, 0.52);
      break;
    case 'song':
      clap(a, t, 0.68);
      clap(b, t, 0.68);
      break;
    case 'wish':
      for (const side of [-1, 1]) {
        reach(a, side, point(a.head, side * 0.033, -0.12, 0.228), fade);
      }
      break;
    case 'blow':
      if (t > 3.5) clap(b, t - 3.5, 0.42);
      break;
    case 'cut': {
      const w = ramp(0, 0.58, t) - ramp(2.5, 3.1, t);
      for (const [actor, side] of [
        [a, 1],
        [b, -1],
      ]) {
        reach(actor, side, point(ctrl.stage.knife, -0.095 + side * 0.046, 0.025, 0), w);
      }
      break;
    }
    case 'feed':
      forkMotion(b, 1, ctrl.himFork, a, (t % 3.2) / 3.2, true, table);
      break;
    case 'eat':
      forkMotion(b, 1, ctrl.himFork, b, (t % 2.6) / 2.6, false, table);
      forkMotion(a, -1, ctrl.herFork, a, ((t + 1.3) % 2.6) / 2.6, false, table);
      break;
    case 'gift':
      reach(a, 1, point(table, -0.53, 1.24, -0.57), ramp(0, 0.72, t) - ramp(0.83, 1.32, t));
      if (t > 1.35) clap(b, t - 1.35, 0.54);
      break;
    case 'twirl': {
      const spin = ramp(0.46, 2.96, t);
      const arch = ramp(0, 0.6, t) - ramp(2.72, 3.52, t);
      const pivot = a.root.position.clone();
      pivot.x += mix(0.26, 0.09, arch);
      pivot.y += mix(1.45, 1.87, arch);
      pivot.z += 0.054;
      reach(a, 1, pivot, fade, 'wide');
      reach(b, -1, pivot, fade, 'wide');
      a.hips.position.y += 0.034 * Math.sin(Math.PI * spin);
      break;
    }
    case 'hugkiss':
      partnerContact(a, b, t);
      break;
  }
}

// Blocking relative to the centre of the cake table. Positive Z faces camera.
const marks = {
  idle: [-0.44, 0.44, -1.1, 0.24, -0.4],
  feed: [-0.31, 0.31, -1.07, 1.04, -0.65],
  eat: [-0.43, 0.43, -1.08, 0.15, -0.15],
  blow: [-0.18, 0.47, -1.06, 0.18, -0.65],
  cut: [-0.26, 0.26, -1.02, 0.33, -0.33],
  twirl: [-0.31, 0.31, -1.33, 0.12, -0.62],
  gift: [-0.48, 0.33, -1.06, -0.13, -0.73],
  hugkiss: [-0.22, 0.22, -1.26, 1.51, -1.51],
};

export function createStage(ctrl, her, him) {
  let age = 0;
  let start = [];
  let yaw = 0;
  let pitch = 0;
  let zoom = 1;
  let focus = 0;
  let overhead = 0;
  let transition = [];
  let center = null;
  const actors = [her, him];
  const isClose = () => ['feed', 'eat', 'hugkiss', 'wish', 'crown'].includes(ctrl.activeAction);

  function cue() {
    age = 0;
    transition = actors
      .flatMap(({ rig }) => [rig.chest, rig.head, ...rig.limbs.flatMap((l) => [l.arm, l.elbow])])
      .map((node) => [node, node.quaternion.clone()]);
    start = actors.map(({ root }) => ({
      x: root.position.x,
      z: root.position.z,
      angle: root.rotation.y,
    }));
  }

  function reset() {
    yaw = pitch = focus = overhead = 0;
    zoom = 1;
    center = null;
    cue();
  }

  function block(dt) {
    age += dt;
    const t = ctrl.actionTime;
    const a = ctrl.activeAction;
    const mark = marks[a] || marks.idle;
    const blend = ramp(0, a === 'hugkiss' ? 1.12 : 0.52, age);
    actors.forEach(({ root }, index) => {
      const old = start[index];
      const table = ctrl.stage.table.position;
      const angle = mark[index + 3] - old.angle;
      root.position.x = mix(old.x, table.x + mark[index], blend);
      root.position.z = mix(old.z, table.z + mark[2], blend);
      root.rotation.y = old.angle + Math.atan2(Math.sin(angle), Math.cos(angle)) * blend;
      if (!index && a === 'twirl') root.rotation.y += TAU * ramp(0.46, 2.96, t);
    });
    overhead += (Number(a === 'cut') - overhead) * (1 - Math.exp(-5.6 * dt));
    focus += (Number(isClose()) - focus) * (1 - Math.exp(-4.4 * dt));
  }

  function camera(cam, dt) {
    const table = ctrl.stage.table.position;
    const ratio = cam.aspect;
    const shot = ctrl.activeAction;
    const target = table.clone();
    target.z -= 0.76 + focus * 0.22 - overhead * 0.22;
    target.y = 1.21 + focus * 0.1 - overhead * 0.17;
    if (shot === 'gift') target.x -= 0.18;
    if (!center) center = target;
    else center.lerp(target, 1 - Math.exp(-5 * dt));
    const angle = yaw - 0.63 * overhead + (0.13 - 0.22 * focus) + 0.05 * Math.sin(ctrl.globalTime * 0.45);
    const radius = (2.55 - focus * 0.32) * zoom;
    const height = (0.86 - focus * 0.24) * zoom + pitch + 1.14 * overhead;
    cam.position.set(
      center.x + radius * Math.sin(angle),
      center.y + height,
      center.z + radius * Math.cos(angle),
    );
    cam.lookAt(center);
    const field = Math.max(1.86 - focus * 0.36, (1.98 - focus * 0.39) / ratio);
    const fov = Math.min(100, (360 / Math.PI) * Math.atan2(field, (2 * Math.hypot(radius, height)) / zoom));
    if (cam.fov !== fov) {
      cam.fov = fov;
      cam.updateProjectionMatrix();
    }
    cam.updateMatrixWorld();
    for (const c of actors) c.root.visible = true;
  }

  return {
    block,
    camera,
    cue,
    reset,
    orbit(dx, dy) {
      yaw -= dx * 0.007;
      pitch = Math.max(-0.5, Math.min(1.15, pitch + dy * 0.005));
    },
    zoom(delta) {
      zoom = Math.max(0.68, Math.min(1.12, zoom + delta * 0.001));
    },
    pose() {
      directHands(ctrl, her.rig, him.rig);
      const ease = ramp(0, 0.32, age);
      if (ease < 1) {
        for (const [node, previous] of transition) node.quaternion.slerp(previous, 1 - ease);
      }
    },
  };
}

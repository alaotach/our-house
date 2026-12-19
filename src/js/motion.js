import { reach } from './choreography.js';

const PI = Math.PI;
const sin = Math.sin;
const cos = Math.cos;
const mix = (a, b, t) => a + (b - a) * t;
const saturate = (t) => Math.min(1, Math.max(0, t));
const soft = (t) => saturate(t) ** 2 * (3 - 2 * saturate(t));

// Fit an ankle target to each of the two leg links. The knee bends in
// the sagittal plane; shoes stay level during support, toe down on lift.
export function legAngles(forward, up, thigh, shin) {
  const height = thigh + shin - up;
  const d = Math.max(Math.abs(thigh - shin) + 0.001, Math.min(thigh + shin, Math.hypot(forward, height)));
  const knee = Math.acos(
    Math.max(-1, Math.min(1, (d * d - thigh * thigh - shin * shin) / (2 * thigh * shin))),
  );
  const hip = -Math.atan2(forward, height) - Math.atan2(shin * sin(knee), thigh + shin * cos(knee));
  return { hip, knee, ankle: -hip - knee };
}

function bendLeg(limb, forward, up, weight, toe = 0) {
  const { hip, knee, foot } = limb;
  const angles = legAngles(forward, up, -knee.position.y, -foot.position.y);
  hip.rotation.x = mix(hip.rotation.x, angles.hip, weight);
  knee.rotation.x = mix(knee.rotation.x, angles.knee, weight);
  foot.rotation.x = mix(foot.rotation.x, angles.ankle + toe, weight);
}

export function createStride(rig) {
  let phase = 0;
  let amount = 0;
  let stairs = 0;
  let prevX = rig.root.position.x;
  let incline = 0;
  return function move(dt, speed, linked, mode) {
    const x = rig.root.position.x;
    const delta = x - prevX;
    prevX = x;
    const run = Math.abs(x) - 6.2;
    const onFlight = linked && ((run > 0 && run < 3.6) || (run > 4.6 && run < 8.2));
    const gain = 1 - Math.exp(-dt * 13);
    const walk = !mode && speed > 0.04;
    amount += (Number(walk) - amount) * gain;
    stairs += (Number(onFlight) - stairs) * gain;
    if (walk && Math.abs(delta) > 0.0001) incline += (Math.sign(delta) - incline) * gain;
    if (mode || amount < 0.002) return;
    const stride = mix(0.65, 0.3, stairs);
    phase += (PI * speed * dt) / stride;
    const bounce = Math.abs(sin(phase));
    const sink = mix(0.079, 0.119, stairs) - 0.031 * bounce;
    const { hips, chest, head, limbs } = rig;
    hips.position.y = mix(hips.position.y, 0.918 - sink, amount);
    hips.position.x += 0.025 * sin(phase) * amount;
    chest.rotation.x += (0.046 + 0.12 * stairs * incline) * amount;
    chest.rotation.y = mix(chest.rotation.y, 0.113 * cos(phase), amount);
    head.rotation.x += (0.058 * stairs + 0.021 * cos(phase * 2)) * amount;
    head.rotation.y -= chest.rotation.y * 0.42;
    for (const limb of limbs) {
      const p = (phase / PI + (limb.s < 0 ? 1 : 0)) % 2;
      const swing = p > 1 ? sin((p - 1) * PI) : 0;
      const forward = (p < 1 ? 0.5 - p : soft(p - 1) - 0.5) * stride;
      const up = sink + swing * mix(0.104, 0.205, stairs) + stairs * incline * forward * 0.6;
      bendLeg(limb, forward, up, amount, swing * 0.27);
      limb.arm.rotation.x = mix(limb.arm.rotation.x, 0.13 + 0.46 * cos(PI * p), amount);
      limb.elbow.rotation.x = mix(limb.elbow.rotation.x, -0.28 - swing * 0.31, amount);
    }
  };
}

// Couple routine in four phrases. The spine leads and the head follows
// a fraction of a beat later. Steps mirror across the centre line.
export function dancePose(rig, side, beat, accent) {
  const wave = sin(beat * PI);
  const lean = sin(((beat - 0.18) * PI) / 2);
  const pulse = sin(beat * PI) ** 2;
  const phrase = Math.floor(beat / 4) % 4;
  const weight = soft(beat * 2.7);
  const { hips, chest, head, limbs } = rig;
  hips.position.x = mix(hips.position.x, side * lean * 0.105, weight);
  hips.position.y = mix(hips.position.y, 0.83 + 0.064 * pulse + accent * 0.04, weight);
  chest.rotation.z = mix(chest.rotation.z, side * wave * 0.115, weight);
  chest.rotation.y = mix(chest.rotation.y, side * 0.36 * cos((beat * PI) / 2), weight);
  head.rotation.z = side * 0.135 * sin((beat - 0.13) * PI) * weight;
  head.rotation.x = -0.045 + 0.085 * cos(beat * 2 * PI);
  for (const limb of limbs) {
    const sign = limb.s;
    const lift = Math.max(0, sign * side * wave);
    bendLeg(limb, 0.14 * sign * wave, 0.918 - hips.position.y + lift * 0.14, weight, 0.2 * lift);
    const arm = limb.arm.rotation;
    const elbow = limb.elbow.rotation;
    const overhead = phrase === 1 ? Number(lean * sign * side > 0) : phrase === 3 ? 1 : 0;
    arm.x = mix(arm.x, -0.58 - 1.72 * overhead - 0.33 * wave * sign, weight);
    arm.z = sign * (0.66 + 0.27 * lean + 0.17 * accent);
    elbow.x = -0.69 - 0.48 * pulse;
    if (phrase === 2) {
      const target = rig.chest.position
        .clone()
        .set(sign * (0.035 + 0.24 * pulse), 0.36 + 0.05 * lean, 0.32);
      reach(rig, sign, rig.chest.localToWorld(target), weight);
    }
  }
}

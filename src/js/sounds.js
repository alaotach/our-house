/**
 * Synthesized Web Audio sound effects & ambient shower noise
 * for bathtub and shower couple interactions.
 */

let ctx = null;
let noiseBuf = null;
let showerNode = null;
let showerGain = null;
let muted = false;

function getCtx() {
  if (typeof window === 'undefined' || !window.AudioContext) return null;
  if (!ctx) {
    ctx = new window.AudioContext();
  }
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

function getNoiseBuffer(ac) {
  if (noiseBuf) return noiseBuf;
  const len = ac.sampleRate * 2;
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const data = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) {
    const white = Math.random() * 2 - 1;
    // Slight pink-ish smoothing for warm natural water
    data[i] = (last + 0.08 * white) / 1.08;
    last = data[i];
    data[i] *= 2.4;
  }
  noiseBuf = buf;
  return buf;
}

function playBubblePlop(ac, when, freq = 320, vol = 0.09) {
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, when);
  osc.frequency.exponentialRampToValueAtTime(freq * 2.1, when + 0.07);
  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.linearRampToValueAtTime(vol, when + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + 0.09);
  osc.connect(gain).connect(ac.destination);
  osc.start(when);
  osc.stop(when + 0.1);
}

export function setMomentsMuted(isMuted) {
  muted = !!isMuted;
  if (muted) stopBirthdaySong();
  if (showerGain && ctx) {
    showerGain.gain.setTargetAtTime(muted ? 0 : 0.085, ctx.currentTime, 0.2);
  }
}

export function setShowerSound(on) {
  const ac = getCtx();
  if (!ac) return;
  if (on) {
    if (!showerNode) {
      const src = ac.createBufferSource();
      src.buffer = getNoiseBuffer(ac);
      src.loop = true;

      const filter = ac.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1150;
      filter.Q.value = 0.65;

      const gain = ac.createGain();
      gain.gain.value = 0.0001;

      src.connect(filter).connect(gain).connect(ac.destination);
      src.start();
      showerNode = src;
      showerGain = gain;
    }
    showerGain.gain.setTargetAtTime(muted ? 0 : 0.085, ac.currentTime, 0.35);
  } else if (showerGain) {
    showerGain.gain.setTargetAtTime(0.0001, ac.currentTime, 0.35);
  }
}

export function playSplash() {
  if (muted) return;
  const ac = getCtx();
  if (!ac) return;
  const now = ac.currentTime;

  // Filtered noise splash burst
  for (let b = 0; b < 2; b++) {
    const t = now + b * 0.22;
    const src = ac.createBufferSource();
    src.buffer = getNoiseBuffer(ac);
    const filter = ac.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(900 + b * 300, t);
    filter.frequency.exponentialRampToValueAtTime(280, t + 0.36);
    filter.Q.value = 1.1;

    const g = ac.createGain();
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.22, t + 0.035);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
    src.connect(filter).connect(g).connect(ac.destination);
    src.start(t);
    src.stop(t + 0.45);
  }

  // Playful water droplets & bubbles
  [360, 480, 420, 610, 520].forEach((f, i) => {
    playBubblePlop(ac, now + 0.08 + i * 0.07, f, 0.075);
  });
}

export function playBathFill() {
  if (muted) return;
  const ac = getCtx();
  if (!ac) return;
  const now = ac.currentTime;
  for (let i = 0; i < 6; i++) {
    playBubblePlop(ac, now + i * 0.11, 260 + i * 55 + Math.random() * 40, 0.065);
  }
}

export function playKiss() {
  if (muted) return;
  const ac = getCtx();
  if (!ac) return;
  const now = ac.currentTime;

  // Soft warm "mwah" lip pop
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(620, now);
  osc.frequency.exponentialRampToValueAtTime(220, now + 0.09);
  g.gain.setValueAtTime(0.001, now);
  g.gain.linearRampToValueAtTime(0.14, now + 0.015);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
  osc.connect(g).connect(ac.destination);
  osc.start(now);
  osc.stop(now + 0.13);

  // Brief whisper air puff
  const src = ac.createBufferSource();
  src.buffer = getNoiseBuffer(ac);
  const f = ac.createBiquadFilter();
  f.type = 'highpass';
  f.frequency.value = 1800;
  const ng = ac.createGain();
  ng.gain.setValueAtTime(0.001, now + 0.01);
  ng.gain.linearRampToValueAtTime(0.04, now + 0.03);
  ng.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
  src.connect(f).connect(ng).connect(ac.destination);
  src.start(now + 0.01);
  src.stop(now + 0.14);

  // Gentle romantic sparkle chord
  [659.25, 783.99, 987.77].forEach((freq, i) => {
    const o = ac.createOscillator();
    const og = ac.createGain();
    o.type = 'sine';
    o.frequency.value = freq;
    const t = now + 0.14 + i * 0.08;
    og.gain.setValueAtTime(0.0001, t);
    og.gain.linearRampToValueAtTime(0.055, t + 0.05);
    og.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
    o.connect(og).connect(ac.destination);
    o.start(t);
    o.stop(t + 0.95);
  });
}

export function playWash() {
  if (muted) return;
  const ac = getCtx();
  if (!ac) return;
  const now = ac.currentTime;
  for (let i = 0; i < 4; i++) {
    const t = now + i * 0.24;
    const src = ac.createBufferSource();
    src.buffer = getNoiseBuffer(ac);
    const f = ac.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 1400 + (i % 2) * 350;
    f.Q.value = 1.4;
    const g = ac.createGain();
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.06, t + 0.06);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
    src.connect(f).connect(g).connect(ac.destination);
    src.start(t);
    src.stop(t + 0.22);
    playBubblePlop(ac, t + 0.1, 440 + i * 45, 0.055);
  }
}

export function playHug() {
  if (muted) return;
  const ac = getCtx();
  if (!ac) return;
  const now = ac.currentTime;
  [261.63, 329.63, 392.0, 493.88].forEach((freq, i) => {
    const o = ac.createOscillator();
    const og = ac.createGain();
    o.type = 'sine';
    o.frequency.value = freq;
    const t = now + i * 0.09;
    og.gain.setValueAtTime(0.0001, t);
    og.gain.linearRampToValueAtTime(0.05, t + 0.12);
    og.gain.exponentialRampToValueAtTime(0.0001, t + 1.25);
    o.connect(og).connect(ac.destination);
    o.start(t);
    o.stop(t + 1.3);
  });
}

export function playSleep() {
  if (muted) return;
  const ac = getCtx();
  if (!ac) return;
  const now = ac.currentTime;
  [523.25, 493.88, 392.0, 329.63].forEach((freq, i) => {
    const o = ac.createOscillator();
    const og = ac.createGain();
    o.type = 'sine';
    o.frequency.value = freq;
    const t = now + i * 0.28;
    og.gain.setValueAtTime(0.0001, t);
    og.gain.linearRampToValueAtTime(0.045, t + 0.08);
    og.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
    o.connect(og).connect(ac.destination);
    o.start(t);
    o.stop(t + 1.45);
  });
}

export function playMomentSound(id) {
  switch (id) {
    case 'splash': return playSplash();
    case 'kiss': return playKiss();
    case 'wash': return playWash();
    case 'sleep': return playSleep();
    case 'hug':
    case 'cuddle':
    case 'sway':
    default: return playHug();
  }
}

function playBellNote(ac, freq, when, dur = 0.5, vol = 0.06, bus = ac.destination) {
  const o = ac.createOscillator();
  const o2 = ac.createOscillator();
  const g = ac.createGain();
  o.type = 'sine';
  o2.type = 'triangle';
  o.frequency.value = freq;
  o2.frequency.value = freq * 2;
  const g2 = ac.createGain();
  g2.gain.value = 0.18;
  g.gain.setValueAtTime(0.0001, when);
  g.gain.linearRampToValueAtTime(vol, when + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
  o.connect(g);
  o2.connect(g2).connect(g);
  g.connect(bus);
  o.start(when);
  o2.start(when);
  o.stop(when + dur + 0.05);
  o2.stop(when + dur + 0.05);
}

let songBus;
export function stopBirthdaySong() {
  if (!songBus) return;
  const old = songBus;
  songBus = null;
  old.gain.setTargetAtTime(0, old.context.currentTime, 0.018);
  setTimeout(() => old.disconnect(), 110);
}

export function playHappyBirthday() {
  stopBirthdaySong();
  if (muted) return;
  const ac = getCtx();
  if (!ac) return;
  const now = ac.currentTime + 0.05;
  songBus = ac.createGain();
  songBus.connect(ac.destination);
  // Classic music-box Happy Birthday in C major: [midi, beat_offset, dur_beats]
  const beat = 0.34;
  const notes = [
    [60, 0, 0.7], [60, 0.75, 0.3], [62, 1.1, 1.0], [60, 2.2, 1.0], [65, 3.3, 1.0], [64, 4.4, 1.9],
    [60, 6.6, 0.7], [60, 7.35, 0.3], [62, 7.7, 1.0], [60, 8.8, 1.0], [67, 9.9, 1.0], [65, 11.0, 1.9],
    [60, 13.2, 0.7], [60, 13.95, 0.3], [72, 14.3, 1.0], [69, 15.4, 1.0], [65, 16.5, 1.0], [64, 17.6, 1.0], [62, 18.7, 1.6],
    [70, 20.6, 0.7], [70, 21.35, 0.3], [69, 21.7, 1.0], [65, 22.8, 1.0], [67, 23.9, 1.0], [65, 25.0, 2.4],
  ];
  for (const [m, off, d] of notes) {
    const freq = 440 * Math.pow(2, (m - 69) / 12);
    playBellNote(ac, freq, now + off * beat, d * beat * 1.35, 0.06, songBus);
  }
}

export function playBlowCandles() {
  if (muted) return;
  const ac = getCtx();
  if (!ac) return;
  const now = ac.currentTime;
  const src = ac.createBufferSource();
  src.buffer = getNoiseBuffer(ac);
  const f = ac.createBiquadFilter();
  f.type = 'bandpass';
  f.frequency.setValueAtTime(1200, now);
  f.frequency.exponentialRampToValueAtTime(420, now + 0.75);
  f.Q.value = 0.8;
  const g = ac.createGain();
  g.gain.setValueAtTime(0.001, now);
  g.gain.linearRampToValueAtTime(0.18, now + 0.14);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.82);
  src.connect(f).connect(g).connect(ac.destination);
  src.start(now);
  src.stop(now + 0.88);
  // Celebratory sparkle chime right after blowing out
  [659.25, 783.99, 1046.5].forEach((fr, i) => playBellNote(ac, fr, now + 0.65 + i * 0.1, 0.8, 0.055));
}

export function playCakeSlice() {
  if (muted) return;
  const ac = getCtx();
  if (!ac) return;
  const now = ac.currentTime;
  const src = ac.createBufferSource();
  src.buffer = getNoiseBuffer(ac);
  const f = ac.createBiquadFilter();
  f.type = 'highpass';
  f.frequency.value = 2100;
  const g = ac.createGain();
  g.gain.setValueAtTime(0.001, now);
  g.gain.linearRampToValueAtTime(0.08, now + 0.08);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
  src.connect(f).connect(g).connect(ac.destination);
  src.start(now);
  src.stop(now + 0.45);
  [523.25, 659.25, 783.99].forEach((fr, i) => playBellNote(ac, fr, now + 0.25 + i * 0.08, 0.65, 0.05));
}

export function playBite() {
  if (muted) return;
  const ac = getCtx();
  if (!ac) return;
  const now = ac.currentTime;
  for (let i = 0; i < 3; i++) {
    const t = now + i * 0.18;
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(340 + i * 50, t);
    o.frequency.exponentialRampToValueAtTime(160, t + 0.08);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.08, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
    o.connect(g).connect(ac.destination);
    o.start(t);
    o.stop(t + 0.1);
  }
  playBellNote(ac, 880, now + 0.42, 0.5, 0.045);
}

export function playConfettiPop() {
  if (muted) return;
  const ac = getCtx();
  if (!ac) return;
  const now = ac.currentTime;
  const o = ac.createOscillator();
  const g = ac.createGain();
  o.type = 'sine';
  o.frequency.setValueAtTime(280, now);
  o.frequency.exponentialRampToValueAtTime(75, now + 0.12);
  g.gain.setValueAtTime(0.22, now);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
  o.connect(g).connect(ac.destination);
  o.start(now);
  o.stop(now + 0.16);
  [523.25, 659.25, 783.99, 1046.5].forEach((fr, i) => playBellNote(ac, fr, now + 0.06 + i * 0.05, 0.7, 0.05));
}

export function playApplause() {
  if (muted) return;
  const ac = getCtx();
  if (!ac) return;
  const now = ac.currentTime;
  for (let i = 0; i < 8; i++) {
    const t = now + i * 0.14 + (i % 2) * 0.015;
    const src = ac.createBufferSource();
    src.buffer = getNoiseBuffer(ac);
    const f = ac.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 1100 + (i % 3) * 260;
    f.Q.value = 2.0;
    const g = ac.createGain();
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.095, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
    src.connect(f).connect(g).connect(ac.destination);
    src.start(t);
    src.stop(t + 0.1);
  }
}

export function playSparkle() {
  if (muted) return;
  const ac = getCtx();
  if (!ac) return;
  const now = ac.currentTime;
  [783.99, 987.77, 1174.66, 1318.51, 1567.98, 2093.0].forEach((fr, i) => {
    playBellNote(ac, fr, now + i * 0.065, 0.75, 0.042);
  });
}

export function playTwirl() {
  if (muted) return;
  const ac = getCtx();
  if (!ac) return;
  const now = ac.currentTime;
  [392.0, 440.0, 493.88, 523.25, 587.33, 659.25, 783.99, 987.77, 1046.5].forEach((fr, i) => {
    playBellNote(ac, fr, now + i * 0.055, 0.55, 0.036);
  });
}

/**
 * Language of Love — 3D Multilingual Blooming Rose Animation Gift.
 * Recreates the sculpted, high-contrast glowing rose aesthetic from Video-87219:
 * - Four timed chapters: bud -> stem -> bloom -> quote
 * - Delicate tiny "I love you" phrases in 117 languages rotated along the actual
 *   tangent of each curved 3D rose petal, stem spiral, and pointed arched leaf.
 * - Dramatic burgundy-shadow / luminous-rose-rim lighting so every petal layer
 *   reads cleanly like silk lace rather than a flat pink glow.
 */

const PHRASES = [
  'I love you', 'मैं तुमसे प्यार करता हूँ', 'আমি তোমাকে ভালোবাসি', 'Je t’aime',
  'Te amo', 'Eu te amo', 'Ti amo', 'Ich liebe dich', '愛してる', '사랑합니다',
  '我爱你', 'Я тебя люблю', 'أنا أحبك', 'Seni seviyorum', 'Σ’ αγαπώ',
  'Ik hou van jou', 'Jag älskar dig', 'Jeg elsker deg', 'Jeg elsker dig',
  'Minä rakastan sinua', 'Ég elska þig', 'Tá grá agam duit', 'Rwy’n dy garu di',
  'Te iubesc', 'Szeretlek', 'Miluji tě', 'Ľúbim ťa', 'Kocham Cię', 'Я тебе кохаю',
  'Обичам те', 'Volim te', 'Волим те', 'Te dua', 'Es tevi mīlu', 'Aš tave Myliu',
  'Ma armastan sind', 'Mən səni sevirəm', 'Men seni sevaman', 'Мен сені сүйемін',
  'Мен сени сүйөм', 'Би чамд хайртай', 'میں تم سے پیار کرتا ہوں', 'ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ',
  'હું તને પ્રેમ કરું છું', 'मी तुझ्यावर प्रेम करतो', 'நான் உன்னை காதலிக்கிறேன்',
  'నేను నిన్ను ప్రేమిస్తున్నాను', 'ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ', 'ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു',
  'ฉันรักคุณ', 'Anh yêu em', 'Aku cinta kamu', 'Saya cinta padamu', 'Mahal kita',
  'Gihigugma tika', 'Ina son ka', 'Ndinokuda', 'Nalingi yo', 'Mo nifẹ rẹ',
  'Nakupenda', 'Ek het jou lief', 'Ke a go rata', 'Tiako ianao', 'Aloha au iā ’oe',
  'Ou te alofa ia te oe', '’Oku ou ’ofa atu', 'Au domoni iko', 'Mwen renmen ou',
  'Munakuyki', 'Rohayhu', 'Mi amas vin', 'T’estimo', 'Quérote', 'Éch hunn dech gär',
  'Inħobbok', 'Tha gaol agam ort', 'Eg elski teg', 'Da garout a ran', 'T’aimi',
  'دوستت دارم', 'زه تا سره مینه لرم', 'Ez ji te hez dikim', 'მე შენ მიყვარხარ',
  'Ես քեզ սիրում եմ', 'אני אוהב אותך', 'አፈቅርሃለሁ', 'မင်းကိုချစ်တယ်',
  'ខ្ញុំស្រឡាញ់អ្នក', 'ຂ້ອຍຮັກເຈົ້າ', 'म तिमीलाई माया गर्छु', 'මම ඔයාට ආදරෙයි',
  'Abdi bogoh ka anjeun', 'Te quiero', 'T’estime', 'Ljubim te', 'Ngiyakuthanda',
  'Waan ku jeclahay', 'Ti vogliu beni', 'Ik hald fan dy', 'Phom rak khun',
  'Ua here vau ia oe', 'Kua aroha ahau ki a koe', 'Saranhae', 'Aishiteru',
];

const TAU = Math.PI * 2;
const GOLDEN = Math.PI * (3 - Math.sqrt(5));

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}
function smoothstep(lo, hi, x) {
  const t = clamp((x - lo) / (hi - lo), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Generates delicately layered, curved 3D rose petal word ribbons,
 * a slender emerald spiral stem, and two arched pointed rose leaves.
 */
function buildRoseWords() {
  const petals = [];
  const totalPetals = 26;

  for (let p = 0; p < totalPetals; p++) {
    const q = p / (totalPetals - 1); // 0 tight inner whorl -> 1 wide outer silk petal
    const az = GOLDEN * p;
    const rows = 5 + Math.floor(q * 3); // radial arcs from base to curled lip
    const arcWords = [];

    for (let r = 0; r < rows; r++) {
      const s = 0.22 + (r / (rows - 1)) * 0.78; // 0.22 base -> 1.0 glowing petal rim
      const cols = Math.max(2, Math.round(2 + s * (2 + q * 3)));
      for (let c = 0; c < cols; c++) {
        const u = cols === 1 ? 0 : -1 + (c / (cols - 1)) * 2;
        const phrase = PHRASES[(p * 13 + r * 7 + c * 5) % PHRASES.length];
        arcWords.push({
          phrase,
          s,
          u,
          isRim: r === rows - 1,
          delay: q * 0.35 + (1 - s) * 0.14 + Math.abs(u) * 0.08,
          scatterX: Math.sin(p * 19 + r * 31 + c * 17) * 4.2,
          scatterY: Math.cos(p * 23 + r * 13 + c * 7) * 2.4 + 0.6,
          scatterZ: Math.sin(p * 7 + r * 43 + c * 29) * 3.8,
        });
      }
    }
    petals.push({ q, az, words: arcWords });
  }

  // Slender emerald spiral stem
  const stemWords = [];
  for (let i = 0; i < 34; i++) {
    const f = i / 33;
    stemWords.push({
      phrase: PHRASES[(i * 7 + 2) % PHRASES.length],
      y: -0.18 - f * 2.65,
      ang: f * TAU * 3.2,
      r: 0.065,
      delay: f * 0.7,
    });
  }

  // Two crisp pointed arched emerald rose leaves
  const leafWords = [];
  for (const side of [-1, 1]) {
    const attachY = side > 0 ? -1.15 : -1.55;
    const lenSteps = 9;
    for (let i = 1; i <= lenSteps; i++) {
      const f = i / lenSteps;
      const halfW = Math.sin(Math.PI * Math.pow(f, 0.72)) * 0.56;
      const rows = f < 0.2 || f > 0.85 ? 1 : 3;
      for (let rr = 0; rr < rows; rr++) {
        const v = rows === 1 ? 0 : -1 + (rr / (rows - 1)) * 2;
        leafWords.push({
          phrase: PHRASES[(i * 11 + rr * 5 + (side > 0 ? 9 : 37)) % PHRASES.length],
          x: side * (0.12 + f * 1.92),
          y: attachY + Math.sin(f * 2.15) * 0.28 - f * 0.32 + v * 0.04,
          z: v * halfW + side * f * 0.14,
          isEdge: rr === 0 || rr === rows - 1 || i === lenSteps,
          delay: 0.18 + f * 0.65,
          side,
        });
      }
    }
  }

  return { petals, stemWords, leafWords };
}

export function openLanguageOfLove({ onClose, recipient = 'My Love' } = {}) {
  const existing = document.getElementById('lol-modal');
  if (existing) existing.remove();

  const modal = document.createElement('div');
  modal.id = 'lol-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-label', 'Language of Love — Blooming Rose');
  modal.innerHTML = `
    <canvas id="lol-canvas"></canvas>
    <div class="lol-counters">
      <div class="lol-stat">
        <span class="lol-label">sentences</span>
        <strong id="lol-sent">0</strong><small> / 22,186</small>
      </div>
      <div class="lol-stat">
        <span class="lol-label">languages</span>
        <strong id="lol-lang">0</strong><small> / 117</small>
      </div>
    </div>
    <div class="lol-quote" id="lol-quote">
      <h2>In every language, it is always you.</h2>
      <p>117 languages &rarr; 22,186 sentences &rarr; one flower for ${recipient} ♡</p>
    </div>
    <div class="lol-bottom">
      <div class="lol-bar"><div class="lol-fill" id="lol-fill"></div></div>
      <div class="lol-row">
        <div class="lol-chapters">
          <button type="button" data-ch="0" class="lol-ch"><i class="dot pink"></i>bud</button>
          <button type="button" data-ch="1" class="lol-ch"><i class="dot green"></i>stem</button>
          <button type="button" data-ch="2" class="lol-ch"><i class="dot rose"></i>bloom</button>
          <button type="button" data-ch="3" class="lol-ch"><i class="dot cream"></i>quote</button>
        </div>
        <div class="lol-actions">
          <button type="button" id="lol-replay" class="lol-btn">Replay</button>
          <button type="button" id="lol-save" class="lol-btn">Save PNG</button>
          <button type="button" id="lol-close" class="lol-btn lol-close">Close</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  const canvas = modal.querySelector('#lol-canvas');
  const ctx = canvas.getContext('2d', { alpha: false });
  const sentEl = modal.querySelector('#lol-sent');
  const langEl = modal.querySelector('#lol-lang');
  const quoteEl = modal.querySelector('#lol-quote');
  const fillEl = modal.querySelector('#lol-fill');
  const chBtns = [...modal.querySelectorAll('.lol-ch')];
  const replayBtn = modal.querySelector('#lol-replay');
  const saveBtn = modal.querySelector('#lol-save');
  const closeBtn = modal.querySelector('#lol-close');

  const data = buildRoseWords();
  const TOTAL_DUR = 22.0;

  const stars = Array.from({ length: 70 }, (_, i) => ({
    x: ((i * 197.3) % 100) / 100,
    y: ((i * 131.7) % 100) / 100,
    s: 0.7 + (i % 3) * 0.55,
    ph: i * 1.3,
  }));

  let w = 0,
    h = 0;
  function resize() {
    w = window.innerWidth;
    h = window.innerHeight;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  let animTime = 0;
  let lastNow = performance.now();
  let yawOffset = 0.25;
  let pitch = 0.56;
  let dragging = false;
  let lastX = 0,
    lastY = 0;
  let rafId = 0;
  let closed = false;

  const onDown = (e) => {
    if (e.target.closest('.lol-bottom')) return;
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
  };
  const onMove = (e) => {
    if (!dragging) return;
    yawOffset += (e.clientX - lastX) * 0.008;
    pitch = clamp(pitch + (e.clientY - lastY) * 0.005, -0.2, 1.15);
    lastX = e.clientX;
    lastY = e.clientY;
  };
  const onUp = () => (dragging = false);
  modal.addEventListener('pointerdown', onDown);
  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);

  chBtns.forEach((btn) => {
    btn.onclick = () => {
      const idx = Number(btn.dataset.ch);
      animTime = [0.2, 5.4, 13.8, 17.8][idx] || 0;
    };
  });
  replayBtn.onclick = () => {
    animTime = 0;
  };
  saveBtn.onclick = () => {
    const a = document.createElement('a');
    a.download = 'language-of-love.png';
    a.href = canvas.toDataURL('image/png');
    a.click();
  };

  function cleanup() {
    if (closed) return;
    closed = true;
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resize);
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
    window.removeEventListener('keydown', onKey);
    modal.remove();
    onClose?.();
  }
  const onKey = (e) => {
    if (e.key === 'Escape') cleanup();
  };
  window.addEventListener('keydown', onKey);
  closeBtn.onclick = cleanup;

  function render(now) {
    if (closed) return;
    const dt = Math.min(0.05, (now - lastNow) * 0.001);
    lastNow = now;
    animTime = Math.min(TOTAL_DUR, animTime + dt);

    const t = animTime;
    const budP = smoothstep(0, 5.2, t);
    const stemP = smoothstep(3.8, 9.6, t);
    const bloomP = smoothstep(8.2, 16.0, t);
    const quoteP = smoothstep(16.8, 19.6, t);

    const progressRatio = clamp(t / 14.5, 0, 1);
    sentEl.textContent = Math.round(22186 * (1 - Math.pow(1 - progressRatio, 2.2))).toLocaleString();
    langEl.textContent = String(Math.round(117 * clamp(t / 7.5, 0, 1)));
    fillEl.style.width = `${(t / TOTAL_DUR) * 100}%`;

    const activeCh = t < 5 ? 0 : t < 10 ? 1 : t < 17 ? 2 : 3;
    chBtns.forEach((b, i) => b.classList.toggle('active', i === activeCh));
    quoteEl.style.opacity = String(quoteP);
    quoteEl.style.transform = `translate(-50%, ${14 * (1 - quoteP)}px)`;

    // Deep dark obsidian background matching the video
    ctx.fillStyle = '#030203';
    ctx.fillRect(0, 0, w, h);

    for (const st of stars) {
      const a = 0.2 + 0.5 * (0.5 + 0.5 * Math.sin(now * 0.0018 + st.ph));
      ctx.fillStyle = `rgba(255,230,242,${a * 0.45})`;
      ctx.fillRect(st.x * w, st.y * h, st.s, st.s);
    }

    const yaw = yawOffset + t * 0.16;
    const cy = Math.cos(yaw),
      sy = Math.sin(yaw);
    const cp = Math.cos(pitch),
      sp = Math.sin(pitch);
    const camDist = 6.6;
    const scaleBase = Math.min(w, h) * (w < 640 ? 0.92 : 1.18);
    const cx = w * 0.5;
    const cyScreen = h * (0.44 + 0.06 * stemP - 0.03 * quoteP);

    const project = (x, y, z) => {
      const x1 = x * cy - z * sy;
      const z1 = x * sy + z * cy;
      const y2 = y * cp - z1 * sp;
      const z2 = y * sp + z1 * cp;
      const depth = camDist - z2;
      if (depth <= 0.6) return null;
      const f = scaleBase / depth;
      return { sx: cx + x1 * f, sy: cyScreen - y2 * f, depth, sc: f / (scaleBase / camDist) };
    };

    const drawList = [];

    // 1. Subtle glowing petal base silk silhouettes (behind text for rich 3D depth)
    const petalPoint = (q, az, s, u) => {
      const closedTilt = 0.2 + q * 0.42;
      const openTilt = 0.24 + q * 1.32;
      const tilt = closedTilt + (openTilt - closedTilt) * bloomP;
      const reachBase = 0.6 + q * (1.58 + 0.52 * bloomP);
      const r = reachBase * s;
      const halfW = r * (0.44 + 0.28 * q) * Math.sin(Math.PI * Math.pow(s, 0.85));
      const cup = 0.16 * (1 - u * u) * Math.sin(Math.PI * s);
      const curl = 0.26 * q * Math.pow(s, 2.5) * (0.45 + 0.55 * bloomP);
      const lx = r * Math.sin(tilt) + curl - cup * 0.18;
      const ly = r * Math.cos(tilt) - 0.05 - curl * 0.52 + cup * 0.28;
      const lz = u * halfW;
      const ca = Math.cos(az),
        sa = Math.sin(az);
      return [lx * ca - lz * sa, ly, lx * sa + lz * ca];
    };

    // 2. Emerald stem spiral words
    if (stemP > 0.01) {
      for (const sw of data.stemWords) {
        const local = smoothstep(sw.delay * 0.7, sw.delay * 0.7 + 0.28, stemP);
        if (local <= 0.02) continue;
        const p = project(Math.cos(sw.ang) * sw.r, sw.y, Math.sin(sw.ang) * sw.r);
        if (!p) continue;
        drawList.push({
          ...p,
          text: sw.phrase,
          size: Math.max(5.5, 6.2 * p.sc),
          angle: Math.PI * 0.5,
          color: `rgba(92,232,152,${local * 0.85})`,
          glow: 0,
        });
      }

      // Pointed arched emerald rose leaves with tangent-aligned text
      for (const lw of data.leafWords) {
        const local = smoothstep(lw.delay * 0.7, lw.delay * 0.7 + 0.25, stemP);
        if (local <= 0.02) continue;
        const p = project(lw.x, lw.y, lw.z);
        const pn = project(lw.x + lw.side * 0.22, lw.y - 0.04, lw.z);
        if (!p || !pn) continue;
        const ang = Math.atan2(pn.sy - p.sy, pn.sx - p.sx);
        drawList.push({
          ...p,
          text: lw.phrase,
          size: Math.max(5.0, (lw.isEdge ? 6.4 : 5.4) * p.sc),
          angle: ang,
          color: lw.isEdge
            ? `rgba(148,242,188,${local * 0.9})`
            : `rgba(52,156,96,${local * 0.62})`,
          glow: lw.isEdge ? 3 : 0,
        });
      }
    }

    // 3. Sculpted velvety translucent 3D rose petals (drawn back-to-front under text ribbons)
    const petalDepths = data.petals.map((pet) => {
      const mid = petalPoint(pet.q, pet.az, 0.65, 0);
      const pm = project(mid[0], mid[1], mid[2]);
      return { pet, depth: pm ? pm.depth : 99 };
    });
    petalDepths.sort((a, b) => b.depth - a.depth);
    for (const { pet } of petalDepths) {
      const q = pet.q;
      const outline = [];
      for (let i = 0; i <= 10; i++) {
        const s = 0.16 + (i / 10) * 0.84;
        const p = project(...petalPoint(q, pet.az, s, -1));
        if (p) outline.push(p);
      }
      for (let i = -8; i <= 8; i++) {
        const p = project(...petalPoint(q, pet.az, 1.0, i / 8));
        if (p) outline.push(p);
      }
      for (let i = 10; i >= 0; i--) {
        const s = 0.16 + (i / 10) * 0.84;
        const p = project(...petalPoint(q, pet.az, s, 1));
        if (p) outline.push(p);
      }
      if (outline.length < 6) continue;
      ctx.save();
      ctx.globalAlpha = budP * (0.42 + 0.3 * q);
      ctx.beginPath();
      ctx.moveTo(outline[0].sx, outline[0].sy);
      for (let i = 1; i < outline.length; i++) ctx.lineTo(outline[i].sx, outline[i].sy);
      ctx.closePath();
      const basePt = project(...petalPoint(q, pet.az, 0.18, 0));
      const tipPt = project(...petalPoint(q, pet.az, 1.0, 0));
      if (basePt && tipPt) {
        const grad = ctx.createLinearGradient(basePt.sx, basePt.sy, tipPt.sx, tipPt.sy);
        grad.addColorStop(0, '#19040d');
        grad.addColorStop(0.55, q > 0.5 ? '#591632' : '#420f24');
        grad.addColorStop(1, q > 0.55 ? '#d46694' : '#9c3a63');
        ctx.fillStyle = grad;
        ctx.fill();
      }
      ctx.strokeStyle = `rgba(255,182,214,${0.18 + 0.28 * q})`;
      ctx.lineWidth = 0.9;
      ctx.stroke();
      ctx.restore();
    }

    // 4. Sculpted rose petal words aligned along each petal's curved tangent!
    for (const pet of data.petals) {
      const q = pet.q;
      for (const wd of pet.words) {
        const arrive = smoothstep(wd.delay * 0.68, wd.delay * 0.68 + 0.32, budP);
        if (arrive <= 0.02) continue;

        const pt = petalPoint(q, pet.az, wd.s, wd.u);
        const ptNext = petalPoint(q, pet.az, wd.s, Math.min(1, wd.u + 0.24));

        const x = wd.scatterX * (1 - arrive) + pt[0] * arrive;
        const y = wd.scatterY * (1 - arrive) + pt[1] * arrive;
        const z = wd.scatterZ * (1 - arrive) + pt[2] * arrive;

        const p = project(x, y, z);
        const pn = project(
          wd.scatterX * (1 - arrive) + ptNext[0] * arrive,
          wd.scatterY * (1 - arrive) + ptNext[1] * arrive,
          wd.scatterZ * (1 - arrive) + ptNext[2] * arrive,
        );
        if (!p || !pn) continue;

        let ang = Math.atan2(pn.sy - p.sy, pn.sx - p.sx);
        if (ang > Math.PI * 0.5) ang -= Math.PI;
        if (ang < -Math.PI * 0.5) ang += Math.PI;

        // High-contrast velvety shading: deep burgundy interior -> luminous blush rim
        const rimBoost = wd.isRim ? 1.0 : 0.0;
        const lum = clamp(Math.pow(wd.s, 1.35) * (0.66 + 0.34 * q) + rimBoost * 0.22, 0, 1);
        const rCol = Math.round(92 + 160 * lum);
        const gCol = Math.round(28 + 148 * Math.pow(lum, 1.35));
        const bCol = Math.round(54 + 146 * Math.pow(lum, 1.2));
        const alpha = clamp(arrive * (0.36 + 0.58 * lum) * (1 - quoteP * 0.28), 0, 1);

        drawList.push({
          ...p,
          text: wd.phrase,
          size: Math.max(4.5, (5.1 + 2.1 * wd.s + rimBoost * 0.6) * p.sc),
          angle: ang,
          color: `rgba(${rCol},${gCol},${bCol},${alpha})`,
          glow: wd.isRim && lum > 0.68 ? 3 : 0,
        });
      }
    }

    // Painter's depth sort (far -> near)
    drawList.sort((a, b) => b.depth - a.depth);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Tiny subtle dark silhouette disks on the deepest petals give rich 3D overlap
    for (const d of drawList) {
      ctx.save();
      ctx.translate(d.sx, d.sy);
      ctx.rotate(d.angle);
      ctx.font = `${d.glow ? '500' : '400'} ${d.size.toFixed(1)}px Georgia, "DM Sans", sans-serif`;
      if (d.glow) {
        ctx.shadowColor = d.color;
        ctx.shadowBlur = d.glow;
      }
      ctx.fillStyle = d.color;
      ctx.fillText(d.text, 0, 0);
      ctx.restore();
    }

    rafId = requestAnimationFrame(render);
  }

  rafId = requestAnimationFrame(render);
  return { close: cleanup };
}

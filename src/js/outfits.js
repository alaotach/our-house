/**
 * Wardrobe catalog & 3D outfit builders for MyLove (player) and Aryan (companion).
 * Built directly from the 14 uploaded outfit photographs.
 */

export const HER_OUTFITS = [
  {
    id: 'default',
    name: 'Classic Dress',
    desc: 'Pearl-trimmed cream & blush dress',
    thumb: null,
    swatch: '#c3d0dd',
  },
  {
    id: 'varsity-tee',
    name: 'Varsity Tee',
    desc: 'Black sleeveless jersey over white long sleeves',
    thumb: './images/outfits/her-varsity-tee.webp',
    swatch: '#1f232c',
  },
  {
    id: 'floral-denim',
    name: 'Blue Floral & Denim',
    desc: 'Blue floral striped top with light-blue denim skirt',
    thumb: './images/outfits/her-blue-floral-top.webp',
    thumb2: './images/outfits/her-denim-skirt.webp',
    swatch: '#7da5c9',
  },
  {
    id: 'mustard-plaid',
    name: 'Mustard Plaid Hoodie',
    desc: 'Warm mustard-yellow check hooded button jacket',
    thumb: './images/outfits/her-mustard-plaid.webp',
    swatch: '#c9a252',
  },
  {
    id: 'cream-fur-coat',
    name: 'Cozy Cream Fur Coat',
    desc: 'Plush teddy-fleece long coat with pearl buttons',
    thumb: './images/outfits/her-cream-fur-coat.webp',
    swatch: '#dfcdb4',
  },
  {
    id: 'navy-colorblock',
    name: 'Navy Colorblock Sweater',
    desc: 'Slate-navy & cream pullover over light-blue collar',
    thumb: './images/outfits/her-navy-colorblock.webp',
    swatch: '#3a4a62',
  },
  {
    id: 'striped-skirt',
    name: 'Striped Tee & Black Skirt',
    desc: 'B&W striped tee tucked into pleated black skirt',
    thumb: './images/outfits/her-striped-skirt.webp',
    swatch: '#2a2c34',
  },
  {
    id: 'midnight-velvet',
    name: 'Midnight Velvet Hoodie',
    desc: 'Deep teal-navy velvet zip hoodie with star charm',
    thumb: './images/outfits/her-midnight-velvet.webp',
    swatch: '#174863',
  },
  {
    id: 'bathrobe',
    name: 'Plush Bathrobe',
    desc: 'Soft cream waffle-terry spa robe, tied belt & slippers',
    thumb: null,
    swatch: '#f2e8dc',
  },
];

export const ARYAN_OUTFITS = [
  {
    id: 'default',
    name: 'Classic Coat',
    desc: 'Teal embroidered coat with floral pin',
    thumb: null,
    swatch: '#263446',
  },
  {
    id: 'royal-ice',
    name: 'Royal Ice Cape',
    desc: 'White & silver prince coat, fur mantle, navy sash & cape',
    thumb: './images/outfits/aryan-royal-ice.webp',
    swatch: '#27406b',
  },
  {
    id: 'crimson-velvet',
    name: 'Crimson Velvet Cape',
    desc: 'Deep burgundy velvet coat & cape with silver chains',
    thumb: './images/outfits/aryan-crimson-velvet.webp',
    swatch: '#4a1219',
  },
  {
    id: 'maroon-kurta',
    name: 'Maroon Kurta',
    desc: 'Classic festive maroon mandarin-collar kurta',
    thumb: './images/outfits/aryan-maroon-kurta.webp',
    swatch: '#781d25',
  },
  {
    id: 'cream-fleece',
    name: 'Cream Fleece & Cargo',
    desc: 'Sherpa zip jacket, blue striped shirt & white cargos',
    thumb: './images/outfits/aryan-cream-fleece.webp',
    thumb2: './images/outfits/aryan-cream-fleece-detail.webp',
    swatch: '#ded4bf',
  },
  {
    id: 'maroon-puffer',
    name: 'Maroon Puffer',
    desc: 'Burgundy quilted puffer layered over crimson kurta',
    thumb: './images/outfits/aryan-maroon-puffer.webp',
    swatch: '#5e1a24',
  },
  {
    id: 'bathrobe',
    name: 'Plush Bathrobe',
    desc: 'Cozy warm slate-cream spa robe, tied belt & slippers',
    thumb: null,
    swatch: '#d9d4cb',
  },
];

const texCache = new Map();

function makeCanvasTex(THREE, key, w, h, drawFn, repeatX = 1, repeatY = 1) {
  const fullKey = `${key}:${repeatX}:${repeatY}`;
  if (texCache.has(fullKey)) return texCache.get(fullKey);
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  drawFn(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  const mat = new THREE.MeshStandardMaterial({ map: tex });
  texCache.set(fullKey, mat);
  return mat;
}

function getFabricMat(THREE, id) {
  switch (id) {
    case 'stripes-bw':
      return makeCanvasTex(THREE, 'stripes-bw', 128, 128, (ctx, w, h) => {
        ctx.fillStyle = '#f2f1ee';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1e2028';
        for (let y = 0; y < h; y += 16) ctx.fillRect(0, y, w, 7);
      }, 2, 2);

    case 'mustard-plaid':
      return makeCanvasTex(THREE, 'mustard-plaid', 128, 128, (ctx, w, h) => {
        ctx.fillStyle = '#c8a252';
        ctx.fillRect(0, 0, w, h);
        // Subtle weave stripes
        ctx.fillStyle = 'rgba(40, 46, 56, 0.55)';
        for (const p of [18, 24, 86, 92]) {
          ctx.fillRect(p, 0, 3, h);
          ctx.fillRect(0, p, w, 3);
        }
        ctx.fillStyle = 'rgba(116, 148, 178, 0.65)';
        for (const p of [52, 112]) {
          ctx.fillRect(p, 0, 2, h);
          ctx.fillRect(0, p, w, 2);
        }
        ctx.fillStyle = 'rgba(255, 248, 224, 0.32)';
        for (const p of [21, 89]) {
          ctx.fillRect(p, 0, 1.5, h);
          ctx.fillRect(0, p, w, 1.5);
        }
      }, 2, 2);

    case 'denim-light':
      return makeCanvasTex(THREE, 'denim-light', 128, 128, (ctx, w, h) => {
        ctx.fillStyle = '#6f96ba';
        ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 1600; i++) {
          ctx.fillStyle = i % 2 ? 'rgba(255,255,255,0.08)' : 'rgba(30,55,85,0.12)';
          ctx.fillRect(Math.random() * w, Math.random() * h, 1, 6);
        }
        ctx.strokeStyle = 'rgba(40,68,98,0.35)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, 12); ctx.lineTo(w, 12);
        ctx.moveTo(w / 2, 0); ctx.lineTo(w / 2, h);
        ctx.stroke();
      }, 2, 1);

    case 'blue-floral':
      return makeCanvasTex(THREE, 'blue-floral', 128, 128, (ctx, w, h) => {
        ctx.fillStyle = '#eff5fa';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(130, 174, 208, 0.4)';
        for (let x = 0; x < w; x += 12) ctx.fillRect(x, 0, 1.5, h);
        const dots = [[14, 18], [46, 36], [84, 22], [112, 54], [26, 78], [62, 92], [98, 80], [34, 114], [116, 112]];
        for (const [dx, dy] of dots) {
          ctx.fillStyle = '#4c88bd';
          ctx.beginPath(); ctx.arc(dx, dy, 4.2, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#92bee3';
          ctx.beginPath(); ctx.arc(dx + 4, dy + 2, 2.8, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#6da3d1';
          ctx.beginPath(); ctx.arc(dx - 3, dy + 4, 2.5, 0, Math.PI * 2); ctx.fill();
        }
      }, 2, 2);

    case 'sherpa-cream':
      return makeCanvasTex(THREE, 'sherpa-cream', 128, 128, (ctx, w, h) => {
        ctx.fillStyle = '#dfd6c2';
        ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 1400; i++) {
          ctx.fillStyle = i % 3 === 0 ? '#ede6d6' : i % 3 === 1 ? '#cbc0a8' : '#bcae94';
          ctx.beginPath();
          ctx.arc(Math.random() * w, Math.random() * h, 1.4 + Math.random() * 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }, 2, 2);

    case 'teddy-fur':
      return makeCanvasTex(THREE, 'teddy-fur', 128, 128, (ctx, w, h) => {
        ctx.fillStyle = '#d7c2a8';
        ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 1400; i++) {
          ctx.fillStyle = i % 3 === 0 ? '#e6d7c4' : i % 3 === 1 ? '#c4ac90' : '#b59b7d';
          ctx.beginPath();
          ctx.arc(Math.random() * w, Math.random() * h, 1.5 + Math.random() * 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }, 2, 2);

    case 'navy-colorblock':
      return makeCanvasTex(THREE, 'navy-colorblock', 128, 128, (ctx, w, h) => {
        ctx.fillStyle = '#334863';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#ecebe7';
        ctx.fillRect(0, 0, w, h * 0.44);
        ctx.fillStyle = '#3e546d';
        for (let i = 0; i < 500; i++) {
          ctx.fillStyle = i % 2 ? 'rgba(255,255,255,0.04)' : 'rgba(10,18,30,0.08)';
          ctx.fillRect(Math.random() * w, h * 0.44 + Math.random() * h * 0.56, 2, 3);
        }
      }, 1, 1);

    case 'royal-cape-navy':
      return makeCanvasTex(THREE, 'royal-cape-navy', 128, 128, (ctx, w, h) => {
        ctx.fillStyle = '#1e355c';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(222, 190, 114, 0.72)';
        ctx.lineWidth = 2;
        for (let i = 0; i < 4; i++) {
          const x = 18 + i * 32;
          const y = 26 + (i % 2) * 52;
          ctx.beginPath();
          ctx.arc(x, y, 11, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = 'rgba(232, 206, 134, 0.85)';
          ctx.beginPath();
          ctx.arc(x, y, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }, 1, 1);

    case 'crimson-velvet':
      return makeCanvasTex(THREE, 'crimson-velvet', 128, 128, (ctx, w, h) => {
        ctx.fillStyle = '#4a1119';
        ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 600; i++) {
          ctx.fillStyle = i % 2 ? 'rgba(120, 26, 38, 0.22)' : 'rgba(20, 4, 8, 0.25)';
          ctx.fillRect(Math.random() * w, Math.random() * h, 4, 4);
        }
      }, 1, 1);

    case 'puffer-maroon':
      return makeCanvasTex(THREE, 'puffer-maroon', 128, 128, (ctx, w, h) => {
        ctx.fillStyle = '#601c26';
        ctx.fillRect(0, 0, w, h);
        for (let y = 0; y < h; y += 32) {
          ctx.fillStyle = 'rgba(140, 48, 60, 0.25)';
          ctx.fillRect(0, y + 6, w, 18);
          ctx.fillStyle = 'rgba(28, 6, 10, 0.45)';
          ctx.fillRect(0, y, w, 3);
        }
      }, 1, 1);

    case 'waffle-cream':
      return makeCanvasTex(THREE, 'waffle-cream', 128, 128, (ctx, w, h) => {
        ctx.fillStyle = '#f3eae0';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(198, 178, 158, 0.34)';
        for (let y = 0; y < h; y += 8) ctx.fillRect(0, y, w, 2);
        for (let x = 0; x < w; x += 8) ctx.fillRect(x, 0, 2, h);
      }, 2, 2);

    case 'waffle-slate':
      return makeCanvasTex(THREE, 'waffle-slate', 128, 128, (ctx, w, h) => {
        ctx.fillStyle = '#cfd4d8';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(130, 142, 152, 0.32)';
        for (let y = 0; y < h; y += 8) ctx.fillRect(0, y, w, 2);
        for (let x = 0; x < w; x += 8) ctx.fillRect(x, 0, 2, h);
      }, 2, 2);

    default:
      return null;
  }
}

function clearGroup(g) {
  while (g.children.length) g.remove(g.children[0]);
}

/**
 * Rebuild a character's clothing slots to match `outfitId`.
 */
export function applyOutfit(ctx, isHer, outfitId, slots) {
  const {
    THREE,
    be,
    Pe,
    Qn,
    ut,
    coatSlot,
    chestSlot,
    hipsSlot,
    limbs, // [{ s, hipSlot, kneeSlot, footSlot, armSlot, elbowSlot }]
  } = ctx;

  // Clear all previous clothing meshes
  clearGroup(hipsSlot);
  clearGroup(chestSlot);
  clearGroup(coatSlot);
  for (const l of limbs) {
    clearGroup(l.hipSlot);
    clearGroup(l.kneeSlot);
    clearGroup(l.footSlot);
    clearGroup(l.armSlot);
    clearGroup(l.elbowSlot);
  }

  const skin = isHer ? 16101000 : 13075808;
  const hairDark = isHer ? 2169376 : 1381663;
  const shoeBase = isHer ? 15655366 : 2238003;

  // Helper to build standard trouser/leg sleeves + shoes
  function dressLegs(pantsColor, shoeColor, soleColor = 2169627, laceColor = 13879989, isSkirt = false) {
    shoeColor = slots?.shoe ?? shoeColor;
    const legCol = isSkirt ? skin : pantsColor;
    for (const { s, hipSlot, kneeSlot, footSlot } of limbs) {
      Pe(hipSlot, legCol, [[-0.454, 0.059, 0.061], [-0.399, 0.067, 0.072], [-0.232, 0.077, 0.089], [-0.101, 0.086, 0.102], [0, 0.086, 0.104], [0.045, 0.063, 0.063]]);
      Pe(kneeSlot, legCol, [[-0.413, 0.055, 0.061], [-0.331, 0.054, 0.061], [-0.153, 0.066, 0.076, -0.012], [-0.049, 0.063, 0.067], [0.015, 0.066, 0.071], [0.048, 0.054, 0.051]]);
      Pe(footSlot, shoeColor, [[-0.057, 0.063, 0.117, 0.042], [-0.01, 0.068, 0.123, 0.043], [0.019, 0.062, 0.098, 0.02], [0.064, 0.062, 0.068], [0.132, 0.065, 0.069]]);
      be(footSlot, shoeColor, 0, -0.02, 0.102, 0.068, 0.051, 0.101);
      be(footSlot, soleColor, 0, -0.058, 0.064, 0.072, 0.027, 0.147);
      Pe(footSlot, legCol, [[0.024, 0.073, 0.076], [0.107, 0.067, 0.071]]);
      if (laceColor !== null) {
        for (let f = 0; f < 3; f++) {
          Qn(footSlot, laceColor, [[-0.041, 0.019, 0.061 + f * 0.023], [0, 0.035, 0.066 + f * 0.023], [0.041, 0.019, 0.061 + f * 0.023]], 0.005);
        }
      }
    }
  }

  // Helper to build arms
  function dressArms(upperMat, lowerMat, cuffColor = null, watchSide = -1) {
    for (const { s, armSlot, elbowSlot } of limbs) {
      Pe(armSlot, upperMat, [[-0.312, 0.044, 0.052], [-0.253, 0.05, 0.053], [-0.082, 0.061, 0.067], [0, 0.061, 0.062], [0.042, 0.048, 0.046], [0.06, 0.024, 0.026]]);
      Pe(elbowSlot, lowerMat, [[isHer ? -0.25 : -0.14, 0.04, 0.045], [isHer ? -0.193 : -0.13, 0.048, 0.051], [-0.117, 0.053, 0.057], [-0.026, 0.051, 0.056], [0.031, 0.045, 0.049]]);
      if (cuffColor !== null) {
        Pe(elbowSlot, cuffColor, [[-0.255, 0.047, 0.054], [-0.20, 0.052, 0.058]]);
      }
      if (!isHer && lowerMat !== skin) {
        Pe(elbowSlot, skin, [[-0.267, 0.036, 0.041], [-0.133, 0.053, 0.061]]);
      }
      if (s === watchSide) {
        Pe(elbowSlot, isHer ? 14795671 : 16758845, [[-0.248, 0.043, 0.047], [-0.235, 0.044, 0.048]]);
      }
      be(elbowSlot, skin, 0, -0.308, 0.002, 0.034, 0.079, 0.042);
      be(elbowSlot, skin, -s * 0.022, -0.294, 0.035, 0.015, 0.04, 0.018).rotation.x = -0.34;
    }
  }

  // Helper to build standard torso profile
  const herTorso = [[-0.065, 0.203, 0.157], [-0.032, 0.201, 0.154], [0.045, 0.17, 0.131], [0.126, 0.149, 0.114], [0.225, 0.175, 0.131], [0.314, 0.183, 0.145, 0.008], [0.388, 0.179, 0.119], [0.443, 0.144, 0.091], [0.46, 0.082, 0.079]];
  const himTorso = [[-0.092, 0.196, 0.148], [0.036, 0.186, 0.142], [0.119, 0.166, 0.13], [0.23, 0.183, 0.132], [0.324, 0.196, 0.14], [0.405, 0.218, 0.115], [0.456, 0.142, 0.089], [0.482, 0.083, 0.077]];

  function neck() {
    Pe(chestSlot, skin, [[0.428, 0.067, 0.07], [0.566, 0.065, 0.068]]);
  }

  // Skirt helper
  function buildSkirt(mat, len = -0.32, flare = 0.27, waist = 0.168) {
    Pe(hipsSlot, mat, [
      [len, flare, flare * 0.92],
      [len * 0.55, (flare + waist) * 0.54, (flare + waist) * 0.49],
      [-0.06, waist * 1.12, waist * 0.94],
      [0.05, waist, waist * 0.85],
    ], 28);
  }

  // Flowing royal cape helper (attached to coatSlot so it swings smoothly)
  function buildRoyalCape(mat, trimColor, length = -0.78, width = 0.29) {
    // Back mantle & long cape
    Pe(coatSlot, mat, [
      [length, width * 1.25, 0.14, -0.18],
      [length * 0.55, width * 1.12, 0.145, -0.14],
      [-0.06, width * 0.92, 0.15, -0.09],
      [0.24, width * 0.85, 0.14, -0.07],
      [0.44, 0.22, 0.12, -0.05],
    ], 24);
    // Gold/silver edge trim down the back
    for (const s of [-1, 1]) {
      Qn(coatSlot, trimColor, [
        [s * width * 0.85, length + 0.04, -0.22],
        [s * width * 0.72, length * 0.45, -0.20],
        [s * 0.19, 0.40, -0.12],
      ], 0.008);
    }
  }

  // =========================================================================
  //  HER OUTFITS
  // =========================================================================
  if (isHer) {
    if (outfitId === 'varsity-tee') {
      be(hipsSlot, 0x1d2028, 0, 0.006, 0, 0.161, 0.119, 0.126);
      Pe(chestSlot, 0x191c24, herTorso, 28);
      neck();
      // White collar & grey trim lines
      for (const s of [-1, 1]) {
        Qn(chestSlot, 0x8e95a3, [[s * 0.095, 0.41, 0.105], [s * 0.145, 0.31, 0.095], [s * 0.175, 0.21, 0.04]], 0.008);
        be(chestSlot, 0xefeff2, s * 0.11, 0.39, 0.11, 0.025, 0.032, 0.014);
      }
      // White print block across chest
      be(chestSlot, 0xf2f2f2, 0, 0.31, 0.149, 0.088, 0.026, 0.012);
      dressArms(0xefeff2, 0xefeff2, 0xefeff2);
      dressLegs(0x1f222c, 0x1d1f26, 0xf2f2f2, 0xffffff);
      return;
    }

    if (outfitId === 'floral-denim') {
      const topMat = getFabricMat(THREE, 'blue-floral');
      const denimMat = getFabricMat(THREE, 'denim-light');
      be(hipsSlot, 0x6f96ba, 0, 0.006, 0, 0.165, 0.12, 0.128);
      buildSkirt(denimMat, -0.31, 0.245, 0.165);
      // Belt loops + silver buttons on denim skirt
      be(hipsSlot, 0xc2cbd4, 0, 0.02, 0.145, 0.016, 0.016, 0.01);
      Pe(chestSlot, topMat, herTorso, 28);
      neck();
      // Collar + white buttons
      for (const s of [-1, 1]) {
        const c = ut(chestSlot, s * 0.068, 0.43, 0.08);
        c.rotation.z = s * 0.35;
        Pe(c, topMat, [[-0.048, 0.008, 0.01, 0.04], [0, 0.042, 0.012, 0.02], [0.048, 0.024, 0.02, -0.01]]);
      }
      for (let i = 1; i < 6; i++) {
        be(chestSlot, 0xfafcff, 0, 0.06 + i * 0.065, 0.145, 0.008, 0.008, 0.006);
      }
      dressArms(skin, skin, null);
      dressLegs(0x6f96ba, 0xf5f5f2, 0xd8d8d2, 0xffffff, true);
      return;
    }

    if (outfitId === 'mustard-plaid') {
      const plaidMat = getFabricMat(THREE, 'mustard-plaid');
      be(hipsSlot, 0x262930, 0, 0.006, 0, 0.162, 0.119, 0.126);
      Pe(chestSlot, plaidMat, herTorso, 28);
      neck();
      // Hood around back of neck
      be(chestSlot, plaidMat, 0, 0.43, -0.075, 0.135, 0.075, 0.095);
      // Drawstrings & front snap buttons
      for (const s of [-1, 1]) {
        Qn(chestSlot, 0xbfa054, [[s * 0.055, 0.43, 0.10], [s * 0.068, 0.29, 0.155], [s * 0.062, 0.19, 0.152]], 0.006);
      }
      for (let i = 0; i < 5; i++) {
        be(chestSlot, 0x454a52, 0, 0.07 + i * 0.08, 0.149, 0.01, 0.01, 0.007);
      }
      // Subtle jacket flare over hips
      Pe(coatSlot, plaidMat, [[-0.14, 0.22, 0.165], [0.02, 0.195, 0.148]], 26);
      dressArms(plaidMat, plaidMat, 0xb8964a);
      dressLegs(0x282d38, 0x222026, 0xebe8e0, 0xffffff);
      return;
    }

    if (outfitId === 'cream-fur-coat') {
      const furMat = getFabricMat(THREE, 'teddy-fur');
      be(hipsSlot, 0xd7c2a8, 0, 0.006, 0, 0.168, 0.12, 0.13);
      Pe(chestSlot, furMat, herTorso, 28);
      neck();
      // Fluffy cream collar
      Pe(chestSlot, 0xf2eadb, [[0.41, 0.14, 0.115], [0.46, 0.115, 0.098], [0.49, 0.095, 0.085]], 20);
      // Long plush coat skirt
      Pe(coatSlot, furMat, [[-0.44, 0.255, 0.175, -0.015], [-0.26, 0.238, 0.166, -0.01], [-0.04, 0.212, 0.155], [0.04, 0.196, 0.146]], 26);
      // Pearl buttons
      for (let i = 0; i < 4; i++) {
        be(chestSlot, 0xfffaf0, 0, 0.08 + i * 0.098, 0.152, 0.013, 0.013, 0.01);
      }
      dressArms(furMat, furMat, 0xf2eadb);
      dressLegs(0x302926, 0xd8c3a8, 0x5c4a3c, null);
      return;
    }

    if (outfitId === 'navy-colorblock') {
      const cbMat = getFabricMat(THREE, 'navy-colorblock');
      be(hipsSlot, 0x2d3a4e, 0, 0.006, 0, 0.163, 0.119, 0.127);
      Pe(chestSlot, cbMat, herTorso, 28);
      neck();
      // Light blue collared shirt peeking out at neckline
      for (const s of [-1, 1]) {
        const c = ut(chestSlot, s * 0.062, 0.432, 0.082);
        c.rotation.z = s * 0.36;
        Pe(c, 0x89aad0, [[-0.045, 0.01, 0.01, 0.036], [0, 0.042, 0.012, 0.018], [0.045, 0.02, 0.018, -0.01]]);
      }
      // Subtle cream band near elbows
      dressArms(0x283e5c, 0x283e5c, 0xecebe7);
      dressLegs(0x28313f, 0xf2f2ef, 0x2b2d34, 0xffffff);
      return;
    }

    if (outfitId === 'striped-skirt') {
      const stripeMat = getFabricMat(THREE, 'stripes-bw');
      be(hipsSlot, 0x1e1f26, 0, 0.006, 0, 0.162, 0.119, 0.127);
      buildSkirt(0x1b1c22, -0.32, 0.31, 0.162);
      // Pleat ribs around black skirt
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        Qn(hipsSlot, 0x2a2d36, [
          [Math.sin(a) * 0.165, 0.01, Math.cos(a) * 0.14],
          [Math.sin(a) * 0.295, -0.30, Math.cos(a) * 0.27],
        ], 0.012);
      }
      Pe(chestSlot, stripeMat, herTorso, 28);
      neck();
      dressArms(stripeMat, skin, null);
      dressLegs(0x1e1f26, 0x1b1c22, 0x101014, null, true);
      return;
    }

    if (outfitId === 'midnight-velvet') {
      be(hipsSlot, 0x16415c, 0, 0.006, 0, 0.164, 0.119, 0.127);
      Pe(chestSlot, 0x154563, herTorso, 28);
      neck();
      // Velvet hood
      be(chestSlot, 0x10364f, 0, 0.43, -0.075, 0.135, 0.075, 0.095);
      // Silver zipper + gold star charm!
      Qn(chestSlot, 0xd4d9df, [[0, 0.02, 0.148], [0, 0.42, 0.116]], 0.005);
      be(chestSlot, 0xe8b54f, 0, 0.36, 0.142, 0.016, 0.016, 0.009);
      dressArms(0x154563, 0x154563, 0x10364f);
      dressLegs(0x1d2330, 0x1c1e26, 0xe6e4de, 0xffffff);
      return;
    }

    if (outfitId === 'bathrobe') {
      const robeMat = getFabricMat(THREE, 'waffle-cream');
      be(hipsSlot, 0xf2e8dc, 0, 0.006, 0, 0.172, 0.124, 0.132);
      Pe(chestSlot, robeMat, herTorso.map(([y, rx, rz, z]) => [y, rx * 1.07, rz * 1.08, z]), 28);
      neck();
      // Plush shawl collar wrapping V-neckline
      for (const s of [-1, 1]) {
        Qn(chestSlot, 0xfbf6ef, [[s * 0.088, 0.455, 0.085], [s * 0.072, 0.34, 0.148], [0, 0.16, 0.155]], 0.028);
      }
      // Cozy long wrap robe skirt
      Pe(coatSlot, robeMat, [[-0.46, 0.258, 0.185, -0.015], [-0.26, 0.242, 0.174, -0.01], [-0.04, 0.214, 0.16], [0.05, 0.198, 0.15]], 26);
      // Tied waist sash belt + front knot & hanging ends
      Pe(chestSlot, 0xe8d7c5, [[0.03, 0.188, 0.152], [0.085, 0.182, 0.146]], 24);
      be(chestSlot, 0xe8d7c5, 0, 0.058, 0.154, 0.028, 0.026, 0.018);
      for (const s of [-1, 1]) {
        Qn(chestSlot, 0xe8d7c5, [[s * 0.012, 0.055, 0.154], [s * 0.042, -0.08, 0.162], [s * 0.052, -0.18, 0.158]], 0.012);
      }
      dressArms(robeMat, robeMat, 0xfbf6ef);
      dressLegs(0xf2e8dc, 0xf8f3ec, 0xd8cec2, null, true);
      return;
    }

    // Default dress (exact original)
    const l = 16101e3, c = 12837101, u = 15988458, h = 6525368;
    be(hipsSlot, h, 0, 0.006, 0, 0.161, 0.119, 0.126);
    Pe(chestSlot, c, herTorso, 28);
    neck();
    for (const g of [-1, 1]) {
      const x = ut(chestSlot, g * 0.075, 0.422, 0.082);
      x.rotation.z = 0.34 * g;
      Pe(x, u, [[-0.061, 0.008, 0.01, 0.058], [-0.012, 0.046, 0.01, 0.028], [0.058, 0.03, 0.025, -0.014]]);
      Qn(chestSlot, 9154247, [[g * 0.016, -0.059, 0.155], [g * 0.008, 0.119, 0.118], [g * 0.008, 0.281, 0.152], [g * 0.04, 0.406, 0.116]], 0.0036);
    }
    for (let g = 1; g < herTorso.length - 2; g++) {
      const [x, , O, R = 0] = herTorso[g];
      be(chestSlot, 16774356, 0, x, O + R + 0.003, 0.008, 0.008, 0.006);
    }
    for (let g = 0; g < 36; g++) {
      const x = 1 + (g % 6), A = g * 2.4, [O, R, D, F = 0] = herTorso[x];
      const I = ut(chestSlot, Math.sin(A) * R, O, Math.cos(A) * D + F);
      I.rotation.y = A;
      for (let z = 0; z < 3; z++) {
        const v = z * 2.094;
        be(I, g % 2 ? 8959953 : 16119259, 0.008 * Math.cos(v), 0.008 * Math.sin(v), 0, 0.006, 0.008, 0.003);
      }
    }
    dressArms(l, l, null);
    dressLegs(h, shoeBase);
    return;
  }

  // =========================================================================
  //  ARYAN OUTFITS
  // =========================================================================
  if (outfitId === 'royal-ice') {
    const capeMat = getFabricMat(THREE, 'royal-cape-navy');
    be(hipsSlot, 0xf2f0eb, 0, 0.006, 0, 0.169, 0.119, 0.126);
    Pe(chestSlot, 0xf2f0eb, himTorso, 28);
    neck();
    // High silver-trimmed mandarin collar
    Pe(chestSlot, 0xeaeef5, [[0.43, 0.088, 0.082], [0.495, 0.082, 0.078]], 18);
    // Navy diagonal royal sash + belt
    Qn(chestSlot, 0x223e6b, [[-0.14, 0.42, 0.11], [0, 0.25, 0.155], [0.15, 0.05, 0.145]], 0.028);
    Pe(chestSlot, 0x223e6b, [[0.03, 0.19, 0.147], [0.08, 0.184, 0.143]], 24);
    be(chestSlot, 0xcad3e0, 0, 0.055, 0.148, 0.028, 0.028, 0.012);
    // Fluffy white fur shoulder mantle (left shoulder)
    be(chestSlot, 0xfaf9f5, 0.155, 0.405, 0.01, 0.115, 0.075, 0.135);
    be(chestSlot, 0xf3f1eb, 0.195, 0.36, 0.04, 0.085, 0.06, 0.095);
    // Silver star brooch + chest chains
    be(chestSlot, 0xd9e1ec, -0.075, 0.34, 0.148, 0.022, 0.022, 0.009);
    Qn(chestSlot, 0xc8d2de, [[-0.14, 0.37, 0.125], [-0.02, 0.24, 0.155], [0.12, 0.37, 0.13]], 0.0045);
    Qn(chestSlot, 0xc8d2de, [[-0.12, 0.32, 0.138], [0.03, 0.16, 0.156], [0.14, 0.29, 0.13]], 0.004);
    // Flowing navy & gold cape!
    buildRoyalCape(capeMat, 0xd9b968, -0.78, 0.28);
    // Long pointed white coat tails
    Pe(coatSlot, 0xf2f0eb, [[-0.36, 0.21, 0.145, -0.02], [-0.04, 0.195, 0.148]], 24);
    dressArms(0xf2f0eb, 0xf2f0eb, 0x223e6b);
    dressLegs(0xf0eee8, 0xf6f6f2, 0xd8d6d0, 0xffffff);
    return;
  }

  if (outfitId === 'crimson-velvet') {
    const velMat = getFabricMat(THREE, 'crimson-velvet');
    be(hipsSlot, 0x1e1f24, 0, 0.006, 0, 0.169, 0.119, 0.126);
    Pe(chestSlot, velMat, himTorso, 28);
    neck();
    // High velvet collar
    Pe(chestSlot, 0x3b0c13, [[0.43, 0.09, 0.084], [0.498, 0.084, 0.08]], 18);
    // Silver filigree shoulder pads + draped silver chains
    for (const s of [-1, 1]) {
      be(chestSlot, 0xbec5d0, s * 0.16, 0.415, 0.01, 0.068, 0.022, 0.092);
    }
    Qn(chestSlot, 0xcad0da, [[-0.15, 0.38, 0.12], [-0.02, 0.26, 0.154], [0.15, 0.37, 0.125]], 0.0048);
    Qn(chestSlot, 0xcad0da, [[-0.12, 0.31, 0.135], [0.02, 0.18, 0.158], [0.13, 0.30, 0.135]], 0.0042);
    // Silver buttons down center
    for (let i = 0; i < 4; i++) {
      be(chestSlot, 0xd4dae2, 0, 0.09 + i * 0.082, 0.149, 0.01, 0.01, 0.008);
    }
    // Floor-length burgundy velvet cape!
    buildRoyalCape(velMat, 0xbec5d0, -0.82, 0.30);
    dressArms(velMat, velMat, 0xc8ced6);
    dressLegs(0x1f2026, 0x14151a, 0x0c0d10, null);
    return;
  }

  if (outfitId === 'maroon-kurta') {
    be(hipsSlot, 0xd8cdb8, 0, 0.006, 0, 0.169, 0.119, 0.126);
    Pe(chestSlot, 0x7a1d26, himTorso, 28);
    neck();
    // Mandarin collar
    Pe(chestSlot, 0x6b1720, [[0.43, 0.088, 0.083], [0.492, 0.082, 0.078]], 18);
    // Button placket down chest
    Qn(chestSlot, 0x541017, [[0, 0.20, 0.142], [0, 0.44, 0.106]], 0.006);
    for (let i = 0; i < 5; i++) {
      be(chestSlot, 0xcfa56c, 0, 0.22 + i * 0.048, 0.146, 0.007, 0.007, 0.006);
    }
    // Long kurta hem
    Pe(coatSlot, 0x7a1d26, [[-0.28, 0.215, 0.155], [-0.08, 0.202, 0.149], [0.02, 0.192, 0.144]], 26);
    dressArms(0x7a1d26, 0x7a1d26, 0x681720);
    dressLegs(0xd5c9b2, 0x3b2820, 0x1d1410, null);
    return;
  }

  if (outfitId === 'cream-fleece') {
    const fleeceMat = getFabricMat(THREE, 'sherpa-cream');
    be(hipsSlot, 0xf0ede6, 0, 0.006, 0, 0.171, 0.12, 0.128);
    Pe(chestSlot, fleeceMat, himTorso, 28);
    neck();
    // Layered blue collared shirt peeking out at front
    Pe(chestSlot, 0x7fa1c6, [[0.06, 0.068, 0.025, 0.135], [0.44, 0.066, 0.028, 0.095]], 12);
    // Tan corduroy chest pocket & zipper trim
    be(chestSlot, 0xb58d5e, -0.075, 0.30, 0.148, 0.042, 0.056, 0.01);
    Qn(chestSlot, 0xb58d5e, [[-0.032, 0.02, 0.152], [-0.032, 0.44, 0.114]], 0.007);
    Qn(chestSlot, 0xb58d5e, [[0.032, 0.02, 0.152], [0.032, 0.44, 0.114]], 0.007);
    // Cargo jacket hem
    Pe(coatSlot, fleeceMat, [[-0.07, 0.205, 0.152], [0.03, 0.196, 0.146]], 24);
    dressArms(fleeceMat, fleeceMat, 0xcabca0);
    dressLegs(0xf0ede6, 0x262830, 0xeae8e2, 0x454750);
    return;
  }

  if (outfitId === 'maroon-puffer') {
    const pufferMat = getFabricMat(THREE, 'puffer-maroon');
    be(hipsSlot, 0x22242c, 0, 0.006, 0, 0.172, 0.122, 0.13);
    // Slightly fuller puffer chest
    const puffTorso = himTorso.map(([y, rx, rz, z]) => [y, rx * 1.1, rz * 1.12, z]);
    Pe(chestSlot, pufferMat, puffTorso, 28);
    neck();
    // Deep crimson inner kurta visible through open zip
    Pe(chestSlot, 0x871d27, [[0.05, 0.052, 0.028, 0.152], [0.44, 0.054, 0.028, 0.112]], 12);
    // High puffer collar
    Pe(chestSlot, 0x561720, [[0.43, 0.105, 0.095], [0.505, 0.095, 0.088]], 18);
    dressArms(pufferMat, pufferMat, 0x4d141c);
    dressLegs(0x23252d, 0x1e2026, 0xdddcd6, 0xffffff);
    return;
  }

  if (outfitId === 'bathrobe') {
    const robeMat = getFabricMat(THREE, 'waffle-slate');
    be(hipsSlot, 0xcfd4d8, 0, 0.006, 0, 0.174, 0.124, 0.132);
    Pe(chestSlot, robeMat, himTorso.map(([y, rx, rz, z]) => [y, rx * 1.08, rz * 1.08, z]), 28);
    neck();
    // Plush wide shawl collar wrapping V-neckline
    for (const s of [-1, 1]) {
      Qn(chestSlot, 0xedeff2, [[s * 0.095, 0.465, 0.082], [s * 0.075, 0.34, 0.15], [0, 0.16, 0.156]], 0.03);
    }
    // Long cozy wrap robe hem
    Pe(coatSlot, robeMat, [[-0.48, 0.252, 0.18, -0.015], [-0.26, 0.236, 0.168, -0.01], [-0.04, 0.214, 0.158], [0.05, 0.198, 0.148]], 26);
    // Tied waist sash belt + front knot & hanging ends
    Pe(chestSlot, 0xbac2c8, [[0.03, 0.192, 0.152], [0.085, 0.186, 0.146]], 24);
    be(chestSlot, 0xbac2c8, 0, 0.058, 0.154, 0.028, 0.026, 0.018);
    for (const s of [-1, 1]) {
      Qn(chestSlot, 0xbac2c8, [[s * 0.012, 0.055, 0.154], [s * 0.042, -0.08, 0.162], [s * 0.052, -0.18, 0.158]], 0.012);
    }
    dressArms(robeMat, robeMat, 0xedeff2);
    dressLegs(0xcfd4d8, 0xeae6df, 0xc0bab0, null, true);
    return;
  }

  // Default Aryan coat (exact original)
  const l = 13075808, c = 2503750, u = 1515825, h = 2041657;
  be(hipsSlot, h, 0, 0.006, 0, 0.169, 0.119, 0.126);
  Pe(chestSlot, c, himTorso, 28);
  neck();
  Pe(chestSlot, u, [[0.173, 0.012, 0.01, 0.134], [0.32, 0.081, 0.017, 0.132], [0.415, 0.088, 0.05, 0.081], [0.484, 0.079, 0.083]]);
  for (const g of [-1, 1]) {
    Pe(chestSlot, 3425883, [[0.16, 0.007, 0.009, 0.14, 0.012 * g], [0.29, 0.039, 0.014, 0.143, 0.078 * g], [0.385, 0.056, 0.017, 0.103, 0.131 * g], [0.4, 0.018, 0.012, 0.1, 0.112 * g], [0.421, 0.061, 0.024, 0.085, 0.124 * g], [0.469, 0.035, 0.019, 0.068, 0.092 * g]]);
    for (let x = 0; x < 2; x++) be(chestSlot, 1185831, 0.089 * g, 0.022 + x * 0.095, 0.13, 0.017, 0.017, 0.009);
  }
  Pe(chestSlot, 1581876, [[0.073, 0.18, 0.146], [0.12, 0.179, 0.137]]);
  be(chestSlot, 9336402, -0.052, 0.096, 0.146, 0.017, 0.017, 0.006);
  for (let g = 0; g < 6; g++) {
    const x = g * 2.4, A = ut(chestSlot, 0.055 + 0.021 * Math.cos(x), 0.123 + 0.027 * Math.sin(x), 0.145 + 0.006 * g);
    for (let O = 0; O < 4; O++) {
      const R = O * 1.57 + x;
      be(A, [14757228, 15881348, 10425929][g % 3], 0.011 * Math.cos(R), 0.011 * Math.sin(R), 0.001, 0.013, 0.014, 0.01);
    }
    be(A, 16763518, 0, 0, 0.01, 0.006, 0.006, 0.004);
  }
  Pe(coatSlot, c, [[-0.407, 0.243, 0.157, -0.022], [-0.285, 0.236, 0.157, -0.017], [-0.084, 0.213, 0.151, -0.005], [0.02, 0.192, 0.144]], 26);
  Qn(coatSlot, u, [[0.035, -0.397, 0.136], [0.03, -0.2, 0.144], [0.022, 0.012, 0.145]], 0.004);
  for (const g of [-1, 1]) {
    for (let x = 0; x < 2; x++) be(coatSlot, 1515053, g * 0.093, -0.065 - x * 0.125, 0.137, 0.016, 0.016, 0.008);
    Qn(coatSlot, u, [[g * 0.158, -0.121, 0.1], [g * 0.173, -0.06, 0.086], [g * 0.189, -0.024, 0.047]], 0.008);
  }
  dressArms(c, c, 3490647);
  dressLegs(h, shoeBase);
}

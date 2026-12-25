/**
 * 19th Birthday Celebration & Interactive Party Engine
 * -----------------------------------------------------
 * A rich, multi-phase 3D birthday celebration inside the Living Room:
 * - Two-tier blush & vanilla buttercream cake with pearl piping, icing drips,
 *   strawberry crown, sculpted golden "19" candles, multi-layer flickering flames,
 *   rising smoke curls, and a removable/revealed wedge slice cutout.
 * - Animated 3D cake knife that hovers, tilts, and slices straight down into the cake.
 * - Two porcelain dessert plates with frosting slices that shrink across bites.
 * - Interactive ribbon-wrapped birthday gift box whose lid hinges open to reveal
 *   a levitating spinning rose-gold heart charm bathed in sparkles.
 * - Golden 19th birthday tiara/crown that mounts directly onto her head bone.
 * - Real 3D forks with cake bites attached directly to characters' forearm/hand bones.
 * - Overhead pastel bunting flags and twinkling fairy light strings across the room.
 * - Full 3D particle engine: tumbling confetti burst, orbiting wish sparkles,
 *   rising heart motes, breath mist puffs, and crisp canvas-textured musical notes.
 * - Timed multi-phase two-character choreography for every interaction:
 *   crown, song, wish, blow, cut, feed, eat, gift, twirl, hugkiss, relight.
 * - Cozy mini-game HUD bar with live phase subtitle and slice/wish/heart counters.
 */

const PARTY_COLORS = [
  0xf7b2c4, // blush rose
  0xffd87a, // warm gold
  0xfff1e2, // buttercream
  0xc8b4f0, // soft lavender
  0x9ad9d6, // mint cream
  0xf28b9c, // coral pink
];

const TAU = Math.PI * 2;
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const lerp = (a, b, t) => a + (b - a) * t;
const smoothstep = (edge0, edge1, x) => {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};
const easeOutBack = (x) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};
const easeInOutCubic = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

/**
 * Generates a small crisp canvas sprite texture (musical note, heart, or sparkle)
 * mapped onto a PlaneGeometry / Quad inside the 3D scene — zero emojis used.
 */
function makeCanvasCardTexture(type, color = '#ffd98a') {
  const canvas = document.createElement('canvas');
  canvas.width = 96;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 96, 96);
  ctx.fillStyle = color;
  ctx.strokeStyle = color;

  if (type === 'heart') {
    ctx.beginPath();
    ctx.moveTo(48, 78);
    ctx.bezierCurveTo(18, 56, 12, 30, 32, 22);
    ctx.bezierCurveTo(42, 18, 48, 28, 48, 34);
    ctx.bezierCurveTo(48, 28, 54, 18, 64, 22);
    ctx.bezierCurveTo(84, 30, 78, 56, 48, 78);
    ctx.closePath();
    ctx.fill();
  } else if (type === 'note') {
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    // Eighth note head + stem + flag
    ctx.beginPath();
    ctx.ellipse(36, 66, 14, 10, -0.35, 0, TAU);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(48, 63);
    ctx.lineTo(48, 20);
    ctx.quadraticCurveTo(68, 24, 68, 42);
    ctx.stroke();
  } else {
    // 4-point star sparkle
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const r = i % 2 === 0 ? 40 : 10;
      const a = (i / 8) * TAU - Math.PI / 2;
      const x = 48 + Math.cos(a) * r;
      const y = 48 + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
  }
  return canvas;
}

function makePendantTexture(type, photoUrl, onPhotoLoaded) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 256, 256);
  ctx.fillStyle = '#f5a2b4';
  ctx.strokeStyle = '#fff1b5';
  ctx.lineWidth = 10;

  ctx.beginPath();
  ctx.moveTo(128, 218);
  ctx.bezierCurveTo(42, 168, 28, 86, 84, 58);
  ctx.bezierCurveTo(112, 44, 128, 72, 128, 86);
  ctx.bezierCurveTo(128, 72, 144, 44, 172, 58);
  ctx.bezierCurveTo(228, 86, 214, 168, 128, 218);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if (type === 'forever') {
    ctx.fillStyle = '#fff5dc';
    ctx.font = '700 34px Georgia, serif';
    ctx.fillText('FOREVER', 128, 112);
    ctx.font = '700 42px Georgia, serif';
    ctx.fillText('YOURS', 128, 152);
  } else if (photoUrl) {
    const image = new Image();
    image.onload = () => {
      ctx.save();
      ctx.beginPath();
      ctx.arc(128, 128, 66, 0, TAU);
      ctx.clip();
      const scale = Math.max(132 / image.width, 132 / image.height);
      const width = image.width * scale;
      const height = image.height * scale;
      ctx.drawImage(image, 128 - width / 2, 128 - height / 2, width, height);
      ctx.restore();
      ctx.strokeStyle = '#fff1b5';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(128, 128, 66, 0, TAU);
      ctx.stroke();
      onPhotoLoaded?.();
    };
    image.src = photoUrl;
  }
  return canvas;
}

function makeConcertTicketTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 220;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#f7ecdf';
  ctx.fillRect(0, 0, 512, 220);
  ctx.fillStyle = '#8e4f78';
  ctx.fillRect(0, 0, 512, 28);
  ctx.fillStyle = '#5d3a50';
  ctx.font = '700 47px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('BTS', 36, 92);
  ctx.fillStyle = '#2d2630';
  ctx.font = '700 31px Georgia, serif';
  ctx.fillText('CONCERT TICKET', 36, 132);
  ctx.font = '600 19px Georgia, serif';
  ctx.fillText('ADMIT ONE  •  OUR NEXT MEMORY', 36, 170);
  ctx.setLineDash([8, 8]);
  ctx.strokeStyle = '#c5a86d';
  ctx.beginPath();
  ctx.moveTo(390, 28);
  ctx.lineTo(390, 220);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#c5a86d';
  ctx.textAlign = 'center';
  ctx.font = '700 17px Georgia, serif';
  ctx.save();
  ctx.translate(452, 126);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText('BTS ARMY', 0, 0);
  ctx.restore();
  return canvas;
}

/**
 * Shared state controller for the entire 19th Birthday celebration.
 */
export function createBirthdayController() {
  const ctrl = {
    activeAction: '',
    actionTime: 0,
    globalTime: 0,
    phaseLabel: '',
    crownOn: false,
    giftOpen: false,
    giftProgress: 0,
    candlesLit: true,
    candleGlows: [1, 1],
    cakeCut: false,
    cutProgress: 0,
    sliceBitesLeft: 4,
    totalBitesEaten: 0,
    wishesMade: 0,
    heartsEarned: 0,
    songsSung: 0,
    confettiQueue: 0,
    sparkleTimer: 0,
    heartTimer: 0,
    noteTimer: 0,
    breathTimer: 0,

    eatCycleSoundDone: -1,
    blowExtinguished: false,
    blowCheerDone: false,
    cutSoundDone: false,
    onPhaseChange: null,
    onStatsChange: null,
    onSoundEvent: null,
    onSpeech: null,
    // Hand-attached prop refs populated lazily when rigs are available
    herTiara: null,
    himFork: null,
    herFork: null,
    himForkBite: null,
    herForkBite: null,
    propsAttached: false,

    setAction(act, roomState) {
      // Interrupted actions must leave the table in a coherent state.
      if (this.activeAction === 'blow' && this.candlesLit) this.candleGlows = [1, 1];
      this.confettiQueue = this.sparkleTimer = this.heartTimer = this.noteTimer = 0;
      this.activeAction = act;
      this.actionTime = 0;

      this.eatCycleSoundDone = -1;
      this.blowExtinguished = false;
      this.blowCheerDone = false;
      this.cutSoundDone = false;

      if (act === 'crown') {
        this.crownOn = true;
        this.setPhase('Wearing her golden 19th birthday tiara');
        this.sparkleTimer = 2.4;
        this.heartsEarned += 1;
        this.onSoundEvent?.('sparkle');
        this.onSpeech?.('My birthday queen looks stunning in her crown');
      } else if (act === 'song') {
        this.songsSung += 1;
        this.setPhase('Singing Happy Birthday together');
        this.noteTimer = 9.4;
        this.confettiQueue += 42;
        this.heartsEarned += 2;
        this.onSoundEvent?.('song');
        this.onSpeech?.('Happy 19th birthday, my love! Make the biggest wish');
      } else if (act === 'wish') {
        this.wishesMade += 1;
        this.setPhase('Closing her eyes and making a secret wish...');
        this.sparkleTimer = 5.0;
        this.heartsEarned += 2;
        this.onSoundEvent?.('sparkle');
        this.onSpeech?.('Close your eyes and wish for everything you dream of');
      } else if (act === 'blow') {
        this.cakeCut = false;
        if (roomState) roomState.cakeCut = false;
        if (!this.candlesLit) {
          this.candlesLit = true;
          this.candleGlows = [1, 1];
          if (roomState) roomState.lit = true;
        }
        this.setPhase('Taking a deep breath...');
        this.breathTimer = 0;
        this.onSpeech?.('Deep breath... now blow out the candles!');
      } else if (act === 'cut') {
        this.cakeCut = false;
        this.cutProgress = 0;
        if (roomState) roomState.cakeCut = false;
        this.setPhase('Holding the cake knife together...');
        this.onSpeech?.('Let us cut the very first slice together');
      } else if (act === 'feed') {
        this.cakeCut = true;
        this.cutProgress = 1;
        if (roomState) roomState.cakeCut = true;
        this.sliceBitesLeft = 4;
        this.setPhase('Scooping the sweetest bite for her...');
        this.heartsEarned += 2;
        this.onSpeech?.('Say ahh... the sweetest bite for the sweetest girl');
      } else if (act === 'eat') {
        this.cakeCut = true;
        this.cutProgress = 1;
        if (roomState) roomState.cakeCut = true;
        if (!this.sliceBitesLeft) this.sliceBitesLeft = 4;
        this.eatEnd = 1.3 * this.sliceBitesLeft + 1.08;
        this.setPhase('Sharing birthday cake together');
        this.heartsEarned += 1;
        this.onSpeech?.('Mmm, sharing your 19th birthday cake together');
      } else if (act === 'gift') {
        this.giftProgress = 0;
        this.giftOpen = true;
        this.sparkleTimer = 4.5;
        this.heartTimer = 3.5;
        this.heartsEarned += 3;
        this.confettiQueue += 34;
        this.setPhase('Opening your 19th birthday keepsake box');
        this.onSoundEvent?.('sparkle');
        this.onSpeech?.('A double-sided heart pendant — Forever Yours, with our photo inside, and a BTS concert ticket');
      } else if (act === 'twirl') {
        this.setPhase('Birthday dance & twirl!');
        this.confettiQueue += 28;
        this.heartTimer = 4.2;
        this.heartsEarned += 2;
        this.onSoundEvent?.('twirl');
        this.onSpeech?.('One graceful birthday twirl for my favorite person');
      } else if (act === 'hugkiss') {
        this.setPhase('Warm birthday hug & gentle kiss');
        this.heartTimer = 6.0;
        this.heartsEarned += 3;
        this.onSoundEvent?.('kiss');
        this.onSpeech?.('Happy 19th, I love you more than words can say');
      } else if (act === 'relight') {
        this.candlesLit = true;
        this.candleGlows = [1, 1];
        this.cakeCut = false;
        this.cutProgress = 0;
        this.sliceBitesLeft = 4;
        this.giftOpen = false;
        if (roomState) {
          roomState.lit = true;
          roomState.cakeCut = false;
        }
        this.setPhase('Candles relit — ready for another wish!');
        this.confettiQueue += 22;
        this.onSoundEvent?.('pop');
        this.onSpeech?.('Candles are lit again! One more wish together');
      } else {
        this.setPhase('Happy 19th Birthday');
      }

      this.onStatsChange?.(this.getStats());
    },

    setPhase(text) {
      if (this.phaseLabel !== text) {
        this.phaseLabel = text;
        this.onPhaseChange?.(text);
      }
    },

    getStats() {
      return {
        bites: this.totalBitesEaten,
        wishes: this.wishesMade,
        hearts: this.heartsEarned,
        crownOn: this.crownOn,
      };
    },

    /**
     * Advances all timed multi-phase choreography timers each frame.
     */
    step(dt, roomState) {
      this.globalTime += dt;
      if (this.activeAction) {
        const cap =
          this.activeAction === 'feed' ? 12.8 : this.activeAction === 'eat' ? this.eatEnd : Infinity;
        this.actionTime = Math.min(cap, this.actionTime + dt);
      }

      const t = this.actionTime;

      // Multi-phase BLOW sequence
      if (this.activeAction === 'blow') {
        if (t < 1.05) {
          this.setPhase('Inhaling deeply...');
        } else if (t < 2.35) {
          this.setPhase('Blowing out the candles…');
          this.breathTimer += dt;
          // Extinguish candle "1" then "9" smoothly
          this.candleGlows[0] = Math.max(0, 1 - smoothstep(1.25, 1.85, t));
          this.candleGlows[1] = Math.max(0, 1 - smoothstep(1.55, 2.2, t));
          if (!this.blowExtinguished && t > 1.25) {
            this.blowExtinguished = true;
            this.onSoundEvent?.('blow');
          }
        } else {
          this.candlesLit = false;
          this.candleGlows = [0, 0];
          if (roomState) roomState.lit = false;
          if (!this.blowCheerDone) {
            this.blowCheerDone = true;
            this.confettiQueue += 78;
            this.heartTimer = 4.0;
            this.heartsEarned += 3;
            this.setPhase('Happy 19th!! Every wish is yours!');
            this.onSoundEvent?.('applause');
            this.onSpeech?.('Yay!! Happy 19th! Every wish of yours is mine too');
            this.onStatsChange?.(this.getStats());
          }
        }
      }

      // Multi-phase CUT sequence
      if (this.activeAction === 'cut') {
        if (t < 0.85) {
          this.setPhase('Reaching for the cake knife together...');
          this.cutProgress = 0;
        } else if (t < 2.25) {
          this.setPhase('Slicing down smoothly through the cake...');
          this.cutProgress = easeInOutCubic(smoothstep(0.85, 2.25, t));
          if (!this.cutSoundDone && t > 1.15) {
            this.cutSoundDone = true;
            this.onSoundEvent?.('cut');
          }
        } else {
          this.cutProgress = 1;
          if (!this.cakeCut) {
            this.cakeCut = true;
            this.sliceBitesLeft = 4;
            if (roomState) roomState.cakeCut = true;
            this.confettiQueue += 46;
            this.heartTimer = 2.8;
            this.heartsEarned += 2;
            this.setPhase('First slice served on the porcelain plates!');
            this.onSpeech?.('First slice is all yours, birthday girl');
            this.onStatsChange?.(this.getStats());
          }
        }
      }

      // Count each actual fork contact once, including a long frame that
      // crosses a threshold. A finished plate stays empty until another serving.
      if (this.activeAction === 'feed' || this.activeAction === 'eat') {
        const feed = this.activeAction === 'feed';
        const first = feed ? 3.2 * 0.65 : 2.6 * 0.54;
        const interval = feed ? 3.2 : 1.3;
        const contact = Math.min(3, Math.floor((t - first) / interval));
        while (this.eatCycleSoundDone < contact && this.sliceBitesLeft > 0) {
          this.eatCycleSoundDone++;
          this.totalBitesEaten++;
          this.sliceBitesLeft--;
          this.heartsEarned++;
          this.heartTimer = 1.6;
          this.onSoundEvent?.('bite');
          this.onStatsChange?.(this.getStats());
        }
        const phase = (t % 3.2) / 3.2;
        if (!this.sliceBitesLeft) this.setPhase('Last bite! Tap again for another slice.');
        else if (!feed) this.setPhase(contact % 2 === 0 ? 'Her turn' : 'His turn');
        else if (phase < 0.28) this.setPhase('A little strawberry on top');
        else if (phase < 0.65) this.setPhase('First bite for you');
        else this.setPhase('Worth the wait?');
      }

      // Gift lid spring animation
      const giftTarget = this.giftOpen && (this.activeAction !== 'gift' || t >= 0.72) ? 1 : 0;
      this.giftProgress += (giftTarget - this.giftProgress) * (1 - Math.exp(-dt * 4.2));

      // Decrement particle emitter timers
      if (this.sparkleTimer > 0) this.sparkleTimer = Math.max(0, this.sparkleTimer - dt);
      if (this.heartTimer > 0) this.heartTimer = Math.max(0, this.heartTimer - dt);
      if (this.noteTimer > 0) this.noteTimer = Math.max(0, this.noteTimer - dt);
    },

    /**
     * Keeps character-attached 3D props (golden tiara crown & forks with frosting bites)
     * cleanly synced with the active animation phase.
     */
    syncHandProps(helpers, herChar, himChar) {
      if (!herChar?.rig || !himChar?.rig) return;
      const { ut, Q, Qt, wt, Kt, Ye } = helpers;

      if (!this.propsAttached) {
        this.propsAttached = true;

        // Golden 19th Birthday Tiara mounted on MyLove's head bone
        const tiara = ut(herChar.rig.head, 0, 0.285, 0.045);
        tiara.rotation.x = -0.14;
        const gold = 0xf2c96c;
        const gem = Ye(0xffc9d8);
        const pearl = 0xfff8f2;
        // Curved headband segments
        for (let i = -4; i <= 4; i++) {
          const a = i * 0.2;
          const x = Math.sin(a) * 0.145;
          const z = Math.cos(a) * 0.095 - 0.05;
          Q(tiara, x, 0, z, 0.036, 0.014, 0.014, gold).rotation.y = a;
        }
        // Five delicate tiara peaks with center rose-diamond
        const peaks = [
          [0, 0.068, 0.045, 0.022, 0.072],
          [-0.048, 0.044, 0.035, 0.018, 0.048],
          [0.048, 0.044, 0.035, 0.018, 0.048],
          [-0.092, 0.028, 0.018, 0.014, 0.032],
          [0.092, 0.028, 0.018, 0.014, 0.032],
        ];
        for (const [px, py, pz, pw, ph] of peaks) {
          Q(tiara, px, py * 0.5, pz, pw, ph, 0.012, gold);
          Kt(tiara, px, py + 0.008, pz + 0.006, pw * 0.55, pw * 0.55, pw * 0.45, px === 0 ? gem : pearl);
        }
        tiara.visible = this.crownOn;
        this.herTiara = tiara;

        // Golden cake fork helper mounted onto an elbow bone
        const makeFork = (charObj, armSide) => {
          const limb = charObj.rig.limbs.find((l) => l.s === armSide);
          if (!limb) return { fork: null, bite: null };
          const fork = ut(limb.elbow, 0, -0.26, 0.05);
          fork.rotation.x = Math.PI * 0.46;
          // Handle + neck + tines
          Q(fork, 0, 0.06, 0, 0.012, 0.16, 0.008, 0xe8c47e);
          for (const tx of [-0.012, 0, 0.012]) {
            Q(fork, tx, 0.165, 0, 0.004, 0.05, 0.005, 0xe8c47e);
          }
          // Bite of blush cake + cream + tiny strawberry piece on fork tip
          const bite = ut(fork, 0, 0.185, 0.008);
          Qt(bite, 0, 0, 0, 0.048, 0.038, 0.048, 0xf2c2c8, 0.008);
          Q(bite, 0, 0.021, 0, 0.048, 0.01, 0.048, 0xfff4e6);
          Kt(bite, 0, 0.032, 0.005, 0.014, 0.014, 0.014, 0xc93a4d);
          fork.visible = false;
          return { fork, bite };
        };

        const hf = makeFork(himChar, 1);
        const ef = makeFork(herChar, -1);
        this.himFork = hf.fork;
        this.himForkBite = hf.bite;
        this.herFork = ef.fork;
        this.herForkBite = ef.bite;
      }

      if (this.herTiara) {
        this.herTiara.visible = this.crownOn;
        if (this.crownOn) {
          this.herTiara.position.y =
            0.329 + 0.16 * (this.activeAction === 'crown' ? 1 - smoothstep(0, 0.8, this.actionTime) : 0);
        }
      }

      const act = this.activeAction;
      if (this.himFork && this.himForkBite) {
        if (act === 'feed') {
          this.himFork.visible =
            this.sliceBitesLeft > 0 || this.actionTime < (act === 'feed' ? 12.6 : this.eatEnd - 0.1);
          const phase = (this.actionTime % 3.2) / 3.2;
          // Bite sits on fork while scooping & bringing forward, disappears when eaten
          this.himForkBite.visible = this.sliceBitesLeft > 0 && phase >= 0.12 && phase < 0.65;
        } else if (act === 'eat') {
          this.himFork.visible =
            this.sliceBitesLeft > 0 || this.actionTime < (act === 'feed' ? 12.6 : this.eatEnd - 0.1);
          const phase = (this.actionTime % 2.6) / 2.6;
          this.himForkBite.visible = this.sliceBitesLeft > 0 && phase >= 0.12 && phase < 0.54;
        } else {
          this.himFork.visible = false;
        }
      }
      if (this.herFork && this.herForkBite) {
        if (act === 'eat') {
          this.herFork.visible = this.sliceBitesLeft > 0 || this.actionTime < this.eatEnd - 0.1;
          const phase = ((this.actionTime + 1.3) % 2.6) / 2.6;
          this.herForkBite.visible =
            this.actionTime > 1.3 && this.sliceBitesLeft > 0 && phase >= 0.12 && phase < 0.54;
        } else {
          this.herFork.visible = false;
        }
      }
    },

    /**
     * Rich multi-phase 3D bone choreography called every frame from Vc()'s pose function N().
     */
    applyPose(isHer, globalT, bones) {
      const act = this.activeAction;
      if (!act) return false;
      const { hips, chest, head, eyes, limbs } = bones;
      const t = this.actionTime;
      const sw = Math.sin(globalT * 2.4);
      const swSlow = Math.sin(globalT * 1.45);
      const bounce = Math.abs(Math.sin(globalT * 4.8));

      const closeEyes = (val = 0.08) => {
        for (const eye of eyes) eye.scale.y = val;
      };

      if (act === 'crown') {
        if (isHer) {
          // Proud cute double hop + touching crown sides + happy sway
          const hop = t < 1.4 ? Math.abs(Math.sin(t * 7.5)) * 0.055 : 0;
          hips.position.y += hop;
          chest.rotation.z += 0.06 * sw;
          head.rotation.z += 0.14 * sw;
          head.rotation.x -= 0.08;
          if (t < 1.6) closeEyes(0.14);
          for (const { s: side, arm, elbow } of limbs) {
            arm.rotation.x = -1.75 + 0.1 * Math.sin(globalT * 3.8);
            arm.rotation.z = side * 0.42;
            elbow.rotation.x = -1.35;
            elbow.rotation.y = -side * 0.48;
          }
        } else {
          // Aryan clapping softly & admiring her
          chest.rotation.x += 0.08;
          head.rotation.z -= 0.12;
          const clap = Math.abs(Math.sin(globalT * 6.4));
          for (const { s: side, arm, elbow } of limbs) {
            arm.rotation.x = -0.95;
            arm.rotation.z = side * (0.28 - 0.14 * clap);
            elbow.rotation.x = -1.05;
            elbow.rotation.y = -side * (0.72 + 0.18 * clap);
          }
        }
        return true;
      }

      if (act === 'song') {
        // Joyful birthday song: clapping hands on beat + rhythmic sway + happy bounces
        const beat = Math.sin((t * TAU) / 0.68);
        const clap = Math.abs(beat);
        hips.position.x += 0.065 * Math.sin(globalT * 2.6);
        hips.position.y += 0.032 * clap;
        chest.rotation.z += 0.095 * Math.sin(globalT * 2.6);
        chest.rotation.y += 0.08 * Math.cos(globalT * 2.6);
        head.rotation.z += (isHer ? 0.15 : -0.15) - 0.08 * Math.sin(globalT * 2.6);
        head.rotation.x -= 0.05 + 0.04 * clap;
        if (isHer) {
          for (const { s: side, arm, elbow } of limbs) {
            arm.rotation.x = -1.05 + 0.22 * beat;
            arm.rotation.z = side * (0.34 - 0.16 * clap);
            elbow.rotation.x = -1.02;
            elbow.rotation.y = -side * (0.75 + 0.2 * clap);
          }
        } else {
          for (const { s: side, arm, elbow } of limbs) {
            arm.rotation.x = -1.12 - 0.22 * beat;
            arm.rotation.z = side * (0.3 + 0.12 * clap);
            elbow.rotation.x = -0.95;
            elbow.rotation.y = -side * (0.72 + 0.2 * clap);
          }
        }
        return true;
      }

      if (act === 'wish') {
        if (isHer) {
          // Eyes peacefully closed, hands clasped near chin, gentle dreamy sway
          closeEyes(0.07);
          chest.rotation.x += 0.12 + 0.03 * swSlow;
          chest.rotation.z += 0.04 * swSlow;
          head.rotation.x += 0.06 + 0.03 * swSlow;
          head.rotation.z += 0.12 + 0.04 * swSlow;
          for (const { s: side, arm, elbow } of limbs) {
            arm.rotation.x = -1.18;
            arm.rotation.z = side * 0.14;
            elbow.rotation.x = -1.48;
            elbow.rotation.y = -side * 0.85;
          }
        } else {
          // Watching her lovingly with soft smile tilt
          chest.rotation.x += 0.08;
          chest.rotation.z -= 0.06;
          head.rotation.z -= 0.18 + 0.03 * swSlow;
          for (const { s: side, arm, elbow } of limbs) {
            arm.rotation.x = -0.58;
            arm.rotation.z = side * 0.18;
            elbow.rotation.x = -1.02;
            elbow.rotation.y = -side * 0.55;
          }
        }
        return true;
      }

      if (act === 'blow') {
        if (t < 1.05) {
          // Phase 1: Deep inhale — chest lifts, head tilts slightly back
          const p = smoothstep(0, 0.9, t);
          hips.position.y += 0.025 * p;
          chest.rotation.x -= (isHer ? 0.16 : 0.06) * p;
          head.rotation.x -= (isHer ? 0.14 : 0.04) * p;
          if (isHer) closeEyes(0.18);
          for (const { s: side, arm, elbow } of limbs) {
            arm.rotation.x = -0.55 * p;
            arm.rotation.z = side * (0.14 + 0.12 * p);
            elbow.rotation.x = -0.95;
          }
        } else if (t < 2.35) {
          // Phase 2: Strong lean forward toward the "19" candles, blowing out flames
          const p = smoothstep(1.05, 1.5, t);
          chest.rotation.x += (isHer ? 0.44 : 0.24) * p;
          head.rotation.x += (isHer ? 0.22 : 0.12) * p;
          hips.position.z -= (isHer ? 0.08 : 0.04) * p;
          if (isHer) {
            closeEyes(0.12);
            for (const { s: side, arm, elbow } of limbs) {
              arm.rotation.x = -0.82 * p;
              arm.rotation.z = side * 0.28;
              elbow.rotation.x = -1.1;
              elbow.rotation.y = -side * 0.3;
            }
          } else {
            for (const { s: side, arm, elbow } of limbs) {
              arm.rotation.x = -0.68 * p;
              arm.rotation.z = side * 0.22;
              elbow.rotation.x = -0.9;
            }
          }
        } else {
          // Phase 3: Joyful cheer & celebration clapping + jumping bounces!
          const cheer = Math.abs(Math.sin(t * 7.2));
          hips.position.y += 0.06 * cheer;
          chest.rotation.z += 0.08 * Math.sin(t * 3.8);
          head.rotation.x -= 0.1;
          for (const { s: side, arm, elbow } of limbs) {
            arm.rotation.x = -2.35 + 0.48 * cheer;
            arm.rotation.z = side * (0.45 + 0.18 * Math.sin(t * 6.5));
            elbow.rotation.x = -0.42 + 0.28 * cheer;
          }
        }
        return true;
      }

      if (act === 'cut') {
        if (t < 0.85) {
          // Phase 1: Reach toward cake knife
          const p = smoothstep(0, 0.85, t);
          chest.rotation.x += 0.22 * p;
          for (const { s: side, arm, elbow } of limbs) {
            if ((isHer && side < 0) || (!isHer && side > 0)) {
              arm.rotation.x = -1.05 * p;
              arm.rotation.z = side * 0.22;
              elbow.rotation.x = -0.58 * p;
            }
          }
        } else if (t < 2.25) {
          // Phase 2: Slow loving downward slice together
          const p = easeInOutCubic(smoothstep(0.85, 2.25, t));
          chest.rotation.x += 0.22 + 0.18 * p;
          head.rotation.x += 0.14 + 0.1 * p;
          for (const { s: side, arm, elbow } of limbs) {
            if ((isHer && side < 0) || (!isHer && side > 0)) {
              arm.rotation.x = -1.35 + 0.58 * p;
              arm.rotation.z = side * 0.18;
              elbow.rotation.x = -0.35 - 0.35 * p;
              elbow.rotation.y = -side * 0.22;
            } else {
              arm.rotation.x = -0.48;
              elbow.rotation.x = -0.82;
            }
          }
        } else {
          // Phase 3: Proud smile & clap
          const clap = Math.abs(Math.sin(t * 5.8));
          hips.position.y += 0.025 * clap;
          chest.rotation.z += 0.06 * sw;
          head.rotation.z += isHer ? 0.12 : -0.12;
          for (const { s: side, arm, elbow } of limbs) {
            arm.rotation.x = -0.98;
            arm.rotation.z = side * (0.3 - 0.14 * clap);
            elbow.rotation.x = -1.0;
            elbow.rotation.y = -side * (0.7 + 0.16 * clap);
          }
        }
        return true;
      }

      if (act === 'feed') {
        const phase = (t % 3.2) / 3.2;
        if (!isHer) {
          // Aryan scoops -> extends fork smoothly toward her mouth -> holds gently
          const reach =
            phase < 0.28
              ? lerp(0.1, 0.35, phase / 0.28)
              : phase < 0.58
                ? lerp(0.35, 1.0, smoothstep(0.28, 0.58, phase))
                : phase < 0.8
                  ? 1.0
                  : lerp(1.0, 0.1, smoothstep(0.8, 1.0, phase));
          chest.rotation.x += 0.12 + 0.16 * reach;
          chest.rotation.y -= 0.18 * reach;
          head.rotation.z -= 0.12 * reach;
          for (const { s: side, arm, elbow } of limbs) {
            if (side > 0) {
              arm.rotation.x = -0.65 - 1.05 * reach;
              arm.rotation.z = 0.22 + 0.12 * reach;
              elbow.rotation.x = -0.95 + 0.55 * reach;
              elbow.rotation.y = -0.35 - 0.22 * reach;
            } else {
              arm.rotation.x = -0.32;
              elbow.rotation.x = -0.78;
            }
          }
        } else {
          // Her reaction: leans in eagerly, takes bite, happy eyes-closed double nod & bounce!
          const leanIn =
            phase > 0.3 && phase < 0.72
              ? smoothstep(0.3, 0.56, phase) * (1 - smoothstep(0.68, 0.78, phase))
              : 0;
          const chew = phase >= 0.7 ? Math.sin((phase - 0.7) * 32) : 0;
          chest.rotation.x += 0.14 * leanIn;
          head.rotation.x += -0.14 * leanIn + (phase >= 0.7 ? 0.12 * chew : 0);
          head.rotation.z += 0.1 * sw;
          if (phase >= 0.65 && phase <= 0.94) {
            closeEyes(0.11);
            hips.position.y += 0.028 * Math.abs(Math.sin(t * 9.5));
          }
          for (const { s: side, arm, elbow } of limbs) {
            arm.rotation.x = -0.45 - 0.25 * (phase >= 0.7 ? 1 : 0);
            arm.rotation.z = side * 0.16;
            elbow.rotation.x = -0.92 - 0.3 * leanIn;
            elbow.rotation.y = -side * 0.38;
          }
        }
        return true;
      }

      if (act === 'eat') {
        // Dual alternating bites with realistic chewing bob and mutual smiles
        const phase = ((t + (isHer ? 1.3 : 0)) % 2.6) / 2.6;
        const bringUp =
          phase < 0.35 ? smoothstep(0, 0.35, phase) : phase < 0.56 ? 1 : 1 - smoothstep(0.56, 0.78, phase);
        const chew = phase >= 0.52 ? Math.sin((phase - 0.52) * 38) : 0;
        hips.position.y += 0.018 * bounce;
        chest.rotation.x += 0.06 + 0.08 * bringUp;
        chest.rotation.z += 0.05 * sw * (isHer ? 1 : -1);
        head.rotation.x += 0.08 * chew;
        head.rotation.y += (isHer ? -0.16 : 0.16) * (1 - bringUp);
        if (phase > 0.55 && phase < 0.85) closeEyes(0.16);
        for (const { s: side, arm, elbow } of limbs) {
          const eatingArm = isHer ? side < 0 : side > 0;
          if (eatingArm) {
            arm.rotation.x = -0.55 - 0.92 * bringUp;
            arm.rotation.z = side * 0.22;
            elbow.rotation.x = -0.68 - 0.78 * bringUp;
            elbow.rotation.y = -side * 0.42;
          } else {
            arm.rotation.x = -0.28;
            elbow.rotation.x = -0.7;
          }
        }
        return true;
      }

      if (act === 'gift') {
        if (isHer) {
          // Happy surprised gasp -> hands near mouth -> joyful bounce!
          const hop = t > 0.6 && t < 2.2 ? Math.abs(Math.sin((t - 0.6) * 8.2)) * 0.052 : 0;
          hips.position.y += hop;
          chest.rotation.x -= 0.08 * smoothstep(0.2, 0.7, t);
          head.rotation.z += 0.16 * sw;
          if (t > 0.5 && t < 1.8) closeEyes(0.14);
          for (const { s: side, arm, elbow } of limbs) {
            arm.rotation.x = -1.48;
            arm.rotation.z = side * 0.18;
            elbow.rotation.x = -1.38;
            elbow.rotation.y = -side * 0.78;
          }
        } else {
          // Presenting the open gift box warmly
          chest.rotation.x += 0.22;
          head.rotation.z -= 0.14;
          for (const { s: side, arm, elbow } of limbs) {
            arm.rotation.x = -1.08;
            arm.rotation.z = side * 0.22;
            elbow.rotation.x = -0.62;
            elbow.rotation.y = -side * 0.38;
          }
        }
        return true;
      }

      if (act === 'twirl') {
        // Celebratory birthday spin! Aryan holds arm up arching, MyLove spins 360° smoothly
        if (isHer) {
          // The director owns the root turn and the shared hand target.
          hips.position.y += 0.032 * Math.abs(Math.sin(t * 4.4));
          chest.rotation.z += 0.11 * Math.sin(t * 2.2);
          head.rotation.z += 0.16 * Math.cos(t * 2.2);
          for (const { s: side, arm, elbow } of limbs) {
            if (side > 0) {
              arm.rotation.x = -2.25;
              arm.rotation.z = 0.28;
              elbow.rotation.x = -0.4;
            } else {
              arm.rotation.x = -0.45;
              arm.rotation.z = -0.92;
              elbow.rotation.x = -0.5;
            }
          }
        } else {
          chest.rotation.z -= 0.07 * swSlow;
          head.rotation.y += 0.18 * Math.sin(t * 2.2);
          for (const { s: side, arm, elbow } of limbs) {
            if (side > 0) {
              arm.rotation.x = -2.35;
              arm.rotation.z = 0.24;
              elbow.rotation.x = -0.35;
            } else {
              arm.rotation.x = -0.38;
              elbow.rotation.x = -0.82;
            }
          }
        }
        return true;
      }

      if (act === 'hugkiss') {
        // Tender close birthday embrace, eyes closed, gentle sway
        closeEyes(0.07);
        const br = Math.sin(globalT * 1.55);
        hips.position.x += 0.028 * br;
        chest.rotation.x += isHer ? 0.19 : 0.22;
        chest.rotation.z += 0.055 * br;
        head.rotation.x += isHer ? -0.17 : 0.08;
        head.rotation.z += (isHer ? 0.22 : -0.22) + 0.04 * br;
        for (const { s: side, arm, elbow } of limbs) {
          arm.rotation.x = -1.28;
          arm.rotation.z = side * 0.14;
          elbow.rotation.x = -1.12;
          elbow.rotation.y = -side * 1.05;
        }
        return true;
      }

      return false;
    },
  };

  return ctrl;
}

/**
 * Builds the entire decorated 3D 19th Birthday Corner inside the Living Room,
 * including fairy light bunting, animated cake knife, gift box with opening lid,
 * slice cutouts, balloons, and 3D particle system.
 */
export function buildBirthdayCorner(helpers, roomRoot, state, pushTick, addAction, addBlock, ctrl) {
  const { ut, Q, Qt, wt, Kt, Ye, MeshBasicMaterial, Je, Mesh, PlaneGeometry, CanvasTexture } = helpers;

  const tx = 2.95;
  const tz = 2.6;
  const root = ut(roomRoot, tx, 0, tz);

  // ----- Table & Linen Skirt -----
  wt(root, 0, 0.04, 0, 0.34, 0.08, 0xc9a05d);
  wt(root, 0, 0.44, 0, 0.078, 0.8, 0xc9a05d);
  wt(root, 0, 0.84, 0, 0.98, 0.09, 0xf6ede2, 0.98);
  wt(root, 0, 0.67, 0, 1.0, 0.32, 0xf3e6d9, 0.98);
  wt(root, 0, 0.875, 0, 1.01, 0.026, 0xdcb46e, 1.01);
  // Blush silk runner across tabletop
  Q(root, 0, 0.892, 0, 0.34, 0.01, 1.72, 0xf0c2cb);

  // Scattered rose petals around the cake stand
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU + 0.25;
    const r = 0.56 + (i % 3) * 0.14;
    const p = Kt(
      root,
      Math.cos(a) * r,
      0.896,
      Math.sin(a) * r,
      0.036,
      0.01,
      0.024,
      i % 2 ? 0xe58e9e : 0xf4b6c4,
    );
    p.rotation.y = a + i;
  }

  // ----- Golden Cake Pedestal Stand -----
  wt(root, 0, 0.925, 0, 0.14, 0.08, 0xdcb46e);
  wt(root, 0, 0.985, 0, 0.47, 0.04, 0xe8c47e, 0.47);
  wt(root, 0, 0.96, 0, 0.48, 0.015, 0xc79d52, 0.48);

  // ----- Two-Tier Blush & Vanilla Buttercream Cake -----
  const cake = ut(root, 0, 1.005, 0);
  cake.scale.setScalar(0.86);
  // Lower tier (blush pink)
  wt(cake, 0, 0.11, 0, 0.38, 0.22, 0xf2c2c8, 0.38);
  // Lower pearl piping
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * TAU;
    Kt(cake, Math.cos(a) * 0.378, 0.025, Math.sin(a) * 0.378, 0.026, 0.026, 0.026, 0xfff8f2);
  }
  // Upper tier (warm vanilla cream)
  wt(cake, 0, 0.31, 0, 0.265, 0.18, 0xfff4e6, 0.265);
  // Upper pearl piping ring
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * TAU;
    Kt(cake, Math.cos(a) * 0.266, 0.228, Math.sin(a) * 0.266, 0.022, 0.022, 0.022, 0xf8d2da);
  }
  // Strawberry-rose icing drips
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU;
    const h = 0.052 + (i % 3) * 0.024;
    Kt(cake, Math.cos(a) * 0.264, 0.375 - h * 0.38, Math.sin(a) * 0.264, 0.026, h, 0.026, 0xe896a4);
  }
  // Cream rosettes + fresh strawberries
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU;
    Kt(cake, Math.cos(a) * 0.19, 0.408, Math.sin(a) * 0.19, 0.044, 0.032, 0.044, 0xfffbf6);
    Kt(cake, Math.cos(a) * 0.19, 0.435, Math.sin(a) * 0.19, 0.032, 0.038, 0.032, 0xc93a4d);
  }

  // Visible dark sponge slice cutout indicator (revealed once cut)
  const cutoutWedge = ut(cake, 0.0, 0.2, 0.24);
  Q(cutoutWedge, 0, -0.09, 0.095, 0.14, 0.21, 0.12, 0x733a35);
  Q(cutoutWedge, 0, -0.04, 0.12, 0.142, 0.03, 0.08, 0xf9cbd2);
  Q(cutoutWedge, 0, 0.02, 0.12, 0.142, 0.03, 0.08, 0xf9cbd2);
  cutoutWedge.visible = !!state.cakeCut;

  // ----- Sculpted Golden "19" Candles -----
  const candles = ut(cake, 0, 0.415, 0);
  candles.scale.setScalar(0.78);
  // Digit "1"
  Q(candles, -0.068, 0.11, 0, 0.028, 0.2, 0.024, 0xf2c96c);
  Q(candles, -0.092, 0.175, 0, 0.032, 0.024, 0.024, 0xf2c96c);
  Q(candles, -0.068, 0.02, 0, 0.064, 0.022, 0.024, 0xf2c96c);
  // Digit "9"
  Q(candles, 0.056, 0.165, 0, 0.08, 0.024, 0.024, 0xf2c96c);
  Q(candles, 0.056, 0.105, 0, 0.08, 0.024, 0.024, 0xf2c96c);
  Q(candles, 0.018, 0.135, 0, 0.024, 0.08, 0.024, 0xf2c96c);
  Q(candles, 0.092, 0.105, 0, 0.024, 0.19, 0.024, 0xf2c96c);
  Q(candles, 0.056, 0.02, 0, 0.08, 0.024, 0.024, 0xf2c96c);

  const flameMatInner = Ye(0xfff6d2);
  const flameMatOuter = Ye(0xffa93c);
  const glowMat = new MeshBasicMaterial({
    color: 0xffc864,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
  });
  const smokeMat = new MeshBasicMaterial({
    color: 0xf4eee8,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
  });

  const flames = [];
  const smokes = [];
  for (const fx of [-0.068, 0.056]) {
    wt(candles, fx, 0.228, 0, 0.005, 0.032, 0x2a1f1c);
    const flOut = Kt(candles, fx, 0.272, 0, 0.028, 0.064, 0.028, flameMatOuter);
    const flIn = Kt(candles, fx, 0.264, 0, 0.015, 0.038, 0.015, flameMatInner);
    const gl = Kt(candles, fx, 0.272, 0, 0.082, 0.104, 0.082, glowMat);
    const sm = Kt(candles, fx, 0.295, 0, 0.042, 0.042, 0.042, smokeMat);
    sm.visible = false;
    flames.push({ flOut, flIn, gl });
    smokes.push({ sm, phase: Math.random(), baseX: fx });
  }

  // ----- Animated 3D Silver Cake Knife -----
  const knifeGroup = ut(root, -0.27, 0.919, -0.61);
  ctrl.stage = { table: root, knife: knifeGroup };
  knifeGroup.rotation.y = 0.45;
  Q(knifeGroup, 0.12, 0, 0, 0.34, 0.012, 0.04, 0xd8dfe4);
  Q(knifeGroup, -0.09, 0.004, 0, 0.14, 0.024, 0.034, 0x6e4736);

  // ----- Two Porcelain Dessert Plates with Frosted Cake Slices -----
  const sliceGroups = [];
  for (const [px, pz] of [
    [-0.55, -0.64],
    [0.55, -0.64],
  ]) {
    const p = ut(root, px, 0.9, pz);
    wt(p, 0, 0.012, 0, 0.18, 0.022, 0xfffaf4, 0.18);
    wt(p, 0, 0.02, 0, 0.186, 0.006, 0xdcb46e, 0.186);
    const sl = ut(p, 0, 0.032, 0);
    Qt(sl, 0, 0.045, 0, 0.11, 0.09, 0.13, 0xf2c2c8, 0.015);
    Q(sl, 0, 0.092, 0, 0.112, 0.02, 0.132, 0xfff4e6);
    Kt(sl, 0, 0.118, 0.02, 0.028, 0.03, 0.028, 0xc93a4d);
    sl.visible = !!state.cakeCut;
    sliceGroups.push(sl);
  }

  // ----- Interactive Ribbon-Wrapped Gift Box with Hinged Lid & Heart Pendant -----
  const giftRoot = ut(root, -0.73, 0.9, -0.21);
  giftRoot.rotation.y = -0.35;
  // Base box
  Qt(giftRoot, 0, 0.12, 0, 0.28, 0.24, 0.28, 0xf2b5c3, 0.015);
  Q(giftRoot, 0, 0.12, 0, 0.055, 0.244, 0.286, 0xf2c96c);
  Q(giftRoot, 0, 0.12, 0, 0.286, 0.244, 0.055, 0xf2c96c);
  // Hinged lid pivoted at back edge
  const giftLidPivot = ut(giftRoot, 0, 0.245, -0.145);
  const giftLid = ut(giftLidPivot, 0, 0, 0.145);
  Qt(giftLid, 0, 0.03, 0, 0.305, 0.06, 0.305, 0xe89db0, 0.012);
  Q(giftLid, 0, 0.03, 0, 0.06, 0.065, 0.312, 0xf2c96c);
  Q(giftLid, 0, 0.03, 0, 0.312, 0.065, 0.06, 0xf2c96c);
  // Bow loops on top of lid
  Kt(giftLid, -0.048, 0.088, 0, 0.048, 0.036, 0.034, 0xf2c96c);
  Kt(giftLid, 0.048, 0.088, 0, 0.048, 0.036, 0.034, 0xf2c96c);
  // Levitating glowing rose-gold heart charm inside gift box
  const giftCharm = ut(giftRoot, 0, 0.22, 0);
  const charmGlow = new MeshBasicMaterial({
    color: 0xffd0dc,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
  });
  Kt(giftCharm, -0.025, 0.025, 0, 0.032, 0.034, 0.022, Ye(0xf5a2b4));
  Kt(giftCharm, 0.025, 0.025, 0, 0.032, 0.034, 0.022, Ye(0xf5a2b4));
  Q(giftCharm, 0, -0.008, 0, 0.056, 0.056, 0.022, Ye(0xf5a2b4)).rotation.z = Math.PI / 4;
  Kt(giftCharm, 0, 0.01, 0, 0.095, 0.095, 0.095, charmGlow);
  if (CanvasTexture && Mesh && PlaneGeometry) {
    const giftConfig = window.__OUR_HOUSE_GIFT__;
    const photoUrl = giftConfig?.pics?.[0] || './images/gallery/photo-01.webp';
    const frontTexture = new CanvasTexture(makePendantTexture('forever'));
    let backTexture = null;
    backTexture = new CanvasTexture(makePendantTexture('photo', photoUrl, () => {
      backTexture.needsUpdate = true;
    }));
    const frontFace = new Mesh(
      new PlaneGeometry(0.15, 0.15),
      new MeshBasicMaterial({ map: frontTexture, transparent: true, depthWrite: false }),
    );
    frontFace.position.z = 0.024;
    giftCharm.add(frontFace);
    const backFace = new Mesh(
      new PlaneGeometry(0.15, 0.15),
      new MeshBasicMaterial({ map: backTexture, transparent: true, depthWrite: false }),
    );
    backFace.position.z = -0.024;
    backFace.rotation.y = Math.PI;
    giftCharm.add(backFace);
  }
  giftCharm.visible = false;

  // ----- Beside the keepsake box: a BTS concert ticket gift -----
  const ticketGiftRoot = ut(root, 0.18, 0.9, -0.21);
  ticketGiftRoot.rotation.y = 0.28;
  Qt(ticketGiftRoot, 0, 0.09, 0, 0.22, 0.18, 0.22, 0x7d5b91, 0.012);
  Q(ticketGiftRoot, 0, 0.09, 0, 0.04, 0.184, 0.226, 0xc5a86d);
  Q(ticketGiftRoot, 0, 0.09, 0, 0.226, 0.184, 0.04, 0xc5a86d);
  const ticketLid = ut(ticketGiftRoot, 0, 0.181, 0);
  Qt(ticketLid, 0, 0.025, 0, 0.245, 0.05, 0.245, 0x9870a6, 0.012);
  Kt(ticketLid, -0.038, 0.065, 0, 0.04, 0.028, 0.028, 0xe8c47e);
  Kt(ticketLid, 0.038, 0.065, 0, 0.04, 0.028, 0.028, 0xe8c47e);
  if (CanvasTexture && Mesh && PlaneGeometry) {
    const ticketTexture = new CanvasTexture(makeConcertTicketTexture());
    const ticket = new Mesh(
      new PlaneGeometry(0.34, 0.146),
      new MeshBasicMaterial({ map: ticketTexture, transparent: true, depthWrite: false }),
    );
    ticket.position.set(0, 0.082, 0);
    ticket.rotation.x = -Math.PI / 2;
    ticketGiftRoot.add(ticket);
  }

  // Floating "Happy 19th" table sign
  Je(root, 'Happy 19th', 0, 1.05, 0.64, 0.88, 0.25, '#6e283b');

  // ----- Floating Pastel Balloon Bouquet with Curling Ribbons -----
  const balloons = [];
  const balDefs = [
    [-0.96, 2.28, -0.44, 0xf2a7b8],
    [-0.66, 2.62, -0.7, 0xf4ce78],
    [-1.2, 2.5, -0.22, 0xd8c3f2],
    [-0.84, 2.8, -0.28, 0xfff1e2],
    [1.04, 2.42, -0.48, 0x9ad9d6],
  ];
  for (const [bx, by, bz, col] of balDefs) {
    const b = Kt(root, bx, by, bz, 0.21, 0.26, 0.21, col);
    wt(root, bx, (by + 0.9) / 2, bz, 0.005, by - 0.9, 0xe8d9c5);
    balloons.push({ mesh: b, baseY: by, baseX: bx, phase: Math.random() * TAU });
  }

  // ----- Overhead Pastel Bunting Flags & Twinkling Fairy Lights -----
  const fairyLights = [];
  const buntingY = 3.65;
  for (let i = 0; i < 11; i++) {
    const f = i / 10;
    const x = lerp(-1.85, 1.85, f);
    const sag = Math.sin(f * Math.PI) * 0.42;
    const y = buntingY - sag;
    const z = lerp(-1.4, 0.4, f);
    const flagCol = PARTY_COLORS[i % PARTY_COLORS.length];
    const flag = Q(root, x, y - 0.08, z, 0.16, 0.18, 0.015, flagCol);
    flag.rotation.z = Math.PI / 4;
    const bulbMat = Ye(i % 2 === 0 ? 0xffe4a0 : 0xffcedc);
    const bulb = Kt(root, x, y + 0.02, z, 0.028, 0.028, 0.028, bulbMat);
    fairyLights.push({ mesh: bulb, phase: i * 0.72 });
  }

  // ----- 3D Particle Engine (Confetti, Sparkles, Hearts, Notes, Breath Mist) -----
  const particles = [];
  const particleGroup = ut(root, 0, 0, 0);

  let heartTex = null;
  let noteTex = null;
  let sparkleTex = null;
  if (CanvasTexture && Mesh && PlaneGeometry) {
    heartTex = new CanvasTexture(makeCanvasCardTexture('heart', '#ff9eb6'));
    noteTex = new CanvasTexture(makeCanvasCardTexture('note', '#ffe194'));
    sparkleTex = new CanvasTexture(makeCanvasCardTexture('sparkle', '#ffe6a3'));
  }

  const spawnConfetti3D = (count) => {
    for (let i = 0; i < count; i++) {
      const col = PARTY_COLORS[i % PARTY_COLORS.length];
      const quad = Q(
        particleGroup,
        (Math.random() - 0.5) * 0.45,
        1.55,
        (Math.random() - 0.5) * 0.45,
        0.045 + Math.random() * 0.03,
        0.012,
        0.065 + Math.random() * 0.03,
        col,
      );
      const ang = Math.random() * TAU;
      const spd = 0.8 + Math.random() * 1.9;
      particles.push({
        type: 'confetti',
        mesh: quad,
        vx: Math.cos(ang) * spd,
        vy: 1.9 + Math.random() * 2.2,
        vz: Math.sin(ang) * spd,
        rx: Math.random() * 8,
        ry: Math.random() * 8,
        rz: Math.random() * 8,
        life: 0,
        maxLife: 2.8 + Math.random() * 1.4,
      });
    }
  };

  const spawnSpriteParticle = (type, x, y, z, vx, vy, vz, size, maxLife) => {
    if (!Mesh || !PlaneGeometry) return;
    const tex = type === 'heart' ? heartTex : type === 'note' ? noteTex : sparkleTex;
    if (!tex) return;
    const mat = new MeshBasicMaterial({
      map: tex,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
    });
    const m = new Mesh(new PlaneGeometry(size, size), mat);
    m.position.set(x, y, z);
    particleGroup.add(m);
    particles.push({ type, mesh: m, mat, vx, vy, vz, life: 0, maxLife, phase: Math.random() * TAU });
  };

  const spawnBreathPuff = () => {
    const puff = Kt(
      particleGroup,
      -0.08,
      1.42,
      -0.58,
      0.045,
      0.045,
      0.045,
      new MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.35,
        depthWrite: false,
      }),
    );
    particles.push({
      type: 'breath',
      mesh: puff,
      vx: 0.08 + Math.random() * 0.12,
      vy: 0.31 + (Math.random() - 0.5) * 0.08,
      vz: 0.92 + (Math.random() - 0.5) * 0.16,
      life: 0,
      maxLife: 0.95,
    });
  };

  // Default state: candles lit
  if (typeof state.lit === 'undefined') state.lit = true;
  ctrl.candlesLit = !!state.lit;
  ctrl.cakeCut = !!state.cakeCut;

  let smokeTimer = 0;
  let emitAccum = 0;

  pushTick((dt, t) => {
    if (!window.__OUR_HOUSE_BIRTHDAY__?.isOpen()) ctrl.step(dt, state);
    emitAccum += dt;

    // Sync candle flames & soft blow fade-out
    for (let i = 0; i < flames.length; i++) {
      const f = flames[i];
      const glowLvl = ctrl.candlesLit ? ctrl.candleGlows[i] : 0;
      const show = glowLvl > 0.05;
      f.flOut.visible = show;
      f.flIn.visible = show;
      f.gl.visible = show;
      if (show) {
        const blowLean =
          ctrl.activeAction === 'blow' && ctrl.actionTime > 1.05 && ctrl.actionTime < 2.35 ? 0.48 : 0;
        const flick = 1 + Math.sin(t * 16 + i * 2.1) * 0.14 + Math.cos(t * 25) * 0.07;
        f.flOut.scale.set(0.028 * glowLvl, 0.064 * flick * glowLvl, 0.028 * glowLvl);
        f.flOut.rotation.z = blowLean;
        f.flIn.scale.set(0.015 * glowLvl, 0.038 * flick * glowLvl, 0.015 * glowLvl);
        f.gl.scale.set(0.082 * flick * glowLvl, 0.104 * flick * glowLvl, 0.082 * flick * glowLvl);
      }
    }

    // Smoke curls after candles extinguished
    if (!ctrl.candlesLit) {
      smokeTimer = Math.min(4.2, smokeTimer + dt);
      for (const s of smokes) {
        s.sm.visible = smokeTimer < 3.8;
        if (s.sm.visible) {
          const p = (smokeTimer * 0.6 + s.phase) % 1;
          s.sm.position.set(s.baseX + Math.sin(t * 3.2 + s.phase * 6) * 0.045, 0.27 + p * 0.56, 0);
          const sc = 0.032 + p * 0.06;
          s.sm.scale.set(sc, sc, sc);
        }
      }
    } else {
      smokeTimer = 0;
      for (const s of smokes) s.sm.visible = false;
    }

    // Cake slice & cutout visibility + scale proportional to remaining bites
    candles.visible = !ctrl.cakeCut && ctrl.activeAction !== 'cut';
    cutoutWedge.visible = ctrl.cakeCut;
    const biteScale = Math.pow(ctrl.sliceBitesLeft / 4, 0.48);
    for (const sl of sliceGroups) {
      sl.visible = ctrl.cakeCut && ctrl.sliceBitesLeft > 0;
      if (ctrl.cakeCut) sl.scale.set(biteScale, biteScale, biteScale);
    }

    // The handle stays on the near edge for both hands. The blade extends
    // into the cake along +Z and returns to the tray after the cut.
    const k = ctrl.activeAction === 'cut' ? ctrl.actionTime : 0;
    const lift = smoothstep(0.34, 0.95, k) - smoothstep(2.45, 3, k);
    const lower = smoothstep(1.02, 2.19, k) - smoothstep(2.22, 2.53, k);
    knifeGroup.position.set(
      lerp(-0.27, 0, lift),
      0.919 + 0.57 * lift - 0.423 * lower,
      lerp(-0.61, -0.43, lift),
    );
    knifeGroup.rotation.set(0, lerp(0.12, -Math.PI / 2, lift), -0.08 * lift);

    giftLidPivot.rotation.x = -easeOutBack(ctrl.giftProgress) * 1.48;
    giftCharm.visible = ctrl.giftProgress > 0.22;
    if (giftCharm.visible) {
      giftCharm.position.y = 0.2 + ctrl.giftProgress * 0.28 + Math.sin(t * 2.9) * 0.032;
      giftCharm.rotation.y = t * 1.9;
    }

    // Gentle floating pastel balloons
    for (const b of balloons) {
      b.mesh.position.y = b.baseY + Math.sin(t * 1.45 + b.phase) * 0.09;
      b.mesh.position.x = b.baseX + Math.cos(t * 0.9 + b.phase) * 0.035;
    }

    // Twinkling fairy light bulbs (faster pulse during birthday song!)
    const twinkleRate = ctrl.activeAction === 'song' ? 6.5 : 2.1;
    for (const fl of fairyLights) {
      const sc = 0.8 + 0.32 * Math.sin(t * twinkleRate + fl.phase);
      fl.mesh.scale.set(0.028 * sc, 0.028 * sc, 0.028 * sc);
    }

    // Process queued 3D confetti bursts
    if (ctrl.confettiQueue > 0) {
      spawnConfetti3D(ctrl.confettiQueue);
      ctrl.confettiQueue = 0;
    }

    // Continuous emitters for wish sparkles, hearts, notes, and breath puffs
    if (emitAccum >= 0.14) {
      emitAccum = 0;
      if (ctrl.sparkleTimer > 0) {
        const a = Math.random() * TAU;
        spawnSpriteParticle(
          'sparkle',
          -0.38 + Math.cos(a) * 0.42,
          1.1 + Math.random() * 0.65,
          -0.78 + Math.sin(a) * 0.3,
          Math.cos(a) * 0.15,
          0.55 + Math.random() * 0.35,
          Math.sin(a) * 0.15,
          0.13 + Math.random() * 0.06,
          1.8,
        );
      }
      if (ctrl.heartTimer > 0) {
        spawnSpriteParticle(
          'heart',
          (Math.random() - 0.5) * 0.72,
          1.35 + Math.random() * 0.25,
          -0.62 + (Math.random() - 0.5) * 0.35,
          (Math.random() - 0.5) * 0.24,
          0.62 + Math.random() * 0.28,
          (Math.random() - 0.5) * 0.2,
          0.16 + Math.random() * 0.05,
          2.0,
        );
      }
      if (ctrl.noteTimer > 0) {
        spawnSpriteParticle(
          'note',
          (Math.random() - 0.5) * 1.15,
          1.55 + Math.random() * 0.3,
          -0.75 + (Math.random() - 0.5) * 0.5,
          (Math.random() - 0.5) * 0.3,
          0.72 + Math.random() * 0.24,
          (Math.random() - 0.5) * 0.2,
          0.18 + Math.random() * 0.05,
          2.1,
        );
      }
      if (ctrl.activeAction === 'blow' && ctrl.actionTime > 1.05 && ctrl.actionTime < 2.25) {
        spawnBreathPuff();
      }
    }

    // Update all live 3D particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        particleGroup.remove(p.mesh);
        // Box/sphere geometry and colour materials belong to the room cache.
        if (p.mat) {
          p.mat.dispose();
          p.mesh.geometry.dispose();
        } else if (p.type === 'breath') p.mesh.material.dispose();
        particles.splice(i, 1);
        continue;
      }
      const norm = p.life / p.maxLife;
      if (p.type === 'confetti') {
        p.vy -= 2.85 * dt;
        p.vx *= 1 - dt * 1.4;
        p.vz *= 1 - dt * 1.4;
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y += p.vy * dt;
        p.mesh.position.z += p.vz * dt;
        p.mesh.rotation.x += p.rx * dt;
        p.mesh.rotation.y += p.ry * dt;
        p.mesh.rotation.z += p.rz * dt;
        if (p.mesh.position.y < 0.02) {
          p.mesh.position.y = 0.02;
          p.vy = 0;
        }
      } else if (p.type === 'breath') {
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y += p.vy * dt;
        p.mesh.position.z += p.vz * dt;
        const sc = 0.045 + norm * 0.085;
        p.mesh.scale.set(sc, sc, sc);
      } else {
        p.mesh.position.x += (p.vx + Math.sin(t * 3 + p.phase) * 0.12) * dt;
        p.mesh.position.y += p.vy * dt;
        p.mesh.position.z += p.vz * dt;
        if (p.mat) p.mat.opacity = 1 - norm;
      }
    }
  });

  addBlock(tx, tz, 1.42, 1.42);

  addAction(
    'birthday',
    () => 'Celebrate 19th birthday',
    root,
    () => {
      window.__OUR_HOUSE_BIRTHDAY__?.open();
    },
  );

  return { root, tx, tz };
}

/**
 * DOM confetti overlay fallback/accent for extra celebratory pop across the viewport.
 */
export function spawnConfetti(count = 56) {
  let layer = document.getElementById('confetti-layer');
  if (!layer) {
    layer = document.createElement('div');
    layer.id = 'confetti-layer';
    layer.setAttribute('aria-hidden', 'true');
    document.body.appendChild(layer);
  }
  const colors = ['#f7b2c4', '#ffd87a', '#fff1e2', '#c8b4f0', '#9ad9d6', '#f28b9c'];
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.background = colors[i % colors.length];
    piece.style.width = 6 + Math.random() * 6 + 'px';
    piece.style.height = 10 + Math.random() * 8 + 'px';
    piece.style.animationDuration = 2.6 + Math.random() * 1.8 + 's';
    piece.style.animationDelay = Math.random() * 0.5 + 's';
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    layer.appendChild(piece);
    setTimeout(() => piece.remove(), 4800);
  }
}

/**
 * Floating 19th Birthday Party Bar with live phase subtitle and mini-game stats.
 */
// Keep buttons mounted while captions advance. This preserves keyboard focus
// and scroll position when running the whole sequence on a narrow screen.
export const chapters = [
  ['crown', 'Tiara', 3.2],
  ['song', 'Song', 9.7],
  ['wish', 'Wish', 3.6],
  ['blow', 'Blow', 4.7],
  ['cut', 'Cut cake', 3.7],
  ['feed', 'Feed her', 3.2],
  ['eat', 'Eat', 6.3],
  ['gift', 'Gift box', 3.8],
  ['twirl', 'Twirl', 3.9],
  ['hugkiss', 'Hug & kiss', 5.2],
  ['relight', 'Relight', 1.5],
];

export function createBirthdayBar({ onAction, onClose }) {
  const bar = document.createElement('section');
  bar.id = 'bday-bar';
  bar.hidden = true;
  bar.setAttribute('aria-label', 'Birthday celebration');
  bar.innerHTML = `
    <div class="bday-meta">
      <span class="bday-title">Happy 19th</span>
      <span class="bday-phase" role="status"></span>
      <button type="button" class="sequence">Play all</button>
      <button type="button" class="finish">Done</button>
    </div>
    <div class="chapter-track"><i></i></div>
    <div class="bday-buttons"></div>
    <span class="bday-stats"></span>`;
  document.body.appendChild(bar);
  const select = (name) => bar.querySelector('.' + name);
  const sequence = select('sequence');
  const progress = bar.querySelector('.chapter-track i');
  const stats = select('bday-stats');
  const phase = select('bday-phase');
  let active = -1;
  let auto = false;
  let crown = false;
  function refresh() {
    sequence.textContent = auto ? 'Stop auto' : 'Play all';
    sequence.setAttribute('aria-pressed', String(auto));
    buttons.forEach((b, i) => {
      b.classList.toggle('active', i === active);
      b.classList.toggle('earned', i === 0 && crown);
      b.setAttribute('aria-pressed', String(i === active));
    });
  }
  function play(index, continuous) {
    active = index;
    auto = continuous;
    progress.style.transform = 'scaleX(0)';
    onAction(chapters[index][0]);
    refresh();
  }
  const buttons = chapters.map(([id, name], index) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'cb-btn';
    b.dataset.action = id;
    b.textContent = name;
    b.onclick = () => play(index, false);
    select('bday-buttons').appendChild(b);
    return b;
  });
  const concert = document.createElement('button');
  concert.type = 'button';
  concert.className = 'cb-btn concert-chapter';
  concert.dataset.action = 'concert';
  concert.textContent = 'BTS concert';
  concert.onclick = () => onAction('concert');
  select('bday-buttons').insertAdjacentElement('afterend', concert);
  select('finish').onclick = onClose;
  sequence.onclick = () => {
    if (auto) {
      auto = false;
      refresh();
    } else play(0, true);
  };
  return {
    show() {
      bar.hidden = false;
      progress.style.transform = 'scaleX(0)';
      refresh();
    },
    hide() {
      bar.hidden = true;
      active = -1;
      auto = false;
    },
    isOpen: () => !bar.hidden,
    setPhase(text) {
      phase.textContent = text;
    },
    setStats(next) {
      stats.textContent = [
        next.bites + ' ' + (next.bites === 1 ? 'bite' : 'bites'),
        next.wishes + ' ' + (next.wishes === 1 ? 'wish' : 'wishes'),
        next.hearts + ' ' + (next.hearts === 1 ? 'heart' : 'hearts'),
      ].join('   ·   ');
      crown = next.crownOn;
    },
    advance(time) {
      if (active < 0 || bar.hidden) return;
      const fraction = Math.min(1, time / chapters[active][2]);
      progress.style.transform = 'scaleX(' + fraction + ')';
      if (fraction < 1 || !auto) return;
      if (active < chapters.length - 2) play(active + 1, true);
      else {
        auto = false;
        phase.textContent = 'Happy birthday, my love ♡';
        refresh();
      }
    },
  };
}

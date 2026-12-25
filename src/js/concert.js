import { reach } from './choreography.js';

const videos = [
  { title: 'Hooligan · Singapore live performance', src: './video/bts-live-performance.mp4' },
  { title: 'BTS · Official music video', src: './video/bts-concert.mp4' },
];

function cloneActor(actor, scene) {
  const sourceNodes = [];
  const root = actor.root.clone(true);
  const clonedNodes = [];
  actor.root.traverse((node) => sourceNodes.push(node));
  root.traverse((node) => clonedNodes.push(node));
  if (sourceNodes.length !== clonedNodes.length) {
    throw new Error('Could not clone the concert avatars.');
  }
  const nodes = new Map(sourceNodes.map((node, index) => [node, clonedNodes[index]]));
  const rig = {
    root,
    hips: nodes.get(actor.rig.hips),
    chest: nodes.get(actor.rig.chest),
    head: nodes.get(actor.rig.head),
    eyes: actor.rig.eyes.map((eye) => nodes.get(eye)),
    limbs: actor.rig.limbs.map((limb) => ({
      ...limb,
      hip: nodes.get(limb.hip),
      knee: nodes.get(limb.knee),
      foot: nodes.get(limb.foot),
      arm: nodes.get(limb.arm),
      elbow: nodes.get(limb.elbow),
    })),
  };
  scene.add(root);
  return { root, rig };
}

function buildVenue(scene, tools, videoCanvas) {
  const { ut, Q, Kt, Ye, Mesh, PlaneGeometry, MeshBasicMaterial, CanvasTexture } = tools;

  scene.background = new tools.Color(0x090612);
  scene.add(new tools.HemisphereLight(0xdcc8ff, 0x100d1d, 2.1));
  const keyLight = new tools.DirectionalLight(0xffe7c2, 2.2);
  keyLight.position.set(-5, 11, 9);
  scene.add(keyLight);

  Q(scene, 0, -0.32, -1, 38, 0.6, 48, 0x171321);
  Q(scene, 0, 0.015, 3, 34, 0.025, 0.08, 0x744e9a);
  for (let i = 0; i < 12; i++) {
    const x = -14 + i * 2.55;
    Q(scene, x, 0.03, -5, 0.025, 0.03, 24, i % 2 ? 0x36254c : 0x4a335f);
  }

  // Raised performance stage, truss, and a large canvas-textured video wall.
  Q(scene, 0, 0.47, -12, 22, 0.9, 5.2, 0x30203e);
  Q(scene, 0, 0.96, -9.3, 18, 0.12, 0.16, 0xd1a4ff);
  Q(scene, 0, 12.3, -14.5, 21, 0.3, 0.35, 0x57456c);
  for (const x of [-10, 10]) {
    Q(scene, x, 6.5, -14.45, 0.34, 11.8, 0.34, 0x55436b);
    Q(scene, x * 0.86, 12.3, -13.8, 0.08, 0.7, 1.25, 0xd7b6ff);
  }

  const frame = new Mesh(
    new PlaneGeometry(18.5, 10.2),
    new MeshBasicMaterial({ color: 0x210f31 }),
  );
  frame.position.set(0, 7.25, -14.26);
  scene.add(frame);
  const videoTexture = new CanvasTexture(videoCanvas);
  videoTexture.colorSpace = tools.SRGBColorSpace || videoTexture.colorSpace;
  const screen = new Mesh(
    new PlaneGeometry(17.7, 9.4),
    new MeshBasicMaterial({ map: videoTexture, toneMapped: false }),
  );
  screen.position.set(0, 7.25, -14.12);
  scene.add(screen);

  for (let i = 0; i < 12; i++) {
    const x = -9.2 + i * 1.67;
    const lamp = Kt(scene, x, 12.04, -13.8, 0.2, 0.16, 0.2, i % 3 ? 0xb777ff : 0xffd78a);
    lamp.material = Ye(i % 3 ? 0xd09aff : 0xffdf9b);
  }

  // Model a packed audience with shared primitive geometry and materials.
  const crowd = [];
  const crowdColors = [0x322340, 0x272038, 0x3d2b4c, 0x292844, 0x48314b, 0x242031];
  for (let row = 0; row < 7; row++) {
    const z = 8 - row * 2.65;
    const count = row < 2 ? 11 : 13;
    for (let col = 0; col < count; col++) {
      const x = (col - (count - 1) / 2) * (row < 2 ? 1.25 : 1.62);
      if (row < 2 && Math.abs(x) < 1.6) continue;
      const person = ut(scene, x, 0, z + (Math.random() - 0.5) * 0.24);
      const height = 1.45 + Math.random() * 0.35;
      const color = crowdColors[(row * 3 + col) % crowdColors.length];
      Q(person, 0, height * 0.57, 0, 0.47, height * 0.68, 0.34, color);
      Kt(person, 0, height + 0.2, 0, 0.2, 0.23, 0.2, color);
      for (const side of [-1, 1]) {
        Q(person, side * 0.28, height * 0.78, 0, 0.13, 0.56, 0.14, color).rotation.z =
          side * (0.24 + Math.random() * 0.22);
      }
      const raisedArm = Q(person, col % 2 ? 0.34 : -0.34, height * 0.92, 0, 0.11, 0.62, 0.12, color);
      raisedArm.rotation.z = (col % 2 ? -1 : 1) * (0.48 + Math.random() * 0.36);
      crowd.push({ person, raisedArm, phase: Math.random() * Math.PI * 2 });
    }
  }

  // BTS light sticks scattered through the standing crowd.
  for (let i = 0; i < 42; i++) {
    const x = (Math.random() - 0.5) * 25;
    const z = 7 - Math.random() * 15;
    const light = Kt(scene, x, 2.05 + Math.random() * 0.65, z, 0.12, 0.28, 0.12, 0xc994ff);
    light.material = Ye(0xd6adff);
    crowd.push({ person: light, phase: Math.random() * Math.PI * 2, light: true });
  }

  return {
    videoTexture,
    tick(time) {
      for (const item of crowd) {
        const wave = Math.sin(time * (item.light ? 2.8 : 1.8) + item.phase);
        if (item.light) {
          item.person.position.y = 2.25 + wave * 0.35;
          item.person.material.opacity = 0.7 + (wave + 1) * 0.15;
        } else {
          item.person.rotation.y = wave * 0.07;
          item.raisedArm.rotation.z = (item.raisedArm.rotation.z < 0 ? -1 : 1) * (0.58 + wave * 0.24);
        }
      }
    },
  };
}

function drawScreenSlate(ctx, title) {
  const gradient = ctx.createLinearGradient(0, 0, 960, 540);
  gradient.addColorStop(0, '#160f25');
  gradient.addColorStop(0.52, '#593378');
  gradient.addColorStop(1, '#160f25');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 960, 540);
  ctx.fillStyle = '#f3d9a0';
  ctx.textAlign = 'center';
  ctx.font = '600 22px sans-serif';
  ctx.fillText('TONIGHT, TOGETHER', 480, 218);
  ctx.fillStyle = '#fff6ff';
  ctx.font = 'italic 600 64px Georgia, serif';
  ctx.fillText('BTS', 480, 300);
  ctx.fillStyle = '#e5c6ff';
  ctx.font = '500 20px sans-serif';
  ctx.fillText(title, 480, 354);
}

export function openBtsConcert({ actors, ...tools }) {
  const dialog = document.createElement('dialog');
  dialog.className = 'bts-concert';
  dialog.setAttribute('aria-labelledby', 'bts-concert-title');
  dialog.innerHTML = `
    <canvas class="concert-world" aria-label="Three-dimensional BTS concert arena"></canvas>
    <video class="concert-source" playsinline preload="metadata" aria-hidden="true" tabindex="-1"></video>
    <div class="concert-hud">
      <button class="concert-close" type="button" aria-label="Close concert">×</button>
      <header class="concert-header">
        <span>TONIGHT, UNDER THE PURPLE LIGHTS</span>
        <h2 id="bts-concert-title">Our BTS concert</h2>
        <p>There's a sea of people, so I lift you up where you can see.</p>
      </header>
      <div class="concert-zoom" role="group" aria-label="Adjust concert view">
        <button class="concert-zoom-in" type="button" aria-label="Zoom in" title="Zoom in">+</button>
        <button class="concert-zoom-out" type="button" aria-label="Zoom out" title="Zoom out">−</button>
      </div>
      <div class="concert-controls">
        <div class="concert-tracks" aria-label="Choose a concert video"></div>
        <button class="concert-play" type="button">Start the concert with sound ♡</button>
        <p class="concert-status" role="status" aria-live="polite">A little higher, so you can see every moment.</p>
      </div>
    </div>`;

  const canvas = dialog.querySelector('.concert-world');
  const video = dialog.querySelector('.concert-source');
  const playButton = dialog.querySelector('.concert-play');
  const status = dialog.querySelector('.concert-status');
  const trackButtons = dialog.querySelector('.concert-tracks');
  const videoCanvas = document.createElement('canvas');
  videoCanvas.width = 960;
  videoCanvas.height = 540;
  const videoContext = videoCanvas.getContext('2d');
  let selected = 0;
  let playing = false;
  let frame = 0;
  let renderer;
  let scene;
  let camera;
  let venue;
  let pair = [];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const removeDialog = () => dialog.close();

  drawScreenSlate(videoContext, videos[selected].title);

  videos.forEach((track, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'concert-track';
    button.textContent = track.title;
    button.setAttribute('aria-pressed', String(index === selected));
    button.addEventListener('click', () => {
      const resume = playing;
      video.pause();
      playing = false;
      selected = index;
      for (const [buttonIndex, item] of [...trackButtons.children].entries()) {
        item.setAttribute('aria-pressed', String(buttonIndex === selected));
      }
      video.src = videos[selected].src;
      video.load();
      drawScreenSlate(videoContext, videos[selected].title);
      if (venue) venue.videoTexture.needsUpdate = true;
      status.textContent = videos[selected].title;
      playButton.textContent = 'Start the concert with sound ♡';
      dialog.classList.remove('is-playing');
      if (resume) startVideo();
    });
    trackButtons.append(button);
  });

  function startVideo() {
    video.play().then(() => {
      playing = true;
      dialog.classList.add('is-playing');
      playButton.textContent = 'Pause concert';
      status.textContent = 'The music is playing. You have the best view in the house.';
    }).catch((error) => {
      playing = false;
      dialog.classList.remove('is-playing');
      playButton.textContent = 'Try playing the concert again';
      status.textContent = 'The concert video could not be played: ' + error.message;
    });
  }

  playButton.addEventListener('click', () => {
    if (playing) {
      video.pause();
      return;
    }
    startVideo();
  });
  video.addEventListener('pause', () => {
    playing = false;
    dialog.classList.remove('is-playing');
    if (!video.ended) playButton.textContent = 'Resume the concert ♡';
  });
  video.addEventListener('play', () => {
    playing = true;
    dialog.classList.add('is-playing');
    playButton.textContent = 'Pause concert';
  });
  video.addEventListener('ended', () => {
    playing = false;
    status.textContent = 'That was one for the memory book. Choose the other video or replay this one.';
    playButton.textContent = 'Replay the concert ♡';
  });
  video.addEventListener('error', () => {
    status.textContent = 'Could not load ' + videos[selected].title + '. Check that the video file is available.';
  });
  video.src = videos[selected].src;
  dialog.querySelector('.concert-close').addEventListener('click', removeDialog);
  document.body.append(dialog);
  dialog.showModal();

  try {
    scene = new tools.Scene();
    camera = new tools.Camera(40, 1, 0.1, 90);
    const adjustZoom = (amount) => {
      camera.fov = Math.max(30, Math.min(64, camera.fov + amount));
      camera.updateProjectionMatrix();
    };
    dialog.querySelector('.concert-zoom-in').addEventListener('click', () => adjustZoom(-4));
    dialog.querySelector('.concert-zoom-out').addEventListener('click', () => adjustZoom(4));
    renderer = tools.Renderer(canvas);
    renderer.setPixelRatio(Math.min(1.5, window.devicePixelRatio || 1));
    venue = buildVenue(scene, tools, videoCanvas);
    pair = actors.map((actor) => cloneActor(actor, scene));

    const her = pair[0];
    const him = pair[1];
    him.root.scale.multiplyScalar(1.55);
    her.root.scale.multiplyScalar(1.55);
    him.root.position.set(-0.72, 0, 9.2);
    him.root.rotation.y = Math.PI;
    her.root.position.set(-0.72, 1.1, 9.8);
    her.root.rotation.y = Math.PI;
    for (const limb of her.rig.limbs) {
      limb.hip.rotation.x = -1.0;
      limb.knee.rotation.x = 1.25;
      limb.foot.rotation.x = -0.2;
    }
    scene.updateMatrixWorld(true);
    camera.position.set(0, 7.3, 23);
    camera.lookAt(0, 3.0, -7);

    const resize = () => {
      const width = Math.max(1, canvas.clientWidth);
      const height = Math.max(1, canvas.clientHeight);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener('resize', resize);

    const render = (now) => {
      frame = requestAnimationFrame(render);
      const time = reducedMotion ? 0 : now / 1000;
      if (video.readyState >= 2 && !video.paused && video.videoWidth) {
        videoContext.drawImage(video, 0, 0, videoCanvas.width, videoCanvas.height);
        venue.videoTexture.needsUpdate = true;
      }
      venue.tick(time);
      him.rig.chest.rotation.x = Math.sin(time * 2) * 0.035;
      him.rig.head.rotation.y = Math.sin(time * 0.8) * 0.05;
      her.rig.chest.rotation.z = Math.sin(time * 2.4) * 0.045;
      her.rig.head.rotation.y = Math.sin(time * 1.1) * 0.18;
      her.root.position.y = 1.1 + Math.sin(time * 2) * 0.035;
      scene.updateMatrixWorld(true);
      reach(
        him.rig,
        -1,
        him.root.position.clone().set(-1.02, 2.15, 8.9),
        0.94,
        'wide',
      );
      reach(
        him.rig,
        1,
        him.root.position.clone().set(-0.42, 2.15, 8.9),
        0.94,
        'wide',
      );
      reach(
        her.rig,
        -1,
        her.root.position.clone().set(-1.04, 4.25, 9.45),
        0.82,
        'wide',
      );
      reach(
        her.rig,
        1,
        her.root.position.clone().set(-0.37, 4.4 + Math.sin(time * 2.6) * 0.12, 9.45),
        0.82,
        'wide',
      );
      renderer.render(scene, camera);
    };
    frame = requestAnimationFrame(render);
    dialog.addEventListener('close', () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      renderer.dispose();
      video.pause();
      video.removeAttribute('src');
      video.load();
      dialog.remove();
    }, { once: true });
  } catch (error) {
    console.error('Could not create the 3D BTS concert scene.', error);
    status.textContent = 'The 3D concert scene could not be started. Please reload and try again.';
    dialog.addEventListener('close', () => {
      if (frame) cancelAnimationFrame(frame);
      renderer?.dispose();
      video.pause();
      video.removeAttribute('src');
      video.load();
      dialog.remove();
    }, { once: true });
  }

}

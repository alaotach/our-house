import { relayChannel } from './relayClient.js';
// The link contains a one-session WebRTC offer. No game state or photos are uploaded.
export async function pack(description) {
  const stream = new Blob([description.sdp]).stream().pipeThrough(new CompressionStream('gzip'));
  const bytes = new Uint8Array(await new Response(stream).arrayBuffer());
  return btoa(String.fromCharCode(...bytes))
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replaceAll('=', '');
}
export async function unpack(text, type) {
  const key = text.trim().split('#pair=').at(-1);
  if (!/^[a-zA-Z0-9_-]{20,20000}$/.test(key)) throw Error('Paste the entire pairing code.');
  const bytes = Uint8Array.from(atob(key.replaceAll('-', '+').replaceAll('_', '/')), (c) =>
    c.charCodeAt(0),
  );
  const reader = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')).getReader();
  let sdp = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    if (sdp.length + value.length > 65536) {
      reader.cancel();
      throw Error('Invalid code');
    }
    sdp += new TextDecoder().decode(value);
  }
  if (!sdp.startsWith('v=0') || !sdp.includes('m=application') || /m=(audio|video)/.test(sdp))
    throw Error('Invalid invitation');
  return { type, sdp };
}
export function validPosition(v) {
  return (
    v &&
    typeof v.room === 'string' &&
    v.room.length < 32 &&
    ['x', 'z', 'yaw', 'speed'].every((k) => Number.isFinite(v[k]) && Math.abs(v[k]) < 1000) &&
    (v.room === 'garden' ? Math.hypot(v.x, v.z) <= 113 : Math.abs(v.x) < 35 && Math.abs(v.z) < 30)
  );
}
export function together({ change, message, notify }) {
  let peer,
    channel,
    connected = false,
    guest = false,
    lastSent = 0,
    lastMove = '',
    position = null,
    code = '',
    status = '',
    timer;
  const invite = location.hash.startsWith('#pair=') ? location.hash.slice(6) : '';
  const panel = document.createElement('dialog');
  panel.id = 'pairing';
  panel.innerHTML =
    '<button class="close" aria-label="Close">×</button><h2>Play together</h2><section></section>';
  document.body.append(panel);
  panel.querySelector('button').onclick = () => panel.close();
  const area = panel.querySelector('section');
  let joining = !!invite,
    relay = false;
  fetch('/house-peer/available')
    .then((r) => (r.ok ? r.json() : null))
    .then((v) => {
      relay = v?.relay === true;
      if (relay && panel.open && !peer && !area.querySelector('textarea')?.value) draw();
    })
    .catch(() => {});
  function end(note = 'Single player') {
    const was = connected;
    connected = false;
    lastMove = '';
    lastSent = 0;
    clearTimeout(timer);
    const old = peer;
    peer = channel = position = null;
    old?.close();
    code = '';
    status = note;
    if (was) change(false, guest);
    guest = false;
    draw();
  }
  function listen(dc) {
    channel = dc;
    dc.onopen = () => {
      if (channel !== dc) return;
      clearTimeout(timer);
      connected = true;
      change(true, guest);
      status = 'Together';
      draw();
      panel.close();
      notify('Connected ♡');
    };
    dc.onmessage = (e) => {
      if (channel !== dc || typeof e.data !== 'string' || e.data.length > 1000) return;
      try {
        const v = JSON.parse(e.data);
        if (v.type === 'move' && validPosition(v)) position = v;
        else if (v.type === 'action' && typeof v.name === 'string') message(v);
      } catch {}
    };
    dc.onclose = () => {
      if (channel === dc) end('Disconnected · back to single player');
    };
  }
  function send(v) {
    if (channel?.readyState === 'open' && channel.bufferedAmount < 32768) channel.send(JSON.stringify(v));
  }
  async function start(asGuest, input) {
    end('Preparing connection…');
    guest = asGuest;
    const room = input?.trim().split('#pair=').at(-1);
    if ((!guest && relay) || room?.startsWith('room/')) {
      const dc = await relayChannel(room);
      peer = dc;
      listen(dc);
      code = dc.link || '';
      status = guest ? 'Joining…' : 'Send this private link. Keep this tab open while he joins.';
      draw();
      return;
    }
    const pc = new RTCPeerConnection({
      iceServers: [{ urls: 'stun:stun.l.google.com:19302' }, ...(window.OUR_HOUSE_ICE || [])],
    });
    peer = pc;
    draw();
    pc.onconnectionstatechange = () => {
      if (peer === pc && ['failed', 'closed'].includes(pc.connectionState))
        end('Could not connect. Try another network or configure TURN.');
    };
    if (guest) {
      pc.ondatachannel = (e) => {
        if (peer === pc) listen(e.channel);
      };
      await pc.setRemoteDescription(await unpack(input, 'offer'));
    } else listen(pc.createDataChannel('house'));
    await pc.setLocalDescription(guest ? await pc.createAnswer() : await pc.createOffer());
    if (pc.iceGatheringState !== 'complete')
      await new Promise((done) => {
        const timeout = setTimeout(done, 4500);
        pc.onicegatheringstatechange = () => {
          if (pc.iceGatheringState === 'complete') {
            clearTimeout(timeout);
            done();
          }
        };
      });
    if (pc !== peer || connected) return;
    if (!pc.localDescription.sdp.includes('a=candidate:'))
      return end('No direct connection available. Try another network or the hosted relay.');
    const packed = await pack(pc.localDescription);
    if (pc !== peer || connected) return;
    code = guest ? packed : location.href.split('#')[0] + '#pair=' + packed;
    status = guest
      ? 'Send this reply code to her. Keep this tab open.'
      : 'Send this link privately. Paste his reply below.';
    draw();
  }
  function draw() {
    area.replaceChildren();
    function add(tag, label) {
      const el = document.createElement(tag);
      el.textContent = label;
      area.append(el);
      return el;
    }
    function button(label, fn) {
      const b = add('button', label);
      b.onclick = async () => {
        b.disabled = true;
        try {
          await fn();
        } catch (err) {
          end('Could not pair. Check the code and try again.');
        } finally {
          b.disabled = false;
        }
      };
    }
    add('p', status || 'Invite your partner to play on a second phone.');
    if (connected) {
      add('p', guest ? 'You are Aryan' : 'You are My Love');
      button('Return to solo', () => {
        end();
        panel.close();
      });
      return;
    }
    if (!peer) {
      add(
        'p',
        relay
          ? 'Only share the link with your partner. The server relays movement and actions.'
          : 'Share only with your partner. A direct connection can reveal network addresses to each other.',
      );
      button('Invite as My Love', () => start(false));
      const text = add('textarea', '');
      text.placeholder = 'Paste her invitation link';
      text.value = joining ? invite : '';
      button('Join as Aryan', () => start(true, text.value));
      return;
    }
    if (code) {
      const out = add('textarea', '');
      out.value = code;
      out.readOnly = true;
      out.onclick = () => out.select();
      button(guest ? 'Copy reply' : 'Copy invite link', async () => {
        try {
          await navigator.clipboard.writeText(code);
          notify('Copied');
        } catch {
          out.select();
          document.execCommand('copy');
        }
      });
      if (navigator.share) button('Share', () => navigator.share({ text: code }).catch(() => {}));
      if (!guest && !peer.link) {
        const input = add('textarea', '');
        input.placeholder = 'Paste his reply code';
        button('Connect', async () => {
          await peer.setRemoteDescription(await unpack(input.value, 'answer'));
          if (!connected) {
            status = 'Connecting…';
            code = '';
            draw();
            timer = setTimeout(() => end('Connection timed out. Try a different network.'), 30000);
          }
        });
      }
    }
    button('Cancel pairing', () => end());
  }
  function open() {
    draw();
    panel.showModal();
  }
  if (invite) {
    history.replaceState(null, '', location.href.split('#')[0]);
    window.addEventListener('house-ready', open, { once: true });
  }
  return {
    open,
    get online() {
      return connected;
    },
    get guest() {
      return connected && guest;
    },
    get remote() {
      return position;
    },
    action: (name, data = {}) => send({ type: 'action', name, ...data }),
    update(room, root, speed) {
      const now = performance.now();
      if (!connected || now - lastSent < 65) return;
      const { x, z } = root.position;
      const yaw = root.rotation.y;
      const key = [room, x, z, speed, yaw].join('/');
      if (key === lastMove && now - lastSent < 1500) return;
      lastMove = key;
      lastSent = now;
      send({ type: 'move', room, x, z, speed, yaw });
    },
  };
}

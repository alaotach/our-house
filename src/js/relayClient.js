// EventSource receives the other player's updates. Coalesce unsent positions
// on slower mobile links, preserving the order of discrete actions.
export async function relayChannel(invitation) {
  const post = (path, body = '{}') =>
    fetch('/house-peer/' + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body });
  let address, link;
  if (invitation) {
    if (!/^room\/[a-f0-9]{48}\/[a-f0-9]{48}$/.test(invitation)) throw Error('Invalid link');
    address = invitation.slice(5);
  } else {
    const r = await post('create');
    if (!r.ok) throw Error('Could not create room');
    const { id, keys } = await r.json();
    address = id + '/' + keys[0];
    link = location.href.split('#')[0] + '#pair=room/' + id + '/' + keys[1];
  }
  const stream = new EventSource('/house-peer/listen/' + address);
  let sending = false,
    queue = [],
    timer;
  const dc = {
    link,
    readyState: 'connecting',
    bufferedAmount: 0,
    close() {
      if (dc.readyState === 'closed') return;
      dc.readyState = 'closed';
      stream.close();
      clearInterval(timer);
      dc.onclose?.();
    },
    async send(data) {
      if (dc.readyState !== 'open') return;
      if (data.startsWith('{"type":"move"') && queue.at(-1)?.startsWith('{"type":"move"')) queue.pop();
      if (queue.length < 40) queue.push(data);
      if (sending) return;
      sending = true;
      try {
        while (queue.length && dc.readyState === 'open') {
          if (!(await post('send/' + address, queue.shift())).ok) throw Error('Disconnected');
        }
      } catch {
        dc.close();
      } finally {
        sending = false;
      }
    },
  };
  stream.onmessage = (e) => {
    const v = JSON.parse(e.data);
    if (v.system === 'joined') {
      dc.readyState = 'open';
      dc.onopen?.();
      timer = setInterval(() => dc.send('{"type":"ping"}'), 20000);
    } else if (v.system === 'left') dc.close();
    else if (!v.system) dc.onmessage?.(e);
  };
  stream.onerror = () => dc.close();
  return dc;
}

/** Track one camera finger, independently of the movement stick. */
export function bindLook(canvas, { canLook, turn, tap, zoom }) {
  let pointer, second;
  canvas.draggable = false;
  canvas.addEventListener('dragstart', (event) => event.preventDefault());
  canvas.addEventListener('pointerdown', (event) => {
    if (pointer && !second && event.pointerType === 'touch' && pointer.touch && canLook()) {
      event.preventDefault();
      second = { id: event.pointerId, x: event.clientX, y: event.clientY };
      pointer.moved = true;
      try {
        canvas.setPointerCapture(second.id);
      } catch {}
      return;
    }
    if (pointer || !canLook() || event.button !== 0) return;
    event.preventDefault();
    pointer = {
      id: event.pointerId,
      touch: event.pointerType === 'touch',
      x: event.clientX,
      y: event.clientY,
      startX: event.clientX,
      startY: event.clientY,
      moved: false,
      threshold: event.pointerType === 'touch' ? 7 : 3,
    };
    try {
      canvas.setPointerCapture(pointer.id);
    } catch {
      /* window fallback below */
    }
  });
  function move(event) {
    if (second && (event.pointerId === second.id || event.pointerId === pointer.id)) {
      const span = () => Math.hypot(pointer.x - second.x, pointer.y - second.y);
      const before = span();
      const finger = event.pointerId === second.id ? second : pointer;
      finger.x = event.clientX;
      finger.y = event.clientY;
      if (canLook()) zoom((before - span()) * 5);
      return;
    }
    if (!pointer || pointer.id !== event.pointerId) return;
    const { clientX: x, clientY: y } = event;
    if (!pointer.moved && Math.hypot(x - pointer.startX, y - pointer.startY) < pointer.threshold) return;
    if (event.cancelable) event.preventDefault();
    pointer.moved = true;
    if (canLook()) turn(x - pointer.x, y - pointer.y);
    pointer.x = x;
    pointer.y = y;
  }
  function release(event) {
    if (second && event.pointerId === second.id) {
      second = null;
      return;
    }
    if (second && event.pointerId === pointer.id) {
      Object.assign(pointer, second);
      second = null;
      return;
    }
    if (!pointer || pointer.id !== event.pointerId) return;
    const isTap =
      event.type === 'pointerup' &&
      !pointer.moved &&
      canLook() &&
      Math.hypot(event.clientX - pointer.startX, event.clientY - pointer.startY) < pointer.threshold;
    pointer = null;
    if (isTap) tap(event);
  }
  window.addEventListener('pointermove', move, { passive: false });
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);
  canvas.addEventListener('lostpointercapture', release);
  window.addEventListener('blur', () => {
    pointer = second = null;
  });
  canvas.addEventListener(
    'wheel',
    (event) => {
      if (!canLook() || event.ctrlKey) return;
      event.preventDefault();
      zoom(event.deltaY * (event.deltaMode === 1 ? 16 : 1));
    },
    { passive: false },
  );
}

/** Track one camera finger, independently of the movement stick. */
export function bindLook(canvas, { canLook, turn, tap, zoom }) {
  let pointer;
  canvas.draggable = false;
  canvas.addEventListener('dragstart', (event) => event.preventDefault());
  canvas.addEventListener('pointerdown', (event) => {
    if (pointer || !canLook() || event.button !== 0) return;
    event.preventDefault();
    pointer = {
      id: event.pointerId,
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
    pointer = null;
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

import { useEffect } from 'react';

// Drag any .pinned-item around the board. Uses the CSS `translate` property
// so each card keeps its own tilt. A card with data-drag-clue="id" triggers
// that clue when it is dragged far enough.
export function useDraggable(ref, onClueDrag, onProgress) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;
    let d = null;

    const down = (e) => {
      if (e.button !== 0) return;
      const el = e.target.closest('.pinned-item');
      if (!el || e.target.closest('button, a, input')) return;
      const m = (el.style.translate || '').match(/(-?[\d.]+)px (-?[\d.]+)px/);
      d = { el, x: e.clientX, y: e.clientY, ox: m ? +m[1] : 0, oy: m ? +m[2] : 0, moved: false };
    };
    const move = (e) => {
      if (!d) return;
      const dx = e.clientX - d.x;
      const dy = e.clientY - d.y;
      if (!d.moved && Math.hypot(dx, dy) < 6) return;
      if (!d.moved) { d.moved = true; d.el.classList.add('dragging'); }
      d.el.style.translate = `${d.ox + dx}px ${d.oy + dy}px`;
    };
    const up = (e) => {
      if (!d) return;
      const { el, moved, x, y } = d;
      d = null;
      if (!moved) return;
      el.classList.remove('dragging');
      // swallow the click that follows a drag so the card doesn't open
      const swallow = (ev) => { ev.stopPropagation(); ev.preventDefault(); };
      window.addEventListener('click', swallow, true);
      setTimeout(() => window.removeEventListener('click', swallow, true), 60);
      if (el.dataset.dragClue && Math.hypot(e.clientX - x, e.clientY - y) >= 60) {
        onClueDrag(el.dataset.dragClue);
      }
      if (onProgress) {
        const items = [...root.querySelectorAll('.pinned-item')];
        const n = items.filter((i) => i.style.translate && i.style.translate !== 'none' && i.style.translate !== '0px 0px').length;
        onProgress(items.length ? n / items.length : 0);
      }
    };

    root.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    return () => {
      root.removeEventListener('pointerdown', down);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
  }, [ref, onClueDrag, onProgress]);
}

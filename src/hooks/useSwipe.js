import { useRef } from "react";

export function useSwipe(onNext, onPrev, threshold = 50) {
  const start = useRef(null);

  return {
    onTouchStart: (event) => {
      const { clientX, clientY } = event.touches[0];
      start.current = { x: clientX, y: clientY };
    },
    onTouchEnd: (event) => {
      if (!start.current) return;
      const { clientX, clientY } = event.changedTouches[0];
      const dx = start.current.x - clientX;
      const dy = start.current.y - clientY;
      start.current = null;
      if (Math.abs(dx) < threshold || Math.abs(dx) < Math.abs(dy)) return;
      if (dx > 0) onNext();
      else onPrev();
    },
  };
}

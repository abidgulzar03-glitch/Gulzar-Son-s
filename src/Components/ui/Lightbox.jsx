import { useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useScrollLock } from "../../hooks/useScrollLock";
import { useSwipe } from "../../hooks/useSwipe";
import "./Lightbox.css";

export default function Lightbox({ items, index, onChange }) {
  const open = index !== null && Boolean(items[index]);
  const closeRef = useRef(null);
  const dialogRef = useRef(null);
  const total = items.length;

  const close = useCallback(() => onChange(null), [onChange]);
  const next = useCallback(() => onChange((i) => (i + 1) % total), [onChange, total]);
  const prev = useCallback(() => onChange((i) => (i - 1 + total) % total), [onChange, total]);
  const swipe = useSwipe(next, prev);

  useScrollLock(open);

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement;
    closeRef.current?.focus();
    return () => opener?.focus?.({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (event) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") prev();
      if (event.key === "ArrowRight") next();
      if (event.key === "Tab") {
        const buttons = [...dialogRef.current.querySelectorAll("button")];
        const position = buttons.indexOf(document.activeElement);
        const step = event.shiftKey ? -1 : 1;
        event.preventDefault();
        buttons[(position + step + buttons.length) % buttons.length].focus();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, close, next, prev]);

  if (!open) return null;

  const stop = (action) => (event) => {
    event.stopPropagation();
    action();
  };

  return createPortal(
    <div ref={dialogRef} className="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer" onClick={close} {...swipe}>
      <button ref={closeRef} type="button" className="lightbox__button lightbox__close" onClick={stop(close)} aria-label="Close">
        <X />
      </button>
      <button type="button" className="lightbox__button lightbox__prev" onClick={stop(prev)} aria-label="Previous image">
        <ChevronLeft />
      </button>
      <img className="lightbox__image" src={items[index].src} alt={items[index].alt} onClick={(event) => event.stopPropagation()} />
      <button type="button" className="lightbox__button lightbox__next" onClick={stop(next)} aria-label="Next image">
        <ChevronRight />
      </button>
      <p className="lightbox__counter" aria-live="polite">
        {index + 1} / {total}
      </p>
    </div>,
    document.body,
  );
}

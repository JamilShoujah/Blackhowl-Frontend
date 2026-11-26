'use client';

import { X } from 'lucide-react';
import { type KeyboardEvent, type ReactNode, type TouchEvent, useEffect, useRef } from 'react';

type OverlayProps = {
  open: boolean;
  onClose: () => void;
  label: string;
  children: ReactNode;
  /** Left/right arrow keys and sideways swipes call this with -1 or 1, when the content is a series. */
  onStep?: (direction: number) => void;
};

// A full-screen layer built on the native <dialog>: the browser handles the focus trap,
// Escape to close, and returning focus to whatever opened it. This adds the scroll lock,
// click-outside, and optional arrow-key and swipe stepping.
const Overlay = ({ open, onClose, label, children, onStep }: OverlayProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Hold the page still for exactly as long as the overlay is open.
  useEffect(() => {
    if (!open) {
      return;
    }

    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (!onStep) {
      return;
    }

    if (event.key === 'ArrowRight') {
      onStep(1);
    } else if (event.key === 'ArrowLeft') {
      onStep(-1);
    }
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDialogElement>) => {
    const start = touchStart.current;
    touchStart.current = null;

    if (!start || !onStep) {
      return;
    }

    const dx = event.changedTouches[0].clientX - start.x;
    const dy = event.changedTouches[0].clientY - start.y;

    // A deliberate sideways swipe, not a scroll.
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      onStep(dx < 0 ? 1 : -1);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label={label}
      className="overlay"
      onClose={onClose}
      onKeyDown={handleKeyDown}
      onClick={(event) => event.target === event.currentTarget && dialogRef.current?.close()}
      onTouchStart={(event) => (touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY })}
      onTouchEnd={handleTouchEnd}
    >
      <button type="button" aria-label="Close" onClick={() => dialogRef.current?.close()} className="icon-button overlay-close">
        <X className="h-6 w-6" />
      </button>
      {open && children}
    </dialog>
  );
};

export default Overlay;

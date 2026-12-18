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
// click-outside, a fade out before it closes, and optional arrow-key and swipe stepping.
// Its fade is in app/motion/projects.css. What is inside animates itself (.swap-in).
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

  // New content (the next project) starts at the top, however far the last one was scrolled.
  // So does every opening: a closed dialog cannot be scrolled, and Chrome and Safari bring back
  // the place it was left at when it is shown again. This runs after showModal() above.
  useEffect(() => {
    dialogRef.current?.scrollTo(0, 0);
  }, [label, open]);

  // Every way out goes through here: fade first, then the real close. onClose reaches the caller
  // only after the fade, so the content is still there while it fades.
  const close = () => {
    const dialog = dialogRef.current;

    if (!dialog?.open || dialog.hasAttribute('data-closing')) {
      return;
    }

    // If it is closed while still fading in, hold the opacity it has reached so the fade out
    // carries on from there. Chrome will not start a fade on a property that an animation was
    // driving a moment ago, so without these lines an early close is a hard cut.
    dialog.style.opacity = getComputedStyle(dialog).opacity;
    dialog.setAttribute('data-closing', '');
    dialog.getAnimations(); // makes the browser apply both: the fade in is dropped, the opacity stays
    dialog.style.opacity = '';
    // Asking for the animations applies the change first, so the fade out it has just started
    // is in the list. With reduced motion the list is empty and it closes at once.
    Promise.allSettled(dialog.getAnimations().map((animation) => animation.finished)).then(() => {
      dialog.removeAttribute('data-closing');
      dialog.close();
    });
  };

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

  // A swipe counts only when it starts with one finger on an unzoomed page, so pinching a photo
  // or panning around a zoomed one never changes project.
  const handleTouchStart = (event: TouchEvent<HTMLDialogElement>) => {
    const single = event.touches.length === 1 && (window.visualViewport?.scale ?? 1) < 1.05;
    touchStart.current = single ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : null;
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
      onCancel={(event) => {
        // Escape: hold back the browser's instant close and fade out instead.
        event.preventDefault();
        close();
      }}
      onKeyDown={handleKeyDown}
      onClick={(event) => event.target === event.currentTarget && close()}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <button type="button" aria-label="Close" onClick={close} className="icon-button overlay-close">
        <X className="h-6 w-6" />
      </button>
      {open && children}
    </dialog>
  );
};

export default Overlay;

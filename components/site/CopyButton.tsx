'use client';

import { useRef, useState } from 'react';

// Copies a value to the clipboard and says so. It reads as a link in a line of text. If the
// browser refuses the copy, the value itself is shown after it, ready to be selected.
// Both labels are always in the button, stacked in one cell (.label-swap), so its width never
// changes; the spoken name stays the label, and the status line below announces the outcome.
const CopyButton = ({ value, label }: { value: string; label: string }) => {
  const [state, setState] = useState<'idle' | 'copied' | 'refused'>('idle');
  // The timer that takes "Copied" away again. Every click stops it first, so a second click
  // gets its full time and a refusal is never wiped by an earlier copy's timer.
  const timer = useRef(0);

  const copy = async () => {
    window.clearTimeout(timer.current);

    try {
      await navigator.clipboard.writeText(value);
      setState('copied');
      timer.current = window.setTimeout(() => setState('idle'), 2500);
    } catch {
      setState('refused');
    }
  };

  return (
    <>
      {/* A little clear of the words on either side, so its focus ring does not run over them:
          the question before it (ml-1) and the address a refused copy shows after it (3px, with
          which the address still fits on the line at every width it did). */}
      <button type="button" onClick={copy} className="text-link ml-1 mr-[3px] py-3 text-bone">
        <span className="label-swap" data-on={state === 'copied' || undefined}>
          <span>{label}</span>
          <span aria-hidden="true">Copied</span>
        </span>
      </button>{' '}
      {/* That plain space, and not a margin, stands before the value: where the line breaks there
          the value starts flush with the lines above it, and selecting it takes the value alone. */}
      {state === 'refused' && <span className="select-all text-bone">{value}</span>}
      <span role="status" className="sr-only">
        {state === 'copied' ? `${value} copied` : state === 'refused' ? `Could not copy. It is ${value}` : ''}
      </span>
    </>
  );
};

export default CopyButton;

'use client';

import { useState } from 'react';

// Copies a value to the clipboard and says so. If the browser refuses, nothing breaks:
// the value is always shown as selectable text beside this button.
// Both labels are always in the button, stacked in one cell (.label-swap), so its width never
// changes; the spoken name stays the label, and the status line below announces the copy.
const CopyButton = ({ value, label }: { value: string; label: string }) => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <button type="button" onClick={copy} className="button button-quiet">
        <span className="label-swap" data-on={copied || undefined}>
          <span>{label}</span>
          <span aria-hidden="true">Copied</span>
        </span>
      </button>
      <span role="status" className="sr-only">
        {copied ? `${value} copied` : ''}
      </span>
    </>
  );
};

export default CopyButton;

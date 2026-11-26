'use client';

import { useState } from 'react';

// Copies a value to the clipboard and says so. If the browser refuses, nothing breaks:
// the value is always shown as selectable text beside this button.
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
        {copied ? 'Copied' : label}
      </button>
      <span role="status" className="sr-only">
        {copied ? `${value} copied` : ''}
      </span>
    </>
  );
};

export default CopyButton;

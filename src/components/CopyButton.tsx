'use client';

import { useState, useSyncExternalStore } from 'react';

type Props = { text: string; label: string; done: string };

// Rendered only after hydration: without JS the hash stays visible and selectable.
export function CopyButton({ text, label, done }: Props) {
  const ready = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const [copied, setCopied] = useState(false);

  if (!ready) return null;

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <button type="button" onClick={copy} data-done={copied ? '' : undefined}>
      {copied ? done : label}
    </button>
  );
}

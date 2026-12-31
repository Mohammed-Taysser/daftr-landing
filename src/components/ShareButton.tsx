'use client';

import { useState } from 'react';

/** Hands the page's link to the phone's own share sheet, or copies it. */
export function ShareButton({ title, path, label, done }: { title: string; path: string; label: string; done: string }) {
  const [isCopied, setIsCopied] = useState(false);

  async function share() {
    const url = new URL(path, location.origin).href;

    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }

      await navigator.clipboard.writeText(url);
      setIsCopied(true);
    } catch {
      // Closed without choosing, or not allowed: nothing to say.
    }
  }

  return <button type="button" onClick={share}>{isCopied ? done : label}</button>;
}

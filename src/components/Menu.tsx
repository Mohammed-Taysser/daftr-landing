'use client';

import { type ReactNode, useEffect, useRef } from 'react';

type Props = { label: ReactNode; className?: string; children: ReactNode };

// <details> opens without JavaScript; the script only closes it: outside, on Esc, after a choice.
export function Menu({ label, className = '', children }: Props) {
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const leave = (event: Event) => {
      if (menu.current && !menu.current.contains(event.target as Node)) menu.current.open = false;
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !menu.current?.open) return;

      menu.current.open = false;
      menu.current.querySelector('summary')?.focus();
    };

    document.addEventListener('pointerdown', leave);
    document.addEventListener('focusin', leave);
    document.addEventListener('keydown', escape);

    return () => {
      document.removeEventListener('pointerdown', leave);
      document.removeEventListener('focusin', leave);
      document.removeEventListener('keydown', escape);
    };
  }, []);

  return (
    <details ref={menu} className={`menu ${className}`}>
      <summary>
        {label}
        <svg className="chevron" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
          <path d="M2 4.5 6 8.5l4-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>
      <div
        className="menu-panel"
        onClick={(event) => {
          if (menu.current && (event.target as Element).closest('a')) menu.current.open = false;
        }}
      >
        {children}
      </div>
    </details>
  );
}

'use client';

import { type ReactNode, useEffect, useRef } from 'react';

// Drawings inside are drawn when they are first scrolled to. Without JavaScript, with reduced
// motion, or already on screen, they are simply there.
export function Seen({ className = '', id, children }: { className?: string; id?: string; children: ReactNode }) {
  const part = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = part.current;

    if (!element || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    if (element.getBoundingClientRect().top < innerHeight) return;

    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;

        element.dataset.seen = 'yes';
        watch.disconnect();
      },
      { rootMargin: '0px 0px -8% 0px' },
    );

    element.dataset.seen = 'no';
    watch.observe(element);

    return () => {
      watch.disconnect();
      delete element.dataset.seen;
    };
  }, []);

  return (
    <div ref={part} className={className} id={id}>
      {children}
    </div>
  );
}

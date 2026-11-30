'use client';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/** Activa las animaciones de entrada [data-reveal] y las líneas de proceso al hacer scroll. */
export function Reveal() {
  const pathname = usePathname();
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-reveal]:not(.in), .steps:not(.in-view)');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in', 'in-view'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add(e.target.classList.contains('steps') ? 'in-view' : 'in');
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}

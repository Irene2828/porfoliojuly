'use client';

import { useEffect } from 'react';

// ScrollReveal (Iryna, 2026-12-03): sections marked with data-reveal
// arrive on scroll - a soft rise + fade, expo-out, once. The hidden
// state only exists when JS is on (html.rv-on), so no-JS or a failed
// script never leaves a section invisible. prefers-reduced-motion
// disables the whole system.
export default function ScrollReveal() {
  useEffect(() => {
    const root = document.documentElement;
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (!('IntersectionObserver' in window)) {
      return;
    }
    root.classList.add('rv-on');
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <style>{`
      html.rv-on [data-reveal] {
        opacity: 0;
        transform: translateY(24px);
        transition:
          opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1),
          transform 0.85s cubic-bezier(0.16, 1, 0.3, 1);
        transition-delay: var(--rv-delay, 0ms);
      }
      html.rv-on [data-reveal].is-in {
        opacity: 1;
        transform: none;
      }
      /* Distinct variant (Iryna, 2026-12-03): the testimonial arrives as a
         soft focus pull - blur and fade, no rise - so not every section
         moves the same way. */
      html.rv-on [data-reveal="blur"] {
        transform: none;
        filter: blur(10px);
        transition:
          opacity 1.1s cubic-bezier(0.16, 1, 0.3, 1),
          filter 1.1s cubic-bezier(0.16, 1, 0.3, 1);
      }
      html.rv-on [data-reveal="blur"].is-in {
        filter: blur(0);
      }
      @media (prefers-reduced-motion: reduce) {
        html.rv-on [data-reveal] {
          opacity: 1;
          transform: none;
          transition: none;
        }
      }
    `}</style>
  );
}

'use client';

import { useEffect } from 'react';

// ScrollReveal (Iryna, 2026-12-03): sections marked with data-reveal
// arrive on scroll - a soft rise + fade, expo-out, once. The hidden
// state only exists when JS is on (html.rv-on), so no-JS or a failed
// script never leaves a section invisible. prefers-reduced-motion
// disables the whole system.
//
// Perf fix (2026-12-03, same evening): the first cut made plain
// scrolling laggy. Two causes removed - (1) the testimonial's blur
// variant animated a CSS filter over a full-width section, which
// forces per-frame repaint while it is on screen; it is now a pure
// opacity fade. (2) Revealed sections kept their transition (and a
// promoted layer) forever; each section now gets .rv-done after its
// reveal, which strips the transition for good. Sections also
// travel is a short 16px and sections trigger as they actually
// enter (12% visible) - an earlier pre-reveal tuning finished the
// motion before sections were seen, which read as "no motion". Sections with their
// own perpetual motion inside (the tools ticker, the case carousel,
// the footer constellation) are deliberately NOT marked data-reveal:
// a transitioning ancestor over an infinitely animating subtree
// forces full-section repaint for the whole transition - that was
// the "stuck at the hero" fight, since the ticker sits right below
// it. Reveals live only on calm sections.
export default function ScrollReveal() {
  useEffect(() => {
    const root = document.documentElement;
    document.querySelectorAll<HTMLElement>('.pd-page .pd-cases, .pd-page footer#contact').forEach((el) => el.setAttribute('data-reveal', ''));
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (!('IntersectionObserver' in window)) {
      return;
    }
    root.classList.add('rv-on');
    const pending = new Set(els);
    const reveal = (el: HTMLElement, instant: boolean) => {
      el.classList.add('is-in');
      if (instant) {
        el.classList.add('rv-done');
      } else {
        window.setTimeout(() => el.classList.add('rv-done'), 1250);
      }
      pending.delete(el);
      io.unobserve(el);
    };
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            reveal(e.target as HTMLElement, false);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -8% 0px' }
    );
    els.forEach((el) => io.observe(el));
    /* Jump safety: a teleport scroll (End key, anchor jump, fast fling)
       can carry a section past the viewport without the observer ever
       seeing it intersect - it would stay invisible. A passive,
       rAF-throttled scroll check marks anything already above the
       viewport as shown, instantly and off-screen. */
    let ticking = false;
    const sweep = () => {
      pending.forEach((el) => {
        if (el.getBoundingClientRect().bottom < 0) {
          reveal(el, true);
        }
      });
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        sweep();
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    sweep();
    return () => {
      io.disconnect();
      root.classList.remove('rv-on');
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <style>{`
      html.rv-on [data-reveal] {
        opacity: 0;
        transform: translateY(16px);
        transition:
          opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1),
          transform 0.85s cubic-bezier(0.16, 1, 0.3, 1);
        transition-delay: var(--rv-delay, 0ms);
      }
      html.rv-on [data-reveal].is-in {
        opacity: 1;
        transform: none;
      }
      /* Distinct variant (Iryna, 2026-12-03): the testimonial simply
         materialises - a slow pure fade, no rise - so not every section
         moves the same way. */
      html.rv-on [data-reveal="fade"] {
        transform: none;
        transition: opacity 1.15s cubic-bezier(0.16, 1, 0.3, 1);
      }
      html.rv-on [data-reveal].rv-done {
        transition: none;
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

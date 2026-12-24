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
//
// Component arrive (Iryna, 2026-12-24, /product-designer only): the
// whole page read as static because motion lived on whole sections
// (and the How-I-work steps' view() animation was dead under an
// !important opacity rule). On .pd-page the section reveal is
// replaced by per-component arrive-in: a label, its heading and its
// paragraph are one sync group that enters together with a small
// stagger; repeated components (case cards, steps, FAQ items, story
// chips, form fields) each trigger as they themselves enter.
// Section grounds never fade, so black sections cannot flash white.
// Homepage behaviour is unchanged.
export default function ScrollReveal() {
  useEffect(() => {
    const root = document.documentElement;
    const pd = document.querySelector('.pd-page');
    if (!('IntersectionObserver' in window)) {
      return;
    }
    root.classList.add('rv-on');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* Sync groups: selectors in reading order; the group reveals
       together when its first visible member enters, members
       staggered 80ms apart so label -> heading -> paragraph reads
       as one complementing arrival, not three separate fades. */
    const syncGroups: string[][] = pd
      ? [
          ['.pd-page header.premium-header'],
          [
            '.pd-page #home .hero-statement',
            '.pd-page #home .hero-frame-paragraph',
            '.pd-page #home .hero-ctas-outside',
          ],
          ['.pd-page .pd-cases .ac-eyebrow-row'],
          [
            '.pd-page .hw-section .hw-eyebrow',
            '.pd-page .hw-section .hw-h',
            '.pd-page .hw-section .hw-intro',
          ],
          ['.pd-page .fq-section .fq-eyebrow', '.pd-page .fq-section .fq-head'],
          ['.pd-page .am-section .pd-stories-tagline'],
          [
            '.pd-page .tm-section .tm-eyebrow',
            '.pd-page .tm-section .tm-mark',
            '.pd-page .tm-section .tm-quote',
            '.pd-page .tm-section .tm-body',
            '.pd-page .tm-section .tm-who',
          ],
          ['.pd-page footer#contact .cf-left'],
          ['.pd-page footer#contact .cf-intro'],
          ['.pd-page footer#contact .cf-bottom'],
        ]
      : [];
    /* Item components: each triggers on its own entry; delay cycles
       by position in its row/list (capped) for a gentle cascade. */
    const itemSelectors: string[] = pd
      ? [
          '.pd-page #home .pd-hero-media',
          '.pd-page .pd-cases .pd-track-item',
          '.pd-page .hw-section .hw-step',
          '.pd-page .fq-section .fq-item',
          '.pd-page .am-section .pd-story-item',
          '.pd-page .am-section .pd-about-video',
          '.pd-page footer#contact .cf-field',
          '.pd-page footer#contact .cf-btn',
          '.pd-page footer#contact .cf-alt',
        ]
      : [];
    const fadeSelectors = new Set([
      '.pd-page header.premium-header',
      '.pd-page #home .pd-hero-media',
    ]);

    const groups = new Map<HTMLElement, HTMLElement[]>();
    const arrive: HTMLElement[] = [];
    if (pd) {
      /* Section-level reveal off on this page: components carry the
         motion, grounds stay painted from first frame. */
      pd.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) =>
        el.removeAttribute('data-reveal')
      );
      syncGroups.forEach((selectors) => {
        const members = selectors
          .map((s) => document.querySelector<HTMLElement>(s))
          .filter((el): el is HTMLElement => !!el);
        members.forEach((el, i) => {
          el.setAttribute(
            'data-arrive',
            selectors.some((s) => fadeSelectors.has(s)) && i === 0 ? 'fade' : ''
          );
          el.style.setProperty('--rv-delay', `${i * 80}ms`);
          groups.set(el, members);
          arrive.push(el);
        });
      });
      itemSelectors.forEach((selector) => {
        document.querySelectorAll<HTMLElement>(selector).forEach((el, i) => {
          if (el.hasAttribute('data-arrive')) return;
          el.setAttribute('data-arrive', fadeSelectors.has(selector) ? 'fade' : '');
          el.style.setProperty('--rv-delay', `${(i % 4) * 80}ms`);
          groups.set(el, [el]);
          arrive.push(el);
        });
      });
    } else {
      document
        .querySelectorAll<HTMLElement>('.pd-page .pd-cases, .pd-page footer#contact')
        .forEach((el) => el.setAttribute('data-reveal', ''));
    }
    const els = [
      ...Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]')),
      ...arrive,
    ];
    const pending = new Set(els);
    const revealOne = (el: HTMLElement, instant: boolean) => {
      if (!pending.has(el)) return;
      el.classList.add('is-in');
      const delay = parseInt(el.style.getPropertyValue('--rv-delay')) || 0;
      if (instant || reduced) {
        el.classList.add('rv-done');
      } else {
        window.setTimeout(() => el.classList.add('rv-done'), 1250 + delay);
      }
      pending.delete(el);
      io.unobserve(el);
    };
    const reveal = (el: HTMLElement, instant: boolean) => {
      (groups.get(el) ?? [el]).forEach((member) => revealOne(member, instant));
    };
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            reveal(e.target as HTMLElement, false);
          }
        }
      },
      /* pd-page: no bottom rootMargin — the footer's small
         bottom row sits in the last 8% at max scroll and
         would never reach the threshold, staying invisible. */
      { threshold: 0.08, rootMargin: pd ? '0px' : '0px 0px -8% 0px' }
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
      /* Per-component arrive-in (/product-designer, 2026-12-24):
         transform/opacity only, so no layout shift; 20px rise,
         expo-out, once. The fade variant (header, hero media)
         never transforms, so sticky/absolute grounds stay put. */
      html.rv-on [data-arrive] {
        opacity: 0;
        transform: translateY(20px);
        transition:
          opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1),
          transform 0.85s cubic-bezier(0.16, 1, 0.3, 1);
        transition-delay: var(--rv-delay, 0ms);
      }
      html.rv-on [data-arrive].is-in {
        opacity: 1;
        transform: none;
      }
      html.rv-on [data-arrive="fade"] {
        transform: none;
        transition: opacity 1s cubic-bezier(0.16, 1, 0.3, 1);
        transition-delay: var(--rv-delay, 0ms);
      }
      html.rv-on [data-arrive].rv-done {
        transition: none;
      }
      @media (prefers-reduced-motion: reduce) {
        html.rv-on [data-reveal],
        html.rv-on [data-arrive] {
          opacity: 1;
          transform: none;
          transition: none;
        }
      }
    `}</style>
  );
}

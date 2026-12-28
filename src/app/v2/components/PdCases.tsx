'use client';

import { useLayoutEffect, useRef, useState, useEffect } from 'react';

/* Cases (Iryna, 2026-12-11): desktop hover moves a case to the
   large second row with a FLIP animation; the previous large
   case returns to row one. Mobile: all four stacked, same size. */

const CASES = [
  {
    src: '/isabelle-desktop-flow.mp4',
    poster: '/isabelle-mobile-static.png',
    name: 'R. Guertin & Associés',
    result: 'Calls every day from new clients — sometimes three a day.',
    resultHeadline: 'Trust carried over — calls every day',
    href: '/cases/isabelle-guertin',
    ariaLabel: 'Read the Isabelle Guertin case study',
  },
  {
    src: '/terry-fox-flow.mp4',
    poster: '/terry-fox-desktop-static.png',
    name: 'Terry Fox Foundation',
    result: 'Hours of repetitive work became custom posters in seconds.',
    resultHeadline: 'Design locked in — posters in seconds',
    href: '/cases/terry-fox-foundation',
    ariaLabel: 'Read the Terry Fox Foundation case study',
  },
  {
    src: '/buyukrainian-desktop-flow.mp4',
    poster: '/assets/buyukrainian-desktop.jpg',
    name: 'BuyUkrainian.ca',
    result: 'Live today — the community feeds it, one person operates it.',
    resultHeadline: 'One map for a whole community — live and growing',
    href: '/cases/buyukrainian',
    ariaLabel: 'Read the BuyUkrainian case study',
  },
  {
    src: '/lab/decision-fatigue.mp4',
    poster: '/lab/decision-fatigue-poster.jpg',
    name: 'Netflix discovery — concept prototype',
    result: 'Concept prototype: measure time-to-play and abandonment, not clicks.',
    resultHeadline: 'Intent first — a shortlist, not a catalogue',
    href: '/cases/netflix-discovery',
    ariaLabel: 'Read the Netflix discovery concept case study',
  },
];

function TrioVideo({ src, poster, active }: { src: string; poster: string; active: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const desktopHover = window.matchMedia('(min-width: 901px) and (hover: hover)').matches;
    if (!desktopHover || active) {
      v.play().catch(() => {});
    } else {
      v.pause();
      v.load(); /* back to poster */
    }
  }, [active]);
  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="none" aria-hidden="true" />;
}

function ReadIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: 'none' }}>
      <path d="M12 6.6C10.2 5 7.6 4.3 4 4.6v13.2c3.6-.3 6.2.4 8 2 1.8-1.6 4.4-2.3 8-2V4.6c-3.6-.3-6.2.4-8 2Z" />
      <path d="M12 6.6v13.2" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transform: 'translateY(-0.5px)', flex: 'none' }}>
      <line x1="7" y1="17" x2="17" y2="7"></line>
      <polyline points="7 7 17 7 17 17"></polyline>
    </svg>
  );
}

export default function PdCases() {
  const [featured, setFeatured] = useState(3);
  const [activeInstance, setActiveInstance] = useState<number | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const firstRects = useRef<Map<number, DOMRect> | null>(null);
  const prevFeatured = useRef(3);
  /* Hover intent + animation lock (Iryna, 2026-12-16: the swap
     felt too fast and glitchy). A card must be hovered for a
     beat before it promotes, and no new promotion starts while
     a FLIP is still running — cards sliding under a stationary
     cursor used to retrigger mouseenter mid-flight, and rects
     captured mid-transform made the next swap jump. */
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lockUntil = useRef(0);
  const hovered = useRef<number | null>(null);

  const promote = (i: number) => {
    if (i === featured) return;
    if (typeof window !== 'undefined' && window.innerWidth <= 760) return;
    if (Date.now() < lockUntil.current) {
      /* Still animating: retry once it settles, if the cursor
         is still on this card. */
      const wait = lockUntil.current - Date.now() + 30;
      if (hoverTimer.current) clearTimeout(hoverTimer.current);
      hoverTimer.current = setTimeout(() => {
        if (hovered.current === i) promote(i);
      }, wait);
      return;
    }
    lockUntil.current = Date.now() + 1630;
    const rects = new Map<number, DOMRect>();
    itemRefs.current.forEach((el, idx) => {
      const card = el?.querySelector<HTMLElement>('.ac-card');
      if (card) rects.set(idx, card.getBoundingClientRect());
    });
    firstRects.current = rects;
    prevFeatured.current = featured;
    setFeatured(i);
  };

  const onHover = (i: number) => {
    hovered.current = i;
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => {
      if (hovered.current === i) promote(i);
    }, 180);
  };

  const onLeave = (i: number) => {
    if (hovered.current === i) hovered.current = null;
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
  };

  useLayoutEffect(() => {
    const first = firstRects.current;
    if (!first) return;
    firstRects.current = null;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    itemRefs.current.forEach((el, idx) => {
      const a = first.get(idx);
      const card = el?.querySelector<HTMLElement>('.ac-card');
      if (!el || !card || !a) return;
      const b = card.getBoundingClientRect();
      /* Text never scales (Iryna 2026-12-20): captions crossfade
         while only the card image travels and grows. */
      /* Only the two swapping cards crossfade captions; the
         other row-2 cards stay still (Iryna 2026-12-21:
         all three flickered). */
      if (idx === featured || idx === prevFeatured.current) {
        el.querySelectorAll<HTMLElement>('.ac-cap, .pd-result-card').forEach((t) => {
          t.animate([{ opacity: 0 }, { opacity: 0, offset: 0.55 }, { opacity: 1 }], { duration: 1600, easing: 'ease' });
        });
      }
      /* Centre-based FLIP (Iryna, 2026-12-18: premium, not
         jumpy): cards travel centre to centre and grow around
         their own centre, slow in and slow out over 1250ms —
         no corner-anchored lurch, no fast ease-out snap. */
      const dx = a.left + a.width / 2 - (b.left + b.width / 2);
      const dy = a.top + a.height / 2 - (b.top + b.height / 2);
      const sx = a.width / b.width;
      const sy = a.height / b.height;
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1 && Math.abs(sx - 1) < 0.01) return;
      card.getAnimations().forEach((an) => an.cancel());
      card.animate(
        [
          { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})` },
          { transform: 'translate(0, 0) scale(1, 1)' },
        ],
        { duration: 1600, easing: 'cubic-bezier(0.65, 0, 0.2, 1)' }
      );
    });
  }, [featured]);

  const rowOne = CASES.map((_, i) => i).filter((i) => i !== featured);

  const renderCase = (i: number, large: boolean, instance = i, clone = false) => {
    const c = CASES[i];
    return (
      <div
        key={c.name}
        ref={(el) => { itemRefs.current[i] = el; }}
        className={`pd-case${large ? ' pd-case-large' : ''}`}
        style={{ order: i }}
        aria-hidden={clone || undefined}
      >
        {c.resultHeadline ? (
          <div className="pd-result-card"><div className="pd-result-phrase">{c.resultHeadline}</div></div>
        ) : (
          <div className="pd-result-card pd-result-empty" aria-hidden="true"><div className="pd-result-phrase" /></div>
        )}
        <div className="ac-card" onMouseEnter={() => { setActiveInstance(instance); onHover(i); }} onMouseLeave={() => { setActiveInstance((cur) => (cur === instance ? null : cur)); onLeave(i); }}>
          <TrioVideo src={c.src} poster={c.poster} active={activeInstance === instance} />
        </div>
        <div className="ac-cap">
          <div className="ac-cap-name">{c.name}</div>
          <div className="ac-cap-result">{c.result}</div>
          <a className="pd-case-link" href={c.href} aria-label={c.ariaLabel} tabIndex={clone ? -1 : undefined} aria-hidden={clone || undefined}>
            <ReadIcon />
            <ArrowIcon />
          </a>
        </div>
      </div>
    );
  };

  return (
    <section className="ac-section pd-cases" id="selected-work" aria-label="Case studies">
      <style>{`
        .ac-section {
          background: var(--ds-surface);
          overflow: hidden;
          scroll-margin-top: 70px;
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif;
          -webkit-font-smoothing: antialiased;
        }
        .ac-eyebrow-row { text-align: center; padding-top: 120px; }
        .ac-eyebrow {
          display: inline-flex; align-items: center;
          margin: 0 0 36px; padding: 4px 10px;
          border: 1px solid rgba(18, 17, 15, 0.20); border-radius: 999px;
          background: transparent;
          font-size: 10px; font-weight: 600; letter-spacing: 0.14em;
          text-transform: uppercase; line-height: 1.2; color: var(--ds-warm-body);
        }
        .pd-row-one {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          width: min(1760px, 100%);
          margin: 0 auto;
          align-items: start;
        }
        .pd-row-two {
          display: flex;
          justify-content: center;
        }
        .pd-row-one { margin-top: clamp(72px, 7vw, 120px); }
        .pd-case {
          width: min(240px, 16.667vw);
          margin: 0 auto;
          text-align: center;
          transform-origin: top left;
          will-change: transform;
        }
        .pd-case-large { width: min(431px, 24.5vw); /* +30% Iryna 2026-12-20 */ }
        .ac-card {
          width: 100%;
          aspect-ratio: 16 / 10.5;
          border-radius: 12px;
          background: var(--ds-chip-line);
          overflow: hidden;
          cursor: pointer;
        }
        .ac-card video, .ac-card img {
          display: block; width: 100%; height: 100%; object-fit: cover;
        }
        .ac-cap {
          position: relative; left: 50%; transform: translateX(-50%);
          width: min(340px, 23.6vw); margin: 16px 0 0; text-align: center;
        }
        .pd-case-large .ac-cap { width: min(431px, 24.5vw); }
        .ac-cap-name { font-size: 17px; font-weight: 500; letter-spacing: -0.01em; color: var(--ds-warm-muted); line-height: 1.35; }
        .ac-cap-result { margin-top: 10px; font-size: 15px; line-height: 1.45; color: var(--ds-warm-muted); }
        .pd-result-card {
          position: relative; left: 50%; transform: translateX(-50%);
          width: min(340px, 23.6vw); margin: 0 0 18px; text-align: center;
        }
        .pd-case-large .pd-result-card { width: min(508px, 86vw); }
        .pd-result-phrase {
          min-height: 2.5em; font-size: 20px; font-weight: 500;
          letter-spacing: -0.015em; line-height: 1.25; color: var(--ds-ink-warm);
        }
        .pd-case-link {
          display: inline-flex; align-items: center; gap: 8px;
          margin-top: 14px; padding: 4px 2px; min-height: 24px;
          font-size: 14.5px; font-weight: 600; letter-spacing: 0.01em;
          line-height: 1.3; color: var(--ds-warm-faint); text-decoration: none;
        }
        .pd-case-link:focus-visible { outline: 2px solid var(--ds-warm-faint); outline-offset: 3px; }
        @media (min-width: 761px) {
          .pd-rows { overflow: hidden; width: 100vw; margin-left: calc(50% - 50vw); }
          .pd-track {
            display: flex; gap: 64px; width: max-content;
            padding: 0 0 0 32px;
            animation: pd-loop 55s linear infinite;
          }
          .pd-track:hover, .pd-track:focus-within { animation-play-state: paused; }
          @media (prefers-reduced-motion: reduce) {
            .pd-track { animation: none; }
            .pd-rows { overflow-x: auto; }
          }
          .pd-track-item { flex: none; }
          @keyframes pd-loop {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
        }
        @media (max-width: 760px) {
          .pd-track { display: flex; flex-direction: column; }
          /* Iryna 2026-12-22: the track renders each case twice
             for the desktop loop; on mobile the stack must show
             each case once, so the loop duplicates are hidden. */
          .pd-track-item:nth-child(n+5) { display: none; }
          .ac-eyebrow-row { padding-top: 104px; }
          .pd-rows { display: flex; flex-direction: column; }
          .pd-row-one, .pd-row-two { display: contents; }
          .pd-case, .pd-case-large {
            /* Narrower on mobile (Iryna 2026-12-20): frames fit
               the width with air on both sides. */
            width: min(300px, 76vw);
            margin: 0 auto 80px;
          }
          .pd-result-card, .pd-case-large .pd-result-card {
            left: auto; transform: none; width: auto; margin: 0 0 16px;
          }
          .pd-result-phrase { min-height: 0; }
          .pd-result-empty { display: none; }
          .ac-cap, .pd-case-large .ac-cap {
            left: auto; transform: none; width: auto; margin: 16px 0 0;
          }
        }
      `}</style>
      <div className="ac-eyebrow-row"><span className="ac-eyebrow">Case studies</span></div>
      <div className="pd-rows">
        {/* Iryna 2026-12-21 desktop: one row, featured size,
            infinite edge-to-edge loop, pauses on hover.
            Mobile keeps the stacked column. */}
        <div className="pd-track">
          {[0,1,2,3,0,1,2,3].map((i, k) => (
            <div key={k} className="pd-track-item" aria-hidden={k >= 4 || undefined}>{renderCase(i, true, k, k >= 4)}</div>
          ))}
        </div>
      </div>
    </section>
  );
}

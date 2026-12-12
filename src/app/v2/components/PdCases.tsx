'use client';

import { useEffect, useRef } from 'react';

/* Cases section for the Product Designer page (chart row 45,
   2026-12-09): the homepage cases design — same eyebrow,
   stage, cards and captions — with THREE cases, one result
   headline above each visual, and a
   "Read case study" link under each one that opens the full case
   page (no modal on this page). The homepage keeps its two-card
   modal version in ArcCarousel, untouched. */

const R = 3500;
const STAGE_W = 1440;
const STAGE_H = 305.39;
const TOP_Y = 11.39;
const CARD_W = 240;
/* Three slots on the same arc: centres at 20% / 50% / 80% of the
   stage width (the two-card version sits at 25% / 75%). */
const ANGLES = [-7.09, 0, 7.09];

const CARDS = [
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
];

/* Fourth case (Iryna, 2026-12-09): the Netflix discovery concept,
   centred under the three shipped cases. Honest label — concept
   prototype, not client work. Visual and copy reuse the Build Lab
   "Reducing decision fatigue" concept (src/app/lab/page.tsx). */
const FOURTH = {
  src: '/lab/decision-fatigue.mp4',
  poster: '/lab/decision-fatigue-poster.jpg',
  name: 'Netflix discovery — concept prototype',
  result: 'Intent-driven AI discovery — start from tonight’s mood, not the catalogue.',
  href: '/cases/netflix-discovery',
  ariaLabel: 'Read the Netflix discovery concept case study',
};

function slotStyle(deg: number) {
  const th = (deg * Math.PI) / 180;
  const x = STAGE_W / 2 + R * Math.sin(th);
  /* Images top-aligned in the row (Iryna, 2026-12-09): every slot
     shares the same top edge instead of following the arc down. */
  const y = TOP_Y;
  return {
    left: `${(((x - CARD_W / 2) / STAGE_W) * 100).toFixed(3)}%`,
    top: `${((y / STAGE_H) * 100).toFixed(3)}%`,
  } as const;
}

function TrioVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    v.play().catch(() => {});
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
    />
  );
}

/* Drawn read icon (open book) in the site's own arrow language:
   stroke currentColor, round caps — no library icon. */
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
  return (
    <section className="ac-section pd-cases" id="selected-work" aria-label="Selected work">
      <style>{`
        .ac-section {
          background: #ffffff;
          overflow: hidden;
          padding-bottom: 0;
          scroll-margin-top: 70px;
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif;
          -webkit-font-smoothing: antialiased;
        }
        @media (min-width: 761px) and (max-width: 1100px) {
          .ac-section { padding-bottom: calc(300px - 10vw); }
        }
        @media (min-width: 1101px) {
          .ac-section { padding-bottom: calc(230px - 8vw); }
        }
        .ac-eyebrow-row { text-align: center; padding-top: 120px; }
        .ac-eyebrow {
          display: inline-flex; align-items: center;
          margin: 0 0 36px; padding: 4px 10px;
          border: 1px solid rgba(18, 17, 15, 0.20); border-radius: 999px;
          background: transparent;
          font-size: 10px; font-weight: 600; letter-spacing: 0.14em;
          text-transform: uppercase; line-height: 1.2; color: #55504A;
        }
        .ac-stage {
          position: relative;
          width: min(1760px, 100%);
          margin: 0 auto;
          aspect-ratio: 1440 / 305.39;
        }
        .ac-track {
          position: absolute;
          inset: 0;
          animation: acDrift 11s ease-in-out infinite alternate;
        }
        .ac-slot {
          position: absolute;
          width: 16.667%;
        }
        .ac-card {
          width: 100%;
          aspect-ratio: 16 / 10.5;
          border-radius: 12px;
          background: #d8d8db;
          overflow: hidden;
        }
        .ac-card video, .ac-card img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .ac-cap {
          position: relative;
          left: 50%;
          transform: translateX(-50%);
          width: min(340px, 23.6vw);
          margin: 16px 0 0;
          text-align: center;
        }
        .ac-cap-name {
          font-size: 17px;
          font-weight: 500;
          letter-spacing: -0.01em;
          color: #6F675C;
          line-height: 1.35;
        }
        .ac-cap-result {
          margin-top: 10px;
          font-size: 15px;
          line-height: 1.45;
          color: #6F675C;
        }
        /* Result headline right above the visual (Iryna,
           2026-12-09): one result per project, same centred
           measure as the caption below the visual. Reserved
           height keeps the three visuals top-aligned even when
           a headline wraps to fewer lines. */
        .pd-result-card {
          position: relative;
          left: 50%;
          transform: translateX(-50%);
          width: min(340px, 23.6vw);
          margin: 0 0 18px;
          text-align: center;
        }
        .pd-result-phrase {
          min-height: 2.5em;
          font-size: 20px;
          font-weight: 500;
          letter-spacing: -0.015em;
          line-height: 1.25;
          color: #12110F;
        }
        @media (min-width: 761px) and (max-width: 1100px) {
          .pd-result-phrase { min-height: 3.75em; }
        }
        /* Read-case-study link under each case (chart row 45): drawn
           read icon + the site's drawn arrow only, no text label
           (Iryna, 2026-12-09); aria-label carries the name. */
        .pd-case-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: 14px;
          padding: 4px 2px;
          min-height: 24px;
          font-size: 14.5px;
          font-weight: 600;
          letter-spacing: 0.01em;
          line-height: 1.3;
          color: #8E8C8B;
          text-decoration: none;
        }
        .pd-case-link:focus-visible {
          outline: 2px solid #8E8C8B;
          outline-offset: 3px;
        }
        /* Fourth case centred under the trio: same card and caption
           language, in normal flow below the stage. The top margin
           clears the trio captions, which overflow the stage into
           the section's bottom padding zone. */
        .pd-fourth {
          width: min(331.5px, 18.84vw, 82.8vw);
          margin: clamp(130px, 12.5vw, 180px) auto 0;
          text-align: center;
        }
        .pd-fourth .ac-cap { width: min(391px, 86vw); }
        @keyframes acDrift {
          from { transform: translateX(0); }
          to { transform: translateX(-12px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .ac-track { animation: none; }
        }
        @media (max-width: 760px) {
          .ac-eyebrow-row { padding-top: 104px; }
          .ac-section { padding-bottom: 0; }
          .ac-stage { aspect-ratio: auto; }
          .ac-track {
            position: static;
            animation: none;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 96px;
            padding: 18px 20px 48px;
          }
          .ac-slot {
            position: static;
            width: min(240px, 72vw);
          }
          .pd-result-card {
            left: auto;
            transform: none;
            width: auto;
            margin: 0 -24px 16px;
          }
          .pd-result-phrase { min-height: 0; }
          .ac-cap {
            left: auto;
            transform: none;
            width: auto;
            margin: 16px -24px 0;
          }
          .pd-fourth { margin-top: 96px; padding-bottom: 48px; }
          .pd-fourth .ac-cap { width: auto; margin: 16px -24px 0; }
        }
      `}</style>
      <div className="ac-eyebrow-row"><span className="ac-eyebrow">Cases</span></div>
      <div className="ac-stage">
        <div className="ac-track">
          {ANGLES.map((deg, i) => (
            <div key={deg} className="ac-slot" style={slotStyle(deg)}>
              <div className="pd-result-card">
                <div className="pd-result-phrase">{CARDS[i].resultHeadline}</div>
              </div>
              <div className="ac-card">
                <TrioVideo src={CARDS[i].src} poster={CARDS[i].poster} />
              </div>
              <div className="ac-cap">
                <div className="ac-cap-name">{CARDS[i].name}</div>
                <div className="ac-cap-result">{CARDS[i].result}</div>
                <a className="pd-case-link" href={CARDS[i].href} aria-label={CARDS[i].ariaLabel}>
                  <ReadIcon />
                  <ArrowIcon />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="pd-fourth">
        <div className="ac-card">
          <TrioVideo src={FOURTH.src} poster={FOURTH.poster} />
        </div>
        <div className="ac-cap">
          <div className="ac-cap-name">{FOURTH.name}</div>
          <div className="ac-cap-result">{FOURTH.result}</div>
          <a className="pd-case-link" href={FOURTH.href} aria-label={FOURTH.ariaLabel}>
            <ReadIcon />
            <ArrowIcon />
          </a>
        </div>
      </div>
    </section>
  );
}

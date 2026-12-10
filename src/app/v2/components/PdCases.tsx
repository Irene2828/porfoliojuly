'use client';

import { useEffect, useRef } from 'react';

/* Cases section for the Product Designer page (chart row 45,
   2026-12-09): the homepage cases design — same eyebrow,
   stage, cards and captions — with THREE cases, one result card
   under each case, and a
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
    outcome: 'I noticed trust had to carry over. The legacy domain kept its weight while the flow was rebuilt to convert.',
    result: 'Calls every day from new clients — sometimes three a day.',
    resultHeadline: 'Trust carried over — calls every day',
    resultLabel: 'Isabelle Guertin',
    href: '/cases/isabelle-guertin',
    ariaLabel: 'Read the Isabelle Guertin case study',
  },
  {
    src: '/terry-fox-flow.mp4',
    poster: '/terry-fox-desktop-static.png',
    name: 'Terry Fox Foundation',
    outcome: 'I noticed the designer was the bottleneck. I locked the design into a system volunteers could safely use themselves.',
    result: 'Hours of repetitive work became custom posters in seconds.',
    resultHeadline: 'Design locked in — posters in seconds',
    resultLabel: 'Terry Fox Foundation',
    href: '/cases/terry-fox-foundation',
    ariaLabel: 'Read the Terry Fox Foundation case study',
  },
  {
    src: '/buyukrainian-desktop-flow.mp4',
    poster: '/assets/buyukrainian-desktop.jpg',
    name: 'BuyUkrainian.ca',
    outcome: 'Ukrainian-made products are sold in stores all across Canada, but there was no one place to find them.',
    result: 'Live today — the community feeds it, one person operates it.',
    resultHeadline: 'One map for a whole community — live and growing',
    resultLabel: 'BuyUkrainian.ca',
    href: '/cases/buyukrainian',
    ariaLabel: 'Read the BuyUkrainian case study',
  },
];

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
          .ac-section { padding-bottom: 247px; }
        }
        @media (min-width: 1101px) {
          .ac-section { padding-bottom: 171px; }
        }
        .ac-eyebrow-row { text-align: center; padding-top: 60px; }
        .ac-eyebrow {
          display: inline-flex; align-items: center;
          margin: 0 0 18px; padding: 4px 10px;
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
          color: #12110F;
          line-height: 1.35;
        }
        .ac-cap-outcome {
          margin-top: 10px;
          font-size: 15px;
          line-height: 1.45;
          color: #12110F;
        }
        .ac-cap-result {
          margin-top: 12px;
          font-size: 15px;
          line-height: 1.45;
          color: #6F675C;
        }
        /* Result card under the silver-grey text, above the link
           (Iryna, 2026-12-09): the old top proof strip moved into
           each case, one result per project. */
        .pd-result-card {
          margin-top: 18px;
          padding-top: 16px;
          border-top: 1px solid #e7e2da;
        }
        .pd-result-phrase {
          font-size: 20px;
          font-weight: 500;
          letter-spacing: -0.015em;
          line-height: 1.25;
          color: #12110F;
        }
        .pd-result-label {
          margin-top: 7px;
          font-size: 13.5px;
          line-height: 1.5;
          color: #6F675C;
        }
        /* Read-case-study link under each case (chart row 45): drawn
           read icon + the site's drawn arrow, quiet text-link
           treatment, underline only on hover/focus. */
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
          color: #12110F;
          text-decoration: none;
        }
        .pd-case-link:hover, .pd-case-link:focus-visible {
          text-decoration: underline;
          text-underline-offset: 4px;
        }
        .pd-case-link:focus-visible {
          outline: 2px solid #f2908f;
          outline-offset: 3px;
        }
        @keyframes acDrift {
          from { transform: translateX(0); }
          to { transform: translateX(-12px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .ac-track { animation: none; }
        }
        @media (max-width: 760px) {
          .ac-eyebrow-row { padding-top: 52px; }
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
          .ac-cap {
            left: auto;
            transform: none;
            width: auto;
            margin: 16px -24px 0;
          }
        }
      `}</style>
      <div className="ac-eyebrow-row"><span className="ac-eyebrow">Cases</span></div>
      <div className="ac-stage">
        <div className="ac-track">
          {ANGLES.map((deg, i) => (
            <div key={deg} className="ac-slot" style={slotStyle(deg)}>
              <div className="ac-card">
                <TrioVideo src={CARDS[i].src} poster={CARDS[i].poster} />
              </div>
              <div className="ac-cap">
                <div className="ac-cap-name">{CARDS[i].name}</div>
                <div className="ac-cap-outcome">{CARDS[i].outcome}</div>
                <div className="ac-cap-result">{CARDS[i].result}</div>
                <div className="pd-result-card">
                  <div className="pd-result-phrase">{CARDS[i].resultHeadline}</div>
                  <div className="pd-result-label">{CARDS[i].resultLabel}</div>
                </div>
                <a className="pd-case-link" href={CARDS[i].href} aria-label={CARDS[i].ariaLabel}>
                  <ReadIcon />
                  <span>Read case study</span>
                  <ArrowIcon />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';
import CaseStudyModal from './CaseStudyModal';
import ProofStrip from './ProofStrip';
import { CASE_STUDIES } from './caseStudyContent';

const R = 3500;
const STAGE_W = 1440;
/* Stage geometry (Iryna, 2026-12-06): the cards first rode 101 units
   higher on a 101-unit shorter stage so the CASES chip sat ~20px above
   them; she then asked for that chip-to-card air tripled (~59px), then
   unified it with every other section's eyebrow rhythm (18px, like the
   other eyebrows above their headlines), and finally doubled the air
   on BOTH sides of the chip — 36px below it (the cards drop 18 units
   here) and 64px above it (the eyebrow row's padding-top in the CSS
   below). STAGE_H - TOP_Y stays 294 in every revision, so the
   captions keep the exact overflow (and the section its bottom
   clearance) they always had. */
const STAGE_H = 305.39;
const TOP_Y = 11.39;
const CARD_W = 240;
/* Two client cases on the same arc (Iryna, 2026-12-04): BuyUkrainian
   moved to Build Lab as a community product. The slots keep the arc
   positions — the same ~187px inter-card gap the trio had — so the
   spacing rhythm of the section is unchanged. The cards themselves
   no longer rotate with the arc (Iryna, 2026-12-08: straight at
   every width, the way they already stood on mobile). */
/* Match the two proof columns below: 25% and 75% of the stage width. */
const ANGLES = [-5.9, 5.9];

const CARDS = [
  {
    src: '/isabelle-desktop-flow.mp4',
    poster: '/isabelle-mobile-static.png',
    name: 'R. Guertin & Associés',
    outcome: 'I noticed trust had to carry over. The legacy domain kept its weight while the flow was rebuilt to convert.',
    result: 'Calls every day from new clients — sometimes three a day.',
  },
  {
    src: '/terry-fox-flow.mp4',
    poster: '/terry-fox-desktop-static.png',
    name: 'Terry Fox Foundation',
    outcome: 'I noticed the designer was the bottleneck. I locked the design into a system volunteers could safely use themselves.',
    result: 'Hours of repetitive work became custom posters in seconds.',
  },
];

function slotStyle(deg: number) {
  const th = (deg * Math.PI) / 180;
  const x = STAGE_W / 2 + R * Math.sin(th);
  const y = TOP_Y + R * (1 - Math.cos(th));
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

export default function ArcCarousel() {
  /* Case-study reader (chart row 27): the whole case screen is the
     trigger; closing returns focus to the screen that opened it. */
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const closeStudy = () => {
    const i = openIdx;
    setOpenIdx(null);
    if (i !== null) {
      requestAnimationFrame(() => triggerRefs.current[i]?.focus());
    }
  };

  return (
    <section className="ac-section" id="selected-work" aria-label="Selected work">
      <style>{`
        .ac-section {
          background: var(--ds-surface);
          overflow: hidden;
          padding-bottom: 0;
          scroll-margin-top: 70px;
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif;
          -webkit-font-smoothing: antialiased;
        }
        /* The captions hang below the fixed-ratio stage; the section
           needs real bottom room or the outcome lines' last line is
           clipped by the section edge (chart row 30, 2026-12-05).
           Sized from measured overflow across widths. */
        @media (min-width: 761px) and (max-width: 1100px) {
          .ac-section { padding-bottom: 179px; }
        }
        @media (min-width: 1101px) {
          .ac-section { padding-bottom: 103px; }
        }
        /* Eyebrow chip over the cases (Iryna, 2026-12-06): the shared
           section-chip system — small pill, thin outline, quiet label. */
        /* padding-top 60px renders as 64px of air between the hero's
           bottom edge and the chip (Iryna, 2026-12-06: doubled). */
        .ac-eyebrow-row { text-align: center; padding-top: 60px; }
        .ac-eyebrow {
          display: inline-flex; align-items: center;
          margin: 0 0 18px; padding: 4px 10px;
          border: 1px solid rgba(18, 17, 15, 0.20); border-radius: 999px;
          background: transparent;
          font-size: 10px; font-weight: 600; letter-spacing: 0.14em;
          text-transform: uppercase; line-height: 1.2; color: var(--ds-warm-body);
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
          background: var(--ds-chip-line);
          overflow: hidden;
        }
        .ac-card video {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        /* The card is a <button>: reset the native chrome so it renders
           exactly like the div it replaces, and let it read as a trigger. */
        button.ac-card {
          appearance: none;
          -webkit-appearance: none;
          border: 0;
          padding: 0;
          margin: 0;
          font: inherit;
          color: inherit;
          display: block;
          position: relative;
          cursor: pointer;
        }
        button.ac-card:focus-visible {
          outline: 2px solid var(--ds-peach);
          outline-offset: 3px;
        }
        .ac-card-chip {
          position: absolute;
          left: 50%;
          bottom: 10px;
          transform: translateX(-50%) translateY(4px);
          background: var(--ds-ink);
          color: var(--ds-warm-surface-strong);
          font-size: 12px;
          font-weight: 500;
          /* +0.02em looser (Iryna, 2026-12-06): every button on the page
             breathes a touch more, this chip-button included. */
          letter-spacing: 0.04em;
          line-height: 1;
          padding: 7px 12px;
          border-radius: 999px;
          white-space: nowrap;
          opacity: 0;
          transition: opacity 0.25s ease, transform 0.25s ease;
          pointer-events: none;
        }
        .ac-card:hover .ac-card-chip,
        .ac-card:focus-visible .ac-card-chip {
          opacity: 1;
          transform: translateX(-50%) translateY(0);
        }
        @media (prefers-reduced-motion: reduce) {
          .ac-card-chip { transition: none; }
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
          color: var(--ds-ink-warm);
          line-height: 1.35;
        }
        .ac-cap-outcome {
          margin-top: 5px;
          font-size: 15px;
          line-height: 1.45;
          color: var(--ds-ink-warm);
        }
        .ac-cap-result {
          /* Air above the result line (Iryna): 3px -> 6px on
             2026-12-06, mobile doubled to 12px on 2026-12-08, and
             desktop followed later the same day — 12px at every
             width, both cards. */
          margin-top: 12px;
          font-size: 15px;
          line-height: 1.45;
          color: var(--ds-warm-muted);
        }
        @keyframes acDrift {
          from { transform: translateX(0); }
          to { transform: translateX(-12px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .ac-track { animation: none; }
        }
        @media (max-width: 760px) {
          /* 52px renders as 56px of air above the chip — the mobile
             half of the doubling (Iryna, 2026-12-06). */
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
            /* Top padding (Iryna, 2026-12-06): 18px — with the chip's
               18px bottom margin the mobile chip-to-card gap is 36px,
               doubled on both sides of the chip like desktop. The 48px
               bottom padding is the section's bottom clearance and does
               not move. */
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
        /* Proof strip above the cards (Iryna, 2026-12-08, approved
           from the mock): the stats sit between the CASES chip and
           the cards. Spacing unit = the live chip-to-cards gap, 36px,
           applied on both sides of the strip: chip-to-strip = chip
           margin-bottom 18px + strip wrap padding-top 18px = 36px;
           strip-to-cards = strip wrap padding-bottom 36px. Stat
           typography and the centre hairline are ProofStrip's own,
           untouched. */
        .ac-section .pf-wrap { padding-top: 18px; padding-bottom: 36px; }
        /* Stat-over-visual centring (Iryna, 2026-12-08): each proof
           stat centres over the case visual below it, not over its
           strip half. The stage is min(1760px, 100%) of the section,
           so wherever the strip runs two-column the wrap takes the
           same box — same cap, no side padding — and its two 1fr
           columns centre on the stage's 25% / 75%, where the card
           slots sit (25.02% / 74.98%). The divider stays on the
           section axis: it is the columns' shared edge, the wrap
           centre. The stacked mobile strip keeps ProofStrip's own
           padded box. */
        @media (min-width: 761px) {
          .ac-section .pf-wrap {
            max-width: 1760px;
            padding-left: 0;
            padding-right: 0;
          }
        }
      `}</style>
      <div className="ac-eyebrow-row"><span className="ac-eyebrow">Cases</span></div>
      <ProofStrip />
      <div className="ac-stage">
        <div className="ac-track">
          {ANGLES.map((deg, i) => (
            <div key={deg} className="ac-slot" style={slotStyle(deg)}>
              <button
                type="button"
                className="ac-card"
                aria-label={CASE_STUDIES[i].ariaLabel}
                onClick={() => setOpenIdx(i)}
                ref={(el) => {
                  triggerRefs.current[i] = el;
                }}
              >
                <TrioVideo src={CARDS[i].src} poster={CARDS[i].poster} />
                <span className="ac-card-chip" aria-hidden="true">
                  Read the case study
                </span>
              </button>
              <div className="ac-cap">
                <div className="ac-cap-name">{CARDS[i].name}</div>
                <div className="ac-cap-outcome">{CARDS[i].outcome}</div>
                <div className="ac-cap-result">{CARDS[i].result}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <CaseStudyModal
        study={openIdx !== null ? CASE_STUDIES[openIdx] : null}
        onClose={closeStudy}
      />
    </section>
  );
}

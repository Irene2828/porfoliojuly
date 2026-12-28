"use client";

import { useEffect, useRef, useState, type MouseEvent } from 'react';

interface Plan {
  name: string;
  price: string;
  per: string;
  desc: string;
  scope: string[];
  note: string;
  subject: string;
  cta: string;
}

const PLANS: Plan[] = [
  {
    name: 'Simple Website',
    price: '$1,800',
    per: 'CAD',
    desc: 'Small businesses and solo professionals who want a custom site without the template look.',
    scope: [
      'One-page landing page — from $1,800',
      'Small business site, up to 5 pages — from $2,500',
      'Built with AI agents under my direction',
      'Light competitive check before design direction.',
      'Custom UI/UX — no template',
      'Modern, fast and easy to index',
      '1–3 revision rounds',
      'Tested on real devices',
      'Documented handoff — you own everything: code, domain, hosting, accounts',
    ],
    note: 'One-page landing from $1,800 · up to 5 pages from $2,500. Final price confirmed after you and I align on goals and design direction.',
    subject: 'Simple%20Website',
    cta: 'Ask about a simple website',
  },
  {
    name: 'Complex Website',
    price: '$6,000',
    per: 'CAD',
    desc: 'Medium-size businesses and complex niches where the site has to work as a system, not a brochure.',
    scope: [
      'Everything in Simple',
      'Competitive research — what competitors promise, where trust breaks, and where you can win.',
      'Full site architecture',
      'SEO and structured data',
      'Design system',
      'CMS you run yourself',
      'More than two languages',
      'Site-health check — performance, accessibility, indexing — documented at handoff',
      'Scoped as extras: store integration, customer accounts, bookings, payments',
    ],
    note: 'From $6,000 CAD. Final price confirmed once you and I align on goals, content volume and design direction.',
    subject: 'Complex%20Website',
    cta: 'Ask about a complex website',
  },
  {
    name: 'Chat Agent',
    price: '$3,000',
    per: 'CAD',
    desc: 'Businesses losing leads to repetitive questions they answer by hand.',
    scope: [
      'Answers only from your approved content — and hands over when it doesn’t know',
      'Hands over to a quote or booking request',
      'Tested against real customer questions',
      'Scoped to one product or service family first',
      'Runs on your accounts',
      'Documented handoff',
    ],
    note: 'From $3,000 CAD.',
    subject: 'Chat%20Agent',
    cta: 'Ask about a chat agent',
  },
  {
    name: 'Workflows',
    price: '$1,500',
    per: 'CAD each',
    desc: 'Businesses losing hours to manual routine.',
    scope: [
      'Automates repetitive business processes',
      'Follow-ups, intake, documents, reporting',
      'Built and tested on your real process',
      'Human approval on anything customers see',
      'Documented at handoff',
    ],
    note: 'From $1,500 CAD each.',
    subject: 'Workflow',
    cta: 'Ask about a workflow',
  },
  {
    name: 'Embedded Product Builder',
    price: 'Hourly',
    per: 'or monthly',
    desc: 'Founders taking a product from zero to one — who need a builder-designer inside the team, not an agency outside it.',
    scope: [
      'Part-time or full-pace — set by what the project needs',
      'Agile cycles: build → test → fix → launch → learn → fix',
      'Product thinking, design and build — one person, end-to-end',
      'Weekly demos — you react to working product, not mockups',
      'Pause or stop at the end of any month',
    ],
    note: 'Hourly rate or a flat monthly pace — set by what your project needs. Month to month, no long contract.',
    subject: 'Embedded%20Product%20Builder',
    cta: 'Ask about product building',
  },
];

export default function Pricing() {
  /* Mobile card dots (Iryna, 2026-12-02): the track reports which card is
     in view; tapping a dot scrolls to that card. */
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeCard, setActiveCard] = useState(0);
  /* Counter format (Iryna, 2026-12-08): one counter state, two
     renderings — compact "1/5" over the dots on desktop, the
     spaced "1 / 5" beside the label on mobile. The format follows
     the same 901px band split as the CSS. */
  const [compactCount, setCompactCount] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 901px)');
    const update = () => setCompactCount(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  const cardStep = () => {
    const t = trackRef.current;
    const card = t?.querySelector<HTMLElement>('.pk-card');
    return card ? card.offsetWidth + 22 : 0;
  };
  const handleTrackScroll = () => {
    const t = trackRef.current;
    const step = cardStep();
    if (!t || !step) return;
    /* Scrolled to the very end, the last card is the one in view:
       on desktop the track's max scroll falls short of the last
       card's step multiple, so plain rounding would strand the
       counter and dots on the fourth card (Iryna, 2026-12-08).
       On mobile the rounding already lands on the last card, so
       this changes nothing there. */
    const atEnd = t.scrollLeft >= t.scrollWidth - t.clientWidth - 1;
    const idx = atEnd ? PLANS.length - 1 : Math.round(t.scrollLeft / step);
    setActiveCard(Math.max(0, Math.min(PLANS.length - 1, idx)));
  };
  const goToCard = (i: number) => {
    const t = trackRef.current;
    const step = cardStep();
    if (!t || !step) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    t.scrollTo({ left: i * step, behavior: reduce ? 'auto' : 'smooth' });
  };
  /* Mobile tap-to-advance (Iryna, 2026-12-08): tapping a card body
     scrolls the track to the next card, wrapping from the last back
     to the first — the same smooth scroll the dots use. Taps landing
     on the card's Ask link are left to the link, and the handler only
     acts in the stacked band (max-width: 900px), so desktop clicks
     keep their current behaviour. */
  const handleCardTap = (i: number) => (e: MouseEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest('a, button')) return;
    if (!window.matchMedia('(max-width: 900px)').matches) return;
    goToCard((i + 1) % PLANS.length);
  };
  return (
    <section className="pk-section" aria-label="Pricing" data-reveal>
      <style>{`
        .pk-section {
          --pk-bg: var(--ds-warm-surface);
          --pk-card: var(--ds-surface);
          --pk-ink: var(--ds-ink-warm);
          /* var(--ds-warm-caption) -> var(--ds-warm-caption-strong) (WCAG 2.2 AA, chart row 38) -> var(--ds-warm-faint) (2026-12-08, Iryna): keyword grey unified with the
             contact heading's grey — the footer alpha white resolved
             solid for light grounds. */
          --pk-gray: var(--ds-warm-faint);
          --pk-muted: var(--ds-warm-muted);
          --pk-line-soft: var(--ds-warm-surface-2);
          /* Beige ground fades into white from left to right (Iryna,
             2026-12-05): solid beige up to the first price card's left
             edge, then a gradient to white at the section's right edge.
             --fade-x is that card edge — fitted per breakpoint band to
             the grid geometry and checked against measured card
             positions at 1000–2560px. */
          --fade-x: calc(54% - 135px);
          background: linear-gradient(90deg, var(--pk-bg) 0, var(--pk-bg) var(--fade-x), var(--ds-surface) 100%);
          color: var(--pk-ink);
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif;
          -webkit-font-smoothing: antialiased;
          padding: clamp(48px, 6vw, 88px) 0 0;
          /* Symmetry across the beige edge (Iryna, 2026-12-08): the
             visible air over the SERVICES chip equals the visible air
             under the automation section's "Ask about automation"
             button, so the edge sits midway between them. That
             reference is .av-section's bottom padding,
             clamp(64px, 7vw, 100px); the padding-top below is the
             same clamp minus the intro column's clamp(6px, 2vw, 26px)
             and its 4px line strut, so the two visible gaps match at
             every width. This supersedes the same-day doubling of
             the top air. Bottom padding untouched. */
          padding-top: calc(clamp(64px, 7vw, 100px) - clamp(6px, 2vw, 26px) - 4px);
        }
        .pk-wrap { max-width: 1584px; margin: 0 auto; padding: 0 clamp(20px, 3.5vw, 52px); }
        @media (max-width: 1699px) {
          .pk-wrap { max-width: 1267.2px; padding: 0 28.16px; }
        }
        /* Fade-start positions per layout band (see .pk-section note). */
        @media (min-width: 1920px) {
          .pk-section { --fade-x: calc(50% - 226px); }
        }
        @media (min-width: 1700px) and (max-width: 1919px) {
          .pk-section { --fade-x: calc(50% - 205px); }
        }
        @media (min-width: 901px) and (max-width: 1267px) {
          .pk-section { --fade-x: calc(502px + 4vw); }
        }
        @media (max-width: 900px) {
          .pk-section { --fade-x: 32px; }
        }
        .pk-grid {
          display: grid;
          grid-template-columns: minmax(300px, 470px) minmax(0, 1fr);
          gap: clamp(28px, 4vw, 64px);
          align-items: start;
        }
        .pk-eyebrow {
          display: inline-flex; align-items: center;
          margin: 0 0 18px; padding: 4px 10px;
          border: 1px solid rgba(18, 17, 15, 0.20); border-radius: 999px;
          background: transparent;
          font-size: 10px; font-weight: 600; letter-spacing: 0.14em;
          text-transform: uppercase; line-height: 1.2; color: var(--ds-warm-body);
        }
        .pk-intro { padding-top: clamp(6px, 2vw, 26px); }
        .pk-h {
          margin: 0;
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(37.42px, 4.116vw, 58px);
          /* Line-height 1.08 (row 37, 2026-12-06): matches the other
             58px section heads (Automation / How I Work / FAQ); it was
             the lone 1.05. */
          line-height: 1.08;
          font-weight: 500;
          letter-spacing: -0.01em;
        }
        .pk-h .pk-g { color: var(--pk-gray); }
        /* Win over the global peach section-heading rules in index.css */
        .v2-theme section.pk-section h2.pk-h {
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif !important;
          color: var(--ds-ink-warm) !important;
          -webkit-text-fill-color: var(--ds-ink-warm) !important;
        }
        .v2-theme section.pk-section h2.pk-h * {
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif !important;
        }
        .v2-theme section.pk-section h2.pk-h .pk-g {
          color: var(--ds-warm-faint) !important;
          -webkit-text-fill-color: var(--ds-warm-faint) !important;
        }
        /* Quiet label under the heading (Iryna, 2026-12-08): replaces
           the intro paragraph, the white pill button and the scroll
           hint. Same treatment as the cards' Scope labels — small,
           letter-spaced, muted; not a button, no pill, no hover. */
        .pk-ways-label {
          font-size: 11.5px; font-weight: 600; letter-spacing: 0.14em;
          text-transform: uppercase; color: var(--pk-muted);
        }
        /* The row carries the label's 22px air under the heading
           (Iryna, 2026-12-08). On desktop the hint joins the label's
           own row as a drawn arrow ending where the headline's text
           ends (see the min-width: 901px block). On mobile it is one
           row — label left, hint opposite (see the max-width: 900px
           block). */
        .pk-ways-row { margin-top: 22px; }
        /* Quiet scroll hint (Iryna, 2026-12-08): the live card
           counter and a drawn arrow, in the label's own treatment.
           The number renders the track's activeCard state, so it
           follows scrolling and tapping alike. */
        .pk-hint {
          display: flex; align-items: center; gap: 8px;
          margin-top: 12px;
          font-size: 11.5px; font-weight: 600; letter-spacing: 0.14em;
          text-transform: uppercase; color: var(--pk-muted);
        }
        /* The long arrow lives only in the desktop band; the stacked
           band keeps the small inline arrow (.pk-hint-sm). */
        .pk-arrow { display: none; }
        .pk-track {
          display: flex;
          gap: 22px;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          padding: 4px 4px 18px;
          scrollbar-width: none;
          -webkit-overflow-scrolling: touch;
        }
        .pk-track::-webkit-scrollbar { display: none; }
        .pk-track:focus-visible { outline: 2px solid var(--pk-ink); outline-offset: 4px; border-radius: 24px; }
        .pk-card {
          flex: 0 0 356px;
          scroll-snap-align: start;
          /* Cards rest translucent over the beige; the card currently
             in view in the track is solid white (Iryna, 2026-12-02). */
          background: rgba(255, 255, 255, 0.28);
          border-radius: 24px;
          padding: 14px;
          display: flex; flex-direction: column;
          transition: background-color 0.45s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .pk-card-on, .pk-card:focus-within { background: var(--pk-card); }
        @media (prefers-reduced-motion: reduce) {
          .pk-card { transition: none; }
        }
        .pk-card-top {
          border: 1px solid var(--pk-line-soft);
          border-radius: 17px;
          padding: 22px 22px 20px;
        }
        .pk-card-name { font-size: 15px; font-weight: 600; letter-spacing: -0.01em; }
        .pk-price-row { display: flex; align-items: baseline; gap: 7px; margin-top: 12px; flex-wrap: wrap; }
        .pk-price-from { font-size: 13px; font-weight: 600; color: var(--pk-muted); }
        /* One touch down in size (mockup, Iryna, 2026-12-02): 44px → 40px. */
        .pk-price { font-size: 40px; font-weight: 600; letter-spacing: -0.04em; line-height: 1; }
        .pk-price-per { font-size: 13.5px; font-weight: 500; color: var(--pk-ink); }
        .pk-card-desc { margin: 16px 0 0; font-size: 13.5px; line-height: 1.55; color: var(--pk-muted); }
        .pk-scope-label {
          margin: 22px 4px 0;
          /* Small label text takes the passing muted tone, not the
             heading gray (WCAG 2.2 AA, chart row 38). */
          font-size: 11.5px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: var(--pk-muted);
        }
        .pk-scope { list-style: none; margin: 12px 4px 0; padding: 0; }
        .pk-scope li {
          position: relative;
          padding: 7px 0 7px 18px;
          font-size: 14.5px; line-height: 1.45; letter-spacing: -0.01em;
        }
        .pk-scope li::before { content: "•"; position: absolute; left: 2px; top: 7px; font-size: 14px; }
        .pk-card-note {
          margin: auto 4px 0; padding-top: 18px;
          font-size: 12.5px; line-height: 1.55; color: var(--pk-muted);
        }
        .pk-card-btn {
          display: flex; align-items: center; justify-content: center;
          gap: 0.45rem;
          margin-top: 16px;
          background: transparent; color: var(--pk-ink);
          border: 1px solid var(--pk-ink);
          /* Letter-spacing +0.02em rendered (Iryna, 2026-12-06): this
             button carried no rule of its own and inherited body's
             -0.176px; 0.0079em lands the rendered value exactly
             +0.02em above that, like every other button on the page. */
          letter-spacing: 0.0079em;
          font-size: 14.5px; font-weight: 600; text-decoration: none;
          padding: 14px 20px; border-radius: 999px;
        }
        .pk-card-btn:hover { background: rgba(18, 17, 15, 0.04); }
        .pk-strip {
          position: relative;
          margin-top: clamp(36px, 4vw, 56px);
          /* Height restored to the pre-row-32 320px (Iryna, 2026-12-05):
             the audit pill now sits under the bar in the dark band, and
             the band needs its calm depth back. */
          height: 320px;
          overflow: hidden;
          background: var(--ds-ink);
        }
        /* The whole dark strip is the click target (chart row 32): the
           anchor covers the strip and carries the bar + pill stack. */
        .pk-strip-hit {
          position: absolute; inset: 0; z-index: 2;
          display: block; text-decoration: none;
        }
        /* Frame and pill as one centred column (Iryna, 2026-12-05): the
           frame carries only its text; the pill hangs centred under
           it in the black band. The whole group is centred vertically
           in the strip (Iryna, 2026-12-06): it sat 44px from the top
           with ~139px below; now equal air above and below. */
        .pk-strip-stack {
          position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%);
          width: min(1180px, calc(100% - 40px));
          display: flex; flex-direction: column; align-items: center; gap: 32px;
        }
        .pk-strip-bar {
          width: 100%;
          display: flex; align-items: center;
          /* Outlined frame, not a filled bar — de-buttoned (Iryna,
             2026-12-06): no fill at all and the modest 12px radius it
             had originally, so the frame can never be mistaken for a
             button; the pill rounding it briefly wore did exactly
             that on mobile. Quiet 1px light outline, white text —
             centred. Same box, same position. Letter-spacing loosened
             +0.02em with every button on the page. */
          background: transparent;
          border: 1px solid rgba(255, 255, 255, 0.28);
          border-radius: 12px;
          padding: 13px 20px;
          font-size: 14px; font-weight: 500; letter-spacing: 0.01em; color: var(--ds-surface);
          text-align: center;
        }
        .pk-strip-text { flex: 1 1 auto; text-align: center; }
        .pk-audit-pill {
          flex: none;
          display: inline-flex; align-items: center; justify-content: center; gap: 0.45rem;
          /* Fill: the primary gradient, like every primary button on the
             site (Iryna, 2026-12-08 — the light off-white pill was the
             one exception left). Ink text. No transition anywhere on
             this block — the hover answers instantly, exactly like
             .pk-card-btn.
             Box metrics: EXACTLY the hero primary CTA's, rendered
             (Iryna, 2026-12-08 — "it has to be same as hero button").
             The hero CTA measures: font 14px/600, letter-spacing
             0.0079em, line-height 1.65, radius 999px, border 1px solid
             rgba(0,0,0,0.06), height 3.25rem (52px) with padding
             0 1.88rem (30.08px) on mobile, height 3.01rem (48.16px)
             with padding 0 1.74rem (27.84px) from 901px. From 1600px
             the hero sits inside scale wrappers worth x1.0362 net over
             the page zoom (its local font is cut to 13.5397px to cancel
             that), so this pill — which has no wrappers — multiplies
             the hero's local values by 1.0362 in that band to render
             identically: font 13.5397x1.0362 = 14.03px, padding
             27.84x1.0362 = 28.85px, height 48.16x1.0362 = 49.90px,
             arrow 10x1.0362 = 10.36px. */
          background: linear-gradient(315deg, var(--ds-gold) 0%, var(--ds-peach) 100%); color: var(--ds-ink);
          border: 1px solid rgba(0, 0, 0, 0.06);
          border-radius: 999px;
          height: 52px;
          padding: 0 30.08px;
          letter-spacing: 0.0079em;
          line-height: 1.65;
          font-size: 14px; font-weight: 600;
          white-space: nowrap;
        }
        .pk-audit-pill svg { width: 11px; height: 11px; }
        @media (min-width: 901px) {
          .pk-audit-pill { height: 48.16px; padding: 0 27.84px; }
          .pk-audit-pill svg { width: 10px; height: 10px; }
        }
        @media (min-width: 1600px) {
          .pk-audit-pill { font-size: 14.03px; height: 49.90px; padding: 0 28.85px; }
          .pk-audit-pill svg { width: 10.36px; height: 10.36px; }
        }
        .pk-strip-hit:hover .pk-audit-pill { background: linear-gradient(315deg, var(--ds-gold-light) 0%, var(--ds-cta-peach-1) 100%); }
        /* Mobile button text +2px (Iryna, 2026-12-08): the audit pill
           takes the same +2px bump as the hero primary CTA
           (14.47 → 16.47px there), so the primary buttons share one
           text style on phones: 14 → 16px here. Bands above 820px
           keep the exact hero-match values declared above. */
        @media (max-width: 820px) {
          .pk-audit-pill { font-size: 16px; }
        }
        @media (max-width: 700px) {
          /* Mobile: roomier frame padding; the whole strip stays the
             tap target. */
          .pk-strip-bar { padding: 16px; }
        }
        /* Dots signal the card row scrolls: centred under the cards
           on mobile and on desktop alike (see the min-width: 901px
           block). Hidden until a band shows them. */
        .pk-dots { display: none; }
        /* The dots carry a wrapper so the live counter can sit over
           them on desktop (Iryna, 2026-12-08). Outside the desktop
           band the wrapper vanishes (display: contents) and the
           over-dots counter stays hidden, so mobile keeps the
           counter beside the label exactly as before. */
        .pk-dots-wrap { display: contents; }
        .pk-count-dots { display: none; }
        .pk-own {
          margin-top: 46px; text-align: center;
          font-size: 16.5px; font-weight: 500; letter-spacing: -0.01em; color: var(--pk-ink);
        }
        @media (max-width: 900px) {
          .pk-grid { grid-template-columns: 1fr; }
          /* Narrower cards (Iryna, 2026-12-02): the next card peeks into
             view, so the row reads as scrollable at a glance. */
          .pk-card { flex-basis: min(320px, 78vw); }
          /* Label row on mobile: label left, counter + arrow opposite. */
          .pk-ways-row { display: flex; align-items: baseline; justify-content: space-between; gap: 16px; }
          .pk-hint { margin-top: 0; }
          /* Cards are tappable in this band (tap advances the track). */
          .pk-card { cursor: pointer; }
          .pk-strip { height: 300px; }
          /* Dot gap 8px -> 16px and the button box is 24px tall with the
             visible pill drawn by ::before (WCAG 2.2 AA 2.5.8, chart
             row 38): the 8px dots measured 8x8px targets. The pill's
             size, colour and width animation are unchanged; only the
             hit area and the spacing between targets grew. */
          .pk-dots { display: flex; justify-content: center; gap: 16px; margin-top: 2px; grid-column: auto; }
          .pk-dot {
            width: 8px; height: 24px; border: none; padding: 0;
            background: transparent; cursor: pointer; position: relative;
            transition: width 0.3s ease;
          }
          .pk-dot::before {
            content: ""; position: absolute; left: 0; right: 0; top: 50%;
            height: 8px; transform: translateY(-50%); border-radius: 999px;
            background: rgba(18, 17, 15, 0.22);
            transition: background-color 0.3s ease;
          }
          .pk-dot-on { width: 22px; }
          .pk-dot-on::before { background: var(--pk-ink); }
        }
        /* Desktop label row + dots (Iryna, 2026-12-08): the counter
           leaves its stacked spot under the label. The hint becomes
           the rest of the label's row — a drawn arrow (hairline
           shaft, small chevron head, the label's muted tone) running
           from the label toward the cards, ending where the
           headline's text ends: the arrow's width is the headline's
           second line ("or workflow?") measured in em of the
           headline's own clamp() size, minus the label and the 24px
           gap — the line measures 5.3719em, the label 176.59px, so
           at the 58px cap the arrow is 110.99px and in the fluid
           band 22.111vw - 200.59px. The live counter sits over the
           pagination dots, in the compact 1/5 form, 8px above the
           dots, and the counter + dots cluster is centred under the
           visible width of the cards (the dots wrap spans the
           track's own grid column, so centring in the wrap centres
           on the track's visible viewport — Iryna, 2026-12-08; it
           was right-aligned to the track's edge earlier that day).
           The dots join the desktop layout under the track — the
           same pills as mobile, same active tracking and click
           scroll, duplicated here so the mobile rules stay
           untouched. */
        @media (min-width: 901px) {
          .pk-ways-row { display: flex; align-items: flex-start; gap: 24px; }
          .pk-ways-label { flex: none; }
          .pk-hint {
            flex: 1 1 auto; display: block;
            margin-top: 0; padding-top: 4px;
          }
          .pk-arrow {
            display: flex; align-items: center; color: var(--pk-muted);
            width: min(110.99px, calc(22.111vw - 200.59px));
          }
          .pk-arrow-shaft { flex: 1 1 auto; height: 1px; background: currentColor; }
          .pk-arrow-head { flex: none; display: block; }
          .pk-count { display: none; }
          .pk-hint-sm { display: none; }
          .pk-dots-wrap { display: block; grid-column: 2; }
          .pk-count-dots {
            display: block; text-align: center; margin-bottom: 8px;
            font-size: 11.5px; font-weight: 600; letter-spacing: 0.14em;
            text-transform: uppercase; color: var(--pk-muted);
          }
          .pk-dots {
            display: flex; justify-content: center;
            gap: 16px; margin-top: 0;
          }
          .pk-dot {
            width: 8px; height: 24px; border: none; padding: 0;
            background: transparent; cursor: pointer; position: relative;
            transition: width 0.3s ease;
          }
          .pk-dot::before {
            content: ""; position: absolute; left: 0; right: 0; top: 50%;
            height: 8px; transform: translateY(-50%); border-radius: 999px;
            background: rgba(18, 17, 15, 0.22);
            transition: background-color 0.3s ease;
          }
          .pk-dot-on { width: 22px; }
          .pk-dot-on::before { background: var(--pk-ink); }
        }
      `}</style>
      <div className="pk-wrap">
        <div className="pk-grid">
          <div className="pk-intro">
            <span className="pk-eyebrow">Services</span>
            <h2 className="pk-h">
              Custom site, agent
              <br />
              <span className="pk-g">or workflow?</span>
            </h2>
            <div className="pk-ways-row">
              <div className="pk-ways-label">WAYS TO WORK WITH ME</div>
              <div className="pk-hint" aria-label={`Card ${activeCard + 1} of ${PLANS.length}`}>
                <span className="pk-arrow" aria-hidden="true">
                  <span className="pk-arrow-shaft" />
                  <svg className="pk-arrow-head" width="7" height="11" viewBox="0 0 7 11" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="1.5 1.5 5.5 5.5 1.5 9.5"></polyline>
                  </svg>
                </span>
                <span className="pk-count">{activeCard + 1}{compactCount ? '/' : ' / '}{PLANS.length}</span>
                <svg className="pk-hint-sm" aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="3" y1="12" x2="21" y2="12"></line>
                  <polyline points="14 5 21 12 14 19"></polyline>
                </svg>
              </div>
            </div>
          </div>

          <div
            className="pk-track"
            tabIndex={0}
            aria-label="Plans, scroll horizontally"
            ref={trackRef}
            onScroll={handleTrackScroll}
          >
            {PLANS.map((plan, i) => (
              <article className={i === activeCard ? 'pk-card pk-card-on' : 'pk-card'} key={plan.name} onClick={handleCardTap(i)}>
                <div className="pk-card-top">
                  <div className="pk-card-name">{plan.name}</div>
                  <div className="pk-price-row">
                    {plan.price.startsWith('$') ? <span className="pk-price-from">From</span> : null}
                    <span className="pk-price">{plan.price}</span>
                    <span className="pk-price-per">{plan.per}</span>
                  </div>
                  <p className="pk-card-desc">{plan.desc}</p>
                </div>
                <div className="pk-scope-label">Scope</div>
                <ul className="pk-scope">
                  {plan.scope.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="pk-card-note">{plan.note}</p>
                <a
                  className="pk-card-btn"
                  href="#contact-form"
                >
                  {plan.cta}
                  <svg aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'translateY(-0.5px)' }}>
                    <line x1="7" y1="17" x2="17" y2="7"></line>
                    <polyline points="7 7 17 7 17 17"></polyline>
                  </svg>
                </a>
              </article>
            ))}
          </div>

          <div className="pk-dots-wrap">
            <span className="pk-count-dots" aria-hidden="true">{activeCard + 1}{compactCount ? '/' : ' / '}{PLANS.length}</span>
            <div className="pk-dots">
              {PLANS.map((plan, i) => (
                <button
                  key={plan.name}
                  type="button"
                  className={`pk-dot${i === activeCard ? ' pk-dot-on' : ''}`}
                  aria-label={`Show ${plan.name}`}
                  aria-current={i === activeCard}
                  onClick={() => goToCard(i)}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="pk-own">You own everything: code, domain, hosting, accounts.</div>
      </div>

      <div className="pk-strip">
        <a className="pk-strip-hit" href="#contact-form" aria-label="Ask about an audit — $350 CAD, fully credited toward your build within 30 days">
          <span className="pk-strip-stack">
            <span className="pk-strip-bar">
              <span className="pk-strip-text">Not sure where to start? Ask about a $350 CAD audit — fully credited toward your build within 30 days</span>
            </span>
            <span className="pk-audit-pill">
              Ask about an audit
              <svg aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'translateY(-0.5px)' }}>
                <line x1="7" y1="17" x2="17" y2="7"></line>
                <polyline points="7 7 17 7 17 17"></polyline>
              </svg>
            </span>
          </span>
        </a>
      </div>
    </section>
  );
}

import type { Metadata, Viewport } from 'next';
import '../portfolio-home.css';
import Header from '../components/Header';
import HeroV2 from '../v2/components/HeroV2';
import PdCases from '../v2/components/PdCases';
import Testimonial from '../v2/components/Testimonial';
import HowIWork from '../v2/components/HowIWork';
import Faq from '../v2/components/Faq';
import PdAbout from '../v2/components/PdAbout';
import ClosingFooter from '../v2/components/ClosingFooter';
import ScrollReveal from '../v2/components/ScrollReveal';
import ClientWrapper from '../components/ClientWrapper';

/* Product Designer & Builder page (chart row 45, 2026-12-09): the
   homepage copied as the base — same sections and design system —
   with the row's changes only: the hero carries the Product Designer
   headline and subline, the pricing section is not rendered, the
   cases are the three full case studies with Read-case-study links,
   and How I work runs her real product process. All other copy is
   the homepage's, unchanged; she revises copy herself later. */

/* Iryna 2026-12-25, senior debug: the page itself was already
   pure white (her screenshot's dominant pixel is 255,255,255);
   the grey was Safari's own chrome — the scroll-edge gradient
   under the status bar and the Liquid Glass toolbar. Root cause:
   viewportFit 'cover' laid the page under both bars, and on
   mobile nothing opaque is fixed at either edge (the header is
   position:relative <=900px; the only fixed layer is the
   transparent cursor-trail canvas), so iOS had no solid white
   to extend into its bars and shaded them grey. Body/theme
   fixes could not change that. Without 'cover' Safari reserves
   its bars and paints them from the white body/theme-color;
   no CSS on this page uses safe-area insets, so nothing shifts.
   pd-grey-root. Codex fix 2026-12-25: cover restored
   with white safe-area padding below, so the page itself
   paints white under both Safari bars. pd-codex-safearea */
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: 'var(--ds-surface)',
  colorScheme: 'light',
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: 'Iryna Sheremeta — Product Designer & Builder',
  description: 'Product Designer & Builder for AI-native teams. From problem to solution - end-to-end.',
  alternates: { canonical: 'https://www.irynasheremeta.com/product-designer' },
  openGraph: {
    title: 'Iryna Sheremeta — Product Designer & Builder',
    description: 'I take a messy problem and turn it into a live solution - end-to-end.',
    url: 'https://www.irynasheremeta.com/product-designer',
    type: 'website',
  },
};

/* How I work copy (chart row 47, 2026-12-09): the intro and the
   four steps are the row's text verbatim — design-engineer /
   vibes-designer framing, no company names. */
const PD_INTRO = '';
const PD_STEPS = [
  { num: '01', text: 'Start from the problem — competitors, pain points, real users. No perfect spec? I write the spec by building the first version.' },
  { num: '02', text: 'Prototype in code, fast. My delivery is a live link, not a deck — Figma is for strategy and assets, the product is the source of truth.' },
  { num: '03', text: 'Design from feedback — user interviews, real usage, edge cases — until it feels ready. Detail and feel are the job, not decoration.' },
  { num: '04', text: 'Ship to production and keep learning from the live product. Agents do the repetitive work; judgement stays mine.' },
];

/* About-me FAQ (Iryna, 2026-12-19): not a client FAQ and not the
   automation frame — five questions that reveal her as a product
   designer who builds: what she notices, how she chooses what to
   design first, how she handles disagreement, what running her own
   business taught her, and where AI stops and her judgement starts. */
const PD_FAQS = [
  {
    question: 'What do you notice in a product that others miss?',
    answer:
      'I notice where people hesitate, abandon, or invent a workaround. That moment usually tells me more than the brief. I start with the friction, then work back to the screen, flow, or feature that should remove it.',
  },
  {
    question: 'How do you decide what to design first?',
    answer:
      'I look for the riskiest assumption between the business goal and the user need. If we are wrong there, polish will not save it. I prototype that part first, in code, so the team can react to a real product instead of debating a mockup.',
  },
  {
    question: 'What do you do when you disagree with the brief?',
    answer:
      'I do not argue from taste. I check the problem, talk to users, look at competitors, and bring back evidence. If the brief is right, I design it well. If it solves the wrong thing, I say so before we spend weeks building it.',
  },
];

export default function ProductDesignerPage() {
  return (
    <ClientWrapper>
      <div className="v2-theme portfolio-home pd-page" style={{ backgroundColor: 'var(--ds-surface)' }}>
        <ScrollReveal />
        <script dangerouslySetInnerHTML={{ __html: "(function(){function init(){var f=document.querySelector('footer#contact');if(!f||!('IntersectionObserver' in window))return;var m=document.querySelector('meta[name=theme-color]');var io=new IntersectionObserver(function(es){es.forEach(function(e){var on=e.isIntersecting;document.documentElement.classList.toggle('pd-at-contact',on);if(m)m.setAttribute('content',on?'#121316':'var(--ds-surface)');});},{rootMargin:'0px 0px -55% 0px'});io.observe(f);}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();})();" }} />
        {/* Skip link (WCAG 2.2 AA, chart row 38): styles in index.css. */}
        <a className="skip-link" href="#main-content">Skip to main content</a>
        {/* Fix #8 (Iryna, 2026-12-09 13:52): this page's section
            grounds diverge from the homepage's — How I Work drops
            its beige, About Me goes matte black, and the closing
            footer closes on clean white like the hero, with its
            headline cut to the second sentence. Every rule is
            scoped to .pd-page; the shared components and the
            homepage keep their defaults. */}
        <style>{`/*  =====================================================
             PRODUCT DESIGNER DESIGN SYSTEM — LOCKED v1.2, SITE-WIDE v2.0, 2026-12-28
             White first. Pink earns it. Serif acts, sans reads.
             Measure glyphs, never boxes. One chip everywhere.
             Values live site-wide in design-tokens.css
             (--ds-*); this scoped .pd-page layer aliases them
             and carries page sizes/spacing/optical values.
             Shared components read the same tokens and are
             never edited for a pd-only change.
             New work uses these tokens, never a new literal.
             A value that is not here becomes a named token
             first (with Iryna's word) or it does not ship.
             v1.2: dead override layers pruned (cascade losers,
             selectors matching nothing on this page, dated
             history comments); five visual decisions applied —
             small text muted for AA, contact tracking = hero,
             cool grey family, one pink var(--ds-pink), harmonised
             success/error for the black contact ground.
             Full spec: src/app/product-designer/DESIGN_SYSTEM.md
             Breakpoints stay literal (media queries cannot read
             var()). Safari canvas white stays literal. Mask var(--ds-black)
             is alpha. Data-URI icon strokes cannot read var().
             pd-design-system-v12-1228 ds-design-system-v2-1228
             =====================================================  */
          html:has(body .v2-theme.pd-page), .pd-page {
            /* Colour — ink, grounds, greys */
            --pd-ink: var(--ds-ink);
            --pd-ink-95: rgba(18, 19, 22, 0.95);
            --pd-ink-90: rgba(18, 19, 22, 0.9);
            --pd-ink-80: rgba(18, 19, 22, 0.8);
            --pd-ink-65: rgba(18, 19, 22, 0.65);
            --pd-ink-38: rgba(18, 19, 22, 0.38);
            --pd-ink-28: rgba(18, 19, 22, 0.28);
            --pd-ink-16: rgba(18, 19, 22, 0.16);
            --pd-ink-14: rgba(18, 19, 22, 0.14);
            --pd-bg: var(--ds-surface);
            --pd-on-dark-strong: var(--ds-on-dark-strong);
            --pd-header: var(--ds-header);
            --pd-line: var(--ds-line);
            --pd-on-dark: var(--ds-on-dark);
            --pd-silver: var(--ds-silver);
            --pd-muted: var(--ds-muted);
            --pd-faint: var(--ds-faint);
            --pd-grey-88: var(--ds-grey-88);
            --pd-grey-71: var(--pd-silver);
            --pd-grey-4a: var(--ds-grey-4a);
            --pd-cta-ink: var(--pd-grey-4a); /* hero CTA text: grey-black, silver family closer to black (pd-hero-cta-ink-1228) */
            /*  Colour — one pink. --pd-pink / --pd-accent are the same
               var(--ds-pink) (3.00:1, large text and graphics only);
               tints below are its washes, not second pinks.  */
            --pd-pink: var(--ds-pink);
            --pd-accent: var(--ds-pink);
            --pd-accent-soft: var(--ds-pink-soft);
            --pd-accent-mid: var(--ds-pink-mid);
            --pd-accent-line: var(--ds-pink-line);
            --pd-accent-pale: var(--ds-pink-pale);
            --pd-accent-icon: var(--ds-pink);
            --pd-accent-wash-soft: var(--ds-pink-wash);
            --pd-faq-line: var(--ds-faq-line);
            --pd-faq-bg: var(--ds-faq-bg);
            --pd-success: var(--ds-success);
            --pd-error: var(--ds-error);
            /* Type — two families only. Serif carries headlines
               and every button; sans carries body, nav, FAQ. */
            --pd-font-serif: var(--font-newsreader), Georgia, serif; /* one Newsreader source only (preloaded next/font): the literal family also loaded via the Google stylesheet swapped a second time and shook headline/buttons on load (pd-hero-font-single-source-1228) */
            --pd-font-sans: var(--font-jakarta), 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            --pd-text-xs: 11px;
            --pd-text-hint-mobile: 11.5px;
            --pd-text-sm: 13px;
            --pd-text-chip: 14.175px;
            /* Desktop story-chip text +10% 2026-12-28 (Iryna,
               marker pd-chip-desktop-text-1228): derived from the
               mobile/base chip size, never a fresh literal.
               14.175px x 1.1 = 15.5925px at >=901px; mobile
               keeps --pd-text-chip. */
            --pd-text-chip-desktop: calc(var(--pd-text-chip) * 1.1);
            --pd-text-body-mobile: 16px;
            --pd-text-body: 17px;
            --pd-text-body-lg: 18px;
            --pd-text-faq: 18.5px;
            --pd-text-lead: 20px;
            --pd-text-h2-mobile: 28.8px;
            --pd-text-h2: clamp(46px, 3.9vw, 56px);
            --pd-text-section-h: clamp(28.8px, 3.36vw, 46.4px);
            --pd-h1: 50.4px;
            --pd-h1-band: 42.96px;
            --pd-h1-desktop: 81.774px;
            --pd-h1-fluid: 6.217vw;
            --pd-contact-h-fluid: 3.832vw;
            --pd-contact-h-fluid-mobile: 8.208vw;
            --pd-contact-h-mobile: 34px;
            /*  Buttons — one CTA system. Primary, secondary and contact
               share size, tracking and line-height, aligned by
               baseline; primary/contact weight 500, secondary one
               touch lighter at 400 (marker pd-secondary-400-1228).
               --pd-text-btn is the legacy 16px base the
               icon math derives from; rendered CTA size is
               --pd-cta-size. Do not "fix" one into the other.  */
            --pd-text-btn: 16px;
            --pd-cta-size: 19px;
            --pd-cta-gap: 7px;
            --pd-cta-pad-x: 28.84px;
            --pd-cta-pad-x-mobile: 31.08px;
            --pd-cta-optical: 2px;
            --pd-cta-underline: 1.5px;
            --pd-cta-underline-offset: 7px;
            /* Button tracking tightened a touch 2026-12-28 (0.02em ->
               0.015em, marker pd-btn-tracking-1228): primary, secondary,
               face-cta and contact all read this one token. */
            --pd-tracking-btn: 0.015em;
            /* Eyebrow chip — one chip everywhere */
            --pd-eyebrow-weight: 600;
            --pd-eyebrow-tracking: 0.14em;
            --pd-eyebrow-pad-y: 4px;
            --pd-eyebrow-pad-x: 10px;
            --pd-eyebrow-gap: 24px;
            --pd-chip-pad-top: 12px;
            --pd-chip-pad-bottom: 8px;
            --pd-chip-height: 36px;
            /* Tracking + leading */
            /* Hero body a tiny bit more spacious again 2026-12-28
               (-0.006em -> -0.003em, marker pd-hero-body-tracking2-1228):
               hero only, not a global body tracking. */
            --pd-tracking-hero-body: -0.003em;
            --pd-tracking-tight: -0.015em;
            --pd-tracking-tight-2: -0.012em;
            --pd-tracking-body: -0.01em;
            --pd-tracking-hint: 0.32em;
            --pd-tracking-hint-mobile: 0.26em;
            --pd-leading-none: 1;
            --pd-leading-h1: 0.888;
            --pd-leading-tight: 1.08;
            --pd-leading-snug: 1.15;
            --pd-leading-heading: 1.18;
            --pd-leading-body: 1.45;
            --pd-leading-loose: 1.6;
            --pd-leading-looser: 1.65;
            --pd-weight-light: 300;
            --pd-weight-regular: 400;
            --pd-weight-medium: 500;
            --pd-weight-semibold: 600;
            /* Spacing — section rhythm + scale. Section top to
               eyebrow chip is --pd-section + 3px optical, equal
               on About / Testimonial / Contact (59 mobile /
               99 desktop settled). Scale steps are the values
               already live; a new step needs a reason. */
            --pd-section: clamp(56px, 7vw, 96px);
            --pd-case-gap: 64px;
            /* Testimonial body measure, desktop only: 890px
               widened 10% to 979px, then cut 5% to 930px
               (979 x 0.95, Iryna, 2026-12-28, marker
               pd-testimonial-measure-5-1228). Mobile keeps
               the full column; quote measure is separate. */
            --pd-measure-testimonial-body: 930px;
            --pd-gutter: clamp(20px, 6.1vw, 107px);
            --pd-gutter-pct: 6.1%;
            --pd-space-2: 2px;
            --pd-space-4: 4px;
            --pd-space-5: 5px;
            --pd-space-7: 7px;
            --pd-space-8: 8px;
            --pd-space-10: 10px;
            --pd-space-12: 12px;
            --pd-space-14: 14px;
            --pd-space-16: 16px;
            --pd-space-20: 20px;
            --pd-space-24: 24px;
            --pd-space-28: 28px;
            --pd-space-32: 32px;
            --pd-space-36: 36px;
            --pd-space-40: 40px;
            --pd-space-44: 44px;
            --pd-space-48: 48px;
            --pd-space-52: 52px;
            --pd-space-56: 56px;
            --pd-space-64: 64px;
            --pd-space-72: 72px;
            --pd-space-88: 88px;
            --pd-space-96: 96px;
            --pd-space-128: 128px;
            /* Shape + motion */
            --pd-radius-pill: 999px;
            --pd-hairline: 1px;
            --pd-motion: 0.35s;
            --pd-motion-slow: 0.7s;
            --pd-motion-reveal: 0.85s;
            --pd-motion-chip: 1.8s;
            --pd-ease: cubic-bezier(0.16, 1, 0.3, 1);
            /* Sea arch window (Iryna 2026-12-28, marker
               pd-sea-arch-1228): barely-there arched sea view
               behind the desk. Opacity is the approved mockup
               value; the ivory line is the mockup arch outline,
               not a palette colour. Only curtain + waves move. */
            --pd-sea-arch-opacity: 0.78; /* raised from 0.46, too faded (Iryna 2026-12-28) */
            --pd-sea-arch-line: rgba(226, 218, 205, 0.55);
            --pd-motion-sea-curtain: 9s;
            --pd-motion-sea-waves: 6s;
          }
          .pd-page .hw-section { background: var(--pd-bg) !important; }
          @media (min-width: 1201px) {
            html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-name-group {
              transform: translateX(-15px) !important;
            }
            html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside {
              transform: translateX(-15px) !important;
            }
          }
          @media (min-width: 901px) {
            html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .pd-hero-fade-left {
              background:
                radial-gradient(ellipse 38% 36% at 0% 0%,
                  rgba(255, 255, 255, 0.95) 0%,
                  rgba(255, 255, 255, 0.55) 34%,
                  rgba(255, 255, 255, 0.18) 56%,
                  rgba(255, 255, 255, 0) 74%),
                radial-gradient(ellipse 38% 36% at 0% 100%,
                  rgba(255, 255, 255, 0.95) 0%,
                  rgba(255, 255, 255, 0.55) 34%,
                  rgba(255, 255, 255, 0.18) 56%,
                  rgba(255, 255, 255, 0) 74%),
                linear-gradient(to right,
                  var(--pd-bg) 0%,
                  rgba(255, 255, 255, 0.90) 3%,
                  rgba(255, 255, 255, 0.66) 7%,
                  rgba(255, 255, 255, 0.40) 12%,
                  rgba(255, 255, 255, 0.22) 17%,
                  rgba(255, 255, 255, 0.12) 23%,
                  rgba(255, 255, 255, 0.06) 30%,
                  rgba(255, 255, 255, 0.03) 38%,
                  rgba(255, 255, 255, 0.012) 47%,
                  rgba(255, 255, 255, 0) 58%) !important;
            }
          }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-statement .headline-line:first-child .pd-hl,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-statement .headline-line:nth-child(2) .pd-hl {
            color: var(--pd-accent) !important;
            -webkit-text-fill-color: var(--pd-accent) !important;
          }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-statement .headline-line:first-child .pd-hl .pd-hl-peach {
            color: var(--pd-accent) !important;
            -webkit-text-fill-color: var(--pd-accent) !important;
          }
          .pd-page .hw-wrap { text-align: left; }
          .pd-page .hw-intro { margin-left: 0; margin-right: 0; }
          .pd-page .hw-intro-sub { margin-left: 0; margin-right: 0; }
          .pd-page .hw-steps { text-align: left; }
          .pd-page .hw-intro-sub {
            font-size: var(--pd-text-body) !important;
            font-weight: var(--pd-weight-medium) !important;
            line-height: var(--pd-leading-body) !important;
            letter-spacing: var(--pd-tracking-body) !important;
            color: var(--pd-ink) !important;
          }
          .pd-page .hw-text {
            font-size: var(--pd-text-body) !important;
            font-weight: var(--pd-weight-regular) !important;
            line-height: var(--pd-leading-loose) !important;
            letter-spacing: normal !important;
          }
          html body .v2-theme.pd-page section.hw-section h2.hw-h,
          html body .v2-theme.pd-page section.hw-section h2.hw-h *,
          html body .v2-theme.pd-page section.fq-section h2.fq-h,
          html body .v2-theme.pd-page .tm-quote,
          html body .v2-theme.pd-page .cf-h,
          html body .v2-theme.pd-page .cf-h .cf-fix,
          html body .v2-theme.pd-page .cf-h .cf-mid,
          html body .v2-theme.pd-page .cf-h .cf-tail {
            color: var(--pd-faint) !important;
            -webkit-text-fill-color: var(--pd-faint) !important;
          }
          html body .v2-theme.pd-page .tm-name {
            -webkit-text-fill-color: var(--pd-faint) !important;
          }
          .pd-page .hw-eyebrow::before,
          .pd-page .fq-eyebrow::before,
          .pd-page .tm-eyebrow::before,
          .pd-page .ac-eyebrow::before,
          .pd-page .cf-eyebrow::before {
            content: none !important;
          }
          .pd-page .hw-eyebrow,
          .pd-page .fq-eyebrow,
          .pd-page .tm-eyebrow,
          .pd-page .ac-eyebrow,
          .pd-page .cf-eyebrow {
            position: relative;
          }
          .pd-page .hw-eyebrow,
          .pd-page .fq-eyebrow,
          .pd-page .tm-eyebrow,
          .pd-page .ac-eyebrow,
          .pd-page .cf-eyebrow {
            border-color: var(--pd-accent-soft) !important;
          }
          .pd-page .cf-eyebrow {
            margin-bottom: var(--pd-space-36) !important;
          }
          .pd-page .hw-step {
            border-top-color: var(--pd-accent-soft) !important;
          }
          .pd-page .pd-result-card {
            display: none !important;
          }
          @media (min-width: 761px) {
            .pd-page .pd-cases .ac-card {
              width: 115% !important;
              margin-left: -7.5% !important;
              transform: scale(1.1) !important;
              transform-origin: center center !important;
            }
          }
          html body .v2-theme.pd-page footer#contact.cf-footer::before {
            content: '';
            width: 75%;
            height: 2px;
            margin: 0 auto var(--pd-space-24);
            background: var(--pd-accent-soft);
          }
          html body .v2-theme.pd-page .cf-h .cf-tail {
            color: var(--pd-ink-80) !important;
            -webkit-text-fill-color: var(--pd-ink-80) !important;
          }
          html body .v2-theme.pd-page .cf-h .cf-fix {
            color: var(--pd-ink-80) !important;
            -webkit-text-fill-color: var(--pd-ink-80) !important;
          }
          html body .v2-theme.pd-page .cf-h .cf-mid {
            color: var(--pd-faint) !important;
            -webkit-text-fill-color: var(--pd-faint) !important;
          }
          html body .v2-theme.pd-page .cf-h .cf-tail-ink {
            color: var(--pd-ink-80) !important;
            -webkit-text-fill-color: var(--pd-ink-80) !important;
          }
          .pd-page .pd-result-phrase {
            color: var(--pd-muted) !important;
            -webkit-text-fill-color: var(--pd-muted) !important;
          }
          .v2-theme.pd-page #how-it-works.hw-section {
            padding-top: calc((var(--section-entry-space, 5.1rem) - var(--pd-space-40)) * 2) !important;
          }
          .pd-page .am-section {
            --am-ink: var(--pd-on-dark);
            --am-muted: var(--pd-on-dark);
            --am-gray: var(--pd-faint);
            background: var(--pd-ink) !important;
            color: var(--pd-on-dark) !important;
          }
          .pd-page .cf-cols {
            flex-direction: column !important;
            align-items: center !important;
            gap: var(--pd-space-72) !important;
            width: min(680px, 100%) !important;
            max-width: 680px !important;
            margin-left: auto !important;
            margin-right: auto !important;
            text-align: center !important;
          }
          @media (min-width: 1700px) {
            .pd-page .cf-cols { width: min(680px, calc(100% - 64px)) !important; }
          }
          .pd-page .cf-left,
          .pd-page .cf-right {
            flex: none !important;
            width: 100% !important;
          }
          .pd-page .cf-right { padding-top: 0 !important; }
          .pd-page .cf-h { text-align: center !important; }
          .pd-page .cf-h .cf-fix {
            margin-left: auto !important;
            margin-right: auto !important;
          }
          .pd-page .cf-form {
            margin-top: 0 !important;
            max-width: 560px !important;
            margin-left: auto !important;
            margin-right: auto !important;
            text-align: left !important;
          }
          .pd-page .cf-status { text-align: center !important; }
          .pd-page .cf-h {
            font-family: var(--pd-font-serif) !important;
            font-style: normal !important;
            font-weight: var(--pd-weight-regular) !important;
            font-size: var(--pd-h1) !important;
            line-height: var(--pd-leading-none) !important;
            letter-spacing: var(--pd-tracking-tight-2) !important;
          }
          .pd-page .cf-h .cf-fix,
          .pd-page .cf-h .cf-mid,
          .pd-page .cf-h .cf-tail {
            font-family: inherit !important;
            font-style: normal !important;
            font-weight: var(--pd-weight-regular) !important;
            font-size: inherit !important;
            line-height: inherit !important;
            letter-spacing: inherit !important;
          }
          @media (min-width: 901px) and (max-width: 1200px) {
            .pd-page .cf-h { font-size: var(--pd-contact-h-fluid) !important; letter-spacing: var(--pd-tracking-tight) !important; }
          }
          @media (min-width: 821px) and (max-width: 900px) {
            .pd-page .cf-h { font-size: var(--pd-h1-band) !important; letter-spacing: var(--pd-tracking-tight) !important; }
          }
          @media (min-width: 601px) and (max-width: 820px) {
            .pd-page .cf-h { font-size: var(--pd-h1) !important; line-height: 0.90 !important; letter-spacing: -0.025em !important; }
          }
          @media (max-width: 600px) {
            .pd-page .cf-h { font-size: var(--pd-contact-h-fluid-mobile) !important; line-height: 0.90 !important; letter-spacing: 0 !important; }
          }
          .pd-page .cf-h .cf-fix {
            margin-top: 0 !important;
          }
          .pd-page .cf-h .cf-tail {
            display: block;
            margin-top: 0.85em;
          }
          @media (min-width: 821px) {
            .pd-page .cf-h .cf-tail { margin-top: 0.85em; }
          }
          .pd-page .cf-status-success { color: var(--pd-success) !important; }
          .pd-page .cf-status-error { color: var(--pd-error) !important; }
          .pd-page .fq-section {
            --fq-bg: var(--pd-accent-soft);
            --fq-line: var(--pd-faq-line);
            --fq-line-soft: var(--pd-accent-pale);
            background: linear-gradient(to bottom, var(--pd-bg) 0%, var(--pd-bg) 18%, var(--pd-accent-wash-soft) 48%, var(--pd-accent-wash-soft) 100%) !important;
          }
          .pd-page .fq-wrap { text-align: center; }
          .pd-page .fq-head {
            justify-content: center;
            text-align: center;
          }
          .pd-page .fq-box {
            width: 60%;
            margin-left: auto;
            margin-right: auto;
            text-align: left;
          }
          @media (max-width: 900px) {
            .pd-page .fq-box { width: 100%; }
          }
          .pd-page .cf-btn {
            background: linear-gradient(315deg, var(--ds-cta-peach-4) 0%, var(--ds-cta-cream) 100%) !important;
            border: none !important;
            border-width: 0 !important;
            padding: 17px 34px !important;
          }
          .pd-page .cf-btn:hover {
            background: linear-gradient(315deg, var(--ds-cta-peach-3) 0%, var(--pd-bg) 100%) !important;
          }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside .face-cta,
          html body .v2-theme.pd-page .cf-btn {
            border-color: var(--pd-accent-soft) !important;
          }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary:hover,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside .face-cta:hover,
          html body .v2-theme.pd-page .cf-btn:hover {
            border-color: var(--pd-accent-pale) !important;
          }
          .pd-page .cf-footer {
            background: var(--pd-ink) !important;
            color: var(--pd-on-dark-strong) !important;
          }
          .pd-page .cf-h,
          .pd-page .cf-h .cf-fix,
          .pd-page .cf-h .cf-mid,
          .pd-page .cf-h .cf-tail,
          .pd-page .cf-h .cf-tail-ink {
            color: rgba(244, 241, 236, 0.8) !important;
            -webkit-text-fill-color: rgba(244, 241, 236, 0.8) !important;
          }
          .pd-page .cf-h .cf-key,
          .pd-page .cf-h .cf-tail-ink {
            color: var(--pd-accent-soft) !important;
            -webkit-text-fill-color: var(--pd-accent-soft) !important;
          }
          .pd-page .cf-field label { color: var(--pd-on-dark) !important; }
          .pd-page .cf-field input,
          .pd-page .cf-field textarea {
            color: var(--pd-on-dark-strong) !important;
            border-bottom-color: rgba(244, 241, 236, 0.28) !important;
          }
          .pd-page .cf-field input:focus,
          .pd-page .cf-field textarea:focus {
            border-bottom-color: rgba(244, 241, 236, 0.65) !important;
          }
          .pd-page .cf-field input::placeholder,
          .pd-page .cf-field textarea::placeholder {
            color: rgba(244, 241, 236, 0.5) !important;
          }
          .pd-page .cf-alt,
          .pd-page .cf-copy { color: var(--pd-on-dark) !important; }
          .pd-page .cf-copy:hover { color: var(--pd-on-dark-strong) !important; }
          .pd-page .cf-li, .pd-page .cf-top { color: var(--pd-grey-88) !important; }
          .pd-page .cf-li:hover, .pd-page .cf-top:hover { color: var(--pd-on-dark) !important; }
          html body .v2-theme.pd-page footer#contact.cf-footer::before {
            display: none !important;
          }
          .pd-page .hw-h,
          .pd-page .fq-h,
          .pd-page .tm-quote {
            font-family: var(--pd-font-serif);
            font-weight: var(--pd-weight-regular);
            line-height: var(--pd-leading-none);
            letter-spacing: -0.005em;
          }
          @media (max-width: 760px) {
            .pd-page .pd-cases .ac-card {
              width: 122% !important;
              margin-left: -11% !important;
            }
          }
          .pd-page .cf-h .cf-fix { font-size: 1.18em !important; }
          .pd-page .cf-h .cf-tail { font-size: 0.847em !important; }
          .pd-page .pd-stories { padding-top: clamp(var(--pd-space-40), 6vw, var(--pd-space-88)) !important; padding-bottom: clamp(var(--pd-space-72), 8vw, 110px) !important; }
          .pd-page .ac-eyebrow,.pd-page .hw-eyebrow,.pd-page .fq-eyebrow,.pd-page .tm-eyebrow{margin-bottom:var(--pd-eyebrow-gap)!important;}
          .pd-page .ac-eyebrow{margin-bottom:calc(var(--pd-eyebrow-gap) * 2)!important;}
          .pd-page .pd-cases,.pd-page .hw-section,.pd-page .fq-section,.pd-page .am-section,.pd-page .tm-section,.pd-page footer#contact.cf-footer{padding-top:0!important;padding-bottom:0!important;}
          .pd-page .hw-section,.pd-page .fq-section{padding-top:var(--pd-section)!important;padding-bottom:var(--pd-section)!important;}
          .pd-page .pd-cases .ac-eyebrow-row{padding-top:calc((var(--pd-section) - 13px) * 2)!important;}
          html body .v2-theme.pd-page .tm-section {
          }
          html body .v2-theme.pd-page .fq-section {
            --fq-bg: var(--pd-faq-bg) !important;
          }
          html body .v2-theme.pd-page footer#contact.cf-footer .cf-h,
          html body .v2-theme.pd-page footer#contact.cf-footer .cf-h .cf-fix,
          html body .v2-theme.pd-page footer#contact.cf-footer .cf-h .cf-mid,
          html body .v2-theme.pd-page footer#contact.cf-footer .cf-h .cf-tail {
            color: var(--pd-bg) !important;
            -webkit-text-fill-color: var(--pd-bg) !important;
          }
          html body .v2-theme.pd-page footer#contact.cf-footer .cf-h .cf-key,
          html body .v2-theme.pd-page footer#contact.cf-footer .cf-h .cf-tail-ink {
            color: var(--pd-accent-line) !important;
            -webkit-text-fill-color: var(--pd-accent-line) !important;
          }
          .pd-page .pd-cases{padding-bottom:var(--pd-section)!important;}
          .pd-page .am-section{padding-top:var(--pd-section)!important;padding-bottom:var(--pd-section)!important;}
          .pd-page .tm-wrap{padding-top:var(--pd-section)!important;padding-bottom:var(--pd-section)!important;}
          .pd-page footer#contact .cf-wrap{padding-top:var(--pd-section)!important;}
          @media(max-width:760px){
            .pd-page{--pd-section:56px;}
            .pd-page .cf-h{text-align:left!important;}
          }
          .pd-page .premium-header { padding-left: var(--pd-gutter-pct) !important; padding-right: var(--pd-gutter-pct) !important; }
          .pd-page .pd-stories .am-wrap { max-width: none !important; padding-left: var(--pd-gutter-pct) !important; padding-right: var(--pd-gutter-pct) !important; }
          .pd-page .tm-wrap { max-width: none !important; padding-left: var(--pd-gutter-pct) !important; padding-right: var(--pd-gutter-pct) !important; }
          html body .v2-theme.pd-page .fq-box { border: none !important; background: transparent !important; }
          html body .v2-theme.pd-page .fq-item { background: transparent !important; }
          @media (max-width: 760px) {
            .pd-page .hw-section { padding-top: calc(var(--pd-section) / 2) !important; }
            .pd-page .fq-head { align-items: center !important; text-align: center !important; } .pd-page .fq-h { text-align: center !important; }
            .pd-page .fq-q { font-size: var(--pd-text-body) !important; }
          }
          @media (max-width: 900px) {
            html body .v2-theme.pd-page .pd-hero-fade-left { display: none !important; }
          }
          html { scroll-behavior: smooth; }
          @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
          html, body {
            overflow-x: clip !important;
            overflow-y: visible !important;
            height: auto !important;
            touch-action: pan-y !important;
          }
          .pd-page .pd-hero-media,
          .pd-page .pd-hero-media video {
            touch-action: pan-y !important;
          }
          .pd-page .pd-hero-media video {
            pointer-events: none !important;
          }
          .pd-page footer#contact .cf-h,
          .pd-page footer#contact .cf-h .cf-fix,
          .pd-page footer#contact .cf-h .cf-tail {
            font-size: 63px !important;
            line-height: 1.034 !important;
            letter-spacing: normal !important;
          }
          @media (max-width: 600px) {
            .pd-page footer#contact .cf-h,
            .pd-page footer#contact .cf-h .cf-fix,
            .pd-page footer#contact .cf-h .cf-tail {
              font-size: 10.26vw !important;
              line-height: 1.022 !important;
            }
          }
                  @media (min-width: 901px) {
            .pd-page .cf-wrap { max-width: none !important; } .pd-page .cf-cols { width: min(920px, calc(100% - 64px)) !important; max-width: 920px !important; }
            .pd-page .cf-left, .pd-page .cf-right { width: 100% !important; max-width: 920px !important; flex: none !important; } .pd-page footer#contact .cf-h { width: 100% !important; max-width: 920px !important; } .pd-page footer#contact .cf-h .cf-fix { width: 100% !important; max-width: 920px !important; font-size: var(--pd-text-h2) !important; line-height: var(--pd-leading-heading) !important; letter-spacing: -0.018em !important; font-family: var(--pd-font-serif) !important; } .pd-page .hero-statement, .pd-page .headline-line { font-family: var(--pd-font-serif) !important; } .pd-page footer#contact .cf-h .cf-tail { font-size: var(--pd-text-h2) !important; line-height: var(--pd-leading-heading) !important; font-family: var(--pd-font-serif) !important; } .pd-page .tm-section { background: #FCEFED !important; } .pd-page .tm-eyebrow { background: var(--pd-bg) !important; } html body .v2-theme.pd-page .tm-quote { color: rgba(0,0,0,0.64) !important; -webkit-text-fill-color: rgba(0,0,0,0.64) !important; }
          }
          .pd-page .pd-hl .pd-hl-peach { color: var(--pd-accent) !important; -webkit-text-fill-color: var(--pd-accent) !important; }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text .hero-statement .headline-line:first-child .pd-hl,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text .hero-statement .headline-line:nth-child(2) .pd-hl,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text .hero-statement .headline-line .pd-hl .pd-hl-peach {
            background: none !important;
            -webkit-background-clip: border-box !important;
            background-clip: border-box !important;
            color: var(--pd-accent) !important;
            -webkit-text-fill-color: var(--pd-accent) !important;
            -webkit-text-stroke-color: var(--pd-ink) !important;
          }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside .face-cta,
          html body .v2-theme.pd-page .cf-btn {
            background: var(--pd-bg) !important;
            border: 1px solid var(--pd-ink-95) !important;
            color: var(--pd-ink-95) !important;
            -webkit-text-fill-color: var(--pd-ink-95) !important;
          }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary .hero-cta-label {
            color: var(--pd-ink-95) !important;
            -webkit-text-fill-color: var(--pd-ink-95) !important;
          }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary:hover,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside .face-cta:hover,
          html body .v2-theme.pd-page .cf-btn:hover {
            background: var(--ds-surface-cool) !important;
            border: 1px solid var(--pd-ink-95) !important;
          }
          html body .v2-theme.pd-page .hw-eyebrow,
          html body .v2-theme.pd-page .fq-eyebrow,
          html body .v2-theme.pd-page .tm-eyebrow,
          html body .v2-theme.pd-page .ac-eyebrow,
          html body .v2-theme.pd-page .cf-eyebrow {
            background: var(--pd-bg) !important;
            border: 1px solid var(--pd-ink-16) !important;
            color: var(--pd-ink-95) !important;
            -webkit-text-fill-color: var(--pd-ink-95) !important;
          }
          html body .v2-theme.pd-page .cf-btn {
            background: linear-gradient(180deg, var(--pd-bg) 0%, var(--pd-accent-mid) 100%) !important;
            border: 1px solid var(--pd-bg) !important;
            color: var(--pd-ink-95) !important;
            -webkit-text-fill-color: var(--pd-ink-95) !important;
            transition: background var(--pd-motion) ease, color var(--pd-motion) ease !important;
          }
          html body .v2-theme.pd-page .cf-btn:hover {
            background: var(--pd-bg) !important;
            border: 1px solid var(--pd-bg) !important;
            color: var(--pd-ink-95) !important;
            -webkit-text-fill-color: var(--pd-ink-95) !important;
          }
          html body .v2-theme.pd-page .fq-hatch { display: none !important; }
          html body .v2-theme.pd-page .fq-list { border-top: none !important; border-bottom: none !important; }
          html body .v2-theme.pd-page .fq-item { border-bottom: none !important; }
          @media (min-width: 1024px) {
            html body .v2-theme.pd-page .cf-row2 { display: block !important; }
          }
          html body .v2-theme.pd-page .pd-hero-media video {
            filter: none !important;
            -webkit-mask-image: none !important;
            mask-image: none !important;
          }
          html body .v2-theme.pd-page .pd-hero-fade-left {
            background: linear-gradient(to right,
              var(--pd-bg) 0%,
              rgba(255,255,255,0.55) 3%,
              rgba(255,255,255,0.22) 7%,
              rgba(255,255,255,0.06) 11%,
              rgba(255,255,255,0) 14%) !important;
          }
          @media (max-width: 900px) {
            html body .v2-theme.pd-page #home#home .pd-hero-fade-left { display: none !important; }
          }
          @media (max-width: 900px) {
            html body .v2-theme.pd-page #home#home .pd-hero-media {
              height: 46vh !important; max-height: 420px !important;
            }
            html body .v2-theme.pd-page #home#home .pd-hero-media { background: var(--pd-bg) !important; }
            html body .v2-theme.pd-page #home#home .pd-hero-fade-bottom { display: none !important; }
          }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-statement,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-statement * {
            color: var(--pd-ink) !important;
            -webkit-text-fill-color: var(--pd-ink) !important;
          }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-body-desktop,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-body-desktop *,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-body-mobile,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-body-mobile * {
            color: var(--pd-grey-71) !important;
            -webkit-text-fill-color: var(--pd-grey-71) !important;
          }
          @media (max-width: 900px) {
          }
          @media (min-width: 901px) {
            html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text {
              max-width: none !important;
            }
          }
          @media (min-width: 901px) {
            html body .v2-theme.pd-page .tm-quote .tm-br { display: block !important; }
          }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text .hero-statement,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text .hero-statement .headline-line,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text .hero-statement .headline-line .pd-hl,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text .hero-statement .headline-line .pd-hl .pd-hl-peach,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text .hero-statement .headline-line span {
            color: var(--pd-accent) !important;
            -webkit-text-fill-color: var(--pd-accent) !important;
          }
          @media (max-width: 900px) {
            html body .v2-theme.pd-page .hw-section { padding-top: calc(var(--pd-section) / 2) !important; }
          }
          @media (max-width: 900px) {
            html body .v2-theme.pd-page #home#home .hero-ctas-outside {
              justify-content: flex-start !important;
              text-align: left !important;
              margin-left: 0 !important;
            }
          }
          html body .v2-theme.pd-page footer#contact .cf-alt { margin-top: 22px !important; padding-bottom: 66px !important; }
          @media (min-width: 901px) {
          }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text .hero-statement .pd-hl .pd-hl-peach {
            color: var(--pd-accent) !important;
            -webkit-text-fill-color: var(--pd-accent) !important;
            -webkit-text-stroke-color: var(--pd-ink) !important;
          }
          html body .v2-theme.pd-page #home#home .pd-hero-media video {
            width: 100% !important; height: 100% !important;
            object-fit: cover !important; object-position: center !important;
            display: block !important;
          }
          html body .v2-theme.pd-page #home#home .pd-hero-white-overlay {
            position: absolute !important; inset: 0 !important;
            pointer-events: none !important;
          }
          @media (min-width: 901px) {
            html body .v2-theme.pd-page .tm-quote { max-width: 1180px !important; }
          }
          html:has(body .v2-theme.pd-page),
          body:has(.v2-theme.pd-page) {
            overscroll-behavior-y: none !important;
          }
          html body .v2-theme.pd-page footer#contact.cf-footer {
            margin-bottom: 0 !important;
            box-shadow: 0 100vh 0 0 var(--pd-ink) !important;
          }
          html.rv-on body .v2-theme.pd-page .am-section[data-reveal],
          html.rv-on body .v2-theme.pd-page footer#contact[data-reveal] {
            opacity: 1 !important;
            transform: none !important;
          }
          html.rv-on body .v2-theme.pd-page .am-section[data-reveal] .am-wrap,
          html.rv-on body .v2-theme.pd-page footer#contact[data-reveal] .cf-cols {
            transition: opacity var(--pd-motion-reveal) var(--pd-ease),
              transform 0.85s cubic-bezier(0.16, 1, 0.3, 1);
          }
          html.rv-on body .v2-theme.pd-page .am-section[data-reveal]:not(.is-in) .am-wrap,
          html.rv-on body .v2-theme.pd-page footer#contact[data-reveal]:not(.is-in) .cf-cols {
            opacity: 0;
            transform: translateY(16px);
          }
          @media (prefers-reduced-motion: reduce) {
            html.rv-on body .v2-theme.pd-page .am-section[data-reveal] .am-wrap,
            html.rv-on body .v2-theme.pd-page footer#contact[data-reveal] .cf-cols {
              opacity: 1 !important;
              transform: none !important;
              transition: none !important;
            }
          }
          @media (min-width: 901px) {
            html body .v2-theme.pd-page #home#home .pd-hero-media {
              position: absolute !important; inset: 0 !important;
              width: 100% !important; height: 100% !important;
              right: auto !important; top: 0 !important;
            }
            html body .v2-theme.pd-page #home#home .pd-hero-media video {
              width: 100% !important; height: 100% !important;
              object-fit: cover !important; object-position: 78% center !important;
            }
            html body .v2-theme.pd-page #home#home .pd-hero-white-overlay {
              background: linear-gradient(90deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.55) 42%, rgba(255,255,255,0.18) 68%, rgba(255,255,255,0) 100%) !important;
            }
          }
          @media (min-width: 761px) {
            html body .v2-theme.pd-page .ac-section { padding-bottom: clamp(110px, 9vw, 170px) !important; }
            html body .v2-theme.pd-page .ac-eyebrow-row { padding-top: clamp(110px, 9vw, 170px) !important; }
          }
          @media (max-width: 900px) {
            html body .v2-theme.pd-page #home#home .pd-hero-media video {
              object-fit: contain !important;
              object-position: left bottom !important;
            }
          }
          @media (max-width: 900px) {
            html body .v2-theme.pd-page #home#home .pd-hero-media {
              margin-top: -720px !important; margin-left: -18% !important; transform: scale(1.625); transform-origin: bottom left;
            }
          }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside a.prefooter-btn-primary,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside a.face-cta {
            background: linear-gradient(180deg, var(--pd-bg), var(--pd-accent-mid)) !important;
            border: 1px solid var(--pd-ink-16) !important;
            color: var(--pd-ink) !important;
          }
          html body .v2-theme.pd-page #home#home .pd-hl-peach { font-weight: var(--pd-weight-regular) !important; animation: none !important; }
@media (max-width: 900px) {
  html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .pd-hero-media {
    transform: none !important;
    max-height: none !important;
  }
  html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .pd-hero-media video {
    object-fit: cover !important;
    object-position: 60% center !important;
    width: 100% !important;
    height: 100% !important;
  }
  html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .pd-hero-white-overlay {
    background: transparent !important;
  }
  html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text .hero-statement .pd-hl .pd-hl-peach {
    font-weight: var(--pd-weight-regular) !important;
    animation: none !important;
  }
}

@media (max-width: 900px) {
  html body .v2-theme.pd-page footer#contact .cf-left {
    text-align: left !important;
    align-items: flex-start !important;
  }
  html body .v2-theme.pd-page footer#contact .cf-eyebrow {
    align-self: flex-start !important;
    text-align: left !important;
  }
  html body .v2-theme.pd-page .fq-section {
    padding-top: var(--pd-section) !important;
  }
  html body .v2-theme.pd-page .fq-head,
  html body .v2-theme.pd-page .fq-box,
  html body .v2-theme.pd-page .fq-list,
  html body .v2-theme.pd-page .fq-item {
    width: auto !important;
    max-width: none !important;
    margin-left: 0 !important;
    margin-right: 0 !important;
    padding-left: 0 !important;
    padding-right: 0 !important;
  }
  html body .v2-theme.pd-page .fq-q,
  html body .v2-theme.pd-page .fq-a {
    padding-left: 0 !important;
    padding-right: 0 !important;
  }
  html body .v2-theme.pd-page .pd-cases {
    padding-bottom: var(--pd-space-28) !important;
  }
  html body .v2-theme.pd-page .pd-track-item:nth-child(4) .pd-case {
    margin-bottom: 0 !important;
  }
  html body .v2-theme.pd-page #how-it-works.hw-section {
    padding-top: var(--pd-section) !important;
  }
}
          @media (min-width: 901px) {
            html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside a.prefooter-btn-primary,
            html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside a.face-cta {
              font-size: calc(1em + 2px) !important;
            }
          }
          @media (min-width: 901px) {
            html body .v2-theme.pd-page .pd-cases .ac-card {
              flex: 0 0 auto !important;
            }
            html body .v2-theme.pd-page .pd-cases .ac-eyebrow-row {
              margin-bottom: var(--pd-space-24) !important;
              padding-bottom: 0 !important;
            }
          }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside a {
            font-size: var(--pd-text-body) !important;
            line-height: 1.176 !important;
            letter-spacing: -0.022em !important;
          }
          @media (min-width: 901px) {
            html body .v2-theme.pd-page .pd-cases .ac-card {
              margin-right: var(--pd-space-56) !important;
            }
          }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text .hero-statement .pd-hl,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text .hero-statement .pd-hl .pd-hl-peach {
            font-weight: var(--pd-weight-regular) !important;
          }
          @media (min-width: 901px) {
            html body .v2-theme.pd-page .pd-cases .pd-track {
              gap: var(--pd-space-64) !important;
              column-gap: var(--pd-space-64) !important;
            }
            html body .v2-theme.pd-page .pd-cases .pd-track-item {
              flex: none !important;
              margin-right: 0 !important;
            }
            html body .v2-theme.pd-page .pd-cases .pd-case-large .ac-cap,
            html body .v2-theme.pd-page .pd-cases .ac-cap {
              width: min(431px, 24.5vw) !important;
              max-width: min(431px, 24.5vw) !important;
              white-space: normal !important;
            }
            html body .v2-theme.pd-page .pd-cases .ac-cap-name,
            html body .v2-theme.pd-page .pd-cases .ac-cap-result {
              white-space: normal !important;
              overflow-wrap: break-word !important;
            }
          }
          html body .v2-theme.pd-page .tm-quote {
            max-width: 1493px !important;
          }
          @media (min-width: 761px) {
            html body .v2-theme.pd-page .pd-cases .ac-card {
              width: 100% !important;
              margin-left: 0 !important;
              transform: none !important;
            }
          }
          html body .v2-theme.pd-page .pd-cases .ac-cap {
            margin-top: var(--pd-space-8) !important;
          }
          html body .v2-theme.pd-page .pd-cases .ac-cap-result {
            margin-top: var(--pd-space-5) !important;
          }
          html body .v2-theme.pd-page .pd-cases .pd-case-link svg {
            transform: scale(1.1) !important;
          }
          html body .v2-theme.pd-page .hw-steps { position: relative !important; }
          html body .v2-theme.pd-page .hw-steps::before {
            content: '' !important; position: absolute !important;
            top: -1px !important; left: 0 !important; height: 2px !important;
            width: 100% !important;
            transform-origin: left center !important;
            animation: hw-line-draw linear both !important;
            animation-timeline: view() !important;
            animation-range: entry 20% cover 45% !important;
          }
          @keyframes hw-line-draw { from { transform: scaleX(0); } to { transform: scaleX(1); } }
          html body .v2-theme.pd-page .hw-step { position: relative !important; padding-top: var(--pd-space-44) !important; }
          html body .v2-theme.pd-page .hw-step::before {
            content: '' !important; position: absolute !important;
            top: -5px !important; left: 0 !important;
            width: 8px !important; height: 8px !important;
            border-radius: 50% !important;
          }
          html body .v2-theme.pd-page .hw-step::after {
            position: absolute !important;
            font-size: var(--pd-text-lead) !important; line-height: var(--pd-leading-none) !important;
          }
          html body .v2-theme.pd-page .hw-step:nth-child(1)::after { content: '◎' !important; }
          html body .v2-theme.pd-page .hw-step:nth-child(2)::after { content: '</>' !important; font-size: 15px !important; font-weight: var(--pd-weight-semibold) !important; }
          html body .v2-theme.pd-page .hw-step:nth-child(3)::after { content: '↺' !important; }
          html body .v2-theme.pd-page .hw-step:nth-child(4)::after { content: '↗' !important; }
          html body .v2-theme.pd-page .pd-tagline-pink { display: inline !important; }
          html body .v2-theme.pd-page .tm-section p { max-width: 1113px !important; }
          html body .v2-theme.pd-page .hw-steps::before,
          html body .v2-theme.pd-page .hw-step::before { background: var(--pd-accent-mid) !important; }
          html body .v2-theme.pd-page .hw-step { border-top-color: var(--pd-accent-mid) !important; }
          @media (max-width: 900px) {
            html body .v2-theme.pd-page .hw-steps { gap: var(--pd-space-56) !important; }
            html body .v2-theme.pd-page footer#contact .cf-eyebrow {
              display: flex !important; margin-left: auto !important; margin-right: auto !important;
              width: max-content !important;
            }
            html body .v2-theme.pd-page footer#contact .cf-h {
              text-align: center !important; margin-left: auto !important; margin-right: auto !important;
            }
          }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd,
          html body .v2-theme.pd-page .pd-cases {
            border-bottom: none !important;
            border-top: none !important;
          }
          html body .v2-theme.pd-page .pd-cases .ac-eyebrow-row {
            margin-top: 0 !important;
            padding-top: var(--pd-space-32) !important;
            position: relative !important;
            z-index: 1 !important;
          }
          html body .v2-theme.pd-page .hw-step::after,
          html body .v2-theme.pd-page .hw-num { color: var(--pd-accent-icon) !important; }
          html body .v2-theme.pd-page .hw-h .hw-g { color: var(--pd-muted) !important; -webkit-text-fill-color: var(--pd-muted) !important; }
          html body .v2-theme.pd-page .tm-name { color: var(--pd-muted) !important; }
          html body .v2-theme.pd-page .ac-cap-name { color: var(--pd-ink) !important; }
          html body .v2-theme.pd-page .hw-wrap,
          html body .v2-theme.pd-page .am-wrap { padding-left: var(--pd-gutter) !important; padding-right: var(--pd-gutter) !important; }
          @media (max-width: 900px) {
            html body .v2-theme.pd-page .hw-wrap,
            html body .v2-theme.pd-page .am-wrap { padding-left: var(--pd-space-28) !important; padding-right: var(--pd-space-28) !important; }
          }
          @media (min-width: 761px) {
            html body .v2-theme.pd-page .pd-cases .pd-track { gap: var(--pd-space-128) !important; column-gap: var(--pd-space-128) !important; }
          }
          @media (min-width: 901px) {
            html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text {
              transform: translateY(-20%) !important;
            }
          }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text .hero-statement .pd-hl,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text .hero-statement .pd-hl .pd-hl-peach {
            color: var(--pd-accent) !important;
            -webkit-text-fill-color: var(--pd-accent) !important;
          }
          @media (min-width: 901px) {
            html body .v2-theme.pd-page .hw-steps::before { display: none !important; }
            html body .v2-theme.pd-page .hw-step {
              opacity: 0 !important;
              animation: hw-step-in var(--pd-motion-slow) ease both !important;
              animation-timeline: view() !important;
            }
            html body .v2-theme.pd-page .hw-step:nth-child(1) { animation-range: entry 10% entry 35% !important; }
            html body .v2-theme.pd-page .hw-step:nth-child(2) { animation-range: entry 25% entry 50% !important; }
            html body .v2-theme.pd-page .hw-step:nth-child(3) { animation-range: entry 40% entry 65% !important; }
            html body .v2-theme.pd-page .hw-step:nth-child(4) { animation-range: entry 55% entry 80% !important; }
            @keyframes hw-step-in { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
          }
          @media (min-width: 901px) {
            html body .v2-theme.pd-page .pd-about-grid { align-items: start !important; }
          }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside {
            display: flex !important; align-items: center !important; gap: var(--pd-space-20) !important;
          }
          @media (min-width: 761px) {
            html body .v2-theme.pd-page .pd-cases .pd-track {
              animation: none !important;
              overflow-x: auto !important;
              scroll-behavior: smooth !important;
              -webkit-overflow-scrolling: touch !important;
              scrollbar-width: none !important;
            }
            html body .v2-theme.pd-page .pd-cases .pd-track::-webkit-scrollbar { display: none !important; }
          }
          html body .v2-theme.pd-page .hw-step { opacity: 1 !important; transform: none !important; }
          html body .v2-theme.pd-page .hero-statement,
          html body .v2-theme.pd-page .hero-statement *,
          html body .v2-theme.pd-page .pd-hl,
          html body .v2-theme.pd-page .pd-hl * {
            color: var(--pd-accent) !important;
            -webkit-text-fill-color: var(--pd-accent) !important;
          }
          html body .v2-theme.pd-page .ac-cap { margin-top: var(--pd-space-16) !important; }
          html body .v2-theme.pd-page footer#contact .cf-copy {
            text-decoration: none !important;
            border-bottom: none !important;
          }
          @supports (animation-timeline: view()) {
            html body .v2-theme.pd-page .hw-step {
              animation: hw-reveal .6s ease both !important;
              animation-timeline: view() !important;
              animation-range: entry 5% entry 40% !important;
            }
            @keyframes hw-reveal { from { opacity: .15; } to { opacity: 1; } }
          }
          html body .v2-theme.pd-page header {
            padding-left: var(--pd-gutter) !important;
            padding-right: var(--pd-gutter) !important;
            max-width: none !important;
            width: 100% !important;
            box-sizing: border-box !important;
          }
          html body .v2-theme.pd-page header > * {
            padding-left: 0 !important;
            padding-right: 0 !important;
            max-width: none !important;
            width: 100% !important;
          }
          html body .v2-theme.pd-page .hw-h,
          html body .v2-theme.pd-page .fq-h {
            font-family: var(--pd-font-serif) !important;
            font-weight: var(--pd-weight-regular) !important;
          }
          @media (max-width: 600px) {
            html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside {
              flex-direction: column !important; align-items: flex-start !important;
            }
            html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside > * {
              width: auto !important; text-align: left !important; justify-content: flex-start !important;
            }
          }
          @media (max-width: 900px) {
            html body .v2-theme.pd-page .hw-steps::before,
            html body .v2-theme.pd-page .hw-step::before { display: none !important; }
            html body .v2-theme.pd-page .hw-step { border-top: none !important; }
          }
          @media (max-width: 900px) {
            html body .v2-theme.pd-page .pd-about-video,
            html body .v2-theme.pd-page .pd-about-grid video {
              margin-left: auto !important; margin-right: auto !important;
              display: block !important;
            }
          }
          @media (max-width: 900px) {
            html body .v2-theme.pd-page header {
              padding-left: var(--pd-space-20) !important;
              padding-right: var(--pd-space-20) !important;
            }
            html body .v2-theme.pd-page header > * {
              padding-left: initial !important;
              padding-right: initial !important;
            }
          }
html body .v2-theme.pd-page section.hw-section h2.hw-h,
html body .v2-theme.pd-page section.fq-section h2.fq-h {
  font-family: var(--pd-font-serif) !important;
  font-weight: var(--pd-weight-regular) !important;
}
@media (max-width: 900px) {
  html body header.premium-header .mobile-header-left { box-sizing: border-box !important;
  }
  html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside > .btn-secondary-stacked { font-size: var(--pd-text-btn) !important;
  }
  html body .v2-theme.pd-page footer#contact#contact .cf-left .cf-h.cf-h {
    font-size: var(--pd-contact-h-mobile) !important;
  }
}
          @media (max-width: 900px) {
            html body header.premium-header {
              flex-direction: row-reverse !important;
              justify-content: space-between !important;
              align-items: center !important;
              box-sizing: border-box !important;
            }
          }
@media (max-width: 900px) {
  html body header.premium-header {
    position: relative !important;
    display: block !important;
    padding-left: 0 !important;
    padding-right: 0 !important;
  }
  html body header.premium-header .mobile-header-right {
    position: absolute !important;
    left: 20px !important; right: auto !important; top: 50% !important;
    transform: translateY(-50%) !important;
    width: auto !important; height: auto !important; margin: 0 !important;
  }
  html body header.premium-header .mobile-header-left {
    position: absolute !important;
    right: 20px !important; left: auto !important; top: 50% !important;
    transform: translateY(-50%) !important;
    width: auto !important; height: auto !important;
    padding-left: 0 !important;
    text-align: right !important;
  }
  html body header.premium-header .mobile-brand-link {
    display: flex !important;
    flex-direction: column !important;
    align-items: flex-end !important;
    margin-left: 0 !important;
    text-align: right !important;
  }
}
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd,
          html body .v2-theme.pd-page .pd-cases,
          html body .v2-theme.pd-page .pd-cases .ac-eyebrow-row {
            border: none !important;
            box-shadow: none !important;
            background-image: none !important;
          }
          @media (max-width: 900px) {
            html body .v2-theme.pd-page footer#contact#contact .cf-h.cf-h.cf-h {
              font-size: 32px !important;
              line-height: var(--pd-leading-snug) !important;
            }
          }
          @media (max-width: 600px) {
            html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside > .btn-secondary-stacked {
              padding-left: var(--pd-space-32) !important;
              margin-left: 0 !important;
              align-self: flex-start !important;
              text-align: left !important;
            }
          }
@media (max-width: 600px) {
  html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside > .btn-secondary-stacked.btn-secondary-stacked {
    transform: translateX(-13px) !important;
  }
  html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-content.hero-content {
    transform: translateY(-20px) !important;
  }
  html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-text.hero-text {
    transform: none !important;
  }
  html body .v2-theme.pd-page.pd-page .hw-step.hw-step::after {
    top: 43px !important;
  }
  html body .v2-theme.pd-page.pd-page .hw-num.hw-num {
    margin-left: 30px !important;
  }
}
@media (max-width: 900px) {
  html body .v2-theme.pd-page.pd-page footer#contact#contact#contact .cf-h.cf-h .cf-fix.cf-fix,
  html body .v2-theme.pd-page.pd-page footer#contact#contact#contact .cf-h.cf-h .cf-tail.cf-tail {
    font-size: var(--pd-contact-h-mobile) !important;
    line-height: var(--pd-leading-snug) !important;
  }
}
          html body .v2-theme.pd-page .hw-intro {
            font-size: var(--pd-text-lead) !important;
            font-weight: var(--pd-weight-semibold) !important;
            color: var(--pd-ink) !important;
            line-height: 1.4 !important;
          }
          html body .v2-theme.pd-page *::before,
          html body .v2-theme.pd-page *::after {
            border-top-color: transparent !important;
          }
          html body .v2-theme.pd-page .pd-cases,
          html body .v2-theme.pd-page section:has(.ac-eyebrow-row) {
            border-top: none !important;
          }
          @media (max-width: 600px) {
            html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside {
              gap: var(--pd-space-8) !important;
            }
            html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside > * {
              font-size: var(--pd-text-body) !important;
              font-weight: var(--pd-weight-regular) !important;
            }
          }
          html body .v2-theme.pd-page .hw-steps {
            gap: var(--pd-space-28) !important;
          }
          html body .v2-theme.pd-page .hw-step {
            margin-bottom: var(--pd-space-28) !important;
          }
          @keyframes hw-reveal {
            from { opacity: 0.15; transform: translateY(16px); }
            to { opacity: 1; transform: none; }
          }
          html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside > *,
          html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside > * * {
            font-size: var(--pd-text-btn) !important;
            font-weight: var(--pd-weight-medium) !important;
            line-height: var(--pd-leading-none) !important;
            letter-spacing: var(--pd-tracking-btn) !important;
          }
          @media (min-width: 1201px) {
            html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside {
              align-items: center !important;
            }
            html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside > .btn-secondary-stacked {
              align-self: center !important;
              margin-top: 0 !important;
            }
          }
          @media (min-width: 901px) {
            html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside > *,
            html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside > * * {
              font-size: var(--pd-text-body) !important;
            }
          }
          html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd,
          html body .v2-theme.pd-page.pd-page .pd-cases.pd-cases {
            border: none !important;
          }
          html body .v2-theme.pd-page.pd-page section.pd-cases.pd-cases,
          html body .v2-theme.pd-page.pd-page #home#home#home.hero-pd.hero-pd {
            border-top: none !important;
            border-bottom: none !important;
          }
          html body .v2-theme.pd-page.pd-page .hw-step.hw-step {
            animation-timeline: view();
            animation-range: entry 0% entry 70%;
          }
          html body .v2-theme.pd-page .pd-case { transform-origin: center center !important; }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside .btn-secondary-stacked,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside .btn-secondary-stacked .hero-cta-label {
            letter-spacing: var(--pd-tracking-btn) !important;
          }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary .hero-cta-arrow {
            color: var(--pd-ink-95) !important;
            -webkit-text-fill-color: var(--pd-ink-95) !important;
            stroke: var(--pd-ink-95) !important;
          }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary:hover .hero-cta-arrow {
            stroke: var(--pd-ink-95) !important;
          }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-statement .headline-line .pd-hl, html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-statement .headline-line .pd-hl .pd-hl-peach { font-family: var(--pd-font-serif) !important; }
          @media (min-width: 901px) and (max-width: 1200px) {
            .pd-page footer#contact .cf-h .cf-fix, .pd-page footer#contact .cf-h .cf-tail { font-size: var(--pd-contact-h-fluid) !important; line-height: var(--pd-leading-tight) !important; letter-spacing: var(--pd-tracking-tight) !important; }
          }
          @media (min-width: 1201px) {
            .pd-page footer#contact .cf-h .cf-fix, .pd-page footer#contact .cf-h .cf-tail { font-size: var(--pd-h1) !important; line-height: var(--pd-leading-tight) !important; letter-spacing: var(--pd-tracking-tight-2) !important; }
          }
          html body .v2-theme.pd-page footer#contact.cf-footer .cf-h .cf-tail,
          html body .v2-theme.pd-page footer#contact.cf-footer .cf-h .cf-tail-ink {
            letter-spacing: -0.02em !important;
          }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary, html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary .hero-cta-label { font-size: var(--pd-text-btn) !important; letter-spacing: var(--pd-tracking-btn) !important; }
          .pd-page footer#contact .cf-btn { font-size: var(--pd-text-btn) !important; }
          .pd-page .hw-eyebrow, .pd-page .fq-eyebrow, .pd-page .tm-eyebrow, .pd-page .ac-eyebrow, .pd-page .cf-eyebrow { font-size: var(--pd-text-xs) !important; }
          @media (max-width: 900px) {
            html body .v2-theme.pd-page.pd-page section.pd-cases.pd-cases {
              position: relative !important;
              z-index: 11 !important;
            }
          }
          @media (min-width: 901px) {
            html body .v2-theme.pd-page.pd-page .pd-cases.pd-cases .ac-eyebrow-row {
              padding-top: 69px !important;
            }
          }
@media (max-width: 900px) {
  html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd {
    padding-top: 61px !important;
    min-height: 0 !important;
    height: auto !important;
    align-items: stretch !important;
  }
  html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-container,
  html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-content,
  html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-copy-motion,
  html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-name-group {
    display: contents !important;
  }
  html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-text {
    order: 1 !important;
    align-self: stretch !important;
    width: auto !important;
    margin-left: 0 !important;
    margin-right: 0 !important;
  }
  html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .pd-hero-media {
    order: 3 !important;
    align-self: stretch !important;
    margin: 0 calc(var(--pd-space-24) * -1) 0 calc(var(--pd-space-24) * -1) !important;
    width: calc(100% + 48px) !important;
    flex: 0 0 auto !important;
    background: var(--pd-bg) !important;
    height: 300px !important;
    left: 0 !important;
  }
  html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .pd-hero-media video {
    transform-origin: 55% 65% !important;
  }
  html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside {
    order: 2 !important;
    align-self: stretch !important;
    align-items: flex-start !important;
    justify-content: flex-start !important;
    text-align: left !important;
    width: auto !important;
    margin: var(--pd-space-28) 0 0 0 !important;
    position: relative !important;
    z-index: 6 !important;
  }
  html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside > .btn-secondary-stacked.btn-secondary-stacked {
    align-self: flex-start !important;
    margin-left: 0 !important;
    padding-left: 31px !important;
    transform: none !important;
    justify-content: flex-start !important;
    justify-items: start !important;
    text-align: left !important;
    display: inline-flex !important;
    align-items: center !important;
    gap: calc(var(--pd-text-btn) * 0.45) !important;
  }
  html body .v2-theme.pd-page.pd-page section.pd-cases.pd-cases {
    margin-top: -43px !important;
  }
}
          html:has(body .v2-theme.pd-page), html body .v2-theme.pd-page,
          html body .v2-theme.pd-page main,
          html body .v2-theme.pd-page header,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd,
          html body .v2-theme.pd-page #home#home .pd-hero-media,
          html body .v2-theme.pd-page .pd-cases,
          html body .v2-theme.pd-page .hw-section,
          html body .v2-theme.pd-page .fq-section,
          html body .v2-theme.pd-page .tm-section {
            background-color: var(--pd-bg) !important;
            background-image: none !important;
          }
          @media (min-width: 901px) {
            html body .v2-theme.pd-page #home#home .pd-hero-media video {
              filter: brightness(1.045) contrast(1.01) !important;
            }
          }
          @media (min-width: 901px) {
            html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside {
              margin-top: calc(var(--pd-space-8) * -1) !important;
            }
          }
          @media (min-width: 1201px) {
            html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside {
              margin-top: var(--pd-space-4) !important;
            }
          }
          @media (min-width: 901px) {
            html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .pd-hero-media video {
              transform: translateY(20%) !important;
            }
          }
          @media (min-width: 1201px) {
            html body .v2-theme.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .prefooter-btn-primary,
            html body .v2-theme.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .prefooter-btn-primary .hero-cta-label {
              font-size: calc(var(--pd-text-body) * 0.88) !important;
            }
          }
          html body .v2-theme.pd-page.pd-page .hw-steps.hw-steps {
            border-top: none !important;
          }
          @media (min-width: 601px) {
            html body .v2-theme.pd-page.pd-page .hw-step.hw-step {
              padding-top: var(--pd-space-14) !important;
            }
            html body .v2-theme.pd-page.pd-page .hw-step.hw-step .hw-num.hw-num {
              display: flex !important;
              align-items: center !important;
              height: 20px !important;
              margin-left: var(--pd-space-32) !important;
              line-height: var(--pd-leading-none) !important;
            }
            html body .v2-theme.pd-page.pd-page .hw-step.hw-step:nth-child(2) .hw-num.hw-num {
              margin-left: 38px !important;
            }
            html body .v2-theme.pd-page.pd-page .hw-step.hw-step:nth-child(2)::after {
              top: 17px !important;
            }
          }
          @media (min-width: 901px) {
            html body .v2-theme.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-content.hero-content {
              transform: translateY(-20%) !important;
            }
          }
          @media (min-width: 1201px) {
            html body .v2-theme.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-content.hero-content {
              transform: translateY(calc(-20% + 19.2px)) !important;
            }
          }
          @media (max-width: 900px) {
            html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .pd-hero-media video {
              filter: brightness(0.96) contrast(1.38) saturate(1.65) !important;
              transform: scale(1.38) translate(-22px, -20px) !important;
            }
          }
          @media (prefers-reduced-motion: reduce) {
            html body .v2-theme.pd-page .hw-step.hw-step { animation: none !important; opacity: 1 !important; transform: none !important; }
          }
          html:has(body .v2-theme.pd-page),
          html body:has(.v2-theme.pd-page) {
            color-scheme: light !important;
          }
          html body .v2-theme.pd-page.pd-page,
          html body .v2-theme.pd-page header.premium-header,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd,
          html body .v2-theme.pd-page .pd-cases,
          html body .v2-theme.pd-page .hw-section,
          html body .v2-theme.pd-page .fq-section,
          html body .v2-theme.pd-page .tm-section {
            background: var(--pd-bg) !important;
          }
          @media (max-width: 760px) {
            html body .v2-theme.pd-page.pd-page .hw-intro-sub.hw-intro-sub {
              font-size: var(--pd-text-body) !important;
            }
            html body .v2-theme.pd-page.pd-page .hw-step.hw-step .hw-text.hw-text,
            html body .v2-theme.pd-page.pd-page .hw-step.hw-step .hw-text.hw-text * {
              letter-spacing: -0.011em !important;
            }
            html body .v2-theme.pd-page.pd-page .hw-steps.hw-steps {
              gap: var(--pd-space-14) !important;
            }
            html body .v2-theme.pd-page.pd-page .hw-step.hw-step {
              margin-bottom: var(--pd-space-14) !important;
            }
          }
          .pd-page { --pd-bg: var(--ds-surface) !important; }
          html body .v2-theme.pd-page.pd-page,
          html body .v2-theme.pd-page main,
          html body .v2-theme.pd-page header.premium-header,
          html body .v2-theme.pd-page header.premium-header.header-scrolled,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd,
          html body .v2-theme.pd-page #home#home .hero-container,
          html body .v2-theme.pd-page #home#home .hero-content,
          html body .v2-theme.pd-page #home#home .pd-hero-media,
          html body .v2-theme.pd-page .pd-cases,
          html body .v2-theme.pd-page .hw-section,
          html body .v2-theme.pd-page .fq-section,
          html body .v2-theme.pd-page .tm-section {
            opacity: 1 !important;
            filter: none !important;
            -webkit-filter: none !important;
          }
          body::before, body::after {
            content: "" !important;
            position: fixed !important;
            left: 0 !important;
            right: 0 !important;
            z-index: 3000 !important;
            pointer-events: none !important;
          }
          body::before { top: 0 !important; height: env(safe-area-inset-top, 0px) !important; }
          body::after { bottom: 0 !important; height: env(safe-area-inset-bottom, 0px) !important; }
          html body .v2-theme.pd-page .hw-intro,
          html body .v2-theme.pd-page .hw-intro-sub { display: none !important; }
          html body .v2-theme.pd-page.pd-page .hw-step.hw-step .hw-text.hw-text,
          html body .v2-theme.pd-page.pd-page .hw-step.hw-step .hw-text.hw-text * {
            font-size: 18.7px !important;
            line-height: var(--pd-leading-loose) !important;
          }
          @media (max-width: 760px) {
            html body .v2-theme.pd-page.pd-page .hw-step.hw-step .hw-text.hw-text,
            html body .v2-theme.pd-page.pd-page .hw-step.hw-step .hw-text.hw-text * {
              font-size: 17.6px !important;
              line-height: var(--pd-leading-looser) !important;
            }
          }
          html body .v2-theme.pd-page .tm-quote,
          html body .v2-theme.pd-page .tm-quote *,
          html body .v2-theme.pd-page section.hw-section h2.hw-h,
          html body .v2-theme.pd-page section.hw-section h2.hw-h *,
          html body .v2-theme.pd-page section.fq-section h2.fq-h {
            color: var(--pd-accent) !important;
            -webkit-text-fill-color: var(--pd-accent) !important;
          }
          html body .v2-theme.pd-page .hw-steps { margin-top: 13px !important; padding-top: var(--pd-space-10) !important; }
          @media (max-width: 760px) {
            html body .v2-theme.pd-page .hw-steps { margin-top: 0 !important; padding-top: 0 !important; }
            html body .v2-theme.pd-page.pd-page .hw-step.hw-step { padding-top: var(--pd-space-40) !important; }
            html body .v2-theme.pd-page.pd-page .hw-step.hw-step::after { top: 39px !important; }
          }
          html body .v2-theme.pd-page .hw-step.hw-step { animation: none !important; }
          html.rv-on body .v2-theme.pd-page .hw-step.hw-step[data-arrive] {
            opacity: 0 !important;
            transform: translateY(16px) !important;
            transition: opacity var(--pd-motion-slow) var(--pd-ease), transform var(--pd-motion-slow) var(--pd-ease) !important;
            transition-delay: var(--rv-delay, 0ms) !important;
          }
          html.rv-on body .v2-theme.pd-page .hw-step.hw-step[data-arrive].is-in {
            opacity: 1 !important;
            transform: none !important;
          }
          @media (prefers-reduced-motion: reduce) {
            html.rv-on body .v2-theme.pd-page .hw-step.hw-step[data-arrive] {
              opacity: 1 !important; transform: none !important; transition: none !important;
            }
          }
          html, body {
            color-scheme: light !important;
          }
          body {
            padding-top: env(safe-area-inset-top, 0px) !important;
            padding-bottom: env(safe-area-inset-bottom, 0px) !important;
            padding-left: env(safe-area-inset-left, 0px) !important;
            padding-right: env(safe-area-inset-right, 0px) !important;
            box-sizing: border-box !important;
          }
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home .pd-hero-white-overlay,
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home .pd-hero-fade-left,
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home .pd-hero-fade-bottom,
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home .hero-watermark-words,
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home .hero-hover-surface,
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home .hero-bottom-hairline-line {
            display: none !important;
            background: none !important;
            background-image: none !important;
            opacity: 0 !important;
          }
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home::before,
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home::after,
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home .hero-container::before,
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home .hero-container::after,
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home .hero-content::before,
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home .hero-content::after,
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home .hero-text::before,
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home .hero-text::after,
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home .hero-statement::before,
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home .hero-statement::after,
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home .pd-hero-media::before,
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home .pd-hero-media::after {
            content: none !important;
            display: none !important;
            background: none !important;
            background-image: none !important;
          }
          html, body,
          html body .v2-theme.pd-page.pd-page.pd-page,
          html body .v2-theme.pd-page.pd-page.pd-page main,
          html body .v2-theme.pd-page.pd-page.pd-page header.premium-header,
          html body .v2-theme.pd-page.pd-page.pd-page header.premium-header.header-scrolled,
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd,
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home .hero-container,
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home .hero-content,
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home .hero-copy-motion,
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home .hero-name-group,
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home .hero-text,
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside,
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home .pd-hero-media,
          html body .v2-theme.pd-page.pd-page.pd-page .pd-cases,
          html body .v2-theme.pd-page.pd-page.pd-page .hw-section,
          html body .v2-theme.pd-page.pd-page.pd-page .fq-section,
          html body .v2-theme.pd-page.pd-page.pd-page .tm-section,
          html body .v2-theme.pd-page.pd-page.pd-page .pd-cases *,
          html body .v2-theme.pd-page.pd-page.pd-page .hw-section *,
          html body .v2-theme.pd-page.pd-page.pd-page .fq-section *,
          html body .v2-theme.pd-page.pd-page.pd-page .tm-section * {
            background-color: var(--pd-bg) !important;
            background-image: none !important;
            backdrop-filter: none !important;
            -webkit-backdrop-filter: none !important;
            mix-blend-mode: normal !important;
            box-shadow: none !important;
            text-shadow: none !important;
          }
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home,
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home .hero-container,
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home .hero-content,
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home .hero-text,
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home .pd-hero-media {
            opacity: 1 !important;
            filter: none !important;
            -webkit-filter: none !important;
            backdrop-filter: none !important;
            -webkit-backdrop-filter: none !important;
            mix-blend-mode: normal !important;
            -webkit-mask-image: none !important;
            mask-image: none !important;
          }
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .pd-hero-media video {
            opacity: 1 !important;
            filter: none !important;
            -webkit-filter: none !important;
            backdrop-filter: none !important;
            -webkit-backdrop-filter: none !important;
            mix-blend-mode: normal !important;
            -webkit-mask-image: none !important;
            mask-image: none !important;
          }
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .prefooter-btn-primary,
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .face-cta,
          html body .v2-theme.pd-page.pd-page.pd-page footer#contact .cf-btn {
            background-color: var(--pd-bg) !important;
            background-image: none !important;
            box-shadow: none !important;
          }
          html body .v2-theme.pd-page.pd-page.pd-page .header-drawer-overlay {
            background-color: var(--pd-bg) !important;
            background-image: none !important;
            backdrop-filter: none !important;
            -webkit-backdrop-filter: none !important;
          }
          body::before, body::after {
            background-color: var(--pd-bg) !important;
            background-image: none !important;
          }
          html:has(body .v2-theme.pd-page),
          html body:has(.v2-theme.pd-page) {
            background-color: var(--pd-bg) !important;
            background-image: linear-gradient(to bottom, var(--pd-bg) 0%, var(--pd-bg) 50%, var(--pd-ink) 50%, var(--pd-ink) 100%) !important;
          }
          html body:has(.v2-theme.pd-page)::after {
            background-color: var(--pd-ink) !important;
            background-image: none !important;
          }
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .prefooter-btn-primary,
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .face-cta {
            border: 1px solid var(--pd-ink-16) !important;
            color: var(--pd-ink) !important;
            -webkit-text-fill-color: var(--pd-ink) !important;
          }
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page footer#contact .cf-btn {
            border: 1px solid var(--pd-bg) !important;
            -webkit-text-fill-color: var(--pd-ink-95) !important;
          }
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page footer#contact {
            background-color: var(--pd-ink) !important;
            background-image: none !important;
            padding-bottom: env(safe-area-inset-bottom, 0px) !important;
          }
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-btn svg {
            display: none !important;
          }
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .prefooter-btn-primary,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .prefooter-btn-primary .hero-cta-label,
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-btn-in {
            gap: 0 !important;
            justify-content: center !important;
          }
@media(min-width:901px){
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .pd-hero-media video{transform:translateY(20%)!important;object-fit:cover!important;object-position:78% center!important;width:100%!important;height:100%!important}
html body .v2-theme.pd-page .tm-who{margin-left:0!important;padding-left:0!important}
html body .v2-theme.pd-page .tm-rule{display:none!important}
html body .v2-theme.pd-page .tm-name{margin-left:0!important;padding-left:0!important;text-align:left!important}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-container,html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-content,html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-copy-motion,html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-text{background:transparent!important;background-color:transparent!important}
html body .v2-theme.pd-page .hw-wrap,html body .v2-theme.pd-page .fq-wrap,html body .v2-theme.pd-page .am-wrap,html body .v2-theme.pd-page .tm-wrap,html body .v2-theme.pd-page .cf-wrap,html body .v2-theme.pd-page .ac-eyebrow-row{width:100%!important;max-width:none!important;padding-left:6.1%!important;padding-right:6.1%!important;box-sizing:border-box!important;margin-left:0!important;margin-right:0!important}
html body .v2-theme.pd-page .hw-h,html body .v2-theme.pd-page .hw-steps,html body .v2-theme.pd-page .fq-head{width:100%!important;max-width:none!important}
html body .v2-theme.pd-page .pd-cases .pd-rows{overflow-x:auto!important;overflow-y:hidden!important;overscroll-behavior-x:contain!important;touch-action:pan-x pan-y!important;scrollbar-width:none!important;padding-right:6.1%!important;box-sizing:border-box!important;-webkit-mask-image:linear-gradient(90deg,transparent 0,var(--ds-black) 6.1%,var(--ds-black) 93.9%,transparent 100%)!important;mask-image:linear-gradient(90deg,transparent 0,var(--ds-black) 6.1%,var(--ds-black) 93.9%,transparent 100%)!important}
html body .v2-theme.pd-page .pd-cases .pd-rows::-webkit-scrollbar{display:none!important}
html body .v2-theme.pd-page .pd-cases .pd-track{width:max-content!important;max-width:none!important;overflow:visible!important}
html body .v2-theme.pd-page .pd-cases .ac-cap{margin-top:var(--pd-space-32)!important}
html body .v2-theme.pd-page .hw-steps{margin-top:26px!important;padding-top:var(--pd-space-20)!important}
html body .v2-theme.pd-page .hw-step .hw-text{margin-top:var(--pd-space-24)!important}
html body .v2-theme.pd-page .pd-cases .pd-case-link svg:first-child{width:16.5px!important;height:16.5px!important}
html body .v2-theme.pd-page .pd-cases .pd-case-link svg:last-child{width:11px!important;height:11px!important}
html body .v2-theme.pd-page .pd-cases .pd-track-item:nth-child(1){order:4!important}
html body .v2-theme.pd-page .pd-cases .pd-track-item:nth-child(2){order:2!important}
html body .v2-theme.pd-page .pd-cases .pd-track-item:nth-child(3){order:1!important}
html body .v2-theme.pd-page .pd-cases .pd-track-item:nth-child(4){order:3!important}
html body .v2-theme.pd-page .pd-cases .pd-track-item:nth-child(5){order:8!important}
html body .v2-theme.pd-page .pd-cases .pd-track-item:nth-child(6){order:6!important}
html body .v2-theme.pd-page .pd-cases .pd-track-item:nth-child(7){order:5!important}
html body .v2-theme.pd-page .pd-cases .pd-track-item:nth-child(8){order:7!important}
html body .v2-theme.pd-page .fq-q{font-size:var(--pd-text-faq)!important}
html body .v2-theme.pd-page .fq-a p{font-size:var(--pd-text-body-lg)!important}
html body .v2-theme.pd-page .hw-step .hw-text{font-weight:var(--pd-weight-semibold)!important}
html body .v2-theme.pd-page.pd-page .hw-step.hw-step .hw-text.hw-text,html body .v2-theme.pd-page.pd-page .hw-step.hw-step .hw-text.hw-text *{font-size:var(--pd-text-body-lg)!important}
html body .v2-theme.pd-page .hw-step .hw-text .hw-grey{font-weight:var(--pd-weight-medium)!important}
html body .v2-theme.pd-page.pd-page .tm-section .tm-quote.tm-quote{max-width:1194px!important}
html body .v2-theme.pd-page.pd-page .tm-section p.tm-body.tm-body{max-width:var(--pd-measure-testimonial-body)!important}
html body .v2-theme.pd-page footer#contact .cf-h,html body .v2-theme.pd-page footer#contact .cf-h .cf-fix,html body .v2-theme.pd-page footer#contact .cf-h .cf-mid,html body .v2-theme.pd-page footer#contact .cf-h .cf-tail{font-size:clamp(36.8px,3.12vw,44.8px)!important}
}
@media(min-width:901px){html body .v2-theme.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-container *:not(.prefooter-btn-primary):not(.prefooter-btn-primary *){background:transparent!important;background-color:transparent!important}}
html body .v2-theme.pd-page .pd-cases{container-type:inline-size!important}
@media(min-width:901px){
html body .v2-theme.pd-page.pd-page.pd-page .pd-cases .pd-rows{margin-left:0!important;width:100%!important;max-width:100%!important;padding-left:max(0px,calc(50cqw - var(--pd-space-128) - min(646.5px,36.75vw)))!important}
html body .v2-theme.pd-page.pd-page.pd-page .pd-cases .pd-track{padding-left:0!important;margin-left:min(0px,calc(50cqw - var(--pd-space-128) - min(646.5px,36.75vw)))!important}
html body .v2-theme.pd-page.pd-page.pd-page #home#home .hero-container{justify-content:flex-start!important}
html body .v2-theme.pd-page.pd-page.pd-page #home#home .hero-content{margin-left:calc(45.4% - 628px)!important}
html body .v2-theme.pd-page.pd-page.pd-page #home#home .hero-ctas-outside{margin-left:var(--pd-space-44)!important}
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-text .hero-statement .headline-line .pd-hl,html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-text .hero-statement .headline-line .pd-hl *,html body .v2-theme.pd-page.pd-page.pd-page section.hw-section h2.hw-h,html body .v2-theme.pd-page.pd-page.pd-page section.hw-section h2.hw-h *,html body .v2-theme.pd-page.pd-page.pd-page section.fq-section h2.fq-h{color:var(--pd-pink)!important;-webkit-text-fill-color:var(--pd-pink)!important}
html body .v2-theme.pd-page.pd-page.pd-page .hw-step.hw-step::after{content:''!important;width:32px!important;height:32px!important;top:12px!important;left:0!important;background-repeat:no-repeat!important;background-position:center!important;background-size:contain!important}
html body .v2-theme.pd-page.pd-page.pd-page .hw-step:nth-child(1)::after{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23CD7F8A' stroke-width='1.1' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='10.5' cy='10.5' r='6.5'/%3E%3Cline x1='15.4' y1='15.4' x2='20' y2='20'/%3E%3Ccircle cx='10.5' cy='10.5' r='1.6' fill='%23CD7F8A' stroke='none'/%3E%3C/svg%3E")!important}
html body .v2-theme.pd-page.pd-page.pd-page .hw-step:nth-child(2)::after{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23CD7F8A' stroke-width='1.1' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='3.5' y='5' width='17' height='14' rx='2.5'/%3E%3Cline x1='3.5' y1='9.5' x2='20.5' y2='9.5'/%3E%3Cpolyline points='9.2 12.4 7.2 14.4 9.2 16.4'/%3E%3Cpolyline points='14.8 12.4 16.8 14.4 14.8 16.4'/%3E%3C/svg%3E")!important}
html body .v2-theme.pd-page.pd-page.pd-page .hw-step:nth-child(3)::after{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23CD7F8A' stroke-width='1.1' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 4.5h14a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 19 16.5H9.5L4 20.5V6A1.5 1.5 0 0 1 5 4.5Z'/%3E%3Cline x1='8' y1='9' x2='16' y2='9'/%3E%3Cline x1='8' y1='12.5' x2='13' y2='12.5'/%3E%3C/svg%3E")!important}
html body .v2-theme.pd-page.pd-page.pd-page .hw-step:nth-child(4)::after{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23CD7F8A' stroke-width='1.1' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 3c2.8 1.9 4.3 5.2 4.3 8.7L12 16 7.7 11.7C7.7 8.2 9.2 4.9 12 3Z'/%3E%3Ccircle cx='12' cy='9' r='1.8'/%3E%3Cpath d='M7.7 11.7 5 15l3.2.4M16.3 11.7 19 15l-3.2.4M10.6 17.6c.4 1.3.9 2.3 1.4 3.2.5-.9 1-1.9 1.4-3.2'/%3E%3C/svg%3E")!important}
@media(min-width:601px){html body .v2-theme.pd-page.pd-page.pd-page .hw-step.hw-step .hw-num.hw-num{margin-left:44px!important;height:32px!important;color:var(--ds-pink)!important}}
@media(max-width:600px){html body .v2-theme.pd-page.pd-page.pd-page .hw-step.hw-step::after{top:38px!important}html body .v2-theme.pd-page.pd-page.pd-page .hw-step.hw-step .hw-num.hw-num{margin-left:44px!important;color:var(--ds-pink)!important}}
html body .v2-theme.pd-page.pd-page.pd-page header.premium-header,
html body .v2-theme.pd-page.pd-page.pd-page header.premium-header.header-scrolled {
  background: var(--pd-header) !important;
  background-color: var(--pd-header) !important;
  background-image: none !important;
  border-bottom: none !important;
  box-shadow: none !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
}
body::before { background-color: var(--pd-header) !important; }
html body .v2-theme.pd-page.pd-page.pd-page .pd-scroll-hint {
  position: relative !important;
  z-index: 12 !important;
  height: 20px !important;
  margin: calc(var(--pd-space-44) * -1) 0 var(--pd-space-24) 0 !important;
  padding-left: 0.32em !important;
  text-align: center !important;
  font-size: var(--pd-text-sm) !important;
  font-weight: var(--pd-weight-regular) !important;
  letter-spacing: var(--pd-tracking-hint) !important;
  color: var(--pd-muted) !important;
  background: transparent !important;
  pointer-events: none !important;
}
@media (max-width: 900px) {
  html body .v2-theme.pd-page.pd-page.pd-page .pd-scroll-hint {
    height: 18px !important;
    font-size: var(--pd-text-hint-mobile) !important;
    letter-spacing: var(--pd-tracking-hint-mobile) !important;
    padding-left: 0.26em !important;
  }
}
html body .v2-theme.pd-page.pd-page.pd-page footer#contact.cf-footer {
  overflow: clip !important;
}
@media (min-width: 901px) and (max-width: 1200px) {
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-text .hero-statement .headline-line .pd-hl,
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-text .hero-statement .headline-line .pd-hl * {
    font-size: var(--pd-h1-fluid) !important;
    line-height: var(--pd-leading-h1) !important;
  }
}
@media (min-width: 1201px) {
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-text .hero-statement .headline-line .pd-hl,
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-text .hero-statement .headline-line .pd-hl * {
    font-size: var(--pd-h1-desktop) !important;
    line-height: var(--pd-leading-h1) !important;
  }
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .prefooter-btn-primary,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .prefooter-btn-primary *,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .btn-secondary-stacked,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .btn-secondary-stacked *,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-btn,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-btn * {
  font-family: var(--pd-font-serif) !important;
  font-size: var(--pd-cta-size) !important;
}
html body .v2-theme.pd-page.pd-page.pd-page .pd-case-link,
html body .v2-theme.pd-page.pd-page.pd-page .pd-case-link *,
html body .v2-theme.pd-page.pd-page.pd-page .pd-story-chip,
html body .v2-theme.pd-page.pd-page.pd-page footer#contact .cf-copy {
  font-family: var(--pd-font-serif) !important;
}
@media (max-width: 900px) {
  html body .v2-theme.pd-page.pd-page.pd-page .pd-cases .ac-cap { margin-top: var(--pd-space-16) !important; }
  html body .v2-theme.pd-page.pd-page.pd-page .tm-who,
  html body .v2-theme.pd-page.pd-page.pd-page .tm-name { margin-left: 0 !important; padding-left: 0 !important; text-align: left !important; transform: none !important; }
  html body .v2-theme.pd-page.pd-page.pd-page .hw-step .hw-num { transform: translateY(3.3px) !important; }
}
@media (min-width: 901px) {
  html body .v2-theme.pd-page.pd-page.pd-page .hw-step .hw-num { transform: translateY(-3px) !important; }
}
html.rv-on body .v2-theme.pd-page.pd-page.pd-page .fq-item[data-arrive],
html.rv-on body .v2-theme.pd-page.pd-page.pd-page footer#contact .cf-field[data-arrive],
html.rv-on body .v2-theme.pd-page.pd-page.pd-page footer#contact .cf-btn[data-arrive],
html.rv-on body .v2-theme.pd-page.pd-page.pd-page footer#contact .cf-alt[data-arrive] {
  opacity: 1 !important;
  transform: none !important;
  transition: none !important;
}
html.rv-on body .v2-theme.pd-page.pd-page.pd-page .pd-story-item[data-arrive] {
  opacity: 1 !important;
  transition: transform var(--pd-motion-chip) ease-in-out !important;
}
@media (prefers-reduced-motion: reduce) {
  html.rv-on body .v2-theme.pd-page.pd-page.pd-page .pd-story-item[data-arrive] { transition: none !important; }
}
html.pd-at-contact body::after {
  background-color: var(--pd-ink) !important;
  background-image: none !important;
}
html.pd-at-contact body:has(.v2-theme.pd-page) {
  background-color: var(--pd-ink) !important;
}
@media (max-width: 900px) {
  html body .v2-theme.pd-page.pd-page.pd-page .pd-about-grid { display: flex !important; flex-direction: column !important; }
  html body .v2-theme.pd-page.pd-page.pd-page .pd-about-video { order: -1 !important; display: flex !important; flex-direction: column !important; width: 100% !important; }
  html body .v2-theme.pd-page.pd-page.pd-page .pd-stories-caption { order: -1 !important; text-align: center !important; margin: 0 0 var(--pd-space-16) 0 !important; align-self: center !important; }
}
@media (max-width: 900px) {
  html body .v2-theme.pd-page.pd-page.pd-page .tm-rule { display: none !important; }
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .prefooter-btn-primary,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .prefooter-btn-primary *,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .btn-secondary-stacked,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .btn-secondary-stacked *,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-btn,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-btn *,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page .pd-story-chip {
  font-weight: var(--pd-weight-light) !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page .pd-case-link,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page .pd-case-link * {
  font-weight: var(--pd-weight-regular) !important;
}
@media (min-width: 1201px) {
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .prefooter-btn-primary,
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .prefooter-btn-primary * {
    font-size: var(--pd-cta-size) !important;
  }
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .btn-secondary-stacked .hero-cta-label {
  text-decoration-line: underline !important;
  text-decoration-style: solid !important;
  text-decoration-color: var(--pd-pink) !important;
  text-decoration-thickness: var(--pd-cta-underline) !important;
  text-underline-offset: var(--pd-cta-underline-offset) !important;
  text-decoration-skip-ink: none !important;
}
@media (max-width: 900px) {
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .pd-cases .pd-case-link {
    margin-top: var(--pd-space-5) !important;
  }
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .pd-cases .pd-case-link svg:first-child {
    width: 19.965px !important;
    height: 19.965px !important;
    transform: none !important;
  }
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .pd-cases .pd-case-link svg:last-child {
    width: 13.31px !important;
    height: 13.31px !important;
    transform: none !important;
  }
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .tm-section .tm-mark {
  color: var(--pd-pink) !important;
  -webkit-text-fill-color: var(--pd-pink) !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .tm-section .tm-name::before {
  color: var(--pd-pink) !important;
  -webkit-text-fill-color: var(--pd-pink) !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .tm-section .tm-name::after {
  color: var(--pd-pink) !important;
  -webkit-text-fill-color: var(--pd-pink) !important;
}
@media (max-width: 767px) {
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .pd-about-grid > div {
    width: 100% !important;
    min-width: 0 !important;
  }
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .pd-chips {
    width: 100% !important;
    max-width: none !important;
  }
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .pd-story-item {
    width: 100% !important;
  }
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .hw-step .hw-text {
  font-weight: var(--pd-weight-semibold) !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .hw-step .hw-text .hw-grey {
  font-weight: var(--pd-weight-regular) !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .tm-section .tm-mark {
  margin-top: var(--pd-space-12) !important;
  margin-bottom: 3.5px !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .prefooter-btn-primary {
  gap: var(--pd-cta-gap) !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .prefooter-btn-primary svg.hero-cta-arrow {
  display: block !important;
  flex-shrink: 0 !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-alt,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-copy {
  font-size: var(--pd-cta-size) !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-btn {
  height: 48.2px !important;
  padding: 0 var(--pd-cta-pad-x) !important;
  color: rgb(18, 19, 22) !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-btn-in {
  gap: var(--pd-cta-gap) !important;
  justify-content: center !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-btn svg.cf-arrow {
  display: block !important;
  width: 15px !important;
  height: 15px !important;
  flex-shrink: 0 !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .pd-stories-caption {
  font-size: var(--pd-text-body) !important;
}
@media (max-width: 900px) {
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-btn {
    height: 52px !important;
    padding: 0 var(--pd-cta-pad-x-mobile) !important;
  }
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-btn svg.cf-arrow {
    width: 11px !important;
    height: 11px !important;
  }
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .hw-step .hw-text {
    font-size: var(--pd-text-body) !important;
  }
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .pd-stories-caption {
    font-size: var(--pd-text-body-mobile) !important;
  }
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .btn-secondary-stacked:hover .hero-cta-label,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .btn-secondary-stacked:focus-visible .hero-cta-label {
  color: var(--pd-pink) !important;
  -webkit-text-fill-color: var(--pd-pink) !important;
  text-decoration-line: underline !important;
  text-decoration-style: solid !important;
  text-decoration-color: var(--pd-pink) !important;
  text-decoration-thickness: var(--pd-cta-underline) !important;
  text-underline-offset: var(--pd-cta-underline-offset) !important;
  text-decoration-skip-ink: none !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .pd-stories {
  position: relative !important;
  padding-bottom: var(--pd-section) !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .pd-stories::before {
  content: "About Me" !important;
  position: absolute !important;
  left: 50% !important;
  transform: translate(-50%, -50%) !important;
  display: inline-flex !important;
  align-items: center !important;
  padding: var(--pd-space-4) var(--pd-space-10) !important;
  border: 1px solid var(--pd-ink-16) !important;
  border-radius: var(--pd-radius-pill) !important;
  background: var(--pd-bg) !important;
  color: var(--pd-ink-95) !important;
  -webkit-text-fill-color: var(--pd-ink-95) !important;
  font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif !important;
  font-size: var(--pd-text-xs) !important;
  font-weight: var(--pd-weight-semibold) !important;
  letter-spacing: var(--pd-eyebrow-tracking) !important;
  text-transform: uppercase !important;
  line-height: 1.2 !important;
  white-space: nowrap !important;
  pointer-events: none !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .tm-section .tm-wrap {
  padding-top: var(--pd-section) !important;
  padding-bottom: var(--pd-section) !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-copy {
  font-weight: var(--pd-weight-light) !important;
}
@media (min-width: 901px) {
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .pd-stories::before {
    left: 6.1% !important;
    transform: translateY(-50%) !important;
  }
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .pd-story-chip {
    font-size: var(--pd-text-chip-desktop) !important;
  }
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .prefooter-btn-primary,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .prefooter-btn-primary *,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-btn,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-btn * {
  font-weight: var(--pd-weight-medium) !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .prefooter-btn-primary .hero-cta-label,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .prefooter-btn-primary svg.hero-cta-arrow,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-btn .cf-btn-in {
  transform: translateY(2px) !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .tm-section .tm-name::before {
  content: "/ " !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .tm-section .tm-name::after {
  content: " /" !important;
}
@media (min-width: 901px) {
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .pd-scroll-hint {
    margin: calc(var(--pd-space-36) * -1) 0 var(--pd-space-16) 0 !important;
  }
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .pd-cases .ac-eyebrow-row {
    margin-top: calc(var(--pd-space-16) * -1) !important;
  }
  /* Desktop spacing over How / Why cut 25% (Iryna 2026-12-28,
     marker pd-spacing-minus25-1228; supersedes the doubled rhythm
     of pd-desktop-spacing-1228): quarter pulls bring the
     eye-visible gaps at 1440px from 215.8 -> ~161.8px (cases
     caption to Process chip) and 223 -> ~167px (last How step to
     Questions chip). Mobile untouched. */
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #how-it-works#how-it-works.hw-section {
    margin-top: -54px !important;
  }
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page section.fq-section {
    margin-top: -56px !important;
  }
  /* Space under "Why work with me?" halved on desktop (same
     marker): fq-head margin clamp(30px,4vw,52px) -> half of it,
     52 -> 26px at 1440px. Mobile keeps 30px. */
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page section.fq-section .fq-head {
    margin-bottom: clamp(15px, 2vw, 26px) !important;
  }
}
@media (min-width: 901px) and (max-width: 1200px) {
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside > .btn-secondary-stacked .hero-cta-label {
    transform: translateY(2px) !important;
  }
}
@media (min-width: 1201px) {
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside > .btn-secondary-stacked,
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside > .btn-secondary-stacked * {
    font-size: calc(var(--pd-cta-size) / 0.88) !important;
  }
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside > .btn-secondary-stacked .hero-cta-label {
    transform: translateY(4px) !important;
  }
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-text .hero-statement .headline-line .pd-hl,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-text .hero-statement .headline-line .pd-hl * {
  color: var(--pd-silver) !important;
  -webkit-text-fill-color: var(--pd-silver) !important;
}
@media (max-width: 900px) {
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .pd-scroll-hint {
    margin: calc(-144px - env(safe-area-inset-top, 0px)) 0 calc(126px + env(safe-area-inset-top, 0px)) 0 !important;
  }
}
@media (max-width: 900px) {
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .pd-cases .ac-eyebrow-row {
    margin-top: -30px !important;
  }
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page section.hw-section {
    margin-top: 0 !important;
  }
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page section.fq-section {
    margin-top: var(--pd-space-5) !important;
  }
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-eyebrow {
  margin-top: -31.6px !important;
}
@media (min-width: 901px) {
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-left {
    margin-top: -34.6px !important;
  }
}
@media (max-width: 900px) {
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-wrap {
    padding-top: calc(var(--pd-section) + var(--pd-space-20)) !important;
  }
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .pd-story-chip {
    font-size: var(--pd-text-chip) !important;
  }
}
@media (min-width: 901px) {
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-wrap {
    padding-top: calc(var(--pd-section) + var(--pd-space-20)) !important;
  }
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .pd-story-chip {
  padding-top: var(--pd-chip-pad-top) !important;
  padding-bottom: var(--pd-chip-pad-bottom) !important;
}
/* Primary gradient at rest 2026-12-28 — marker
   pd-primary-static-gradient-1228. Iryna: make the primary
   button's static look the current hover look. Rest is now
   the same pink-left to white-right gradient as hover /
   press / focus-visible below, on hero, face and contact
   primaries (one shared rule). Grey hairline border stays.
   Reapplied on fresh main after a parallel header commit
   overwrote it from a stale base. */
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .prefooter-btn-primary,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .face-cta,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-btn {
  background: linear-gradient(90deg, var(--pd-accent-mid) 0%, var(--pd-bg) 100%) !important;
  letter-spacing: var(--pd-tracking-btn) !important;
  line-height: var(--pd-leading-none) !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .prefooter-btn-primary:hover,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .prefooter-btn-primary:active,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .prefooter-btn-primary:focus-visible,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .face-cta:hover,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .face-cta:active,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .face-cta:focus-visible,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-btn:hover,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-btn:active,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-btn:focus-visible {
  background: linear-gradient(90deg, var(--pd-accent-mid) 0%, var(--pd-bg) 100%) !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-body-desktop,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-body-desktop *,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-body-mobile,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-body-mobile * {
  letter-spacing: var(--pd-tracking-hero-body) !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .pd-stories::before {
  top: calc(var(--pd-section) + 14.59px) !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .pd-stories {
  padding-top: calc(var(--pd-section) * 2 + 14.59px) !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-wrap {
  padding-top: calc(var(--pd-section) + 34.61px) !important;
}
html body .v2-theme.pd-page.pd-page.pd-page .pd-case-link,
html body .v2-theme.pd-page.pd-page.pd-page .pd-case-link * {
  color: var(--pd-muted) !important;
  -webkit-text-fill-color: var(--pd-muted) !important;
}
          /* Cool grey family reaches shared-component text too:
             case results, How grey split, FAQ answers. */
          html body .v2-theme.pd-page.pd-page.pd-page .ac-cap-result,
          html body .v2-theme.pd-page.pd-page.pd-page .hw-text .hw-grey,
          html body .v2-theme.pd-page.pd-page.pd-page .fq-a p {
            color: var(--pd-muted) !important;
            -webkit-text-fill-color: var(--pd-muted) !important;
          }
          html body .v2-theme.pd-page.pd-page.pd-page .pd-case-link:focus-visible {
            outline-color: var(--pd-muted) !important;
          }
          /* Safari canvas: literal white, last word — iOS samples
             html/body for its bars and overscroll. */
          html, body {
            background-color: var(--ds-surface) !important;
            background-image: none !important;
          }
          /* Antigravity P0/P1 fix 2026-12-28 — marker antigravity-p0p1-1228.
             Tablet/small-desktop hero was calibrated only for 1440px and
             clipped left below it; small pink/brand text failed AA.
             Approved 1440px geometry, white primary + hover gradient,
             silver/pink large headings are untouched.
             No footer (Iryna, 2026-12-28 — marker no-footer-1228):
             the restored bottom bar is removed again, this time by
             her decision. The page ends on the form: button, copy
             email, then LinkedIn + back-to-top only (.cf-end in
             ClosingFooter). The old 66px air parked under cf-alt
             for the bar is released so the end row sits under the
             copy line, not a section below it. */
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-alt {
            padding-bottom: 0 !important;
          }
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .hw-step .hw-num {
            color: var(--ds-pink-strong) !important;
            -webkit-text-fill-color: var(--ds-pink-strong) !important;
          }
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page header.premium-header .header-brand-title,
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page header.premium-header .mobile-brand-title {
            color: var(--pd-ink-65) !important;
            -webkit-text-fill-color: var(--pd-ink-65) !important;
          }
          @media (min-width: 901px) and (max-width: 1200px) {
            html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-content.hero-content {
              margin-left: 0 !important;
            }
            html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside {
              margin-left: 0 !important;
            }
            html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page header.premium-header .mobile-header-left,
            html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page header.premium-header .mobile-header-right {
              width: auto !important;
              max-width: max-content !important;
            }
          }
          @media (min-width: 1201px) and (max-width: 1439px) {
            html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-content.hero-content {
              margin-left: calc(45.4% - 628px + (1440px - 100vw) * 0.409) !important;
            }
            html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .prefooter-btn-primary {
              transform: translateX(calc((1440px - 100vw) * 0.43)) !important;
            }
          }
          /* Mobile FAQ reads at Process body size 2026-12-28 — marker
             pd-faq-mobile-size-1228. Measured live 390px before: Process
             17px/28.05, FAQ question 17px/28.05, FAQ answer 16px/25.6.
             Question + answer now share --pd-text-body and the Process
             leading, so the scroll rhythm does not change size between
             sections. Weights and colours keep the hierarchy; desktop
             (18 / 18.5 / 18) untouched. */
          @media (max-width: 900px) {
            html body .v2-theme.pd-page.pd-page.pd-page .fq-q,
            html body .v2-theme.pd-page.pd-page.pd-page .fq-a p {
              font-size: var(--pd-text-body) !important;
              line-height: var(--pd-leading-looser) !important;
            }
          }
          /* How/Why headings one size 2026-12-28 — marker
             pd-how-why-heading-1228. Measured live before: both
             computed 46.4px desktop / 28.8px mobile, but the
             .hw-g span inside "How I work" rendered in Plus
             Jakarta Sans while "Why work with me?" is all
             Newsreader, and the sans strut pushed the How
             baseline down (box 54.4 vs 46.4 desktop, cap top
             7px lower) — same declared size, different look.
             Both headings and every child now share one token,
             family, weight, leading and tracking. */
          html body .v2-theme.pd-page.pd-page.pd-page section.hw-section h2.hw-h,
          html body .v2-theme.pd-page.pd-page.pd-page section.hw-section h2.hw-h *,
          html body .v2-theme.pd-page.pd-page.pd-page section.fq-section h2.fq-h,
          html body .v2-theme.pd-page.pd-page.pd-page section.fq-section h2.fq-h * {
            font-family: var(--pd-font-sans) !important;
            font-size: var(--pd-text-section-h) !important;
            font-weight: 200 !important;
            line-height: var(--pd-leading-none) !important;
            letter-spacing: -0.04em !important;
            color: var(--pd-grey-4a) !important;
            -webkit-text-fill-color: var(--pd-grey-4a) !important;
          }
          /* Hero CTA pair one style 2026-12-28 — marker
             pd-cta-pair-weight-1228. Measured live before: both
             labels rendered 19px (secondary is counter-scaled
             21.5909px inside the 0.88 hero), same Newsreader,
             tracking and leading, but primary was weight 500 and
             secondary weight 300, so the pair read as different
             sizes/styles. Primary, secondary and contact now share
             --pd-weight-medium and --pd-ink as well; only the pill
             vs pink underline carries the hierarchy. */
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .prefooter-btn-primary,
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .prefooter-btn-primary *,
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .btn-secondary-stacked,
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .btn-secondary-stacked *,
          html body .v2-theme.pd-page.pd-page.pd-page footer#contact .cf-btn,
          html body .v2-theme.pd-page.pd-page.pd-page footer#contact .cf-btn * {
            font-family: var(--pd-font-serif) !important;
            font-weight: var(--pd-weight-medium) !important;
            letter-spacing: var(--pd-tracking-btn) !important;
            line-height: var(--pd-leading-none) !important;
            color: var(--pd-ink) !important;
            -webkit-text-fill-color: var(--pd-ink) !important;
          }
          /* Secondary one touch lighter 2026-12-28 — marker
             pd-secondary-400-1228. With the primary now carrying
             the pink->white gradient at rest, secondary at the
             same weight 500 competed with it (Iryna). Secondary
             steps down to --pd-weight-regular 400; size, ink,
             tracking, leading, baseline and pink underline are
             unchanged, primary/contact stay 500. */
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .btn-secondary-stacked,
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .btn-secondary-stacked * {
            font-weight: var(--pd-weight-regular) !important;
          }
          /* Caption top = ABOUT ME chip top, desktop 2026-12-28 —
             marker pd-caption-chip-align-1228. Measured live
             before: chip top sits at --pd-section + 3px from the
             black section top (99px at 1440), the caption at
             2 * --pd-section + 14.59px (206.59px) — 107.58px
             lower. Lifting the whole video column by
             --pd-section + 11.59px aligns the two tops and the
             video rises with the caption, as Iryna asked; the
             story-chips column keeps its place. Mobile is
             untouched: there the caption stacks over the video
             under the centred chip. */
          @media (min-width: 901px) {
            html body .v2-theme.pd-page.pd-page.pd-page .pd-about-video {
              margin-top: calc((var(--pd-section) + 11.59px) * -1) !important;
            }
          }

          /* Hero CTA left edge + equal text 2026-12-28 — marker
             pd-hero-cta-align-1228. Measured live before: at
             1201-1439px the Antigravity translateX override had
             replaced the primary counter-scale, so its label
             rendered 16.72px against the secondary 19px, and the
             pill sat 12-25px right of the headline (34px at
             2560px from the wide-screen translate band; 4.8px
             left at 1440px). The pair row is now flex-start (it
             was centred as a group), the legacy per-band
             translate shifts are neutralised on this page, the
             primary counter-scale is restored with a left
             transform-origin, and the row margin puts the pill's
             left edge on the headline line. Gap 54.4px declared
             preserves the 17.6px visual gap (the counter-scaled
             pill overflows its layout box by 30.3px rendered).
             Verified by injection before shipping: pill left =
             headline left within 0.51px at 901/1100/1200/1201/
             1366/1439/1440/1600/1920/2560, both labels rendered
             19px (21.62px in the zoom band), baseline within
             0.07px up to 1440px. */
          @media (min-width: 901px) {
            html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside {
              justify-content: flex-start !important;
            }
            html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .prefooter-btn-primary,
            html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .btn-secondary-stacked {
              translate: none !important;
            }
          }
          @media (min-width: 1201px) {
            html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside {
              margin-left: 14.5px !important;
              gap: 54.4px !important;
            }
            html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .prefooter-btn-primary {
              transform: scale(1.13636) !important;
              transform-origin: left center !important;
            }
            html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside > .btn-secondary-stacked .hero-cta-label {
              transform: translateY(3.2px) !important;
            }
          }
          @media (min-width: 1600px) {
            html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside {
              gap: 53.4px !important;
            }
            html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside > .btn-secondary-stacked .hero-cta-label {
              transform: translateY(2.3px) !important;
            }
          }
          /* Hero primary border back to the grey hairline
             2026-12-28 — marker pd-primary-border-grey-1228.
             Iryna undid the pink border (pd-primary-border-
             pink-1228): grey was better. Border is --pd-ink-16
             again through rest/hover/press/focus; width, white
             rest and the hover gradient unchanged. The pink
             stays only on the secondary underline. */
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .prefooter-btn-primary,
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .prefooter-btn-primary:hover,
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .prefooter-btn-primary:active,
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .prefooter-btn-primary:focus-visible {
            border-color: var(--pd-ink-16) !important;
          }
          /* Desktop header nav hover 2026-12-28 — marker
             pd-header-hover-1228. The shared v2 rule turns nav
             text white on hover (built for the dark homepage
             header); on this page's flat light header
             (--pd-header) white was unreadable. Hover and
             focus-visible here keep the ink and step the
             weight 500 -> 600 (--pd-weight-semibold), so the
             link reads bolder black. Underline unchanged;
             homepage dark header keeps its white hover. */
          @media (min-width: 901px) {
            html body .v2-theme.pd-page.pd-page.pd-page header.premium-header .header-nav-desktop .nav-link:hover,
            html body .v2-theme.pd-page.pd-page.pd-page header.premium-header .header-nav-desktop .nav-link:focus-visible {
              color: var(--pd-ink) !important;
              -webkit-text-fill-color: var(--pd-ink) !important;
              font-weight: var(--pd-weight-semibold) !important;
            }
          }
          /* Sea arch window 2026-12-28 — marker pd-sea-arch-1228.
             Iryna approved the animated mockup (v5): visually
             everything stays, only the curtain moves and the
             sea waves whisper; her hair is already wind-blown
             in the typing video. Desktop geometry is the mockup
             box (x1064 y76 w336 h486 at 1440x900) expressed in
             vw so it tracks the illustration. Desktop only
             (Iryna 2026-12-28, marker pd-sea-arch-mobile-off-1228):
             on mobile the arch floated beside the copy from
             nowhere, so the mobile hero stays clean. The arch
             sits over the video's white ground, under copy and
             CTAs, pointer-events none, bottom dissolved into
             the page. Layers: static base (curtain area softened
             so the moving layer IS the curtain), waves, curtain.
             Reduced motion rests both layers. */
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .pd-sea-arch {
            position: absolute !important;
            top: 76px !important;
            right: min(2.78vw, 48px) !important;
            width: min(23.33vw, 336px) !important;
            aspect-ratio: 336 / 486 !important;
            z-index: 1 !important;
            pointer-events: none !important;
            /* Curtain escapes the arch (pd-sea-curtain-outside-1228):
               container no longer clips; base/waves clip themselves
               to the arch shape below, curtain layer is free. */
            overflow: visible !important;
            border: 1px solid var(--pd-sea-arch-line) !important;
            border-radius: 50% 50% 0 0 / 34.6% 34.6% 0 0 !important;
            opacity: var(--pd-sea-arch-opacity) !important;
            background: transparent !important;
          }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .pd-sea-arch img,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .pd-sea-arch video {
            position: absolute !important;
            inset: 0 !important;
            width: 100% !important;
            height: 100% !important;
            max-width: none !important;
            object-fit: cover !important;
            display: block !important;
            background: transparent !important;
            pointer-events: none !important;
          }
          /* Generated curtain video 2026-12-28 — marker
             pd-sea-arch-video-1228. Iryna: no faked image motion;
             the arch was regenerated from scratch in the same
             pale style and animated as real cloth — only the
             sheer curtain blows naturally, out past the arch's
             left edge toward her head; sea/sky/flowers are
             pixel-still in the footage. The video box extends
             12% left of the arch box so the curtain can cross
             the arch edge into the room; top corners keep the
             arch curve, bottom dissolves into the page. Plays
             only when visible, never under reduced motion
             (poster rests) — gate in HeroV2. */
          /* Hero font single source 2026-12-28 — marker
             pd-hero-font-single-source-1228. Iryna: headline and
             buttons load shaky twice. They were set in literal
             'Newsreader' (Google stylesheet, display=swap, six
             families) while buttons used the preloaded next/font
             Newsreader — two swaps at two moments. Hero headline,
             body serif accents and CTAs now read only
             --pd-font-serif = var(--font-newsreader) (preloaded,
             metric-matched fallback), so text paints once. */
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-statement,
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-statement *,
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside,
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside * {
            font-family: var(--pd-font-serif) !important;
          }
          /* Hero frame live 2026-12-28 — marker
             pd-hero-frame-live-1228. Iryna approved the preview:
             headline Plus Jakarta Sans 200 grey-4a tracking
             -0.04em; button text same font, 2px smaller than the
             preview (17px rendered; secondary counter-scaled
             17/0.88 on desktop), perfectly centred in the pill,
             primary/secondary baseline-aligned; buttons 20%
             closer to body; headline+body+buttons one frame
             centred in hero height on desktop (measured 1440x900
             equal space above/below). Hero entrance animations
             off on this page and Jakarta preloaded via next/font
             (layout) so hero paints once, not 2-3 laggy loads. */
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-text .hero-statement .headline-line .pd-hl,
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-text .hero-statement .headline-line .pd-hl * {
            font-family: var(--pd-font-sans) !important;
            font-weight: 200 !important;
            letter-spacing: -0.04em !important;
            color: var(--pd-grey-4a) !important;
            -webkit-text-fill-color: var(--pd-grey-4a) !important;
          }
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside,
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside * {
            font-family: var(--pd-font-sans) !important;
          }
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside {
            align-items: baseline !important;
          }
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary {
            display: inline-flex !important;
            align-items: center !important;
            justify-content: center !important;
            font-size: 17px !important;
            line-height: 1 !important;
          }
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary .hero-cta-label {
            transform: none !important;
            line-height: 1 !important;
          }
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside .btn-secondary-stacked,
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside .btn-secondary-stacked .hero-cta-label {
            font-size: 17px !important;
            line-height: 1 !important;
            transform: none !important;
          }
          @media (min-width: 1201px) {
            html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside .btn-secondary-stacked,
            html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside .btn-secondary-stacked .hero-cta-label {
              font-size: calc(17px / 0.88) !important;
            }
          }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-statement-anim,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-anim,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-copy-motion,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-name-group,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text {
            animation: none !important;
            transition: none !important;
            opacity: 1 !important;
          }
          @media (min-width: 901px) {
            html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-name-group {
              margin-top: 145px !important;
            }
            html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside {
              transform: translate(-15px, -12px) !important;
            }
          }
          /* Buttons + section headings 2026-12-28 — marker
             pd-hero-buttons-headings-1228. Iryna: button text
             same size as hero body (17px; secondary counter-
             scaled 17/0.88 so both render 17), primary one touch
             bolder (600), secondary one touch less bold (300);
             section headings in the new headline style — Jakarta
             200, grey-4a, tracking -0.04em, current sizes kept.
             Contact heading on black keeps a light colour for
             contrast. */
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary,
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary * {
            font-size: 17px !important;
            font-weight: 500 !important; /* primary 500 everywhere, Iryna 2026-12-29: 600 read heavy against thin hero */
          }
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside .btn-secondary-stacked,
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside .btn-secondary-stacked * {
            font-weight: 300 !important;
          }
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page section.hw-section h2.hw-h,
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page section.hw-section h2.hw-h *,
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page section.fq-section h2.fq-h,
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page section.fq-section h2.fq-h * {
            font-family: var(--pd-font-sans) !important;
            font-weight: 200 !important;
            letter-spacing: -0.04em !important;
            color: var(--pd-grey-4a) !important;
            -webkit-text-fill-color: var(--pd-grey-4a) !important;
          }
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-h,
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-h * {
            font-family: var(--pd-font-sans) !important;
            font-weight: 200 !important;
            letter-spacing: -0.04em !important;
          }
          /* Headings weight + baseline fix 2026-12-28 — marker
             pd-headings-weight-fix-1228. Verification: hw/fq
             headings rendered weight 500 (older rule won), and
             secondary baseline sat 2.3px low; mobile body is
             16px so mobile buttons match at 16px. */
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page section.hw-section h2.hw-h,
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page section.hw-section h2.hw-h *,
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page section.fq-section h2.fq-h,
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page section.fq-section h2.fq-h * {
            font-weight: 200 !important;
          }
          @media (min-width: 901px) {
            html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside .btn-secondary-stacked .hero-cta-label {
              transform: translateY(0px) !important;
            }
          }
          @media (max-width: 900px) {
            html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary,
            html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary *,
            html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside .btn-secondary-stacked,
            html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside .btn-secondary-stacked * {
              font-size: 16px !important;
            }
          }
          /* Arch lower + quote font 2026-12-29 — marker
             pd-arch-lower-quote-1229. Iryna: arch window 10%
             lower on desktop (top 76 -> 125px, ~10% of its
             height), further from header, closer to the sitting
             visual, and layered under her: multiply blend puts
             the pale window behind the dark figure lines of the
             typing video while staying visible on its white
             ground. Highlighted quote takes the section-heading
             font: Jakarta 200, grey-4a, tracking -0.04em, size
             unchanged. */
          @media (min-width: 901px) {
            html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .pd-sea-arch {
              top: 125px !important;
              mix-blend-mode: multiply !important;
            }
          }
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page .tm-section .tm-quote,
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page .tm-section .tm-quote * {
            font-family: var(--pd-font-sans) !important;
            font-weight: 200 !important;
            letter-spacing: -0.04em !important;
            color: var(--pd-grey-4a) !important;
            -webkit-text-fill-color: var(--pd-grey-4a) !important;
          }
          /* About chip + caption centred desktop 2026-12-29 —
             marker pd-about-centred-1229. Iryna: eyebrow chip
             centred, "Tap any chip..." centred under it on
             desktop. Chip is .pd-stories::before (was left
             6.1%); caption lifted out of the video column to
             section centre under the chip; video column margin
             reset so video/chips keep their row. Mobile as is. */
          @media (min-width: 901px) {
            html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .pd-stories::before {
              left: 50% !important;
              transform: translate(-50%, -50%) !important;
            }
            html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .pd-stories .pd-stories-caption {
              position: absolute !important;
              top: calc(var(--pd-section) + 44px) !important;
              left: 50% !important;
              transform: translateX(-50%) !important;
              width: max-content !important;
              max-width: 90% !important;
              margin: 0 !important;
              text-align: center !important;
              z-index: 5 !important;
            }
            html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .pd-about-video {
              margin-top: 0 !important;
              /* Caption containing block must be the section, not
                 the video column: measured 2026-12-29 caption
                 centre x1033, top section+366 (middle), because
                 absolute resolved against .pd-about-video.
                 Static video column lifts caption to section top
                 centred under chip. Marker pd-about-hint-top-1229. */
              position: static !important;
              transform: none !important; /* reveal translateY also creates containing block */
            }
            html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .pd-stories {
              position: relative !important;
            }
          }
          /* Mobile caption wrap 2026-12-30 — marker
             pd-caption-wrap-1230. Iryna: "me - me" orphaned on
             row 2 small screens, move one more word there.
             Row 2 = "that made me - me" on mobile only;
             desktop inline, centred under chip unchanged. */
          @media (max-width: 900px) {
            html body .v2-theme.pd-page.pd-page.pd-page .pd-stories-caption .pd-caption-row2 {
              display: block !important;
            }
          }
          /* Mobile step text = FAQ text 2026-12-29 — marker
             pd-hw-fq-mobile-text-1229. Measured live mobile 390:
             step lead .hw-text 17px/28.05/600 matches FAQ
             question .fq-q exactly; step grey .hw-grey rendered
             17.6px/29.04/400 vs FAQ answer .fq-a p 17px/28.05/400.
             Grey span now matches the answer size on mobile. */
          @media (max-width: 900px) {
            html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .hw-step .hw-text .hw-grey {
              font-size: var(--pd-text-body) !important;
              line-height: 1.65 !important;
            }
          }
          /* FAQ plus icon 2026-12-29 — marker pd-fq-plus-1229.
             Iryna: circle looked empty white. Bars used
             --fq-muted, undefined on this page, so they painted
             transparent. Pink bars, perfectly centred (drawn
             bars at 50%/50% translate), pink circle border. */
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page .fq-section .fq-toggle.fq-toggle {
            border-color: var(--pd-pink) !important;
            position: relative !important;
          }
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page .fq-section .fq-bar.fq-bar {
            background: var(--pd-pink) !important;
            position: absolute !important;
            left: 50% !important;
            top: 50% !important;
            transform: translate(-50%, -50%) !important;
          }
          /* How I work = FAQ tracking 2026-12-29 — marker
             pd-hw-fq-tracking-1229. Measured live: mobile bold
             hw -0.187px vs fq-q +0.085px (0.005em), body hw-grey
             -0.187px vs fq-a -0.176px; desktop hw normal vs
             fq-q 0.005em, fq-a -0.176px. FAQ is reference. */
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .hw-step .hw-text {
            letter-spacing: 0.005em !important;
          }
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .hw-step .hw-text .hw-grey {
            letter-spacing: -0.176px !important;
          }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .pd-sea-arch .pd-sea-arch-video {
            left: -12% !important;
            width: 112% !important;
            border-radius: 50% 50% 0 0 / 34.6% 34.6% 0 0 !important;
            -webkit-mask-image: linear-gradient(to bottom, #000 66%, transparent 96%) !important;
            mask-image: linear-gradient(to bottom, #000 66%, transparent 96%) !important;
          }
          @media (max-width: 900px) {
            /* Mobile: no arch (Iryna 2026-12-28, marker
               pd-sea-arch-mobile-off-1228) — it read as floating
               beside the copy; clean hero, desktop keeps it. */
            html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .pd-sea-arch {
              display: none !important;
            }
          }
          @media (prefers-reduced-motion: reduce) {
            html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .pd-sea-arch-video {
              animation: none !important;
            }
          }
          /* Hero CTA text grey-black 2026-12-28 — marker
             pd-hero-cta-ink-1228. Iryna: hero button text more
             grey-black, in the headline silver family
             (--pd-silver #6E747D) but closer to black. Hero pair
             only (primary label + arrow, secondary label) reads
             --pd-cta-ink = --pd-grey-4a #4A4D52: 8.49:1 on white,
             6.37:1 on the gradient's pink start (AA). Contact
             primary keeps --pd-ink; size, weight, baseline,
             gradient and pink underline/hover are unchanged. */
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .prefooter-btn-primary,
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .prefooter-btn-primary *,
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .btn-secondary-stacked,
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .btn-secondary-stacked * {
            color: var(--pd-cta-ink) !important;
            -webkit-text-fill-color: var(--pd-cta-ink) !important;
            stroke: var(--pd-cta-ink) !important;
          }
`}</style>
        <Header />
        <main id="main-content">
          <HeroV2 variant="productDesigner" />

          <p className="pd-scroll-hint" aria-hidden="true">keep scrolling while I keep building</p>

          <PdCases />

          {/* Automation section removed from this page only
              (Iryna, 2026-12-09): the homepage keeps AutomationDemo. */}

          <HowIWork steps={PD_STEPS} intro={PD_INTRO} splitGrey />

          {/* The FAQ closing link is cut on this page only
              (fix #16, Iryna 2026-12-09 18:50). Eyebrow reads
              QUESTIONS (Iryna 2026-12-28, marker
              pd-faq-eyebrow-1228); ABOUT ME stays on the black
              stories section below. */}
          <Faq faqs={PD_FAQS} hideFootLink eyebrow="Questions" heading={<>Why work with me?</>} />

          {/* About section content replaced (fix #15, Iryna
              2026-12-09 17:37): the /about tagline and story chips
              stand here instead of the homepage About copy; the
              section shell (.am-section) and the scoped black
              treatment above are unchanged. */}
          <PdAbout />

          {/* Testimonial sits directly above the contact section
              (Iryna, 2026-12-09). */}
          <Testimonial eyebrow="In client’s words" />
        </main>

        <ClosingFooter pdVariant />
      </div>
    </ClientWrapper>
  );
}

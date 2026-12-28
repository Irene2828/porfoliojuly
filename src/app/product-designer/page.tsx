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
  themeColor: '#ffffff',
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
      <div className="v2-theme portfolio-home pd-page" style={{ backgroundColor: '#ffffff' }}>
        <ScrollReveal />
        <script dangerouslySetInnerHTML={{ __html: "(function(){function init(){var f=document.querySelector('footer#contact');if(!f||!('IntersectionObserver' in window))return;var m=document.querySelector('meta[name=theme-color]');var io=new IntersectionObserver(function(es){es.forEach(function(e){var on=e.isIntersecting;document.documentElement.classList.toggle('pd-at-contact',on);if(m)m.setAttribute('content',on?'#121316':'#ffffff');});},{rootMargin:'0px 0px -55% 0px'});io.observe(f);}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();})();" }} />
        {/* Skip link (WCAG 2.2 AA, chart row 38): styles in index.css. */}
        <a className="skip-link" href="#main-content">Skip to main content</a>
        {/* Fix #8 (Iryna, 2026-12-09 13:52): this page's section
            grounds diverge from the homepage's — How I Work drops
            its beige, About Me goes matte black, and the closing
            footer closes on clean white like the hero, with its
            headline cut to the second sentence. Every rule is
            scoped to .pd-page; the shared components and the
            homepage keep their defaults. */}
        <style>{`
          /* Iryna 2026-12-25 Safari tint: literal white canvas,
             first rule in this sheet, no var() — Safari samples
             html/body background for its bars and overscroll, and
             a token defined lower (or a split gradient) left her
             iPhone grey around a white page. Header solid white
             in both states, no backdrop blur tint. pd-safari-tint */
          html, body {
            background-color: #ffffff !important;
            background-image: none !important;
            color-scheme: light !important;
          }
          html body .v2-theme.pd-page header.premium-header,
          html body .v2-theme.pd-page header.premium-header.header-scrolled {
            background-color: var(--pd-bg) !important;
            background-image: none !important;
            backdrop-filter: none !important;
            -webkit-backdrop-filter: none !important;
          }
          /* =====================================================
             PRODUCT DESIGNER DESIGN SYSTEM — LOCKED v1, 2026-12-28
             Iryna: this page is the system for the site. Buttons,
             spacing, letter-spacing, type, colour, motion — every
             value below is the exact value already live and liked;
             locking must not move a pixel. Full spec, component
             rules and known exceptions:
             src/app/product-designer/DESIGN_SYSTEM.md
             RULES: new product-designer work uses these tokens,
             never a new literal. A value that is not here either
             becomes a named token first (with Iryna's word) or it
             does not ship. Shared homepage components keep their
             own styles; this scoped layer is where pd diverges —
             never edit a shared component for a pd-only change.
             Breakpoints cannot use var() in CSS media queries, so
             600/760/820/900/1024/1200/1700 stay literal by
             necessity (documented in the spec). The html/body
             white above stays literal: Safari samples it for its
             bars. Mask #000 is alpha, not colour. Data-URI icon
             strokes cannot read var(). pd-design-system-lock-1228
             ===================================================== */
          html:has(body .v2-theme.pd-page), .pd-page {
            /* Colour — ink, grounds, greys */
            --pd-ink: #121316;
            --pd-ink-95: rgba(18, 19, 22, 0.95);
            --pd-ink-90: rgba(18, 19, 22, 0.9);
            --pd-ink-80: rgba(18, 19, 22, 0.8);
            --pd-ink-65: rgba(18, 19, 22, 0.65);
            --pd-ink-38: rgba(18, 19, 22, 0.38);
            --pd-ink-28: rgba(18, 19, 22, 0.28);
            --pd-ink-16: rgba(18, 19, 22, 0.16);
            --pd-ink-14: rgba(18, 19, 22, 0.14);
            --pd-bg: #ffffff;
            --pd-bg-warm: #F4F1EC;
            --pd-header: #EDEEF0;
            --pd-line: #E4E4E1;
            --pd-on-dark: #C9C7C2;
            --pd-silver: #6E747D;
            --pd-muted: #6F675C;
            --pd-faint: #8E8C8B;
            --pd-grey-88: #8A8883;
            --pd-grey-71: #717478;
            --pd-grey-4a: #4a4d52;
            /* Colour — pink family. --pd-pink is the heading /
               icon / underline pink (3.00:1, large text only).
               --pd-accent is the softer quote pink. They are two
               roles, not one colour with drift — do not merge
               without Iryna's word. */
            --pd-pink: #CD7F8A;
            --pd-accent: #c98a94;
            --pd-accent-soft: #F9DFDD;
            --pd-accent-mid: #F3D9DC;
            --pd-accent-line: #E8C4C9;
            --pd-accent-pale: #F5E0DE;
            --pd-accent-wash: #FAEEEF;
            --pd-accent-icon: #e8a7ad;
            --pd-peach: #F2908F;
            --pd-accent-wash-soft: #FDF1EF;
            --pd-faq-line: #EFCFCD;
            --pd-faq-bg: #FAF0F1;
            --pd-success: #2E7D32;
            --pd-error: #C62828;
            /* Type — two families only. Serif carries headlines
               and every button; sans carries body, nav, FAQ. */
            --pd-font-serif: var(--font-newsreader), Newsreader, "Source Serif 4", Georgia, serif;
            --pd-font-sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            --pd-text-xs: 11px;
            --pd-text-hint-mobile: 11.5px;
            --pd-text-sm: 13px;
            --pd-text-chip: 14.175px;
            --pd-text-body-mobile: 16px;
            --pd-text-body: 17px;
            --pd-text-body-lg: 18px;
            --pd-text-faq: 18.5px;
            --pd-text-lead: 20px;
            --pd-text-h2-mobile: 28.8px;
            --pd-text-h2: clamp(46px, 3.9vw, 56px);
            --pd-h1: 50.4px;
            --pd-h1-band: 42.96px;
            --pd-h1-desktop: 81.774px;
            --pd-h1-fluid: 6.217vw;
            --pd-contact-h-fluid: 3.832vw;
            --pd-contact-h-fluid-mobile: 8.208vw;
            --pd-contact-h-mobile: 34px;
            /* Buttons — one CTA system. Primary and secondary
               share size and tracking, aligned by baseline.
               --pd-text-btn is the legacy 16px base the icon
               math derives from; the rendered CTA size is
               --pd-cta-size. Do not "fix" one into the other. */
            --pd-text-btn: 16px;
            --pd-cta-size: 19px;
            --pd-cta-gap: 7px;
            --pd-cta-pad-x: 28.84px;
            --pd-cta-pad-x-mobile: 31.08px;
            --pd-cta-optical: 2px;
            --pd-cta-underline: 1.5px;
            --pd-cta-underline-offset: 7px;
            --pd-tracking-btn: 0.02em;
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
            --pd-tracking-hero-body: -0.006em;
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
          }

          /* How I Work — no beige: the section ground is already
             solid white in the component; the one beige token in
             the section is the step hairline #DCD2C2, which here
             becomes a neutral light grey. */
          /* Mobile stacked CTAs: align text, not button width —
             secondary link text starts where primary pill text starts. */
          @media (max-width: 600px) {
            html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside {
              align-items: flex-start !important;
            }
            html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside > .btn-secondary-stacked {
              padding-left: 0 !important;
              align-self: flex-start !important;
              margin-left: 0 !important;
            }
          }
          /* More air above In client's words chip (Iryna): double top padding. */
          .pd-page .tm-section { padding-top: calc((clamp(76px, 8.5vw, 120px) - var(--pd-space-40)) * 2) !important; }
          .pd-page .hw-section { background: var(--pd-bg) !important; }
          .pd-page .hw-step { border-top-color: var(--pd-line) !important; }
          /* Align the product hero copy and actions with the desktop
             header's left content edge. */
          @media (min-width: 1201px) {
            html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-name-group {
              transform: translateX(-15px) !important;
            }
            html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside {
              transform: translateX(-15px) !important;
            }
          }
          /* Arched hero melt (Iryna, 2026-12-09 screenshot): the
             straight left fade gains two soft radial bows at the
             media's top-left and bottom-left corners, so the white
             ground curves into the scene instead of meeting it on
             a vertical line. The linear melt stays underneath at
             full strength, so headline readability is unchanged;
             the radials only extend the white a little further at
             the corners and die out well before her face. Desktop
             only — the mobile top fade is untouched. */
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
          /* Accessible dusty-rose hero accents: the pink is darkened
             enough to remain readable on the white hero ground. */
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-statement .headline-line:first-child .pd-hl,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-statement .headline-line:nth-child(2) .pd-hl {
            color: var(--pd-accent) !important;
            -webkit-text-fill-color: var(--pd-accent) !important;
          }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-statement .headline-line:first-child .pd-hl .pd-hl-peach {
            color: var(--pd-accent) !important;
            -webkit-text-fill-color: var(--pd-accent) !important;
          }
          /* Head block left-aligned again (Iryna, 2026-12-09):
             eyebrow chip, heading and intro line back to the
             left, like the step columns. */
          .pd-page .hw-wrap { text-align: left; }
          .pd-page .hw-intro { margin-left: 0; margin-right: 0; }
          .pd-page .hw-intro-sub { margin-left: 0; margin-right: 0; }
          .pd-page .hw-steps { text-align: left; }
          /* Swap intro/column text styles (Iryna, 2026-12-09):
             the intro line takes the column body style
             (17.5px / 500 / 1.45 / ink), the column body takes
             the intro style (17px / 400 / 1.6). The columns'
             black/grey split is kept — first part ink, rest
             #6F675C — so the split and its contrast survive
             the swap. */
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
          /* Quiet heading treatment (Iryna, 2026-12-09): the
             product-designer page uses the same grey emphasis as
             the word "work" throughout its major headings. */
          html body .v2-theme.pd-page section.hw-section h2.hw-h,
          html body .v2-theme.pd-page section.hw-section h2.hw-h *,
          html body .v2-theme.pd-page section.fq-section h2.fq-h,
          html body .v2-theme.pd-page section.fq-section h2.fq-h *,
          html body .v2-theme.pd-page .tm-quote,
          html body .v2-theme.pd-page .cf-h,
          html body .v2-theme.pd-page .cf-h .cf-fix,
          html body .v2-theme.pd-page .cf-h .cf-mid,
          html body .v2-theme.pd-page .cf-h .cf-tail {
            color: var(--pd-faint) !important;
            -webkit-text-fill-color: var(--pd-faint) !important;
          }
          html body .v2-theme.pd-page .tm-name {
            color: var(--pd-faint) !important;
            -webkit-text-fill-color: var(--pd-faint) !important;
          }
          html body .v2-theme.pd-page .pd-stories-tagline {
            font-size: calc(clamp(14px, 1.05vw, 15px) + 2px);
          }
          @media (min-width: 901px) {
            html body .v2-theme.pd-page .pd-stories-tagline {
              white-space: nowrap;
              width: max-content;
              max-width: none;
              margin-left: auto;
              margin-right: auto;
            }
          }
          /* Section eyebrow marker: a short primary-pink divider sits
             above every section label on this page. */
          .pd-page .hw-eyebrow::before,
          .pd-page .fq-eyebrow::before,
          .pd-page .tm-eyebrow::before,
          .pd-page .am-eyebrow::before,
          .pd-page .ac-eyebrow::before,
          .pd-page .av-eyebrow::before,
          .pd-page .pk-eyebrow::before,
          .pd-page .cf-eyebrow::before {
            content: none !important;
          }
          .pd-page .hw-eyebrow,
          .pd-page .fq-eyebrow,
          .pd-page .tm-eyebrow,
          .pd-page .am-eyebrow,
          .pd-page .ac-eyebrow,
          .pd-page .av-eyebrow,
          .pd-page .pk-eyebrow,
          .pd-page .cf-eyebrow {
            position: relative;
          }
          .pd-page .hw-eyebrow,
          .pd-page .fq-eyebrow,
          .pd-page .tm-eyebrow,
          .pd-page .am-eyebrow,
          .pd-page .ac-eyebrow,
          .pd-page .av-eyebrow,
          .pd-page .pk-eyebrow,
          .pd-page .cf-eyebrow {
            border-color: var(--pd-accent-soft) !important;
          }
          /* Double the spacing over the footer headline
             (Iryna, 2026-12-16): chip-to-headline gap
             18px -> 36px on this page only. */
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
            display: block;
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
          html body .v2-theme.pd-page .cf-h .cf-tail-muted {
            color: var(--pd-faint) !important;
            -webkit-text-fill-color: var(--pd-faint) !important;
          }
          html body .v2-theme.pd-page .cf-h .cf-tail-ink {
            color: var(--pd-ink-80) !important;
            -webkit-text-fill-color: var(--pd-ink-80) !important;
          }
          /* Case result stats should match the muted case names beneath
             each visual, rather than the darker card headlines. */
          .pd-page .pd-result-phrase {
            color: var(--pd-muted) !important;
            -webkit-text-fill-color: var(--pd-muted) !important;
          }
          /* Double the spacing over the Process eyebrow on this
             page only (Iryna, 2026-12-09): the component's
             effective top padding is entry-space minus the
             eyebrow's 40px, so double that whole value. */
          .v2-theme.pd-page #how-it-works.hw-section {
            padding-top: calc((var(--section-entry-space, 5.1rem) - var(--pd-space-40)) * 2) !important;
          }
          /* About Me — matte black: the beige-to-white gradient
             is replaced by the site's matte black, and the
             section's own tokens flip to the /about dark
             treatment — headline white with the quiet-grey second
             sentence (the .am-h-q #8E8C8B rule already carries
             it), body in the #c9c7c2 class. */
          .pd-page .am-section {
            --am-ink: var(--pd-on-dark);
            --am-muted: var(--pd-on-dark);
            --am-gray: var(--pd-faint);
            background: var(--pd-ink) !important;
            color: var(--pd-on-dark) !important;
          }
          .pd-page .am-eyebrow {
            border-color: rgba(255, 255, 255, 0.28) !important;
            color: #C9CED6 !important;
          }
          .v2-theme.pd-page section.am-section h2.am-h {
            color: var(--pd-bg) !important;
            -webkit-text-fill-color: var(--pd-bg) !important;
          }
          /* Closing footer — clean white, light treatment, and
             the headline cut: the first sentence ("Stop
             envisioning … should look.") is hidden on this page
             only, leaving "Let me build it for you, end-to-end."
             The peach form label keeps its colour; the submit
             keeps the shared brand gradient. Fix #15 (2026-12-09
             17:41) supersedes the headline and the label: the
             footer takes her team-facing headline via the
             component's pdVariant prop, and the peach label is
             not rendered on this page at all. The hide rules
             below stay as inert guards. */
          .pd-page .cf-footer {
            background: var(--pd-bg) !important;
            color: var(--pd-ink) !important;
          }
          /* PD contact — one centred column (Iryna, 2026-12-09):
             headline and form stack in a single 680px column on
             this page only (the CONTACT ME chip and intro are
             cut in the component's pdVariant); the homepage
             footer keeps its two columns. Form labels stay left
             inside the centred 560px form column. */
          .pd-page .cf-cols {
            flex-direction: column !important;
            align-items: center !important;
            /* +28px air under "I'm here. Let's talk." before the
               form (Iryna, 2026-12-09): 44px -> 72px column gap. */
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
          .pd-page .cf-bottom {
            width: min(680px, 100%) !important;
            max-width: 680px !important;
            margin-left: auto !important;
            margin-right: auto !important;
          }
          .pd-page .cf-h {
            color: var(--pd-ink) !important;
            -webkit-text-fill-color: var(--pd-ink) !important;
            /* PD hero headline typography scaled 20% down
               (Iryna, 2026-12-09): Newsreader 400, hero sizes
               x0.8 per band (63px -> 50.4px >=1201px,
               4.79vw -> 3.832vw 901-1200px, 53.7px -> 42.96px
               821-900px, 63px -> 50.4px 601-820px,
               10.26vw -> 8.208vw <=600px), hero line-height
               (1 desktop, 0.90 <=820px) and tracking. The
               "Let's talk." tail inherits the same treatment. */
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
          .pd-page .cf-h .cf-peach,
          .pd-page .cf-h .cf-q { display: none !important; }
          .pd-page .cf-h > br { display: none !important; }
          .pd-page .cf-h .cf-fix {
            margin-top: 0 !important;
            color: var(--pd-ink) !important;
            -webkit-text-fill-color: var(--pd-ink) !important;
          }
          .pd-page .cf-h .cf-sub {
            color: var(--pd-faint) !important;
            -webkit-text-fill-color: var(--pd-faint) !important;
          }
          /* Fix #16 (Iryna, 2026-12-09 18:51): the middle of the
             PD footer headline — "close the gap between design
             intention and a live product" — takes the silver grey
             #8E8C8B; the tail "I'd love to talk." returns to black
             ink #161617 on its own line, with the air above it
             doubled against the old <br/> spacing. Measured on
             the built page (ink rows, before → after): the old
             ink-to-ink gap between the last sentence line and
             the tail was 4px at 390 (29.94px font) and 6px at
             1440 (39.44px font); the margins below add exactly
             one more gap at each width — 0.134em ≈ +4.0px in
             the mobile band, 0.127em ≈ +5.0px at ≥821px (the
             block tail's line box sits ~1px lower than the old
             inline tail's did, so 5px of margin lands the
             rendered doubling there). */
          .pd-page .cf-h .cf-mid {
            color: var(--pd-faint) !important;
            -webkit-text-fill-color: var(--pd-faint) !important;
          }
          .pd-page .cf-h .cf-tail {
            display: block;
            color: var(--pd-ink) !important;
            -webkit-text-fill-color: var(--pd-ink) !important;
            margin-top: 0.85em;
          }
          @media (min-width: 821px) {
            .pd-page .cf-h .cf-tail { margin-top: 0.85em; }
          }
          .pd-page .cf-field label { color: var(--pd-muted) !important; }
          .pd-page .cf-field input,
          .pd-page .cf-field textarea {
            color: var(--pd-ink) !important;
            border-bottom-color: var(--pd-ink-28) !important;
          }
          .pd-page .cf-field input:focus,
          .pd-page .cf-field textarea:focus {
            border-bottom-color: var(--pd-ink-65) !important;
          }
          .pd-page .cf-field input::placeholder,
          .pd-page .cf-field textarea::placeholder {
            color: var(--pd-ink-38) !important;
          }
          .pd-page .cf-alt { color: var(--pd-muted) !important; }
          .pd-page .cf-copy { color: var(--pd-muted) !important; }
          .pd-page .cf-copy:hover { color: var(--pd-ink) !important; }
          .pd-page .cf-bottom {
            border-top-color: var(--pd-ink-14) !important;
            color: var(--pd-muted) !important;
          }
          .pd-page .cf-li { color: var(--pd-muted) !important; }
          .pd-page .cf-li:hover { color: var(--pd-ink) !important; }
          .pd-page .cf-status-success { color: var(--pd-success) !important; }
          .pd-page .cf-status-error { color: var(--pd-error) !important; }
          /* FAQ ground — peach-pink, not beige (chart row 46,
             2026-12-09, corrected item 7): the section's white →
             #EFE9E2 fade around the white FAQ box becomes soft
             peach-pink tones in the same fade role. The component's
             gradient reads var(--fq-bg), so the token swap carries
             the fade; the box's hairlines take matching soft pink
             tones. The white box interior (--fq-panel) and every
             text colour are unchanged. */
          .pd-page .fq-section {
            --fq-bg: var(--pd-accent-soft);
            --fq-line: var(--pd-faq-line);
            --fq-line-soft: var(--pd-accent-pale);
            background: linear-gradient(to bottom, var(--pd-bg) 0%, var(--pd-bg) 18%, var(--pd-accent-wash-soft) 48%, var(--pd-accent-wash-soft) 100%) !important;
          }
          /* About Me centred (Iryna, 2026-12-09): eyebrow chip
             and heading centred; the questions frame is a
             centred 60%-width column on desktop with its text
             left-aligned inside; near full width on mobile. */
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
          /* About Me — double the top air (chart row 46, 2026-12-09,
             item 8): the section's own top padding
             clamp(20px, 3vw, 44px) doubled on this page only —
             43.2px → 86.4px rendered at 1440, 20px → 40px at 390. */
          .pd-page .am-section {
            padding-top: calc(clamp(var(--pd-space-20), 3vw, var(--pd-space-44)) * 2) !important;
          }
          /* Footer Send = the hero primary (chart row 46,
             2026-12-09, item 9): the submit takes this page's
             hero-primary gradient and hover plus the same border
             treatment, replacing the shared pink-to-beige gradient
             here only — identical on both buttons. Fix #22
             (Iryna, 2026-12-09 20:33): the sunlit petal ramp,
             as on the hero primary — rest #fc8f6d to #fff6ec,
             hover #fdaa8d to #ffffff, border 1px solid
             #f6c3ab (a soft tint lighter than the base).
             Fix #23 (Iryna, 2026-12-09 20:50): the border is
             removed entirely, as on the hero primary. The width
             is a set 78% under border-box, so it cannot move;
             the height is padding-driven, so the vertical
             padding takes the removed 1px per side (16px ->
             17px) and the outer size is unchanged. */
          .pd-page .cf-btn {
            background: linear-gradient(315deg, #fc8f6d 0%, #fff6ec 100%) !important;
            border: none !important;
            border-width: 0 !important;
            padding: 17px 34px !important;
          }
          .pd-page .cf-btn:hover {
            background: linear-gradient(315deg, #fdaa8d 0%, var(--pd-bg) 100%) !important;
          }
          /* Shared FAQ pink token for both primary actions. */
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside .face-cta,
          html body .v2-theme.pd-page .cf-btn {
            background: var(--pd-accent-soft) !important;
            border-color: var(--pd-accent-soft) !important;
          }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary:hover,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside .face-cta:hover,
          html body .v2-theme.pd-page .cf-btn:hover {
            background: var(--pd-accent-pale) !important;
            border-color: var(--pd-accent-pale) !important;
          }
          /* Ground the product-designer contact/footer in the same
             matte black as the About Me section. */
          .pd-page .cf-footer {
            background: var(--pd-ink) !important;
            color: var(--pd-bg-warm) !important;
          }
          .pd-page .cf-h,
          .pd-page .cf-h .cf-fix,
          .pd-page .cf-h .cf-mid,
          .pd-page .cf-h .cf-tail,
          .pd-page .cf-h .cf-tail-muted,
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
            color: var(--pd-bg-warm) !important;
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
          .pd-page .cf-copy:hover { color: var(--pd-bg-warm) !important; }
          .pd-page .cf-bottom {
            border-top-color: rgba(244, 241, 236, 0.14) !important;
            color: var(--pd-grey-88) !important;
          }
          .pd-page .cf-li { color: var(--pd-grey-88) !important; }
          .pd-page .cf-li:hover { color: var(--pd-on-dark) !important; }
          html body .v2-theme.pd-page footer#contact.cf-footer .cf-h,
          html body .v2-theme.pd-page footer#contact.cf-footer .cf-h .cf-fix,
          html body .v2-theme.pd-page footer#contact.cf-footer .cf-h .cf-mid,
          html body .v2-theme.pd-page footer#contact.cf-footer .cf-h .cf-tail,
          html body .v2-theme.pd-page footer#contact.cf-footer .cf-h .cf-tail-muted,
          html body .v2-theme.pd-page footer#contact.cf-footer .cf-h .cf-tail-ink {
            color: rgba(244, 241, 236, 0.8) !important;
            -webkit-text-fill-color: rgba(244, 241, 236, 0.8) !important;
          }
          html body .v2-theme.pd-page footer#contact.cf-footer .cf-h .cf-key,
          html body .v2-theme.pd-page footer#contact.cf-footer .cf-h .cf-tail-ink {
            color: var(--pd-accent-soft) !important;
            -webkit-text-fill-color: var(--pd-accent-soft) !important;
          }
          html body .v2-theme.pd-page footer#contact.cf-footer::before {
            display: none !important;
          }
          /* Section headings: same Newsreader as hero/contact,
             tracking freer at smaller size (Iryna 2026-12-10). */
          .pd-page .hw-h,
          .pd-page .fq-h,
          .pd-page .tm-quote,
          .pd-page .pd-stories-tagline {
            font-family: var(--pd-font-serif);
            font-weight: var(--pd-weight-regular);
            line-height: var(--pd-leading-none);
            letter-spacing: -0.005em;
          }
          @media (max-width: 760px) {
            .pd-page .pd-cases .ac-card {
              /* Iryna 2026-12-22: ~5% narrower, side margin. */
              width: 122% !important;
              margin-left: -11% !important;
            }
          }
          .pd-page .cf-h .cf-fix { font-size: 1.18em !important; }
          .pd-page .cf-h .cf-tail { font-size: 0.847em !important; }
          .pd-page .pd-stories { padding-top: clamp(var(--pd-space-40), 6vw, var(--pd-space-88)) !important; padding-bottom: clamp(var(--pd-space-72), 8vw, 110px) !important; }


          /* Spacing system (2026-12-10): ONE token owns every
             section boundary. Shells carry no vertical padding;
             inner wraps carry exactly --pd-section top/bottom,
             so nothing doubles. Mobile token is the same rhythm
             at phone scale; case gap sits below it. */
          /* section/case/eyebrow tokens: locked block above */
          .pd-page .ac-eyebrow,.pd-page .hw-eyebrow,.pd-page .fq-eyebrow,.pd-page .tm-eyebrow{margin-bottom:var(--pd-eyebrow-gap)!important;}
          /* Double the spacing under the Case studies chip
             (Iryna, 2026-12-16): 24px -> 48px, this chip only. */
          .pd-page .ac-eyebrow{margin-bottom:calc(var(--pd-eyebrow-gap) * 2)!important;}
          .pd-page .pd-cases,.pd-page .hw-section,.pd-page .fq-section,.pd-page .am-section,.pd-page .tm-section,.pd-page footer#contact.cf-footer{padding-top:0!important;padding-bottom:0!important;}
          .pd-page .hw-section,.pd-page .fq-section{padding-top:var(--pd-section)!important;padding-bottom:var(--pd-section)!important;}
          .pd-page .pd-cases .ac-eyebrow-row{padding-top:var(--pd-section)!important;}
          /* Hero -> Case studies chip gap = cases -> Process
             chip gap (Iryna, 2026-12-17; measured at 1440:
             99px vs 86px, so 13px less here). */
          .pd-page .pd-cases .ac-eyebrow-row{padding-top:calc((var(--pd-section) - 13px) * 2)!important;}
          /* Dusty-pink grounds back (Iryna, 2026-12-18):
             testimonial and FAQ pink gradient again; contact
             heading white + dusty pink. */
          html body .v2-theme.pd-page .tm-section {
            /* Pink lightened 45% toward white (Iryna 2026-12-20). */
            background: radial-gradient(ellipse 55% 75% at 92% 112%, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0) 62%), linear-gradient(180deg, #fffcfb 0%, #fbf4f5 100%) /* +35% lighter Iryna 2026-12-20 */ !important;
          }
          html body .v2-theme.pd-page .fq-section {
            /* Pink lightened 30% toward white (Iryna 2026-12-20). */
            --fq-bg: var(--pd-faq-bg) !important;
            background: linear-gradient(180deg, var(--pd-bg) 0%, var(--pd-accent-wash) 100%) !important;
          }
          html body .v2-theme.pd-page footer#contact.cf-footer .cf-h,
          html body .v2-theme.pd-page footer#contact.cf-footer .cf-h .cf-fix,
          html body .v2-theme.pd-page footer#contact.cf-footer .cf-h .cf-mid,
          html body .v2-theme.pd-page footer#contact.cf-footer .cf-h .cf-tail,
          html body .v2-theme.pd-page footer#contact.cf-footer .cf-h .cf-tail-muted {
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
          .pd-page footer#contact .cf-bottom{margin-top:var(--pd-section)!important;padding-bottom:var(--pd-section)!important;}
          @media(max-width:760px){
            .pd-page{--pd-section:56px;}
            .pd-page .cf-h{text-align:left!important;}
            .pd-page .pd-cases .ac-track{gap:var(--pd-case-gap)!important;padding-bottom:0!important;}
            .pd-page .pd-fourth{margin-top:var(--pd-case-gap)!important;padding-bottom:0!important;}
          }
          /* Iryna 2026-12-20: header edges align with case row 1
             edges (78..1202 at 1280 = 6.1% margins); black About
             and testimonial content widen to the same line. */
          .pd-page .premium-header { padding-left: var(--pd-gutter-pct) !important; padding-right: var(--pd-gutter-pct) !important; }
          .pd-page .pd-stories .am-wrap { max-width: none !important; padding-left: var(--pd-gutter-pct) !important; padding-right: var(--pd-gutter-pct) !important; }
          .pd-page .tm-wrap { max-width: none !important; padding-left: var(--pd-gutter-pct) !important; padding-right: var(--pd-gutter-pct) !important; }
          /* Iryna 2026-12-20: FAQ frame loses pink border and white
             fill — answers sit on the section gradient itself. */
          html body .v2-theme.pd-page .fq-box { border: none !important; background: transparent !important; }
          html body .v2-theme.pd-page .fq-item { background: transparent !important; }
          /* Footer bottom border dark grey, almost black. */
          .pd-page footer#contact .cf-bottom::before { border-top-color: #2a2b2e !important; }
          /* Iryna 2026-12-20: footer top border black; copyright
             to the right on desktop only. */
          .pd-page footer#contact .cf-bottom::before { border-top-color: var(--pd-ink) !important; }
          @media (min-width: 901px) {
            .pd-page footer#contact .cf-bottom { display: flex !important; justify-content: space-between !important; align-items: center !important; }
          }
          @media (max-width: 760px) {
            /* Iryna 2026-12-20 mobile: half spacing over Process
               chip, FAQ heading centred, questions +2px. */
            .pd-page .hw-section { padding-top: calc(var(--pd-section) / 2) !important; }
            .pd-page .fq-head { align-items: center !important; text-align: center !important; } .pd-page .fq-h { text-align: center !important; }
            .pd-page .fq-q { font-size: var(--pd-text-body) !important; }
          }
          @media (max-width: 900px) {
            /* Iryna 2026-12-20: no left fade on mobile, bottom only. */
            html body .v2-theme.pd-page .pd-hero-fade-left { display: none !important; }
            html body .v2-theme.pd-page .pd-hero-media img {
              -webkit-mask-image: linear-gradient(to bottom, #000 82%, transparent 100%) !important;
              mask-image: linear-gradient(to bottom, #000 82%, transparent 100%) !important;
            }
          }
          html { scroll-behavior: smooth; }
          @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
          /* Mobile scroll safety: keep the document as the only vertical
             scroller and let touch drags pass through the hero video. */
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
          /* Approved mockups (Iryna 2026-12-10): contact uses the
             hero headline size and line spacing; chip tagline uses
             the How I work intro style, keeping its own colour. */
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
          .pd-page .pd-stories-tagline {
            font-family: var(--pd-font-sans);
            font-size: var(--pd-text-body);
            font-weight: var(--pd-weight-medium);
            line-height: var(--pd-leading-body);
            letter-spacing: var(--pd-tracking-body);
          }
                  @media (min-width: 901px) {
            .pd-page .cf-wrap { max-width: none !important; } .pd-page .cf-cols { width: min(920px, calc(100% - 64px)) !important; max-width: 920px !important; }
            .pd-page .cf-left, .pd-page .cf-right { width: 100% !important; max-width: 920px !important; flex: none !important; } .pd-page footer#contact .cf-h { width: 100% !important; max-width: 920px !important; } .pd-page footer#contact .cf-h .cf-fix { width: 100% !important; max-width: 920px !important; font-size: var(--pd-text-h2) !important; line-height: var(--pd-leading-heading) !important; letter-spacing: -0.018em !important; font-family: var(--pd-font-serif) !important; } .pd-page .hero-statement, .pd-page .headline-line { font-family: var(--pd-font-serif) !important; } .pd-page footer#contact .cf-h .cf-tail { font-size: var(--pd-text-h2) !important; line-height: var(--pd-leading-heading) !important; font-family: var(--pd-font-serif) !important; } .pd-page .tm-section { background: #FCEFED !important; } .pd-page .tm-eyebrow { background: var(--pd-bg) !important; } html body .v2-theme.pd-page .tm-quote { color: rgba(0,0,0,0.64) !important; -webkit-text-fill-color: rgba(0,0,0,0.64) !important; }
          }
          /* Iryna 2026-12-11: only "designer" grey in hero headline;
             contact headline exactly hero size/spacing; footer
             space under the copyright line halved. */
          .pd-page .pd-hl .pd-hl-peach { color: var(--pd-accent) !important; -webkit-text-fill-color: var(--pd-accent) !important; }
          /* Outline (Iryna, 2026-12-18): primary buttons and all
             section chips white fill, thin black border,
             black text. Contact button white fill, black text. Headline stays readable silver
             grey. Dark labels. */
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
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary .hero-cta-label,
          html body .v2-theme.pd-page .cf-btn .cf-cta-label,
          html body .v2-theme.pd-page .cf-btn .cf-arr {
            color: var(--pd-ink-95) !important;
            -webkit-text-fill-color: var(--pd-ink-95) !important;
          }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary:hover,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside .face-cta:hover,
          html body .v2-theme.pd-page .cf-btn:hover {
            background: #f4f4f5 !important;
            border: 1px solid var(--pd-ink-95) !important;
          }
          html body .v2-theme.pd-page .hw-eyebrow,
          html body .v2-theme.pd-page .fq-eyebrow,
          html body .v2-theme.pd-page .tm-eyebrow,
          html body .v2-theme.pd-page .am-eyebrow,
          html body .v2-theme.pd-page .ac-eyebrow,
          html body .v2-theme.pd-page .av-eyebrow,
          html body .v2-theme.pd-page .pk-eyebrow,
          html body .v2-theme.pd-page .cf-eyebrow {
            background: var(--pd-bg) !important;
            /* Apple hairline (Iryna, 2026-12-18): thin, quiet */
            border: 1px solid var(--pd-ink-16) !important;
            color: var(--pd-ink-95) !important;
            -webkit-text-fill-color: var(--pd-ink-95) !important;
          }
          /* Contact button (Iryna, 2026-12-19): pink-white
             gradient fill at rest, dark text; white fill on
             hover. */
          html body .v2-theme.pd-page .cf-btn {
            background: linear-gradient(180deg, var(--pd-bg) 0%, var(--pd-accent-mid) 100%) !important;
            border: 1px solid var(--pd-bg) !important;
            color: var(--pd-ink-95) !important;
            -webkit-text-fill-color: var(--pd-ink-95) !important;
            transition: background var(--pd-motion) ease, color var(--pd-motion) ease !important;
          }
          html body .v2-theme.pd-page .cf-btn .cf-cta-label,
          html body .v2-theme.pd-page .cf-btn .cf-arr {
            color: var(--pd-ink-95) !important;
            -webkit-text-fill-color: var(--pd-ink-95) !important;
          }
          html body .v2-theme.pd-page .cf-btn:hover {
            background: var(--pd-bg) !important;
            border: 1px solid var(--pd-bg) !important;
            color: var(--pd-ink-95) !important;
            -webkit-text-fill-color: var(--pd-ink-95) !important;
          }
          html body .v2-theme.pd-page .cf-btn:hover .cf-cta-label,
          html body .v2-theme.pd-page .cf-btn:hover .cf-arr {
            color: var(--pd-ink-95) !important;
            -webkit-text-fill-color: var(--pd-ink-95) !important;
          }
          /* FAQ clean (Iryna, 2026-12-19): no diagonal hatch
             over the first question, no pink dividers between
             questions. */
          html body .v2-theme.pd-page .fq-hatch { display: none !important; }
          html body .v2-theme.pd-page .fq-list { border-top: none !important; border-bottom: none !important; }
          html body .v2-theme.pd-page .fq-item { border-bottom: none !important; }
          /* Contact headline lock (Iryna, 2026-12-19): on
             desktop "not just the mockup?" is its own row, so
             the sentence never breaks mid-thought. */
          @media (min-width: 1024px) {
            html body .v2-theme.pd-page .cf-row2 { display: block !important; }
          }
          /* Hero video left edge (Iryna, 2026-12-18): no abrupt
             vertical line where the white fade meets the video —
             the video itself dissolves to transparent at its
             left edge, and the white fade runs wider and
             smoother over it. */
          html body .v2-theme.pd-page .pd-hero-media video {
            /* Lighter (Iryna, 2026-12-19): the video read too
               dark against the white left side. */
            /* Row 52 (Iryna 2026-12-20): no brightness shift, no mask —
               one melt only, the fade div below. */
            filter: none !important;
            -webkit-mask-image: none !important;
            mask-image: none !important;
          }
          html body .v2-theme.pd-page .pd-hero-fade-left {
            /* Iryna 2026-12-20: fade starts earlier, flawless blend
               into the hero right side — long soft melt to 58%. */
            /* Fade zone shifted LEFT (Iryna 2026-12-20): melt
               completes by 38%, image solid sooner on the right. */
            /* Iryna 2026-12-21: fade ends earlier, right side
               cleaner and wider. */
            background: linear-gradient(to right,
              var(--pd-bg) 0%,
              rgba(255,255,255,0.55) 3%,
              rgba(255,255,255,0.22) 7%,
              rgba(255,255,255,0.06) 11%,
              rgba(255,255,255,0) 14%) !important;
          }
          html body .v2-theme.pd-page .pd-hero-media img {
            -webkit-mask-image: linear-gradient(to right, transparent 0%, rgba(0,0,0,0.65) 4%, rgba(0,0,0,0.92) 8%, #000 11%) !important;
            mask-image: linear-gradient(to right, transparent 0%, rgba(0,0,0,0.65) 4%, rgba(0,0,0,0.92) 8%, #000 11%) !important;
          }
          @media (max-width: 900px) {
            /* Iryna 2026-12-21: NO left fade on mobile, bottom
               only — placed after the desktop fade rules so it
               actually wins. */
            html body .v2-theme.pd-page #home#home .pd-hero-fade-left { display: none !important; }
            html body .v2-theme.pd-page #home#home .pd-hero-media img {
              -webkit-mask-image: linear-gradient(to bottom, #000 82%, transparent 100%) !important;
              mask-image: linear-gradient(to bottom, #000 82%, transparent 100%) !important;
            }
          }
          @media (max-width: 900px) {
            /* Iryna 2026-12-21: mobile hero image smaller, centred. */
            html body .v2-theme.pd-page #home#home .pd-hero-media {
              height: 46vh !important; max-height: 420px !important;
            }
            html body .v2-theme.pd-page #home#home .pd-hero-media img {
              object-position: center center !important;
              /* Iryna 2026-12-21: no bottom fade on mobile either —
                 image sits on clean white hero ground. */
              -webkit-mask-image: none !important;
              mask-image: none !important;
            }
            html body .v2-theme.pd-page #home#home .pd-hero-media { background: var(--pd-bg) !important; }
            html body .v2-theme.pd-page #home#home .pd-hero-fade-bottom { display: none !important; }
          }
          /* Iryna 2026-12-21: testimonial ground = About Me (FAQ)
             ground; highlighted quote black; hero headline black,
             hero body in the old headline silver. */
          html body .v2-theme.pd-page .tm-section {
            background: linear-gradient(180deg, var(--pd-bg) 0%, var(--pd-accent-wash) 100%) !important;
          }
          html body .v2-theme.pd-page .tm-quote,
          html body .v2-theme.pd-page .tm-quote * {
            color: var(--pd-ink) !important;
            -webkit-text-fill-color: var(--pd-ink) !important;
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
          /* Iryna 2026-12-21: try desktop hero without fade. */
          html body .v2-theme.pd-page #home#home .pd-hero-fade-left { display: none !important; }
          html body .v2-theme.pd-page #home#home .pd-hero-media img {
            -webkit-mask-image: none !important;
            mask-image: none !important;
          }
          @media (max-width: 900px) {
            /* Iryna 2026-12-21: spacing over ABOUT ME chip halved. */
            html body .v2-theme.pd-page .fq-section { padding-top: calc(var(--pd-section) / 2) !important; }
          }
          /* Iryna 2026-12-21: left column ends mid-hero, no bottom
             fade on desktop, headline truly black. */
          @media (min-width: 901px) {
            /* Iryna 2026-12-21 correction: text width unchanged;
               white left ground ends mid-hero, illustration frame
               wider so nothing is cut on the right. */
            html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text {
              max-width: none !important;
            }
            html body .v2-theme.pd-page #home#home .pd-hero-media {
              width: 47% !important;
            }
          }
          html body .v2-theme.pd-page #home#home .pd-hero-fade-bottom { display: none !important; }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text .hero-statement .headline-line .pd-hl,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text .hero-statement .headline-line .pd-hl .pd-hl-peach {
            color: var(--pd-accent) !important;
            -webkit-text-fill-color: var(--pd-accent) !important;
          }
          /* Iryna 2026-12-21: hero -> cases spacing halved. */
          html body .v2-theme.pd-page .pd-cases .ac-eyebrow-row {
            padding-top: calc(var(--pd-section) - 13px) !important;
          }
          @media (min-width: 901px) {
            /* Iryna 2026-12-21: asked ends first quote row. */
            html body .v2-theme.pd-page .tm-quote .tm-br { display: block !important; }
          }
          /* Iryna 2026-12-21: contact stays; copyright bar goes. */
          html body .v2-theme.pd-page footer#contact .cf-bottom { display: none !important; }
          /* Iryna 2026-12-21: whole headline black, no grey. */
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text .hero-statement,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text .hero-statement .headline-line,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text .hero-statement .headline-line .pd-hl,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text .hero-statement .headline-line .pd-hl .pd-hl-peach,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text .hero-statement .headline-line span {
            color: var(--pd-accent) !important;
            -webkit-text-fill-color: var(--pd-accent) !important;
          }
          @media (max-width: 900px) {
            /* Iryna 2026-12-21: spacing over PROCESS chip halved. */
            html body .v2-theme.pd-page .hw-section { padding-top: calc(var(--pd-section) / 2) !important; }
          }
          @media (max-width: 900px) {
            /* Iryna 2026-12-21: Send me a message left aligned mobile. */
            html body .v2-theme.pd-page #home#home .hero-ctas-outside {
              justify-content: flex-start !important;
              text-align: left !important;
              margin-left: 0 !important;
            }
          }
          /* Iryna 2026-12-21: spacing over Copy email tripled
             (22px -> 66px). */
          html body .v2-theme.pd-page footer#contact .cf-alt { margin-top: 22px !important; padding-bottom: 66px !important; }
          @media (min-width: 901px) {
            /* Iryna 2026-12-21: hero image lighter on desktop. */
            html body .v2-theme.pd-page #home#home .pd-hero-media img {
              filter: brightness(1.06) saturate(0.92) !important;
              opacity: 0.94 !important;
            }
          }
          /* Headline black, peach-grey span included. */
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text .hero-statement .pd-hl.pd-hl-peach,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text .hero-statement .pd-hl .pd-hl-peach {
            color: var(--pd-accent) !important;
            -webkit-text-fill-color: var(--pd-accent) !important;
            -webkit-text-stroke-color: var(--pd-ink) !important;
          }
          /* Iryna 2026-12-21: typing loop as subtle hero bg,
             full-size white overlay over it. */
          html body .v2-theme.pd-page #home#home .pd-hero-media video {
            width: 100% !important; height: 100% !important;
            object-fit: cover !important; object-position: center !important;
            display: block !important;
          }
          html body .v2-theme.pd-page #home#home .pd-hero-white-overlay {
            position: absolute !important; inset: 0 !important;
            background: rgba(255,255,255,0.28) !important;
            pointer-events: none !important;
          }
          /* Iryna 2026-12-21: About heading as in mockup —
             large white serif. */
          html body .v2-theme.pd-page .pd-stories-tagline {
            font-size: clamp(32px, 3.4vw, 46px);
            line-height: var(--pd-leading-snug);
            color: var(--pd-bg);
            -webkit-text-fill-color: var(--pd-bg);
            white-space: normal;
            max-width: 520px;
          }
          @media (min-width: 901px) {
            /* Iryna 2026-12-21: quote wider so asked ends row 1. */
            html body .v2-theme.pd-page .tm-quote { max-width: 1180px !important; }
          }
          /* Iryna 2026-12-21: tagline same font as Lets talk,
             20% smaller, tail in same pink. */
          html body .v2-theme.pd-page .pd-stories-tagline {
            font-family: var(--pd-font-serif);
            font-size: clamp(26px, 2.7vw, 37px);
          }
          html body .v2-theme.pd-page .pd-stories-tagline .pd-tagline-pink {
            color: var(--pd-accent-line);
            -webkit-text-fill-color: var(--pd-accent-line);
          }
          /* Iryna 2026-12-22: white line row 1, pink row 2,
             last "me" italic. */
          html body .v2-theme.pd-page .pd-stories-tagline .pd-tagline-pink {
            display: inline;
          }
          html body .v2-theme.pd-page .pd-stories-tagline .pd-tagline-pink em {
            font-style: italic;
          }
          @media (max-width: 900px) {
            html body .v2-theme.pd-page .pd-stories-tagline {
              font-size: 24px;
            }
          }
          /* Iryna 2026-12-25: the 2026-12-22 white-top/black-bottom
             split canvas gradient is removed — Safari sampled its
             dark half and greyed the bars around the white page.
             Canvas is literal white (first rule above); overscroll
             stays contained and the footer shadow below still
             covers the document bottom. */
          html:has(body .v2-theme.pd-page),
          body:has(.v2-theme.pd-page) {
            overscroll-behavior-y: none !important;
          }
          html body .v2-theme.pd-page {
            background: var(--pd-bg) !important;
          }
          html body .v2-theme.pd-page footer#contact.cf-footer {
            margin-bottom: 0 !important;
            box-shadow: 0 100vh 0 0 var(--pd-ink) !important;
          }
          /* Iryna 2026-12-22: black sections flashed white while
             scrolling - data-reveal kept the whole section at
             opacity 0 until 8% visible, showing the white page
             behind. Background stays from first paint; only the
             inner content fades/rises. */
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
          /* Iryna 2026-12-21: illustration is hero background,
             figure right, no cut in middle. */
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
          /* Iryna 2026-12-21: section spacing proportional to
             larger one-row cases. */
          @media (min-width: 761px) {
            html body .v2-theme.pd-page .ac-section { padding-bottom: clamp(110px, 9vw, 170px) !important; }
            html body .v2-theme.pd-page .ac-eyebrow-row { padding-top: clamp(110px, 9vw, 170px) !important; }
          }
          /* Iryna 2026-12-21 mobile: hero image from left edge. */
          @media (max-width: 900px) {
            html body .v2-theme.pd-page #home#home .pd-hero-media video {
              object-fit: contain !important;
              object-position: left bottom !important;
            }
          }
          /* Designer/builder swap removed 2026-12-23: rotation
             cancelled by Iryna 2026-12-22, no markup uses it. */
          /* Iryna 2026-12-21: mobile illustration closer to
             buttons; hero primary = contact primary. */
          @media (max-width: 900px) {
            html body .v2-theme.pd-page #home#home .pd-hero-media {
              margin-top: -720px !important; margin-left: -18% !important; transform: scale(1.625); transform-origin: bottom left;
            }
          }
          html body .v2-theme.pd-page #home#home .hero-ctas-outside .prefooter-btn-primary,
          html body .v2-theme.pd-page #home#home .hero-ctas-outside .face-cta {
            background: linear-gradient(180deg, var(--pd-bg), var(--pd-accent-mid)) !important;
            border: 1px solid var(--pd-ink-16) !important;
            color: var(--pd-ink) !important;
          }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside a.prefooter-btn-primary,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside a.face-cta {
            background: linear-gradient(180deg, var(--pd-bg), var(--pd-accent-mid)) !important;
            border: 1px solid var(--pd-ink-16) !important;
            color: var(--pd-ink) !important;
          }
          html body .v2-theme.pd-page #home#home .pd-hl-peach { font-weight: var(--pd-weight-regular) !important; animation: none !important; }
/* Mobile hero: overrides the earlier
   @media (max-width:900px) .pd-hero-media margin-top:-720px"
   rule. Strong selectors are required: the max-600px margin-top:7.5px
   rule and the long-chain .pd-hl-peach font-weight:400 rule otherwise win
   (verified in live render 2026-12-22 ~00:07 WET, 390px).
   Re-fetch main head before pushing; batch into one push; verify live
   bytes + 390 render before confirming to Iryna. */
@media (max-width: 900px) {
  html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .pd-hero-media {
    margin: -26px calc(var(--pd-space-24) * -1) 0 calc(var(--pd-space-24) * -1) !important;
    transform: none !important;
    width: calc(100% + 48px) !important;
    height: 380px !important;
    max-height: none !important;
  }
  /* Iryna 2026-12-22: figure was too low, too right, too small.
     Portrait crop on the figure (frame x 55-68%): cover anchored
     at 68%, zoomed about her centre so the white headroom of the
     wide clip is cropped away; no white overlay on mobile, the
     clip already carries its baked 18% whitish layer. */
  html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .pd-hero-media video {
    object-fit: cover !important;
    object-position: 60% center !important;
    width: 100% !important;
    height: 100% !important;
    transform: scale(1.35);
    transform-origin: 55% 65%;
  }
  html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .pd-hero-white-overlay {
    background: transparent !important;
  }
  html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text .hero-statement .pd-hl.pd-hl-peach,
  html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text .hero-statement .pd-hl .pd-hl-peach {
    font-weight: var(--pd-weight-regular) !important;
    animation: none !important;
  }
}

@media (max-width: 900px) {
  /* Iryna 2026-12-22 mobile: CONTACT ME chip left, aligned with
     the contact headline edge (measured 32px at 390). */
  html body .v2-theme.pd-page footer#contact .cf-left {
    text-align: left !important;
    align-items: flex-start !important;
  }
  html body .v2-theme.pd-page footer#contact .cf-eyebrow {
    align-self: flex-start !important;
    margin-left: 0 !important;
    margin-right: auto !important;
    text-align: left !important;
  }
  /* Iryna 2026-12-22 mobile: twice the space above ABOUT ME
     chip (28px -> full section spacing). */
  html body .v2-theme.pd-page .fq-section {
    padding-top: var(--pd-section) !important;
  }
  /* Iryna 2026-12-22 mobile: FAQ questions/answers span the
     same left/right edges as How I work (28..362 at 390). */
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
  /* Iryna 2026-12-22 mobile: FAQ text itself (not just the box)
     aligns with How I work edges; inner 20px padding removed. */
  html body .v2-theme.pd-page .fq-q,
  html body .v2-theme.pd-page .fq-a {
    padding-left: 0 !important;
    padding-right: 0 !important;
  }
  /* Iryna 2026-12-22 mobile: cases -> PROCESS gap was 223px
     (56 cases bottom + 83 legacy hw top). Now 28 + 56. */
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

          /* Iryna 2026-12-22: headline 10% less black all
             screens; desktop primary text +2px. */
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text .hero-statement .pd-hl,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text .hero-statement .pd-hl .pd-hl-peach {
            color: var(--pd-accent) !important;
            -webkit-text-fill-color: var(--pd-accent) !important;
          }
          @media (min-width: 901px) {
            html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside a.prefooter-btn-primary,
            html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside a.face-cta {
              font-size: calc(1em + 2px) !important;
            }
          }
          /* Iryna 2026-12-22: restore air between cases,
             captions must not overlap; halve space under chip. */
          @media (min-width: 901px) {
            html body .v2-theme.pd-page .pd-cases .ac-track {
              gap: var(--pd-space-56) !important;
            }
            html body .v2-theme.pd-page .pd-cases .ac-card {
              flex: 0 0 auto !important;
            }
            html body .v2-theme.pd-page .pd-cases .ac-card p,
            html body .v2-theme.pd-page .pd-cases .ac-card h3 {
              white-space: normal !important;
              max-width: 100% !important;
              overflow-wrap: break-word !important;
            }
            html body .v2-theme.pd-page .pd-cases .ac-eyebrow-row {
              margin-bottom: var(--pd-space-24) !important;
              padding-bottom: 0 !important;
            }
          }
          /* Iryna 2026-12-22: testimonial line 10% wider. */
          html body .v2-theme.pd-page .tm-quote {
            max-width: 1298px !important;
          }
          /* Iryna 2026-12-22 batch: tagline exactly 3 rows,
             left aligned desktop; cases air; headline 90%;
             Apple button text 17px primary + link. */
          html body .v2-theme.pd-page .pd-stories-tagline {
            text-align: left;
            margin-left: 0;
            max-width: none;
            white-space: nowrap;
          }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text .hero-statement .pd-hl,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text .hero-statement .pd-hl .pd-hl-peach {
            color: var(--pd-ink-90) !important;
            -webkit-text-fill-color: var(--pd-ink-90) !important;
          }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside a {
            font-size: var(--pd-text-body) !important;
            line-height: 1.176 !important;
            letter-spacing: -0.022em !important;
          }
          @media (min-width: 901px) {
            html body .v2-theme.pd-page .pd-cases .ac-track {
              gap: var(--pd-space-56) !important;
              column-gap: var(--pd-space-56) !important;
            }
            html body .v2-theme.pd-page .pd-cases .ac-card {
              margin-right: var(--pd-space-56) !important;
            }
          }
          /* Iryna 2026-12-22: real track selectors; caption
             width = card width; headline less bold. */
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text .hero-statement .pd-hl,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text .hero-statement .pd-hl .pd-hl-peach {
            font-weight: var(--pd-weight-regular) !important;
            color: var(--pd-ink-90) !important;
            -webkit-text-fill-color: var(--pd-ink-90) !important;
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
          /* Iryna 2026-12-22: tagline one row each, tight;
             testimonial another 15 wider. */
          html body .v2-theme.pd-page .pd-stories-tagline {
            width: max-content;
            max-width: 92vw;
            white-space: nowrap;
            line-height: var(--pd-leading-heading);
            text-align: left;
          }
          html body .v2-theme.pd-page .pd-stories-tagline br {
            line-height: var(--pd-leading-heading);
          }
          html body .v2-theme.pd-page .tm-quote {
            max-width: 1493px !important;
          }
          /* Iryna 2026-12-22: card 115 width + scale ate the
             gap. Neutralize; halve caption spacing; icons +10. */
          @media (min-width: 761px) {
            html body .v2-theme.pd-page .pd-cases .ac-card {
              width: 100% !important;
              margin-left: 0 !important;
              transform: none !important;
            }
            html body .v2-theme.pd-page .pd-cases .pd-track {
              gap: var(--pd-space-64) !important;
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
          /* Iryna 2026-12-22: How I work visual layer. */
          html body .v2-theme.pd-page .hw-section { background: var(--pd-bg) !important; }
          html body .v2-theme.pd-page .hw-steps { position: relative !important; }
          html body .v2-theme.pd-page .hw-steps::before {
            content: '' !important; position: absolute !important;
            top: -1px !important; left: 0 !important; height: 2px !important;
            width: 100% !important; background: var(--pd-peach) !important;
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
            border-radius: 50% !important; background: var(--pd-peach) !important;
          }
          html body .v2-theme.pd-page .hw-step::after {
            position: absolute !important; top: 14px !important; left: 0 !important;
            font-size: var(--pd-text-lead) !important; line-height: var(--pd-leading-none) !important; color: var(--pd-ink) !important;
          }
          html body .v2-theme.pd-page .hw-step:nth-child(1)::after { content: '◎' !important; }
          html body .v2-theme.pd-page .hw-step:nth-child(2)::after { content: '</>' !important; font-size: 15px !important; font-weight: var(--pd-weight-semibold) !important; }
          html body .v2-theme.pd-page .hw-step:nth-child(3)::after { content: '↺' !important; }
          html body .v2-theme.pd-page .hw-step:nth-child(4)::after { content: '↗' !important; }
          /* Iryna 2026-12-22 batch live. */
          html body .v2-theme.pd-page .pd-tagline-pink { display: inline !important; }
          html body .v2-theme.pd-page .tm-section p { max-width: 1113px !important; }
          html body .v2-theme.pd-page .hw-steps::before,
          html body .v2-theme.pd-page .hw-step::before { background: var(--pd-accent-mid) !important; }
          html body .v2-theme.pd-page .hw-step { border-top-color: var(--pd-accent-mid) !important; }
          @media (max-width: 900px) {
            html body .v2-theme.pd-page .hw-steps { gap: var(--pd-space-56) !important; }
            html body .v2-theme.pd-page .pd-stories-tagline {
              font-size: var(--pd-text-h2-mobile);
              white-space: nowrap;
              line-height: var(--pd-leading-heading);
            }
            html body .v2-theme.pd-page footer#contact .cf-eyebrow {
              display: flex !important; margin-left: auto !important; margin-right: auto !important;
              width: max-content !important;
            }
            html body .v2-theme.pd-page footer#contact .cf-h {
              text-align: center !important; margin-left: auto !important; margin-right: auto !important;
            }
          }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd { border-bottom: none !important; }
          html body .v2-theme.pd-page .pd-cases .ac-eyebrow-row { padding-top: var(--pd-space-24) !important; margin-top: calc(var(--pd-space-40) * -1) !important; }
          /* Iryna 2026-12-22: no hero stroke, chip below it,
             no overlap. */
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd,
          html body .v2-theme.pd-page .pd-cases {
            border-bottom: none !important;
            border-top: none !important;
            box-shadow: none !important;
          }
          html body .v2-theme.pd-page .pd-cases .ac-eyebrow-row {
            margin-top: 0 !important;
            padding-top: var(--pd-space-32) !important;
            position: relative !important;
            z-index: 1 !important;
          }
          /* Iryna 2026-12-22: double space intro to step 1;
             icons and digits same pink as line. */
          html body .v2-theme.pd-page .hw-steps { margin-top: clamp(var(--pd-space-72), 9vw, 120px) !important; }
          html body .v2-theme.pd-page .hw-step::after,
          html body .v2-theme.pd-page .hw-num { color: var(--pd-accent-icon) !important; }
          /* Iryna 2026-12-22 typography QA live. */
          html body .v2-theme.pd-page .hw-h .hw-g,
          html body .v2-theme.pd-page .fq-h .fq-g { color: var(--pd-muted) !important; -webkit-text-fill-color: var(--pd-muted) !important; }
          html body .v2-theme.pd-page .tm-name,
          html body .v2-theme.pd-page .tm-section .tm-attribution { color: var(--pd-muted) !important; }
          html body .v2-theme.pd-page .ac-cap-name { color: var(--pd-ink) !important; }
          html body .v2-theme.pd-page .hw-wrap,
          html body .v2-theme.pd-page .am-wrap { padding-left: var(--pd-gutter) !important; padding-right: var(--pd-gutter) !important; }
          @media (max-width: 900px) {
            html body .v2-theme.pd-page .hw-wrap,
            html body .v2-theme.pd-page .am-wrap { padding-left: var(--pd-space-28) !important; padding-right: var(--pd-space-28) !important; }
          }
          /* Iryna 2026-12-22: case gap doubled, no divider,
             hero text 20 higher, illustration 20 lower. */
          @media (min-width: 761px) {
            html body .v2-theme.pd-page .pd-cases .pd-track { gap: var(--pd-space-128) !important; column-gap: var(--pd-space-128) !important; }
          }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd,
          html body .v2-theme.pd-page .pd-cases { border: none !important; box-shadow: none !important; }
          @media (min-width: 901px) {
            html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text {
              transform: translateY(-20%) !important;
            }
            html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-media {
              transform: translateY(8%) !important;
            }
          }
          /* Iryna 2026-12-22: headline readable dusty pink. */
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text .hero-statement .pd-hl,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text .hero-statement .pd-hl .pd-hl-peach {
            color: var(--pd-accent) !important;
            -webkit-text-fill-color: var(--pd-accent) !important;
          }
          /* Iryna 2026-12-22: steps arrive one by one desktop,
             line draws with each step. */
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
          /* Iryna 2026-12-22: video top = heading top desktop. */
          @media (min-width: 901px) {
            html body .v2-theme.pd-page .pd-about-grid { align-items: start !important; }
          }
          /* Iryna 2026-12-22 QA CTA: one baseline, one size. */
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside {
            display: flex !important; align-items: center !important; gap: var(--pd-space-20) !important;
          }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside > * {
            font-size: var(--pd-text-body) !important; line-height: 1.2 !important; font-weight: var(--pd-weight-medium) !important;
          }
          @media (max-width: 600px) {
            html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside {
              flex-direction: column !important; align-items: stretch !important; gap: var(--pd-space-14) !important;
            }
            html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside > * {
              width: 100% !important; text-align: center !important; justify-content: center !important;
            }
          }
          /* Iryna 2026-12-22: no loop flicker, manual scroll. */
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
          /* Iryna 2026-12-22: double space over cases chip desktop. */
          @media (min-width: 901px) {
            html body .v2-theme.pd-page .pd-cases .ac-eyebrow-row { padding-top: var(--pd-space-64) !important; }
          }
          /* Iryna 2026-12-22: steps visible, headline pink fix. */
          html body .v2-theme.pd-page .hw-step { opacity: 1 !important; animation: none !important; transform: none !important; }
          html body .v2-theme.pd-page .hero-statement,
          html body .v2-theme.pd-page .hero-statement *,
          html body .v2-theme.pd-page .pd-hl,
          html body .v2-theme.pd-page .pd-hl * {
            color: var(--pd-accent) !important;
            -webkit-text-fill-color: var(--pd-accent) !important;
          }
          /* Iryna 2026-12-22: header city remote +2 desktop. */
          @media (min-width: 901px) {
            html body .v2-theme.pd-page header .brand-loc,
            html body .v2-theme.pd-page .site-header .brand-loc { font-size: calc(1em + 2px) !important; }
          }
          /* Iryna 2026-12-22: double space visual to name. */
          html body .v2-theme.pd-page .ac-cap { margin-top: var(--pd-space-16) !important; }
          /* Iryna 2026-12-22: case icons +10 more. */
          html body .v2-theme.pd-page .ac-cap-links svg { width: 1.21em !important; height: 1.21em !important; }
          /* Iryna 2026-12-22: copy email no underline static. */
          html body .v2-theme.pd-page footer#contact .cf-copy {
            text-decoration: none !important;
            border-bottom: none !important;
          }
          /* Iryna 2026-12-22: step body black, reveal in view. */
          html body .v2-theme.pd-page .hw-step p,
          html body .v2-theme.pd-page .hw-step .hw-body {
            color: var(--pd-ink) !important;
            -webkit-text-fill-color: var(--pd-ink) !important;
          }
          @supports (animation-timeline: view()) {
            html body .v2-theme.pd-page .hw-step {
              animation: hw-reveal .6s ease both !important;
              animation-timeline: view() !important;
              animation-range: entry 5% entry 40% !important;
            }
            @keyframes hw-reveal { from { opacity: .15; } to { opacity: 1; } }
          }
          /* Iryna 2026-12-22: header margins = section margins. */
          html body .v2-theme.pd-page header,
          html body .v2-theme.pd-page .site-header {
            padding-left: var(--pd-gutter) !important;
            padding-right: var(--pd-gutter) !important;
            max-width: none !important;
            width: 100% !important;
            box-sizing: border-box !important;
          }
          /* Iryna 2026-12-22: header inner padding zero. */
          html body .v2-theme.pd-page header > *,
          html body .v2-theme.pd-page .site-header > * {
            padding-left: 0 !important;
            padding-right: 0 !important;
            max-width: none !important;
            width: 100% !important;
          }
          /* Iryna 2026-12-22: section headings Newsreader. */
          html body .v2-theme.pd-page .hw-h,
          html body .v2-theme.pd-page .fq-h {
            font-family: var(--pd-font-serif) !important;
            font-weight: var(--pd-weight-regular) !important;
          }
          /* Iryna 2026-12-22: mobile CTA text left aligned Apple. */
          @media (max-width: 600px) {
            html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside {
              flex-direction: column !important; align-items: flex-start !important; gap: var(--pd-space-14) !important;
            }
            html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside > * {
              width: auto !important; text-align: left !important; justify-content: flex-start !important;
            }
          }
          /* Iryna 2026-12-22: no pink lines mobile steps. */
          @media (max-width: 900px) {
            html body .v2-theme.pd-page .hw-steps::before,
            html body .v2-theme.pd-page .hw-step::before { display: none !important; }
            html body .v2-theme.pd-page .hw-step { border-top: none !important; }
          }
          /* Iryna 2026-12-22: contact heading fits 3 rows mobile. */
          @media (max-width: 900px) {
            html body .v2-theme.pd-page footer#contact .cf-h { font-size: clamp(34px, 10vw, 44px) !important; line-height: 1.12 !important; }
          }
          /* Iryna 2026-12-22: tagline fits mobile, video center. */
          @media (max-width: 900px) {
            html body .v2-theme.pd-page .pd-stories-tagline {
              font-size: clamp(22px, 6.4vw, 28.8px);
              white-space: normal;
            }
            html body .v2-theme.pd-page .pd-about-video,
            html body .v2-theme.pd-page .pd-about-grid video {
              margin-left: auto !important; margin-right: auto !important;
              display: block !important;
            }
          }
          /* Iryna 2026-12-22: restore mobile header. */
          @media (max-width: 900px) {
            html body .v2-theme.pd-page header,
            html body .v2-theme.pd-page .site-header {
              padding-left: var(--pd-space-20) !important;
              padding-right: var(--pd-space-20) !important;
            }
            html body .v2-theme.pd-page header > *,
            html body .v2-theme.pd-page .site-header > * {
              padding-left: initial !important;
              padding-right: initial !important;
            }
          }
          /* Iryna 2026-12-22 verified final fix. */
/* Verified in mirror render of live bytes fetched 2026-12-22 ~23:32 WET (md5 23608fd51a7638d0b056c75ae333edf2, unchanged on re-fetch ~23:33).
   Prefer editing source component rules; if appended to page.tsx style block, these selectors are the ones that won in render.
   Results mobile 390: header name x -12 -> 24; Contact text x 56, See text x 37 -> 56, both 16px;
   How I work / Why work with me computed font -> Newsreader; contact heading 39px/4 rows -> 34px, first sentence 3 rows, Let's talk same size.
   Desktop 1440 unchanged except headings Newsreader (header name x 88). */
html body .v2-theme.pd-page section.hw-section h2.hw-h,
html body .v2-theme.pd-page section.fq-section h2.fq-h {
  font-family: var(--pd-font-serif) !important;
  font-weight: var(--pd-weight-regular) !important;
}
@media (max-width: 900px) {
  html body header.premium-header .mobile-header-left {
    left: 0 !important; right: auto !important;
    padding-left: var(--pd-space-16) !important; box-sizing: border-box !important;
  }
  html body header.premium-header .mobile-brand-link { margin-left: var(--pd-space-16) !important; }
  html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside {
    align-items: flex-start !important;
  }
  html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside > .btn-secondary-stacked {
    padding-left: var(--pd-space-32) !important; margin-left: 19px !important;
    transform: translateX(19px) !important;
    align-self: flex-start !important; text-align: left !important; font-size: var(--pd-text-btn) !important;
  }
  html body .v2-theme.pd-page footer#contact#contact .cf-left .cf-h.cf-h {
    font-size: var(--pd-contact-h-mobile) !important;
  }
}

          /* Iryna 2026-12-23: mobile header hamburger left,
             name and city right. */
          @media (max-width: 900px) {
            html body header.premium-header {
              display: flex !important;
              flex-direction: row-reverse !important;
              justify-content: space-between !important;
              align-items: center !important;
              padding-left: var(--pd-space-20) !important;
              padding-right: var(--pd-space-20) !important;
              box-sizing: border-box !important;
            }
            html body header.premium-header .mobile-header-left {
              position: static !important;
              left: auto !important; right: auto !important;
              padding-left: 0 !important;
              text-align: right !important;
            }
            html body header.premium-header .mobile-brand-link {
              margin-left: 0 !important;
              text-align: right !important;
            }
          }
          /* Iryna 2026-12-23 verified mobile header. */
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

          /* Iryna 2026-12-23: CTA texts one left line mobile. */
          @media (max-width: 600px) {
            html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside > .btn-secondary-stacked {
              padding-left: var(--pd-space-32) !important;
              margin-left: 0 !important;
              transform: none !important;
              align-self: flex-start !important;
              text-align: left !important;
            }
          }
          /* Iryna 2026-12-23: no grey stroke over cases chip. */
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd,
          html body .v2-theme.pd-page .pd-cases,
          html body .v2-theme.pd-page .pd-cases .ac-eyebrow-row {
            border: none !important;
            box-shadow: none !important;
            background-image: none !important;
          }
          /* Iryna 2026-12-23: contact heading 3 rows mobile. */
          @media (max-width: 900px) {
            html body .v2-theme.pd-page footer#contact#contact .cf-h.cf-h.cf-h {
              font-size: 32px !important;
              line-height: var(--pd-leading-snug) !important;
            }
          }
          /* Iryna 2026-12-23: CTA line, headline up,
             icon and digit side by side. */
          @media (max-width: 600px) {
            html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside > .btn-secondary-stacked {
              padding-left: var(--pd-space-32) !important;
              margin-left: 0 !important;
              transform: translateX(-19px) !important;
              align-self: flex-start !important;
              text-align: left !important;
            }
            html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-content,
            html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-text {
              transform: translateY(-20%) !important;
            }
          }
          html body .v2-theme.pd-page .hw-step-head,
          html body .v2-theme.pd-page .hw-top {
            display: flex !important;
            flex-direction: row !important;
            align-items: center !important;
            gap: var(--pd-space-10) !important;
          }
/* Iryna 2026-12-23 verified fix (replace 07:40 values in page.tsx):
   - headline lift in px on .hero-content ONLY; .hero-text transform
     none (both at -20% compounded to -110px and cut line 1)
   - CTA2 label on CTA1 label line (56px)
   - How I work icon (::after) beside digit, mobile
   - contact size on .cf-fix/.cf-tail spans, not .cf-h */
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

          /* Iryna 2026-12-23: How I work type = FAQ type,
             one pink divider subline to step one. */
          html body .v2-theme.pd-page .hw-intro,
          html body .v2-theme.pd-page .hw-sub {
            font-size: var(--pd-text-lead) !important;
            font-weight: var(--pd-weight-semibold) !important;
            color: var(--pd-ink) !important;
            line-height: 1.4 !important;
          }
          html body .v2-theme.pd-page .hw-step p,
          html body .v2-theme.pd-page .hw-body {
            font-size: var(--pd-text-body) !important;
            color: var(--pd-grey-4a) !important;
            line-height: var(--pd-leading-loose) !important;
          }
          html body .v2-theme.pd-page .hw-steps {
            border-top: 1px solid var(--pd-peach) !important;
            padding-top: var(--pd-space-40) !important;
            margin-top: var(--pd-space-40) !important;
          }
          /* Iryna 2026-12-23: no grey line, CTA pair tight. */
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
          /* Iryna 2026-12-23: step spacing half, reveal. */
          html body .v2-theme.pd-page .hw-steps {
            padding-top: var(--pd-space-20) !important;
            gap: var(--pd-space-28) !important;
          }
          html body .v2-theme.pd-page .hw-step {
            margin-bottom: var(--pd-space-28) !important;
            animation: hw-reveal linear both;
            animation-timeline: view();
            animation-range: entry 0% entry 60%;
          }
          @keyframes hw-reveal {
            from { opacity: 0.15; transform: translateY(16px); }
            to { opacity: 1; transform: none; }
          }
          /* Design system final: one CTA rule, no divider.
             Iryna 2026-12-23 evening: button text = body size,
             one touch bolder than body. Hero body copy renders
             16px/400, so buttons are --pd-text-btn (16px)/500.
             line-height 1 on both labels: the primary label was
             1.0 and the secondary 1.176, so their baselines sat
             ~2.7px apart on desktop even at equal font-size. */
          html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside > *,
          html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside > * * {
            font-size: var(--pd-text-btn) !important;
            font-weight: var(--pd-weight-medium) !important;
            line-height: var(--pd-leading-none) !important;
            letter-spacing: var(--pd-tracking-btn) !important;
          }
          /* Desktop baseline (Iryna, 2026-12-23): at >=1201px the
             hero container is scaled 0.88 and only the primary
             carries the 1.13636 counter-scale, so declaring 17px
             on both rendered the secondary at 14.96px — smaller
             glyphs, higher baseline. Gross the secondary up by
             the same 1/0.88 chain factor the base component used
             before the rule above flattened it, and centre it in
             the row (it was align-self:flex-start + margin-top,
             so the row centred boxes, not baselines). */
          @media (min-width: 1201px) {
            html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside {
              align-items: center !important;
            }
            html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside > .btn-secondary-stacked,
            html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside > .btn-secondary-stacked * {
              font-size: calc(var(--pd-text-body) / 0.88) !important;
            }
            html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside > .btn-secondary-stacked {
              align-self: center !important;
              margin-top: 0 !important;
            }
          }
          /* Body copy itself steps 16px (mobile) -> 17px
             (desktop), so buttons follow it per breakpoint:
             same size as body, weight 500 vs body 400. */
          @media (min-width: 901px) {
            html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside > *,
            html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside > * * {
              font-size: var(--pd-text-body) !important;
            }
          }
          html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd,
          html body .v2-theme.pd-page.pd-page .pd-cases.pd-cases {
            border: none !important;
            box-shadow: none !important;
          }
          /* Final package: divider, CTA, motion. */
          html body .v2-theme.pd-page.pd-page section.pd-cases.pd-cases,
          html body .v2-theme.pd-page.pd-page #home#home#home.hero-pd.hero-pd {
            border-top: none !important;
            border-bottom: none !important;
          }
          html body .v2-theme.pd-page.pd-page .hw-step.hw-step {
            animation: hw-reveal linear both;
            animation-timeline: view();
            animation-range: entry 0% entry 70%;
          }
          html body .v2-theme.pd-page .pd-case { transform-origin: center center !important; }
          /* Secondary button tracking matches the primary's
             tracking token; button icons always take the label colour
             (Iryna, 2026-12-16). */
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside .btn-secondary-stacked,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside .btn-secondary-stacked .hero-cta-label {
            letter-spacing: var(--pd-tracking-btn) !important;
          }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary .hero-cta-arrow,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary .hero-cta-arrow path {
            color: var(--pd-ink-95) !important;
            -webkit-text-fill-color: var(--pd-ink-95) !important;
            stroke: var(--pd-ink-95) !important;
          }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary:hover .hero-cta-arrow,
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary:hover .hero-cta-arrow path {
            stroke: var(--pd-ink-95) !important;
          }
          html body .v2-theme.pd-page .btn-secondary-stacked .hero-cta-arrow,
          html body .v2-theme.pd-page .cf-btn .cf-arr {
            color: inherit !important;
            -webkit-text-fill-color: currentColor !important;
          }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-statement .headline-line .pd-hl, html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-statement .headline-line .pd-hl .pd-hl-peach { font-family: var(--pd-font-serif) !important; }
          @media (min-width: 901px) and (max-width: 1200px) {
            .pd-page footer#contact .cf-h .cf-fix, .pd-page footer#contact .cf-h .cf-tail { font-size: var(--pd-contact-h-fluid) !important; line-height: var(--pd-leading-tight) !important; letter-spacing: var(--pd-tracking-tight) !important; }
          }
          @media (min-width: 1201px) {
            .pd-page footer#contact .cf-h .cf-fix, .pd-page footer#contact .cf-h .cf-tail { font-size: var(--pd-h1) !important; line-height: var(--pd-leading-tight) !important; letter-spacing: var(--pd-tracking-tight-2) !important; }
          }
          /* "Let's talk." tracking (Iryna, 2026-12-16): a
             touch tighter than the headline's own, so the
             short tail reads as one settled phrase. */
          html body .v2-theme.pd-page footer#contact.cf-footer .cf-h .cf-tail,
          html body .v2-theme.pd-page footer#contact.cf-footer .cf-h .cf-tail-ink {
            letter-spacing: -0.02em !important;
          }
          .pd-page footer#contact .cf-bottom { padding-bottom: calc(var(--pd-section) / 2) !important; }
          html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary, html body .v2-theme.pd-page #home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary .hero-cta-label { font-size: var(--pd-text-btn) !important; letter-spacing: var(--pd-tracking-btn) !important; }
          .pd-page footer#contact .cf-btn { font-size: var(--pd-text-btn) !important; }
          .pd-page .hw-eyebrow, .pd-page .fq-eyebrow, .pd-page .tm-eyebrow, .pd-page .am-eyebrow, .pd-page .ac-eyebrow, .pd-page .av-eyebrow, .pd-page .pk-eyebrow, .pd-page .cf-eyebrow { font-size: var(--pd-text-xs) !important; }
          .pd-page footer#contact .cf-bottom { position: relative; border-top-color: transparent !important; }
          .pd-page footer#contact .cf-bottom::before { content: ''; position: absolute; top: -1px; left: 50%; width: 100vw; transform: translateX(-50%); border-top: 1px solid rgba(244,241,236,0.14); }
          /* Scroll copy over the hero video (Iryna, 2026-12-14): white
             text on the white bottom fade was unreadable. Tahoe-style
             liquid glass pill instead — frosted, bright edge, dark ink
             — premium and legible over any frame. */
          .pd-page .pd-hero-scroll-copy { color: var(--pd-ink) !important; text-shadow: none !important; font-weight: var(--pd-weight-medium); padding: var(--pd-space-8) var(--pd-space-16); border-radius: var(--pd-radius-pill); background: rgba(255,255,255,0.55); -webkit-backdrop-filter: blur(14px) saturate(160%); backdrop-filter: blur(14px) saturate(160%); border: 1px solid rgba(255,255,255,0.65); box-shadow: inset 0 1px 0 rgba(255,255,255,0.75), 0 8px 24px rgba(18,19,22,0.10); }
          .pd-page .pd-scroll-arrow { color: var(--pd-ink) !important; }
          /* Iryna 2026-12-23: the grey divider above CASE
             STUDIES is this hairline div inside the hero
             (1px, rgba(235,235,237,.65)), not a section
             border — section borders were already none and
             the line stayed. Remove the element itself on
             this page only; other pages keep their hero. */
          html body .v2-theme.pd-page #home .hero-bottom-hairline-line {
            display: none !important;
          }
          /* Iryna 2026-12-24: CTA icons Apple-style — same
             style as the button text, not full font size.
             A glyph as tall as the font size (the old send
             plane at 16/17px against ~12px cap height) reads
             oversized; SF Symbols sit at cap height. Target
             glyph height = 0.72 x rendered button text,
             stroke rendered ~1.4px = the 500-weight stem,
             colour = label colour, centred on cap height
             (translateY -0.04em). Envelope bbox is 18x13 of
             24 viewBox units, so box = text x 0.72 x 24/13;
             down-arrow bbox is 12x16, box = text x 0.72 x
             24/16. Bands mirror the button text sizing:
             mobile --pd-text-btn, desktop --pd-text-body,
             >=1201px primary counter-scale chain (below). */
          html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary svg.hero-cta-mail {
            width: calc(var(--pd-text-btn) * 0.72 * 24 / 13) !important;
            height: calc(var(--pd-text-btn) * 0.72 * 24 / 13) !important;
            flex-shrink: 0 !important;
            transform: translateY(calc(var(--pd-text-btn) * -0.04));
          }
          html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside .btn-secondary-stacked svg.hero-cta-down {
            width: calc(var(--pd-text-btn) * 0.72 * 24 / 16) !important;
            height: calc(var(--pd-text-btn) * 0.72 * 24 / 16) !important;
            flex-shrink: 0 !important;
            align-self: center !important;
            color: inherit !important;
            stroke: currentColor !important;
            transform: translateY(calc(var(--pd-text-btn) * -0.04));
          }
          @media (min-width: 901px) {
            html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary svg.hero-cta-mail {
              width: calc(var(--pd-text-body) * 0.72 * 24 / 13) !important;
              height: calc(var(--pd-text-body) * 0.72 * 24 / 13) !important;
              transform: translateY(calc(var(--pd-text-body) * -0.04));
            }
            html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside .btn-secondary-stacked svg.hero-cta-down {
              width: calc(var(--pd-text-body) * 0.72 * 24 / 16) !important;
              height: calc(var(--pd-text-body) * 0.72 * 24 / 16) !important;
              transform: translateY(calc(var(--pd-text-body) * -0.04));
            }
          }
          /* Iryna 2026-12-23: space over the CASE STUDIES chip
             = space under it, measured visually. Mobile: hero
             media bottom -> chip was 108px vs chip -> first
             card 48px, so pull the cases section up 60px into
             the hero's empty white foot. Desktop was 67 vs 72,
             so 5px more top padding. */
          @media (max-width: 900px) {
            html body .v2-theme.pd-page.pd-page section.pd-cases.pd-cases {
              margin-top: -60px !important;
              position: relative !important;
              z-index: 11 !important;
            }
          }
          @media (min-width: 901px) {
            html body .v2-theme.pd-page.pd-page .pd-cases.pd-cases .ac-eyebrow-row {
              padding-top: 69px !important;
            }
          }
          /* Iryna 2026-12-23: mobile hero order is text,
             buttons left aligned under the body copy, then
             the illustration (centred-under-visual reverted
             same evening). Headline unchanged. The wrapper
             chain goes display:contents so text / CTAs /
             media become flex items of the hero and order
             does the move — no absolute positioning, spacing
             stays in flow. Hero height is content-driven on
             mobile so the CASE STUDIES chip keeps its space
             over = under at any viewport height. The clip's
             baked whitish layer rendered its ground 251-253
             grey against the white page (visible seam);
             brightness lifts it to a clean 255,255,255,
             verified by pixel scan. Figure lifted closer:
             media 380 -> 300px, video scale 1.35 -> 1.38
             shifted up 20px, head whole. Secondary label
             sits on the primary label's left line: pill at
             x=24 with 31px label padding, so the secondary
             takes padding-left 31px and no transform. */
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
    filter: brightness(1.025) contrast(1.01) !important;
    transform: scale(1.38) translateY(-20px) !important;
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
    /* SVG arrow (2026-12-24) is wider than the old text
       arrow; the grid centred label+icon and pushed the
       label off the primary label's left line. Flex from
       the padding edge keeps both labels on one line. */
    display: inline-flex !important;
    align-items: center !important;
    gap: calc(var(--pd-text-btn) * 0.45) !important;
  }
  html body .v2-theme.pd-page.pd-page section.pd-cases.pd-cases {
    margin-top: -43px !important;
  }
}
          /* Iryna 2026-12-23: whole page/hero ground is pure
             white 255, matching the illustration — no warm
             or greyish ground anywhere around it. Desktop
             clip ground rendered 251-254; same brightness
             lift as mobile brings it to 255. */
          /* Iryna 2026-12-24: every light section ground is
             the illustration white 255,255,255 — FAQ and
             testimonial pink gradients (to #faeeef) removed. */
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
          /* Iryna 2026-12-24: desktop buttons = desktop body,
             measured rendered, and 50% closer to the body.
             At >=1201px the hero container scales 0.88, so the
             body copy (declared --pd-text-body) renders at
             0.88x while the primary counter-scale and the
             grossed-up secondary rendered buttons at full
             --pd-text-body — visibly larger than the body.
             Primary declared size drops by the 0.88 chain
             factor (net scale 1), secondary returns to plain
             --pd-text-body declared (rendered 0.88x), and the
             mail glyph follows the same rendered size.
             Gap body -> CTAs was ~91px rendered at 1440px
             (margin-top 56.16px is only part of it); margin
             4px lifts the row ~46px rendered, halving the
             visual gap. At 901-1200px there is no scale and
             sizes already matched; margin 36px -> -8px lifts
             ~44px, halving the ~89px gap there. Mobile
             (<=900px) untouched. */
          @media (min-width: 901px) {
            html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside {
              margin-top: calc(var(--pd-space-8) * -1) !important;
            }
          }
          @media (min-width: 1201px) {
            html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside {
              margin-top: var(--pd-space-4) !important;
            }
            html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .prefooter-btn-primary,
            html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .prefooter-btn-primary * {
              font-size: calc(var(--pd-text-body) * 0.88) !important;
            }
            html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside > .btn-secondary-stacked,
            html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside > .btn-secondary-stacked * {
              font-size: var(--pd-text-body) !important;
            }
            html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary svg.hero-cta-mail {
              width: calc(var(--pd-text-body) * 0.88 * 0.72 * 24 / 13) !important;
              height: calc(var(--pd-text-body) * 0.88 * 0.72 * 24 / 13) !important;
            }
          }
          /* Iryna 2026-12-24: desktop only, hero
             illustration 20% lower. The clip fills the
             hero (object-fit cover, height exact), so
             object-position cannot move it vertically;
             translateY(20%) shifts the drawn figure down
             by 20% of the hero height at any desktop
             viewport. Mobile (<=900px) untouched. */
          @media (min-width: 901px) {
            html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .pd-hero-media video {
              transform: translateY(20%) !important;
            }
          }
          /* Iryna 2026-12-24 late: CTA icons sit opposite
             the centre of their button text. Both glyph
             bboxes are centred in the 24 viewBox (mail
             y 5.5 h 13, down y 4 h 16), so no translateY
             lift: flex centring puts glyph centre exactly
             on label centre. The earlier -0.04em lift put
             both icons ~0.6px above the text centre.
             CTA1 size restated last with the stack-safe
             selector (primary is wrapped, not a direct
             child): declared body x 0.88 at >=1201px
             renders equal to the scaled body copy. */
          html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary svg.hero-cta-mail,
          html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside .btn-secondary-stacked svg.hero-cta-down {
            align-self: center !important;
            transform: none !important;
          }
          @media (min-width: 1201px) {
            html body .v2-theme.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .prefooter-btn-primary,
            html body .v2-theme.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .prefooter-btn-primary .hero-cta-label {
              font-size: calc(var(--pd-text-body) * 0.88) !important;
            }
          }

          /* Iryna 2026-12-24: How I work — solid pink line
             above the steps removed on all screens (it was
             .hw-steps border-top; the pale per-step segment
             lines and dots stay). Numbers 01-04 move next
             to their icons, same row, centres aligned:
             desktop step padding drops from 44px (icon row
             + number row) to the icon row alone, number
             sits 32px in beside the glyph. Mobile already
             had icon and number side by side. */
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
          /* Iryna 2026-12-24 late: desktop only, headline +
             body + buttons lifted 20% higher as one copy
             block; illustration stays 20% lower. Lift is
             translateY(-20%) of the copy block's own height
             (measured rendered: -51px at 1440px, -61px at
             1024px, -56px at 1920px), so the headline keeps
             clear air under the header at short desktop
             heights where -20% of hero height would collide
             with it. At >=1201px the base component already
             carries translateY(19.2px) on .hero-content;
             keeping it in the calc makes the net lift
             exactly -20%, not -20% minus that offset.
             Mobile (<=900px) untouched. */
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
          /* Iryna 2026-12-24 late: mobile hero illustration
             centred and less faded, per approved mockup
             (mockup-390-less-faded-centered). Figure shifts
             left 22px in the scaled clip (about 30px
             rendered at 390px) so she sits centred with the
             laptop whole and the books cropped at the right
             edge. The clip carries a baked 18% whitish
             layer; this filter takes it to the mockup's
             roughly 8% depth (hair and pink measured
             against the mockup) while the ground stays
             pure 255,255,255. Desktop untouched. */
          @media (max-width: 900px) {
            html body .v2-theme.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .pd-hero-media video {
              filter: brightness(0.96) contrast(1.38) saturate(1.65) !important;
              transform: scale(1.38) translate(-22px, -20px) !important;
            }
          }
          /* Iryna 2026-12-23: reduced motion — steps still. */
          @media (prefers-reduced-motion: reduce) {
            html body .v2-theme.pd-page .hw-step.hw-step { animation: none !important; opacity: 1 !important; transform: none !important; }
          }
          /* Iryna 2026-12-24 late: site background pure white.
             Light sections already computed rgb(255,255,255),
             but body underneath was rgb(18,19,22) — that dark
             ground tints iPhone overscroll and Safari chrome
             grey/cream around the page. Ground every layer
             under the light sections in --pd-bg; black About
             and contact sections keep their own ground. */
          html:has(body .v2-theme.pd-page),
          html body:has(.v2-theme.pd-page) {
            background-color: var(--pd-bg) !important;
            background-image: none !important;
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
            background-image: none !important;
          }
          /* Iryna 2026-12-24 late: mobile Process type =
             FAQ type. Subline takes the FAQ question size
             (--pd-text-body, 17px at 390px, same token the
             mobile .fq-q rule uses); step body takes the
             FAQ answer size (16px, line-height 1.65,
             tracking -0.011em, measured on .fq-a). Step
             spacing halves: gap 28 + margin 28 = 56px
             between step boxes becomes 14 + 14 = 28px.
             Desktop untouched. pd-process-mobile */
          @media (max-width: 760px) {
            html body .v2-theme.pd-page.pd-page .hw-intro-sub.hw-intro-sub {
              font-size: var(--pd-text-body) !important;
            }
            html body .v2-theme.pd-page.pd-page .hw-step.hw-step .hw-text.hw-text,
            html body .v2-theme.pd-page.pd-page .hw-step.hw-step .hw-text.hw-text * {
              font-size: var(--pd-text-body-mobile) !important;
              line-height: var(--pd-leading-looser) !important;
              letter-spacing: -0.011em !important;
            }
            html body .v2-theme.pd-page.pd-page .hw-steps.hw-steps {
              gap: var(--pd-space-14) !important;
            }
            html body .v2-theme.pd-page.pd-page .hw-step.hw-step {
              margin-bottom: var(--pd-space-14) !important;
            }
          }

          /* Iryna 2026-12-25 evening: illustration white, rest
             grey on her iPhone Safari. Every light ground on
             this page was painted through var(--pd-bg), and
             the token itself was defined in a selector list
             grouped with html:has(...) — if Safari drops that
             list, the token is undefined, every var(--pd-bg)
             ground becomes invalid/transparent, the base
             theme grey shows through, and only the video
             (its own white pixels) stays white. Fix is
             literal, no var(), no :has grouping: token
             redefined on .pd-page alone, every light layer
             painted #ffffff directly, and opaque fixed
             white strips in both safe areas so Safari's
             bars extend solid white instead of shading
             grey. pd-safari-literal-white */
          .pd-page { --pd-bg: #ffffff !important; }
          html, body {
            background-color: var(--pd-bg) !important;
            background-image: none !important;
          }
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
            background-color: var(--pd-bg) !important;
            background-image: none !important;
            opacity: 1 !important;
            filter: none !important;
            -webkit-filter: none !important;
          }
          body::before, body::after {
            content: "" !important;
            position: fixed !important;
            left: 0 !important;
            right: 0 !important;
            background-color: var(--pd-bg) !important;
            z-index: 3000 !important;
            pointer-events: none !important;
          }
          body::before { top: 0 !important; height: env(safe-area-inset-top, 0px) !important; }
          body::after { bottom: 0 !important; height: env(safe-area-inset-bottom, 0px) !important; }

          /* Iryna 2026-12-25 evening, Process: subline sentence
             cut; heading-to-first-step gap = FAQ heading-to-
             first-question gap (measured live: 30px at 390,
             52px at 1440; steps carry 20px top padding, so
             margin is gap minus 20); step body +10%
             (16->17.6 mobile, 17->18.7 desktop). Testimonial
             quote, How it works and Why work with me take
             the hero headline pink #c98a94. pd-process-pink */
          html body .v2-theme.pd-page .hw-intro,
          html body .v2-theme.pd-page .hw-intro-sub { display: none !important; }
          html body .v2-theme.pd-page .hw-steps { margin-top: var(--pd-space-52) !important; }
          @media (max-width: 760px) {
            html body .v2-theme.pd-page .hw-steps { margin-top: 30px !important; }
          }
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
          html body .v2-theme.pd-page section.fq-section h2.fq-h,
          html body .v2-theme.pd-page section.fq-section h2.fq-h * {
            color: var(--pd-accent) !important;
            -webkit-text-fill-color: var(--pd-accent) !important;
          }

          /* Iryna 2026-12-25 night, Codex fix: How I work
             spacing heading->first paragraph halved (mobile
             108->54px, desktop 99->50px measured live);
             each step paragraph arrives like FAQ items.
             Root cause of dead motion on Safari: steps used
             animation-timeline:view() (unsupported) plus an
             opacity:1 !important rule that killed the IO
             data-arrive hidden state FAQ items use. Kill the
             view() animation, restore IO reveal: opacity +
             translateY(16px), 700ms expo-out, stagger via
             --rv-delay, IO threshold in ScrollReveal.
             pd-codex-how-reveal */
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

          /* Codex fix 2026-12-25, only this: viewport-fit=cover
             (in the viewport export above) + white safe-area
             padding, so Safari bars extend the page's own
             white instead of shading grey. Single theme-color
             #ffffff and color-scheme light in the export; root
             grounds literal white, no var(), no gradient.
             pd-codex-safearea */
          html, body {
            background-color: var(--pd-bg) !important;
            background-image: none !important;
            color-scheme: light !important;
          }
          body {
            padding-top: env(safe-area-inset-top, 0px) !important;
            padding-bottom: env(safe-area-inset-bottom, 0px) !important;
            padding-left: env(safe-area-inset-left, 0px) !important;
            padding-right: env(safe-area-inset-right, 0px) !important;
            box-sizing: border-box !important;
          }
          /* Codex exact 2026-12-25 night, pd-codex-no-gradient:
             her screen reads a white-to-grey gradient under the
             headline while the illustration sits on white. Remove
             every source that can paint that: hero/page gradient
             layers, white/fade/dot overlays, watermark words,
             hero pseudo-elements, opacity/filter/backdrop/blend/
             mask/shadow on hero media and wrappers. Every light
             section and every wrapper inside it is literal
             #ffffff, background-image none — no off-white, no
             var(), no gradient anywhere on a light ground.
             Black About/contact grounds stay black; only their
             white button loses its pink gradient. */
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home .pd-hero-white-overlay,
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home .pd-hero-fade-left,
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home .pd-hero-fade-bottom,
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home .hero-dot-overlay,
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home .hero-bg-split,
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
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home .pd-hero-media,
          html body .v2-theme.pd-page.pd-page.pd-page #home#home#home .pd-hero-media img {
            opacity: 1 !important;
            filter: none !important;
            -webkit-filter: none !important;
            backdrop-filter: none !important;
            -webkit-backdrop-filter: none !important;
            mix-blend-mode: normal !important;
            -webkit-mask-image: none !important;
            mask-image: none !important;
          }
          /* The clip asset itself is baked at 252,252,252, not
             255 — with the overlay gone and no correction the
             whole hero ground reads grey under the headline
             (measured live). This is a white-point correction
             of the asset only, no gradient, no overlay: it
             clips the asset ground to 255,255,255 and keeps
             the figure solid, same treatment she approved
             on mobile. */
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

          /* Iryna 2026-12-26: restore pink-white gradient
             primary buttons (removed 2026-12-25 in the
             no-gradient sweep); black ground under the
             contact section / bottom overscroll, white
             stays at the top. pd-pink-cta-black-bottom */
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
            background: linear-gradient(180deg, var(--pd-bg) 0%, var(--pd-accent-mid) 100%) !important;
            border: 1px solid var(--pd-ink-16) !important;
            color: var(--pd-ink) !important;
            -webkit-text-fill-color: var(--pd-ink) !important;
          }
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page footer#contact .cf-btn {
            background: linear-gradient(180deg, var(--pd-bg) 0%, var(--pd-accent-mid) 100%) !important;
            border: 1px solid var(--pd-bg) !important;
            color: var(--pd-ink-95) !important;
            -webkit-text-fill-color: var(--pd-ink-95) !important;
          }
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .prefooter-btn-primary:hover,
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .face-cta:hover,
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page footer#contact .cf-btn:hover {
            background: var(--pd-bg) !important;
          }
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page footer#contact {
            background-color: var(--pd-ink) !important;
            background-image: none !important;
            padding-bottom: env(safe-area-inset-bottom, 0px) !important;
          }

          /* Iryna 2026-12-26: premium button icons, Apple /
             Airbnb / top-portfolio pattern. Primary buttons are
             text-only (no envelope, no paper plane: three icon
             languages read tacky); the one remaining glyph is
             the secondary scroll arrow, thinner and smaller.
             pd-premium-icons */
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .prefooter-btn-primary svg.hero-cta-mail,
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-btn svg {
            display: none !important;
          }
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .prefooter-btn-primary,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .prefooter-btn-primary .hero-cta-label,
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-btn-in {
            gap: 0 !important;
            justify-content: center !important;
          }
          html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .btn-secondary-stacked svg.hero-cta-down {
            width: 0.78em !important;
            height: 0.78em !important;
            stroke-width: 1.5 !important;
            transform: translateY(0.04em) !important;
          }

/* Iryna 2026-12-26 desktop: whole hero illustration (no translate crop, no white container overlay), content to header edges, cases horizontal scroll reachable, double space above case titles. pd-desktop-wide */
@media(min-width:901px){
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .pd-hero-media video{transform:translateY(20%)!important;object-fit:cover!important;object-position:78% center!important;width:100%!important;height:100%!important}
html body .v2-theme.pd-page .tm-who{margin-left:0!important;padding-left:0!important}
html body .v2-theme.pd-page .tm-rule{display:none!important}
html body .v2-theme.pd-page .tm-name{margin-left:0!important;padding-left:0!important;text-align:left!important}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-container,html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-content,html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-copy-motion,html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-text{background:transparent!important;background-color:transparent!important}
html body .v2-theme.pd-page .hw-wrap,html body .v2-theme.pd-page .fq-wrap,html body .v2-theme.pd-page .am-wrap,html body .v2-theme.pd-page .tm-wrap,html body .v2-theme.pd-page .cf-wrap,html body .v2-theme.pd-page .ac-eyebrow-row{width:100%!important;max-width:none!important;padding-left:6.1%!important;padding-right:6.1%!important;box-sizing:border-box!important;margin-left:0!important;margin-right:0!important}
html body .v2-theme.pd-page .hw-h,html body .v2-theme.pd-page .hw-steps,html body .v2-theme.pd-page .fq-head{width:100%!important;max-width:none!important}
html body .v2-theme.pd-page .pd-cases .pd-rows{width:100%!important;max-width:100%!important;overflow-x:auto!important;overflow-y:hidden!important;overscroll-behavior-x:contain!important;touch-action:pan-x pan-y!important;scrollbar-width:none!important;padding-left:6.1%!important;padding-right:6.1%!important;box-sizing:border-box!important;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 6.1%,#000 93.9%,transparent 100%)!important;mask-image:linear-gradient(90deg,transparent 0,#000 6.1%,#000 93.9%,transparent 100%)!important}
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
html body .v2-theme.pd-page.pd-page .tm-section p.tm-body.tm-body{max-width:890px!important}
html body .v2-theme.pd-page footer#contact .cf-h,html body .v2-theme.pd-page footer#contact .cf-h .cf-fix,html body .v2-theme.pd-page footer#contact .cf-h .cf-mid,html body .v2-theme.pd-page footer#contact .cf-h .cf-tail{font-size:clamp(36.8px,3.12vw,44.8px)!important}
}
@media(min-width:901px){html body .v2-theme.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-container *:not(.prefooter-btn-primary):not(.prefooter-btn-primary *){background:transparent!important;background-color:transparent!important}}

/* Iryna 2026-12-26 late: cases centre case mathematically
   under the CASE STUDIES chip (fade mask was symmetric
   6.1% both sides, but the row started at the header
   gutter so only the right card entered its fade zone;
   centring puts both outer cards into their fades),
   pink 3:1 headings, hero copy on the header left edge,
   premium How icons. pd-cases-center-pink-icons */
html body .v2-theme.pd-page .pd-cases{container-type:inline-size!important}
@media(min-width:901px){
html body .v2-theme.pd-page.pd-page.pd-page .pd-cases .pd-rows{margin-left:0!important;width:100%!important;max-width:100%!important;padding-left:max(0px,calc(50cqw - var(--pd-space-128) - min(646.5px,36.75vw)))!important}
html body .v2-theme.pd-page.pd-page.pd-page .pd-cases .pd-track{padding-left:0!important;margin-left:min(0px,calc(50cqw - var(--pd-space-128) - min(646.5px,36.75vw)))!important}
html body .v2-theme.pd-page.pd-page.pd-page #home#home .hero-container{justify-content:flex-start!important}
html body .v2-theme.pd-page.pd-page.pd-page #home#home .hero-content{margin-left:calc(45.4% - 628px)!important}
html body .v2-theme.pd-page.pd-page.pd-page #home#home .hero-ctas-outside{margin-left:var(--pd-space-44)!important}
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-text .hero-statement .headline-line .pd-hl,html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-text .hero-statement .headline-line .pd-hl *,html body .v2-theme.pd-page.pd-page.pd-page section.hw-section h2.hw-h,html body .v2-theme.pd-page.pd-page.pd-page section.hw-section h2.hw-h *,html body .v2-theme.pd-page.pd-page.pd-page section.fq-section h2.fq-h,html body .v2-theme.pd-page.pd-page.pd-page section.fq-section h2.fq-h *{color:var(--pd-pink)!important;-webkit-text-fill-color:var(--pd-pink)!important}
html body .v2-theme.pd-page.pd-page.pd-page .hw-step.hw-step::after{content:''!important;width:32px!important;height:32px!important;top:12px!important;left:0!important;background-repeat:no-repeat!important;background-position:center!important;background-size:contain!important}
html body .v2-theme.pd-page.pd-page.pd-page .hw-step:nth-child(1)::after{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23CD7F8A' stroke-width='1.1' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='10.5' cy='10.5' r='6.5'/%3E%3Cline x1='15.4' y1='15.4' x2='20' y2='20'/%3E%3Ccircle cx='10.5' cy='10.5' r='1.6' fill='%23CD7F8A' stroke='none'/%3E%3C/svg%3E")!important}
html body .v2-theme.pd-page.pd-page.pd-page .hw-step:nth-child(2)::after{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23CD7F8A' stroke-width='1.1' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='3.5' y='5' width='17' height='14' rx='2.5'/%3E%3Cline x1='3.5' y1='9.5' x2='20.5' y2='9.5'/%3E%3Cpolyline points='9.2 12.4 7.2 14.4 9.2 16.4'/%3E%3Cpolyline points='14.8 12.4 16.8 14.4 14.8 16.4'/%3E%3C/svg%3E")!important}
html body .v2-theme.pd-page.pd-page.pd-page .hw-step:nth-child(3)::after{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23CD7F8A' stroke-width='1.1' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 4.5h14a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 19 16.5H9.5L4 20.5V6A1.5 1.5 0 0 1 5 4.5Z'/%3E%3Cline x1='8' y1='9' x2='16' y2='9'/%3E%3Cline x1='8' y1='12.5' x2='13' y2='12.5'/%3E%3C/svg%3E")!important}
html body .v2-theme.pd-page.pd-page.pd-page .hw-step:nth-child(4)::after{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23CD7F8A' stroke-width='1.1' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 3c2.8 1.9 4.3 5.2 4.3 8.7L12 16 7.7 11.7C7.7 8.2 9.2 4.9 12 3Z'/%3E%3Ccircle cx='12' cy='9' r='1.8'/%3E%3Cpath d='M7.7 11.7 5 15l3.2.4M16.3 11.7 19 15l-3.2.4M10.6 17.6c.4 1.3.9 2.3 1.4 3.2.5-.9 1-1.9 1.4-3.2'/%3E%3C/svg%3E")!important}
@media(min-width:601px){html body .v2-theme.pd-page.pd-page.pd-page .hw-step.hw-step .hw-num.hw-num{margin-left:44px!important;height:32px!important;color:#CD7F8A!important}}
@media(max-width:600px){html body .v2-theme.pd-page.pd-page.pd-page .hw-step.hw-step::after{top:38px!important}html body .v2-theme.pd-page.pd-page.pd-page .hw-step.hw-step .hw-num.hw-num{margin-left:44px!important;color:#CD7F8A!important}}

/* Iryna 2026-12-27: flat slight-grey header, no gradient,
   no shadow, no divider; subtle centred scroll hint under
   the hero. Scoped to .pd-page only. pd-grey-header-hint */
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
  color: var(--pd-faint) !important;
  background: transparent !important;
  pointer-events: none !important;
}
@media (max-width: 900px) {
  html body .v2-theme.pd-page.pd-page.pd-page .pd-scroll-hint {
    height: 18px !important;
    /* pd-hint-safari: real iPhone safe-area pushes hero ~55px
       below emulator; subtract it so hint clears Safari bar. */
    margin: calc(-104px - env(safe-area-inset-top, 0px)) 0 calc(86px + env(safe-area-inset-top, 0px)) 0 !important;
    font-size: var(--pd-text-hint-mobile) !important;
    letter-spacing: var(--pd-tracking-hint-mobile) !important;
    padding-left: 0.26em !important;
  }
}

/* Iryna 2026-12-27: white strip under the black contact.
   Root cause measured live: .cf-alt (last element, data-arrive)
   sits at translateY(20px)/opacity 0 before its reveal, and
   that transformed overflow extended the document 20px past
   the footer bottom (1440: scrollH 4922 vs footer bottom
   4902; 390: 6500 vs 6480), exposing the white page canvas
   under the black section. Clip the footer's own overflow so
   the reveal rise stays inside the black ground; the footer's
   own 100vh ink shadow below is unaffected. pd-bottom-white */
html body .v2-theme.pd-page.pd-page.pd-page footer#contact.cf-footer {
  overflow: clip !important;
}

/* Iryna 2026-12-27: desktop hero headline +18%, as in the
   approved larger-headline mockup (normal case, pink kept).
   Base pins in HeroV2: >=1201px 69.3px, 901-1200px 5.269vw;
   x1.18 = 81.774px / 6.217vw. Line-height 0.888 reproduces
   the mockup's 72.6px at 1440. Mobile bands untouched.
   pd-headline-larger */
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


/* Iryna 2026-12-27: all page buttons in the headline font.
   Hero buttons as approved mockup (Newsreader 19px/500);
   contact primary matches hero; case read links, story chips
   and copy-email take Newsreader at their existing sizes.
   pd-buttons-newsreader */
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .prefooter-btn-primary,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .prefooter-btn-primary *,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .btn-secondary-stacked,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .btn-secondary-stacked *,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-btn,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-btn * {
  font-family: var(--pd-font-serif) !important;
  font-size: var(--pd-cta-size) !important;
  font-weight: var(--pd-weight-medium) !important;
}
html body .v2-theme.pd-page.pd-page.pd-page .pd-case-link,
html body .v2-theme.pd-page.pd-page.pd-page .pd-case-link *,
html body .v2-theme.pd-page.pd-page.pd-page .pd-story-chip,
html body .v2-theme.pd-page.pd-page.pd-page .pd-story-chip *,
html body .v2-theme.pd-page.pd-page.pd-page footer#contact .cf-copy,
html body .v2-theme.pd-page.pd-page.pd-page footer#contact .cf-copy * {
  font-family: var(--pd-font-serif) !important;
}


/* Iryna 2026-12-27 batch pd-batch-1227:
   1) CASE STUDIES eyebrow: space over = space under, measured
      hint bottom -> chip vs chip -> first card. Mobile was
      10 vs 68, so chip row +58. Desktop was 116 vs 72, so
      chip row -44 (hint stays in first viewport).
   2) Mobile case names: space over name x2 (ac-cap margin
      8 -> 16); read/arrow icons +10% rendered
      (16.5/11 -> 18.15/12.1, scale removed so size is exact).
   3) Mobile testimonial signature on the quote left line:
      name was 83.8 vs quote 23.8 (desktop rule only applied
      >=901px in effect); force left, no offset.
   4) How I work digits centred opposite icon centres:
      mobile digit centre 50.7 vs icon 54 (+3.3), desktop
      31 vs 28 (-3).
   5) FAQ / story chips / contact fields tap flash: these
      carry data-arrive; React re-render on tap rewrites
      className and wipes is-in/rv-done added by ScrollReveal,
      returning them to opacity 0 with the observer already
      unobserved — question/chip text disappears. The same
      arrive transform/transition also fought the chips'
      1.8s floating swap transform. Interactive items are
      exempt from the arrive hidden state; chips keep only
      their swap transition. */
@media (max-width: 900px) {
  html body .v2-theme.pd-page.pd-page.pd-page .pd-cases .ac-eyebrow-row { margin-top: 58px !important; }
  html body .v2-theme.pd-page.pd-page.pd-page .pd-cases .ac-cap { margin-top: var(--pd-space-16) !important; }
  html body .v2-theme.pd-page.pd-page.pd-page .pd-cases .pd-case-link svg:first-child { width: 18.15px !important; height: 18.15px !important; transform: none !important; }
  html body .v2-theme.pd-page.pd-page.pd-page .pd-cases .pd-case-link svg:last-child { width: 12.1px !important; height: 12.1px !important; transform: none !important; }
  html body .v2-theme.pd-page.pd-page.pd-page .tm-who,
  html body .v2-theme.pd-page.pd-page.pd-page .tm-name { margin-left: 0 !important; padding-left: 0 !important; text-align: left !important; transform: none !important; }
  html body .v2-theme.pd-page.pd-page.pd-page .hw-step .hw-num { transform: translateY(3.3px) !important; }
}
@media (min-width: 901px) {
  html body .v2-theme.pd-page.pd-page.pd-page .pd-cases .ac-eyebrow-row { margin-top: calc(var(--pd-space-44) * -1) !important; }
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
/* White after contact on iPhone: the fixed bottom safe-area
   layer and Safari bars are painted from theme-color/body,
   which stay white; when the black contact is in view the
   script below flips theme-color and this class paints the
   bottom safe-area + overscroll ink. pd-contact-ink */
html.pd-at-contact body::after {
  background-color: var(--pd-ink) !important;
  background-image: none !important;
}
html.pd-at-contact body:has(.v2-theme.pd-page) {
  background-color: var(--pd-ink) !important;
}

/* Iryna 2026-12-27 mobile black section order: caption
   centred over the video, video over the chips.
   pd-mobile-video-chips */
@media (max-width: 900px) {
  html body .v2-theme.pd-page.pd-page.pd-page .pd-about-grid { display: flex !important; flex-direction: column !important; }
  html body .v2-theme.pd-page.pd-page.pd-page .pd-about-video { order: -1 !important; display: flex !important; flex-direction: column !important; width: 100% !important; }
  html body .v2-theme.pd-page.pd-page.pd-page .pd-stories-caption { order: -1 !important; text-align: center !important; margin: 0 0 var(--pd-space-16) 0 !important; align-self: center !important; }
}

/* pd-batch-1227b: mobile signature rule hidden like desktop
   (44px rule + 16px gap pushed name 60px right of quote). */
@media (max-width: 900px) {
  html body .v2-theme.pd-page.pd-page.pd-page .tm-rule { display: none !important; }
}

/* Iryna 2026-12-27: button text one touch less bold,
   both button styles, all page. Weight only (-100 from
   live: primary/secondary/contact 500 -> 400, case read
   links 600 -> 500, story chips 500 -> 400, copy-email
   400 -> 300); colours, sizes and layout untouched.
   pd-buttons-lighter */
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .prefooter-btn-primary,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .prefooter-btn-primary *,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .btn-secondary-stacked,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .btn-secondary-stacked *,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-btn,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-btn *,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page .pd-story-chip,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page .pd-story-chip * {
  font-weight: var(--pd-weight-regular) !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page .pd-case-link,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page .pd-case-link * {
  font-weight: var(--pd-weight-medium) !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-copy,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-copy * {
  font-weight: var(--pd-weight-light) !important;
}

/* Iryna 2026-12-27: button text still too bold, one more
   step lighter, all page (primary/secondary/contact/story
   chips 400 -> 300, case read links 500 -> 400, copy-email
   300 -> 200; Newsreader variable runs 200..600 so each
   step really renders lighter). Desktop hero primary label
   was 14.96px vs secondary 19px (>=1201px body*0.88 rule
   out-specified the 19px Newsreader block); pin it to 19px
   so both hero buttons match, as on mobile.
   pd-buttons-lightest */
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .prefooter-btn-primary,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .prefooter-btn-primary *,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .btn-secondary-stacked,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .btn-secondary-stacked *,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-btn,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-btn *,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page .pd-story-chip,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page .pd-story-chip * {
  font-weight: var(--pd-weight-light) !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page .pd-case-link,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page .pd-case-link * {
  font-weight: var(--pd-weight-regular) !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-copy,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-copy * {
  font-weight: 200 !important;
}
@media (min-width: 1201px) {
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .prefooter-btn-primary,
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .prefooter-btn-primary * {
    font-size: var(--pd-cta-size) !important;
  }
}

/* Iryna 2026-12-27: CTA2 "Work examples", no icon, premium
   brand-pink underline under the label only.
   pd-cta2-work-examples */
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .btn-secondary-stacked .hero-cta-label {
  text-decoration-line: underline !important;
  text-decoration-style: solid !important;
  text-decoration-color: var(--pd-pink) !important;
  text-decoration-thickness: var(--pd-cta-underline) !important;
  text-underline-offset: var(--pd-cta-underline-offset) !important;
  text-decoration-skip-ink: none !important;
}

/* Iryna 2026-12-27 mobile: case read/arrow icons +10%
   (18.15/12.1 -> 19.965/13.31px) and spacing between the
   case description and the icons -50% as the eye sees it:
   description box bottom -> icon glyph top was 18px
   (14px link margin + 4px link padding), now 9px
   (5px margin + 4px padding). This replaces the mistaken
   pd-how-mobile-icons block, which applied the same
   +10%/-50% to How I work icons instead of the case icons;
   How icons revert to 32px and their prior spacing.
   pd-case-icons-mobile */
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
/* Iryna 2026-12-27: testimonial double spacing top/bottom
   (tm-wrap padding was --pd-section = 96px desktop /
   56px mobile, now x2), quote mark in brand pink
   #CD7F8A (was peach #e8b4a0), signature wrapped in
   pink / ... \ . pd-testimonial-spacing-pink */
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .tm-section .tm-wrap {
  padding-top: calc(var(--pd-section) * 2) !important;
  padding-bottom: calc(var(--pd-section) * 2) !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .tm-section .tm-mark {
  color: var(--pd-pink) !important;
  -webkit-text-fill-color: var(--pd-pink) !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .tm-section .tm-name::before {
  content: "/ " !important;
  color: var(--pd-pink) !important;
  -webkit-text-fill-color: var(--pd-pink) !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .tm-section .tm-name::after {
  content: " \\\\" !important;
  color: var(--pd-pink) !important;
  -webkit-text-fill-color: var(--pd-pink) !important;
}

/* Iryna 2026-12-27 batch pd-chips-how-primary:
   1) Mobile story chips were stacked/centred in a 160px
      field (the grid child shrank to the widest chip), so
      the left/right zigzag stagger had no room and chips
      overlapped while swapping. Field and items now take
      the full column width; PdAbout also starts the swap
      cycle only once the chips scroll into view, so they
      arrive in their zigzag homes, not mid-swap.
   2) How I work icons lighter, same pink as the digits
      (#C26D7A -> #CD7F8A in the icon data URIs above);
      black step body pinned bolder than the grey part
      (600 vs 500).
   3) Primary button text one touch bolder everywhere
      (hero primary + contact primary 300 -> 400;
      secondary, chips and case links unchanged). */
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
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .hw-step .hw-text .hw-grey {
  font-weight: var(--pd-weight-medium) !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .prefooter-btn-primary,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .prefooter-btn-primary *,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-btn,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-btn * {
  font-weight: var(--pd-weight-regular) !important;
}


/* Iryna 2026-12-27 batch pd-how-tm-cta-hint:
   1) How I work grey body one touch less bold (500 -> 400;
      black stays 600). Icons stroke-width 1.7 -> 1.1 units
      in the data URIs above: rendered 2.27px -> 1.47px,
      same visual weight as the 13px/600 digit stems.
   2) Testimonial quote mark 50% further from the eyebrow
      (gap 24 -> 36px: eyebrow margin 24 + mark 12) and 50% closer to the quote
      (gap 7 -> 3.5px); signature slashes turned to
      \ name / (was / name \).
   3) Hero primary gets an up-right arrow (HeroV2 svg,
      product-designer only); copy-email line set to
      CTA2 size (19px). Scroll hint restored without
      the trailing dots (net height 0, no layout shift). */
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .hw-step .hw-text .hw-grey {
  font-weight: var(--pd-weight-regular) !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .tm-section .tm-mark {
  margin-top: var(--pd-space-12) !important;
  margin-bottom: 3.5px !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .tm-section .tm-name::before {
  content: "\\\\ " !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .tm-section .tm-name::after {
  content: " /" !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .prefooter-btn-primary {
  gap: var(--pd-cta-gap) !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-ctas-outside.hero-ctas-outside .prefooter-btn-primary svg.hero-cta-arrow {
  display: block !important;
  flex-shrink: 0 !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-alt,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-copy,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-copy * {
  font-size: var(--pd-cta-size) !important;
}

/* Iryna 2026-12-27 batch pd-cta-contact-process-caption:
   contact primary = hero primary (height 48.2px desktop /
   52px mobile, padding-x 28.84/31.08, gap 7, up-right
   arrow 15/11, same ink); mobile Process body = mobile
   FAQ question size (17px, was 17.6); chip caption +2px
   (15 -> 17 desktop, 14 -> 16 mobile). */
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

/* Iryna 2026-12-27: black video/chips section spacing
   top/bottom same as testimonial (192px desktop /
   112px mobile = --pd-section x2). pd-black-spacing */
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .pd-stories {
  padding-top: calc(var(--pd-section) * 2) !important;
  padding-bottom: calc(var(--pd-section) * 2) !important;
}

/* Iryna 2026-12-27: hero headline off-black, not pink.
   Only the hero headline; How/Why headings stay pink.
   pd-headline-offblack */
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-text .hero-statement .headline-line .pd-hl,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home.hero-freelance.hero-pd .hero-text .hero-statement .headline-line .pd-hl * {
  color: var(--pd-ink) !important;
  -webkit-text-fill-color: var(--pd-ink) !important;
}

/* Iryna 2026-12-27: CTA2 hover - underline does not
   change; the label colour changes instead.
   pd-cta2-hover */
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

/* Iryna 2026-12-27: ABOUT ME chip centred in the empty
   top of the black section, absolute so the section
   height does not grow; black bottom spacing half
   (192 -> 96 desktop, 112 -> 56 mobile); testimonial
   top/bottom spacing half (same values); copy-email
   one touch bolder (200 -> 300). pd-about-chip-spacing */
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .pd-stories {
  position: relative !important;
  padding-bottom: var(--pd-section) !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .pd-stories::before {
  content: "About Me" !important;
  position: absolute !important;
  top: var(--pd-section) !important;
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
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-copy,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-copy * {
  font-weight: var(--pd-weight-light) !important;
}


/* Iryna 2026-12-27: desktop ABOUT ME chip left-aligned
   to the 6.1% gutter (was centred); floating story-chip
   text +5% on desktop (13.5 -> 14.175px). Mobile
   unchanged. pd-about-left-chip */
@media (min-width: 901px) {
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .pd-stories::before {
    left: 6.1% !important;
    transform: translateY(-50%) !important;
  }
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .pd-story-chip,
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .pd-story-chip * {
    font-size: var(--pd-text-chip) !important;
  }
}


/* Iryna 2026-12-27: Send primary text one touch bolder
   (400 -> 500, hero + contact); primary label/arrow
   optical centre: glyph cap-to-baseline centre sat
   ~2px above pill centre (descender space), shift
   down 2px; testimonial signature slashes / name /
   (forward slash both ends). pd-send-signature */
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

/* Iryna 2026-12-27: desktop scroll hint 50% too close to
   the hero visual (closest desk edge ~7px from the hint
   glyphs) -> hint 8px lower, still in first viewport;
   CASE STUDIES chip top spacing = bottom spacing as the
   eye sees it settled (hint bottom -> chip was 52px,
   chip -> first card 72px; with hint +8 the chip row
   moves +28 so both gaps are 72px).
   Cases -> Process and Process -> Why spacing halved
   as the eye sees it (last case content -> Process chip
   215.8 -> ~108 desktop, 87 -> ~43 mobile; last step ->
   About Me chip 223 -> ~111 desktop, 129 -> ~65 mobile)
   via negative section margins. pd-silver-hint-cases */
@media (min-width: 901px) {
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .pd-scroll-hint {
    margin: calc(var(--pd-space-36) * -1) 0 var(--pd-space-16) 0 !important;
  }
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .pd-cases .ac-eyebrow-row {
    margin-top: calc(var(--pd-space-16) * -1) !important;
  }
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #how-it-works#how-it-works.hw-section {
    margin-top: -108px !important;
  }
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page section.fq-section {
    margin-top: -112px !important;
  }
}
@media (max-width: 900px) {
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page section.hw-section {
    margin-top: calc(var(--pd-space-44) * -1) !important;
  }
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page section.fq-section {
    margin-top: calc(var(--pd-space-64) * -1) !important;
  }
}


/* Iryna 2026-12-27: "See my work" baseline aligned with
   the primary on desktop. Measured live at 1440: the
   primary label renders 19px (counter-scale cancels the
   0.88 hero container) and sits 2px lower for its optical
   centre, while the secondary declared 19px rendered
   16.72px inside the scaled container, so its baseline
   sat 3.14px higher and its glyphs were smaller. Gross
   the secondary up by 1/0.88 so it renders 19px like the
   primary, and shift its label down 4px declared (the
   primary's 2px rendered optical-centre drop plus the
   baseline offset the larger declared size carries in
   its line-height:1 box; pixel scan glyph bottoms equal). At 901-1200px there is no container scale
   and sizes already match; only the 2px drop was missing
   (baseline measured 2px higher). Mobile stacked layout
   untouched. pd-see-my-work-baseline */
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

/* Iryna 2026-12-27 late: hero headline readable silver
   grey #6E747D live (was off-black; How/Why stay pink);
   mobile scroll hint still behind the Safari bar on her
   iPhone (glyphs at the bar top in her screenshot, ~46px
   below the emulator position - safe-area env does not
   compensate as assumed), raise it 40px more, net height
   0 so layout below does not move. pd-hint-silver-live */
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

/* Iryna 2026-12-27 late mobile spacing: double the space
   over How I work (last case caption -> PROCESS chip
   43 -> 87px) and over Why work with me (last step ->
   ABOUT ME chip 69 -> 138px); halve the space over the
   CASE STUDIES eyebrow chip (hint glyphs -> chip
   176 -> 88px, row margin 58 -> -30). Desktop untouched.
   pd-mobile-spacing-1227 */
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

/* Iryna 2026-12-27 late: contact top = About top. Black
   section top -> chip was 114.5px mobile / 119px desktop
   for CONTACT ME vs 44.4 / 84.4 for ABOUT ME (chip centred
   on --pd-section). Pull contact content up to match;
   desktop chip is inline so its column carries the pull.
   pd-contact-top-about */
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-eyebrow {
  margin-top: -31.6px !important;
}
@media (min-width: 901px) {
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-left {
    margin-top: -34.6px !important;
  }
}

/* Iryna 2026-12-28: CONTACT ME top spacing read smaller
   than ABOUT ME on her iPhone (pixel scan: black top ->
   chip 24.7px vs 44.3px, while the emulator measured
   both 44.4). Root cause: .cf-left carries data-arrive,
   so before its reveal settles the eyebrow rect includes
   the 20px rise; every earlier emulator gap was 20px
   too generous. Settled truth: contact was 24.4 mobile /
   64.4 desktop vs About 44.4 / 84.4. Add the missing
   20px to the contact top padding at both widths;
   story-chip text under the video +5% on mobile too
   (13.5 -> 14.175px, same as desktop), and chip glyphs
   sat ~2px above pill centre (Newsreader descender
   space), so padding 10/10 -> 12/8 shifts text down 2px
   with pill height unchanged.
   pd-contact-about-chips-1228 pd-contact-reveal-chips-1228 */
@media (max-width: 900px) {
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-wrap {
    padding-top: calc(var(--pd-section) + var(--pd-space-20)) !important;
  }
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .pd-story-chip,
  html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .pd-story-chip * {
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

/* Iryna 2026-12-28: primary button gradient white in the
   centre, pink at the sides (was white top -> pink
   bottom). Hero + contact primary, same pink #F3D9DC.
   pd-gradient-center-1228 redeploy */
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .prefooter-btn-primary,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .face-cta,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-btn {
  background: linear-gradient(90deg, var(--pd-accent-mid) 0%, var(--pd-bg) 50%, var(--pd-accent-mid) 100%) !important;
}

/* Iryna 2026-12-28: primary buttons white at rest (as in
   her screenshot); pink-to-white gradient, pink on the
   left and white on the right, only on hover or press.
   Hero + contact primary, same pink #F3D9DC.
   pd-primary-white-hover-1228 */
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .prefooter-btn-primary,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-ctas-outside .face-cta,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-btn {
  background: var(--pd-bg) !important;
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

/* Iryna 2026-12-28: hero body letter-spacing a tiny
   tiny bit more spacious, subtle only. Computed was
   -0.176px at both widths; -0.006em lifts it by about
   0.08px. Hero body only, headline and buttons keep
   their tracking. pd-hero-body-tracking-1228 */
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-body-desktop,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-body-desktop *,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-body-mobile,
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page #home#home#home .hero-body-mobile * {
  letter-spacing: var(--pd-tracking-hero-body) !important;
}

/* Iryna 2026-12-28: ABOUT ME (black) and CONTACT ME top
   spacing = testimonial top spacing, exactly as the eye
   sees it settled. Testimonial section top -> chip was
   59px mobile / 99px desktop (wrap padding --pd-section
   + 3px), while About/Contact sat at 44.4 / 84.4, a bit
   smaller. Add the missing 14.59px to both; About section
   top padding grows by the same 14.59px so the chip-to-
   content gap below it does not shrink. Measure settled,
   after reveal, not mid-rise. pd-eyebrow-top-equal-1228 */
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .pd-stories::before {
  top: calc(var(--pd-section) + 14.59px) !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page .pd-stories {
  padding-top: calc(var(--pd-section) * 2 + 14.59px) !important;
}
html body .v2-theme.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page.pd-page footer#contact .cf-wrap {
  padding-top: calc(var(--pd-section) + 34.61px) !important;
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
              (fix #16, Iryna 2026-12-09 18:50). */}
          <Faq faqs={PD_FAQS} hideFootLink eyebrow="About Me" heading={<>Why work with me?</>} />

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

# Product Designer — Design System (locked v1, 2026-12-28)

Iryna locked this page as the design system for the site: "visually I like
our homepage a lot now" — so the lock changes **no pixels**. Every token
below is the exact value already live on 2026-12-28. Locking means future
product-designer work happens **inside** this system: tokens, not random
values.

- Tokens live in code: the `PRODUCT DESIGNER DESIGN SYSTEM — LOCKED v1`
  block at the top of the `<style>` in `src/app/product-designer/page.tsx`
  (marker `pd-design-system-lock-1228`). This file is the spec; the code
  block is the source of truth for values.
- Scope: `/product-designer` only. The page is built from shared homepage
  components (`HeroV2`, `HowIWork`, `Faq`, `Testimonial`, `ClosingFooter`,
  `Header`, …) plus this scoped `.pd-page` override layer. **Never edit a
  shared component for a product-designer-only change** — it moves the
  homepage. Pd divergence goes in the scoped layer, using tokens.
- A value that is not a token either becomes a named token first (with
  Iryna's word) or it does not ship. Optical one-offs (baseline shifts,
  counter-scales, reveal compensation) stay literal **with a comment
  naming the measured reason** — see Exceptions.

## Colour

| Token | Value | Role |
|---|---|---|
| `--pd-bg` | `#ffffff` | light sections, literal white, no gradient/overlay |
| `--pd-ink` | `#121316` | text ink, black sections, overscroll at contact |
| `--pd-ink-95/90/80/65/38/28/16/14` | ink at alpha | label text 95, hairlines 16, borders |
| `--pd-header` | `#EDEEF0` | flat header + top safe-area strip, both states |
| `--pd-silver` | `#6E747D` | hero headline (4.71:1 on white) |
| `--pd-pink` | `#CD7F8A` | How/Why headings, step icons+digits, CTA2 underline, signature slashes (3.00:1 — large text / graphics only) |
| `--pd-accent` | `#c98a94` | testimonial quote pink (2.78:1 — large quote only) |
| `--pd-accent-mid` | `#F3D9DC` | primary-button hover/press gradient start |
| `--pd-accent-soft/pale/line/wash/wash-soft` | `#F9DFDD` `#F5E0DE` `#E8C4C9` `#FAEEEF` `#FDF1EF` | pink washes, FAQ ground |
| `--pd-muted` | `#6F675C` | small grey text (5.57:1) |
| `--pd-faint` | `#8E8C8B` | large/decorative only (3.35:1) |
| `--pd-on-dark` | `#C9C7C2` | text on black |
| `--pd-line` | `#E4E4E1` | hairlines on light |
| `--pd-success` / `--pd-error` | `#2E7D32` / `#C62828` | contact form status only |

Two pinks (`--pd-pink` vs `--pd-accent`) and several greys are **roles,
not drift** — do not merge them without Iryna's word (see Known off).

## Type

Two families only. Serif = headlines + **every button**. Sans = body,
nav, FAQ questions.

- `--pd-font-serif`: Newsreader stack. `--pd-font-sans`: Plus Jakarta Sans stack.
- Hero headline: `--pd-h1-desktop` 81.774px / `--pd-leading-h1` 0.888 at
  ≥1201px, `--pd-h1-fluid` 6.217vw in the band, ~40px mobile. Silver.
  Only the word "designer", no rotation.
- Section headings (How/Why): `--pd-text-h2` clamp(46px, 3.9vw, 56px),
  rendered 46.4px at 1440 / 28.8px mobile (`--pd-text-h2-mobile`),
  weight 500, `--pd-pink`, tracking −0.02em (component value).
- Body: `--pd-text-body` 17px desktop / `--pd-text-body-mobile` 16px
  mobile, `--pd-leading-loose` 1.6. Hero body tracking is
  `--pd-tracking-hero-body` −0.006em (the "tiny tiny bit more spacious"
  of 2026-12-28) — hero only, not a global body tracking.
- Weights: `--pd-weight-light/regular/medium/semibold` = 300/400/500/600.
  Nothing bolder than 600 anywhere on the page.
- Tracking tokens: `--pd-tracking-tight` −0.015em (contact headline),
  `-tight-2` −0.012em, `-body` −0.01em, `--pd-eyebrow-tracking` 0.14em,
  hint 0.32em desktop / 0.26em mobile.

## Buttons — one CTA system

Primary, secondary, contact, case links, story chips and copy-email are
one system: Newsreader, baseline-aligned, optical centre measured on
glyphs (DESIGN_QA 4a), never box centres.

- Size `--pd-cta-size` 19px for primary + secondary + contact. Primary
  weight 500, secondary 300, same tracking `--pd-tracking-btn` 0.02em.
  Desktop pair aligned by baseline (secondary counter-scaled 1/0.88
  inside the scaled hero — optical exception, commented in code).
- Primary at rest: pure white `--pd-bg`, hairline border `--pd-ink-16`,
  pill `--pd-radius-pill`. Hover / press / focus-visible only:
  `linear-gradient(90deg, var(--pd-accent-mid) 0%, var(--pd-bg) 100%)`
  — pink left, white right. No gradient at rest, ever.
- Padding-x `--pd-cta-pad-x` 28.84px desktop / `--pd-cta-pad-x-mobile`
  31.08px mobile; label-to-arrow gap `--pd-cta-gap` 7px; label optical
  drop `--pd-cta-optical` 2px. Rendered height 48.2px desktop / 52px mobile.
- Secondary "See my work": no icon, pink underline under the label only —
  `--pd-cta-underline` 1.5px, `--pd-cta-underline-offset` 7px,
  `--pd-pink`. Hover: text turns pink, underline unchanged.
- `--pd-text-btn` 16px is the legacy base the icon-size math derives
  from. It is **not** the rendered CTA size. Do not "fix" one into the
  other; both are locked as named.
- Case read links 14.5px/400, story chips `--pd-text-chip` 14.175px/300,
  copy-email 19px/300 — same family, their own locked sizes.

## Eyebrow chip — one chip everywhere

CASE STUDIES / PROCESS / ABOUT ME / IN CLIENT'S WORDS / CONTACT ME are
the same chip: `--pd-text-xs` 11px, weight 600, tracking 0.14em,
padding `--pd-eyebrow-pad-y` 4px / `--pd-eyebrow-pad-x` 10px, white pill,
hairline border, rendered height ~23.2px. Gap under chip
`--pd-eyebrow-gap` 24px (cases row ×2 by design).

Section top → chip is `--pd-section + 3px` optical and **equal** on
About (black), Testimonial and Contact: 59px mobile / 99px desktop,
measured settled after reveal — never mid-rise (the reveal `translateY`
once hid a 20px error; measure settled, always).

## Spacing and layout

- `--pd-section` clamp(56px, 7vw, 96px), 56px mobile: the section rhythm.
  Halves and doubles derive from it (`calc(var(--pd-section) / 2)`),
  never a fresh literal.
- `--pd-gutter` clamp(20px, 6.1vw, 107px) / `--pd-gutter-pct` 6.1%:
  hero text and buttons align to the header's left edge.
- `--pd-case-gap` 64px between case cards.
- Scale steps `--pd-space-2 … --pd-space-128` (2,4,5,7,8,10,12,14,16,20,
  24,28,32,36,40,44,48,52,56,64,72,88,96,128) are the padding/margin/gap
  values already live. New spacing picks a step; a new step needs a reason.
- Story chips: height `--pd-chip-height` 36px, padding
  `--pd-chip-pad-top` 12px / `--pd-chip-pad-bottom` 8px (glyphs optically
  centred; the asymmetry is the point — do not equalise).
- Breakpoints (literal by necessity, CSS media queries cannot read
  `var()`): 600 / 760 / 820 / 900 / 1024 / 1200 / 1700. Mobile is ≤900,
  desktop ≥901, wide hero ≥1201. Do not invent a new breakpoint without
  naming why the existing ones fail.

## Motion

- Reveal: `--pd-motion-reveal` 0.85s, `--pd-ease`
  cubic-bezier(0.16, 1, 0.3, 1), 20px rise + fade, once, transform/opacity
  only, backgrounds never fade. `prefers-reduced-motion` disables all.
- Hover/state: `--pd-motion` 0.35s. Slow: `--pd-motion-slow` 0.7s.
  Story-chip swap: `--pd-motion-chip` 1.8s ease-in-out, starts only when
  chips first enter the viewport.
- Interactive elements (FAQ, chips, form fields) are exempt from the
  arrive-hidden state — a re-render must never blank them on tap.

## Header, hero, black sections

- Header flat `--pd-header`, no gradient/shadow/divider/blur in either
  state; nav Plus Jakarta Sans 12.5px/500, tracking 0.12em.
- Light sections literal `#ffffff`. Hero video background samples 255,
  filter none. One white is proven on Iryna's iPhone, not in an emulator.
- Black sections `--pd-ink`; contact stays black to the page end,
  overscroll ink via theme-color flip at contact. No white strip below.
- Scroll hint "keep scrolling while I keep building", no ellipsis,
  centred, above the Safari bar on mobile.

## Rules for future product-designer work

1. Read this file + the token block before touching the page.
2. Use tokens. A new literal needs a stated reason in a comment, or it
   becomes a token first — with Iryna's word if it changes a value.
3. Change only the named defect; snapshot approved neighbours first and
   diff them after (gradient, underline, chip spacing, illustration).
4. Measure what the eye sees: glyph size/centre, baselines, settled
   spacing after reveal, computed styles — at 390 and 1440, live.
5. Pull fresh `main` and diff before every upload; Iryna commits in
   parallel. Never upload a stale copy.
6. "Live" is proven from production bytes (unique marker) + rendered
   check, never from a commit or a deploy status.
7. DESIGN_QA twice: pre-flight before, Gate before showing her.

## Exceptions (literal on purpose)

- Breakpoints in media queries (CSS cannot use `var()` there).
- `html, body` white and the duplicate `--pd-bg: #ffffff !important`:
  Safari samples the canvas for its bars; literal white is the fix.
- Mask `#000`: alpha channel, not a colour.
- Data-URI SVG icon strokes (`%23CD7F8A`): cannot read `var()`. If
  `--pd-pink` ever changes, update the four icon URIs by hand.
- JS theme-color strings (`#ffffff` / `#121316`): must stay in sync with
  `--pd-bg` / `--pd-ink` by hand.
- Optical one-offs with measured comments: secondary counter-scale
  1/0.88, reveal compensation 20px, eyebrow-top 14.59px/34.61px
  derivations, hint safe-area margins, digit/icon centre shifts.
- Shared components carry their own literals (HeroV2 alone is ~282KB
  with its own `!important` layer). The pd layer overrides by
  specificity; that is why this layer keeps `!important`. Cleaning the
  shared layer is a homepage project, not a pd fix.

## Known off — flagged 2026-12-28, not silently changed

Locking preserved pixels, so these are decisions for Iryna, not fixes
smuggled into the lock:

1. **Contact primary tracking ≠ hero primary.** Hero label tracking
   0.38px (0.02em); contact button 0.15px, line-height 31.35px vs 19px.
   Same size/weight/family, different tracking. Aligning moves the
   contact label by ~1px — her call.
2. **Two pinks.** Headings/icons/underline `#CD7F8A` (3.00:1) vs quote
   `#c98a94` (2.78:1). Both large-text only; neither passes for small text.
3. **Small faint text.** Case read links and scroll hint use
   `--pd-faint` (3.35:1) at 14.5px/11.5px — below AA for small text.
   `--pd-muted` (5.57:1) is the small-text grey if she wants the fix.
4. **Grey family is wide:** silver `#6E747D`, muted `#6F675C`, faint
   `#8E8C8B`, plus `#8A8883`, `#717478`, `#4a4d52` in single roles, and
   body text `#4A4A4F` from the shared layer. Each is tokenised/named;
   narrowing the family is a visual decision.
5. **Warm ink in components:** How/FAQ text `#12110F` vs page ink
   `#121316` — invisible side by side, but two inks on one page.
6. **Dead override layers.** The style block accreted ~3,600 lines of
   dated overrides; earlier rules (vertical button gradient, pink
   headline, white header) are overridden, not removed. Removing them
   is a refactor with a computed-style diff as proof — worth doing as
   its own task, not inside a visual fix.
7. **iPhone verdicts still open:** one-white, white below contact,
   Contact/About equality and chip centring on her device. Emulator
   equality is not device proof.

# Site Design System (v2.0, 2026-12-28)

White first. Pink earns it. Serif acts, sans reads.
Measure glyphs, never boxes. One chip everywhere. No dead ends.

Iryna locked `/product-designer` as the design system for the site
(v1–v1.2, 2026-12-28), then asked for the professional fix to its one
honest gap: shared homepage components carried their own literals, so
the pd layer had to out-shout them. v2.0 lifts the system site-wide.

## Where things live

- **Values:** `src/app/design-tokens.css` — the single source. Imported
  first in `layout.tsx`, before `index.css`. Every page and shared
  component reads `--ds-*` tokens from here.
- **Page layer:** `/product-designer` keeps its `--pd-*` tokens for
  page-specific sizes, spacing and optical values, but every `--pd-*`
  colour now aliases a `--ds-*` token. A page layer never redefines a
  colour.
- **This file** is the spec for code agents. The visual one-pager is
  maintained alongside it; if they disagree, the token file wins.

## Colour — two grounds, two accents, named

- **Cool family** (`--ds-silver`, `--ds-muted`, `--ds-faint`,
  `--ds-line`, `--ds-on-dark`, `--ds-header`) carries
  `/product-designer`. Small text is `--ds-muted` or darker (5.66:1,
  AA); `--ds-faint` is large/decorative only (3.35:1), never small text.
- **Warm family** (`--ds-warm-surface*`, `--ds-warm-muted`,
  `--ds-warm-faint`, `--ds-warm-body`, `--ds-warm-on-dark`) carries the
  homepage's beige sections. It is an intentional second ground, not
  drift — do not "cool" the homepage without Iryna's word.
- **Peach** (`--ds-peach #f2908f`) is the homepage accent.
  **Pink** (`--ds-pink #cd7f8a`, 3.00:1, large text/graphics only) is
  the product-designer accent. One accent per page.
- Ink is `--ds-ink #121316`. `--ds-ink-warm #12110f` survives in shared
  components as the homepage's warm ink; merging the two inks is a
  visual decision for Iryna, not a silent refactor.
- Status colours are harmonised (`--ds-success`, `--ds-error` on dark;
  soft variants on light). Never stock Material.
- Homepage CTA gradient stops are named tokens (`--ds-cta-*`), not five
  accidents. Illustration/artwork colours are named `--ds-art-*` /
  `--ds-scan` and exempt from UI contrast rules.

## Type

Two families. Serif (Newsreader) carries headlines and **every
button**; sans (Plus Jakarta Sans) carries body, nav, FAQ questions.
Weights 300–600, nothing bolder. `--ds-font-serif` / `--ds-font-sans`
are the stacks for new work; legacy component stacks that name the
same families stay until their component is next touched, because
swapping stacks can move fallback metrics.

## Spacing, radius, motion

- Spacing core is 4pt: `--ds-space-4/8/16/24/32/48/64/96`. Optical
  exceptions (59/99 section rhythm, 81.774px headline, story chips
  14.175px mobile / 15.5925px desktop,
  6.1% gutter) live in the page layer with the measured reason.
- Radius is pill or square (`--ds-radius-pill`, `--ds-radius-square`).
- Motion is named by job: `--ds-motion-ui` 0.35s,
  `--ds-motion-reveal` 0.85s editorial, `--ds-motion-ambient` 1.8s.
  Reveal once, expo-out, `prefers-reduced-motion` respected.
- Loader: one quiet pink dot in the button. No spinner.
- Cursor trail: brand-pink dust (`--ds-pink #cd7f8a`, 1.6–1.9px,
  alpha ≤0.85, ~0.4–0.9s life) — readable on white, never glitter;
  peach was invisible on the white ground (marker
  `pd-cursor-trail-1228`). Reduced-motion / touch: off.

## Buttons — one CTA system

Primary carries the pink→white gradient at rest
(`--ds-pink-mid` → `--ds-surface`, left to right; Iryna
2026-12-28, marker `pd-primary-static-gradient-1228` — static
look = former hover look, hero/face/contact primaries) with a
1px grey hairline border (`--pd-ink-16`; pink border tried and
undone 2026-12-28 — grey was better, marker
`pd-primary-border-grey-1228`, pink underline stays on the
secondary). Hover / press / focus-visible keep the same
gradient; focus-visible adds the pink ring. Secondary is text
with a pink underline. Primary, secondary and contact share size,
ink, tracking (`--pd-tracking-btn`
0.015em since 2026-12-28) and line-height, baseline-aligned,
optical centre measured on glyphs. Primary/contact weight 500;
secondary one touch lighter at 400 (Iryna 2026-12-28, marker
`pd-secondary-400-1228`) so it does not compete with the
gradient primary.

## Page ending — no footer

Pages end on the contact form (Iryna, 2026-12-28): Send button,
copy-email line, then one quiet row — LinkedIn icon + back-to-top
arrow, 44px targets, centred on the form's axis. No footer bar, no
hairline, no copyright line, no footer menu competing with the final
CTA. The shared `ClosingFooter` component carries this ending for
homepage, product-designer, about and lab. Tools and websites end on
their black CTA section — no ticker footer either (removed
2026-12-28, marker `no-ticker-footer-1228`).

## Rules for future work

1. A value that is not a token becomes a named token in
   `design-tokens.css` first (with Iryna's word) or it does not ship.
2. Shared components are edited on tokens; a page-only divergence goes
   in that page's scoped layer, aliasing `--ds-*` values.
3. Change only the named defect; snapshot approved neighbours and
   prove them unchanged with a computed-style diff on both pages
   (390 + 1440) before calling anything live.
4. Breakpoints stay literal (media queries cannot read `var()`).
   Safari canvas white stays literal. Data-URI icon strokes cannot
   read `var()`. Mask alpha may use `--ds-black`.
5. `!important` is load-bearing in the legacy cascade (measured
   2026-12-28: stripping it moves both pages' heights). Do not strip
   it wholesale; the exit is cascade layers, as its own proven step.

## Known legacy, honestly

- ~17 one-off hex literals remain in global legacy CSS (`index.css`,
  `Hero.css`) where a token would be fake precision; they are named
  here so nobody mistakes them for system values. Tokenise or prune
  them when their rule is next touched.
- Routes outside homepage + product-designer (about, cases, lab,
  tools, websites, admin) read the same token file but their
  components are not yet migrated; migrate on next touch, with the
  same diff proof.
- iPhone verdicts (one-white, white below contact, Contact/About
  equality, chip centring) remain Iryna's device check.

## Changelog

- 2026-12-28 — secondary CTA weight 500 → 400 (Iryna), marker
  `pd-secondary-400-1228`.

- 2026-12-28 — sea arch desktop only on `/product-designer`
  (Iryna): mobile arch removed, clean mobile hero, marker
  `pd-sea-arch-mobile-off-1228`.

- 2026-12-28 — sea arch window on `/product-designer` (Iryna):
  arched sea view behind the hero desk, curtain + waves only
  move, marker `pd-sea-arch-1228`.

- 2026-12-28 — cursor trail visibility (Iryna): peach dust →
  brand-pink dust, slightly larger/longer-lived, still premium;
  marker `pd-cursor-trail-1228`.

- 2026-12-28 — no-footer ending (Iryna): bottom bar removed from the
  shared closing component; LinkedIn + back-to-top row under the
  copy-email line; marker `no-footer-1228`.

- v2.0 (2026-12-28): site-wide token layer; 664 colour literals in
  shared components + both pages migrated to `--ds-*` at exact values;
  `--pd-*` colours alias `--ds-*`; zero-pixel-change proof by
  all-element computed diff on homepage and product-designer.
- v1.2 (2026-12-28): five visual decisions + dead-layer prune on
  `/product-designer`. v1.1: visual-first one-pager, states, loader.
  v1: locked live values, 124 tokens.

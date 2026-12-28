# Product Designer — Design System (locked v1.2; site-wide v2.0, 2026-12-28)

Iryna locked this page as the design system for the site: "visually I like
our homepage a lot now". v1 locked the live values with no pixel change;
v1.2 (her word, same day) applied the five flagged visual decisions and
pruned the dead override layers, proven by an all-element computed-style
diff: only the five decisions moved. Future product-designer work happens
**inside** this system: tokens, not random values.

- Tokens live in code: the `PRODUCT DESIGNER DESIGN SYSTEM — LOCKED v1.2`
  block at the top of the `<style>` in `src/app/product-designer/page.tsx`
  (marker `pd-design-system-v12-1228`). This file is the spec; the code
  block is the source of truth for values.
- Scope: this page's layer. Since v2.0 the values live site-wide in
  `src/app/design-tokens.css` (spec: `src/app/DESIGN_SYSTEM.md`); every
  `--pd-*` colour below aliases a `--ds-*` token, and shared homepage
  components read the same tokens. **Never edit a shared component for a
  product-designer-only change** — it moves the homepage. Pd divergence
  goes in the scoped layer, using tokens.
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
| `--pd-cta-ink` | `#4A4D52` (= `--pd-grey-4a` / `--ds-grey-4a`) | hero CTA text only, grey-black in the silver family closer to black (8.49:1 on white, 6.37:1 on gradient pink start — AA; marker `pd-hero-cta-ink-1228`, 2026-12-28). Contact primary keeps `--pd-ink` |
| `--pd-pink` | `#CD7F8A` | How/Why headings, step icons+digits, CTA2 underline, signature slashes (3.00:1 — large text / graphics only) |
| `--pd-accent` | `#CD7F8A` | same one pink as `--pd-pink` (quote, large only) |
| `--pd-accent-mid` | `#F3D9DC` | primary-button gradient start (rest + hover/press) |
| `--pd-accent-soft/pale/line/wash-soft` | `#F9DFDD` `#F5E0DE` `#E8C4C9` `#FDF1EF` | pink washes, FAQ ground |
| `--pd-muted` | `#5F6872` | small grey text, cool (5.66:1 — AA) |
| `--pd-faint` | `#878D94` | large/decorative only, cool (3.35:1) — never small text |
| `--pd-on-dark` | `#C7CCD2` | text on black (cool family) |
| `--pd-on-dark-strong` | `#EEF0F2` | strongest text on black (was warm `#F4F1EC`) |
| `--pd-line` | `#E3E5E7` | hairlines on light (cool family) |
| `--pd-success` / `--pd-error` | `#8FC1A9` / `#E79AA5` | contact form status on black only (9.17:1 / 8.46:1 on ink; harmonised sage/rose, not stock Material) |

**One pink** since v1.2: `--pd-pink` and `--pd-accent` are both
`#CD7F8A`; the washes are its tints. Greys are one cool family
(silver / muted / faint / line / on-dark). Small text is always
`--pd-muted` or darker — faint never carries small text.

## Type

Two families only. Serif = headlines + **every button**. Sans = body,
nav, FAQ questions.

- `--pd-font-serif`: `var(--font-newsreader), Georgia, serif` — one
  Newsreader source only (preloaded next/font). The literal family
  also loads via the Google stylesheet and swapped a second time,
  shaking hero headline/buttons on load (marker
  `pd-hero-font-single-source-1228`, 2026-12-28); hero headline
  and CTAs are pinned to the token. `--pd-font-sans`: Plus Jakarta
  Sans stack.
- Hero headline: `--pd-h1-desktop` 81.774px / `--pd-leading-h1` 0.888 at
  ≥1201px, `--pd-h1-fluid` 6.217vw in the band, ~40px mobile. Silver.
  Only the word "designer", no rotation.
- Section headings (How/Why): one shared token
  `--pd-text-section-h` clamp(28.8px, 3.36vw, 46.4px) — 46.4px at
  1440, 28.8px mobile — Newsreader, weight 500, `--pd-pink`,
  tracking −0.02em, leading 1, applied to both headings and every
  child span (2026-12-28, marker `pd-how-why-heading-1228`; before,
  the `.hw-g` span in "How I work" rendered in Plus Jakarta Sans
  and pushed its baseline down, so equal declared sizes looked
  different).
- Body: `--pd-text-body` 17px desktop / `--pd-text-body-mobile` 16px
  mobile, `--pd-leading-loose` 1.6. Mobile Process body and mobile FAQ
  question + answer all read at `--pd-text-body` 17px with
  `--pd-leading-looser` 1.65 (28.05px) — one reading size down the
  scroll (2026-12-28, marker `pd-faq-mobile-size-1228`; FAQ answer was
  16px/25.6). Desktop FAQ stays question 18.5px / answer 18px.
  Hero body tracking is
  `--pd-tracking-hero-body` −0.003em (Iryna 2026-12-28: a tiny bit
  more spacious again, from −0.006em, marker
  `pd-hero-body-tracking2-1228`) — hero only, not a global body
  tracking.
- Weights: `--pd-weight-light/regular/medium/semibold` = 300/400/500/600.
  Nothing bolder than 600 anywhere on the page.
- Tracking tokens: `--pd-tracking-tight` −0.015em (contact headline),
  `-tight-2` −0.012em, `-body` −0.01em, `--pd-eyebrow-tracking` 0.14em,
  hint 0.32em desktop / 0.26em mobile.

## Buttons — one CTA system

Primary, secondary, contact, case links, story chips and copy-email are
one system: Newsreader, baseline-aligned, optical centre measured on
glyphs (DESIGN_QA 4a), never box centres.

- Size `--pd-cta-size` 19px for primary + secondary + contact.
  Primary/contact weight `--pd-weight-medium` 500; secondary one
  touch lighter, `--pd-weight-regular` 400 (Iryna 2026-12-28,
  marker `pd-secondary-400-1228` — at 500 it competed with the
  gradient primary; it was 300 until `pd-cta-pair-weight-1228`
  unified it, which read as a different size). Same ink, same tracking
  `--pd-tracking-btn` 0.015em (tightened a touch from
  0.02em on 2026-12-28, marker `pd-btn-tracking-1228`)
  and line-height 1 — hero, secondary and contact identical (v1.2;
  contact was 0.15px tracking / 31.35px line-height).
  Desktop pair aligned by baseline (secondary counter-scaled 1/0.88
  inside the scaled hero — optical exception, commented in code).
  Pill left edge = headline left edge at every desktop width
  (row flex-start, legacy translate bands neutralised, primary
  counter-scale origin left; marker `pd-hero-cta-align-1228`,
  verified within 0.51px at 901–2560px). Rendered label size is
  the same 19px for both at every width — a translate override
  must never replace the counter-scale transform again.
- Primary at rest: the pink→white gradient
  `linear-gradient(90deg, var(--pd-accent-mid) 0%, var(--pd-bg) 100%)`
  — pink left, white right (Iryna 2026-12-28, marker
  `pd-primary-static-gradient-1228`: static look = the former
  hover look; hero, face and contact primaries share the rule).
  1px grey hairline border `--pd-ink-16` (pink border tried and
  undone same day, marker `pd-primary-border-grey-1228` — grey
  was better; pink underline stays on the secondary). The border
  keeps `--pd-ink-16` through hover / press / focus-visible.
  Pill `--pd-radius-pill`. Hover / press / focus-visible keep the
  same gradient; focus-visible adds the pink ring.
- Padding-x `--pd-cta-pad-x` 28.84px desktop / `--pd-cta-pad-x-mobile`
  31.08px mobile; label-to-arrow gap `--pd-cta-gap` 7px; label optical
  drop `--pd-cta-optical` 2px. Rendered height 48.2px desktop / 52px mobile.
- Secondary "See my work": weight 400, no icon, pink underline under the label only —
  `--pd-cta-underline` 1.5px, `--pd-cta-underline-offset` 7px,
  `--pd-pink`. Hover: text turns pink, underline unchanged.
- `--pd-text-btn` 16px is the legacy base the icon-size math derives
  from. It is **not** the rendered CTA size. Do not "fix" one into the
  other; both are locked as named.
- Case read links 14.5px/400 in `--pd-muted` (AA since v1.2; icons same
  colour), scroll hint `--pd-muted`, story chips `--pd-text-chip`
  14.175px/300 mobile, `--pd-text-chip-desktop`
  calc(14.175px x 1.1) = 15.5925px/300 desktop (>=901px,
  +10% Iryna 2026-12-28, marker `pd-chip-desktop-text-1228`),
  copy-email 19px/300 — same family, their own locked sizes.

## Eyebrow chip — one chip everywhere

CASE STUDIES / PROCESS / QUESTIONS / ABOUT ME / IN CLIENT'S WORDS /
CONTACT ME are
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
- Desktop section gaps Cases→How and How→Why: eye-visible
  ~161.8px / ~167px at 1440px — the doubled rhythm
  (215.8px / 223px, marker `pd-desktop-spacing-1228`) cut 25%
  later the same day via -54px / -56px pulls, Iryna 2026-12-28
  (marker `pd-spacing-minus25-1228`). Mobile unchanged.
  Space under the Why heading is half the FAQ head clamp on
  desktop, `clamp(15px, 2vw, 26px)`; mobile unchanged.
- `--pd-measure-testimonial-body` 930px: testimonial body line
  width, desktop only (890px widened 10% to 979px, then cut 5% to 930px, Iryna 2026-12-28, marker `pd-testimonial-measure-5-1228`). Mobile keeps the full column.
- Black stories section, desktop: the caption ("Tap any chip…")
  top aligns with the ABOUT ME chip top — both at
  `--pd-section + 3px` from the section top (99px at 1440). The
  video column lifts by `calc(var(--pd-section) + 11.59px)` to get
  there (marker `pd-caption-chip-align-1228`); the story-chips
  column does not move. Mobile stacks caption over video under the
  centred chip and is not aligned this way.
- Scale steps `--pd-space-2 … --pd-space-128` (2,4,5,7,8,10,12,14,16,20,
  24,28,32,36,40,44,48,52,56,64,72,88,96,128) are the padding/margin/gap
  values already live. New spacing picks a step; a new step needs a reason.
- Story chips: text `--pd-text-chip` 14.175px mobile /
  `--pd-text-chip-desktop` 15.5925px desktop; height
  `--pd-chip-height` 36px at the mobile size, padding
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
  state; nav Plus Jakarta Sans 12.5px/500, tracking 0.12em. Desktop
  nav hover/focus-visible: ink at `--pd-weight-semibold` 600, never
  white — the shared v2 white hover belongs to the dark homepage
  header and is unreadable on `--pd-header` (marker
  `pd-header-hover-1228`).
- Light sections literal `#ffffff`. Hero video background samples 255,
  filter none. One white is proven on Iryna's iPhone, not in an emulator.
- Black sections `--pd-ink`; contact stays black to the page end,
  overscroll ink via theme-color flip at contact. No white strip below.
- Scroll hint "keep scrolling while I keep building", no ellipsis,
  centred, above the Safari bar on mobile.
- Sea arch window (Iryna 2026-12-28, markers `pd-sea-arch-1228`,
  `pd-sea-arch-video-1228`): quiet arched sea view behind the desk
  scene, opacity `--pd-sea-arch-opacity` 0.78 (raised from 0.46 — too faded, Iryna 2026-12-28), desktop only
  (mobile arch removed 2026-12-28, marker
  `pd-sea-arch-mobile-off-1228` — it floated beside the copy;
  clean mobile hero), ivory outline `--pd-sea-arch-line`, bottom
  dissolved into the page. Generated video, regenerated from
  scratch in the same pale style (no faked CSS image motion):
  only the sheer curtain blows naturally, out past the arch's
  left edge into the room toward her head; sea, sky and flowers
  are pixel-still in the footage (moving water can make users
  sick). The video box extends 12% left of the arch box so the
  curtain crosses the arch edge. Plays only when visible, never
  under reduced motion (poster rests). Asset
  `public/assets/pd-sea-arch-curtain-natural-2s-slow-1228.mp4`
  (672x972, only the last 2s of the generated motion slowed 2x
  — it read twice too fast — ping-pong looped to 8s so it
  settles and blows again without a jump, Iryna 2026-12-28) + poster JPG; the earlier layered SVG assets remain in
  `public/assets/` unused.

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

## Known off — after v1.2 (2026-12-28)

Resolved by Iryna's word in v1.2: contact tracking/line-height = hero;
one pink; small faint text → muted (AA); warm greys cooled into the
silver family; success/error harmonised for the black ground; dead
override layers pruned (style block 3,596 → ~2,134 lines, 1,261 → 995
`!important`; cascade losers, selectors matching nothing on this page,
and dated history comments removed — history lives in git).

Still open, honestly:

1. **Shared components carry their own literals** and `!important`
   layers (HeroV2 alone ~282KB). The pd layer overrides by specificity;
   that is why this layer keeps `!important` and repeated-class
   selectors. Cleaning the shared layer is a homepage project with its
   own computed-diff proof, not a pd fix. Until then the honest claim
   is **129 locked tokens**, not "no random values" site-wide.
2. **Warm ink in components:** How/FAQ text `#12110F` vs page ink
   `#121316` — invisible side by side, lives in shared components.
3. **Grey family still has single-role steps** (`--pd-grey-88`,
   `--pd-grey-4a`, shared body `#4A4A4F`), now all cool; narrowing
   further is a visual decision.
4. **iPhone verdicts still open:** one-white, white below contact,
   Contact/About equality and chip centring on her device. Emulator
   equality is not device proof.

## v1.1 — audit fixes (2026-12-28, no live pixels changed)

Audit vs Carbon / Primer / Atlassian / Polaris / Apple HIG:
`AUDIT-vs-top-2026-12-28.md`. This is a **visual system v1.1**, not a
full enterprise DS: no grid/columns, icon library or voice system yet.
Claim softened: **129 locked tokens** (v1.2 + desktop chip token), not "no random values"
site-wide, until the shared-component layer is cleaned.

### Principles (page leads with these, process stays here)
White first · Pink earns it · Serif acts, sans reads · Measure glyphs,
never boxes · One chip everywhere · No dead ends.

### Semantic aliases — name by job, not appearance
New code uses the role name; appearance names stay as the locked values
behind them until a rename refactor with computed-diff proof.

| Role | Locked token | Use |
|---|---|---|
| `surface` | `--pd-bg` | light ground |
| `text-primary` | `--pd-ink` | body ink, black sections |
| `text-headline` | `--pd-silver` | hero headline only |
| `text-heading-accent` | `--pd-pink` | How/Why, icons, underline — large/graphics only |
| `text-quote` | `--pd-accent` = `--pd-pink` | testimonial quote — large only |
| `text-small` | `--pd-muted` | small grey text (AA 5.66:1) |
| `text-decorative` | `--pd-faint` | large/decorative only — never small text |
| `action` | `--pd-accent-mid` | primary gradient start, rest + hover |
| `legacy-math-base` | `--pd-text-btn` 16px | **trap token**: icon math base, NOT button size (19px) |

### Spacing — 4pt core, optical quarantine
Core scale for all new work: **4 · 8 · 16 · 24 · 32 · 48 · 64 · 96**
(section 56 mobile / 96 desktop, case gap 64, chip gap 24).
Everything else live (2,5,7,10,12,14,20,28,36,40,44,52,72,88,128) is
**optical exception**: usable only where already locked, never picked
fresh. False-precision values (H1 81.774, chip 14.175, CTA pad-x
28.84/31.08, gutter 6.1%, top→chip 59/99, eyebrow derivations
14.59/34.61) live in this quarantine with their measured reasons —
they are derivations, not scale steps. 10 defined-but-unused tokens:
prune in the refactor, do not build on them.

### States — every state designed
- **Rest** pink→white gradient primary, grey `--pd-ink-16`
  hairline border. **Hover/press** same gradient.
  **Focus-visible** same gradient + 2px pink ring, 3px offset.
- **Loading** label swaps to "Sending" + one pink dot pulsing 0.85s;
  button stays pill, width may shrink, never a spinner library.
- **Disabled** wash ground, headline-grey label, no gradient, no pointer.
- **Error/success** text under the field, never colour alone.
  Harmonised for the black contact ground in v1.2: sage `#8FC1A9`,
  rose `#E79AA5`. Never use them on white (they are on-dark roles).
- Forms: sans label 11px/600/0.14em, input 17px, bottom hairline only,
  focus turns the line pink. Icons: glyph = text size, same colour as
  text (DESIGN_QA 4a); arrow ↗ is the only CTA icon.
- Motion named by job: UI 0.35s · editorial reveal 0.85s once ·
  ambient chip swap 1.8s. Reduced motion disables all.

### Do / Don't
Do: gradient primary, grey hairline · serif baseline pair · pink
large · one chip · settled-state measurement. Don't: pink border · sans
button · pink/faint small text · new literal without a token · claim
"fixed" from an emulator.

### Still open
Shared-component literal/`!important` cleanup (homepage project) ·
warm component ink `#12110F` · iPhone verdicts (one-white, white
below contact, Contact/About, chip centring).

### Changelog
- v1 2026-12-28 — lock, 124 tokens, no pixels changed.
- v1.1 2026-12-28 — audit fixes: principles, semantic aliases, 4pt
  core + optical quarantine, documented states/loader/forms/do-don't,
  one-page rebuilt visual-first (no third font, true-size specimens,
  equal swatch grid, pill-or-square radius, role-first colour names).
- v1.2 2026-12-28 — Iryna approved all five visual calls + refactor:
  small text muted (AA 5.66:1), contact tracking/line-height = hero,
  cool grey family, one pink `#CD7F8A`, harmonised on-dark
  success/error; dead layers pruned 3,596 → ~2,134 style lines with
  all-element computed-diff proof (only the five decisions moved,
  doc height unchanged at 390/1440).
- 2026-12-28 — testimonial body measure 890px → 979px desktop
  (+10%, Iryna), tokenised as `--pd-measure-testimonial-body`;
  then 979px → 930px (−5%, Iryna, marker
  `pd-testimonial-measure-5-1228`).
- 2026-12-28 — no footer (Iryna): page ends on the form — button,
  copy email, LinkedIn + back-to-top row only; bottom bar and
  copyright line removed site-wide in the shared component.
- 2026-12-28 — mobile FAQ question + answer = Process body size
  (`--pd-text-body` 17px, `--pd-leading-looser`), marker
  `pd-faq-mobile-size-1228`; answer was 16px/25.6 at 390px.
- 2026-12-28 — FAQ eyebrow ABOUT ME → QUESTIONS (Iryna);
  ABOUT ME remains the black stories section chip only.
- 2026-12-28 — How/Why section headings unified on
  `--pd-text-section-h` (family/size/weight/leading/tracking,
  children included), marker `pd-how-why-heading-1228`.
- 2026-12-28 — hero CTA pair one style: secondary weight 300 → 500
  (`--pd-weight-medium`, same as primary/contact) + shared ink,
  marker `pd-cta-pair-weight-1228`; rendered size was already 19px
  both, hierarchy is pill vs pink underline only.
- 2026-12-28 — desktop caption top aligned with ABOUT ME chip top
  (both `--pd-section + 3px`); video column lifts with the caption,
  marker `pd-caption-chip-align-1228`. Mobile untouched.
- 2026-12-28 — desktop spacing (Iryna): Cases→How and How→Why
  gaps doubled (negative pulls removed, 107.8→215.8px and
  111→223px at 1440px), space under Why heading halved
  (52→26px), marker `pd-desktop-spacing-1228`. Mobile unchanged.
- 2026-12-28 — desktop floating story-chip text +10% (Iryna):
  `--pd-text-chip-desktop` = `--pd-text-chip` x 1.1 = 15.5925px
  at >=901px, marker `pd-chip-desktop-text-1228`; mobile keeps
  14.175px. Padding/optical centring unchanged.
- 2026-12-28 — desktop spacing over How and Why cut 25%
  (Iryna): eye-visible gaps 215.8→~161.8px and 223→~167px at
  1440px via -54px / -56px pulls, marker
  `pd-spacing-minus25-1228`. Mobile unchanged.
- 2026-12-28 — hero CTA left edge aligned to headline + equal
  rendered text at all desktop widths (primary label was 16.72px
  vs secondary 19px at 1201–1439px, pill off the headline line),
  marker `pd-hero-cta-align-1228`.
- 2026-12-28 — hero primary border colour = secondary underline
  colour (Iryna): both `--pd-pink` `#CD7F8A`, border was grey
  `--pd-ink-16`; 1px width, white rest and hover gradient
  unchanged, marker `pd-primary-border-pink-1228`. Undone the
  same evening — grey was better; border back to `--pd-ink-16`,
  marker `pd-primary-border-grey-1228`.
- 2026-12-28 — desktop header nav hover/focus-visible (Iryna):
  shared v2 rule turned nav text white on hover, unreadable on the
  flat light `--pd-header`; now ink + weight 500 → 600
  (`--pd-weight-semibold`), underline unchanged, homepage dark
  header keeps white hover, marker `pd-header-hover-1228`.
- 2026-12-28 — primary static gradient (Iryna): rest look =
  former hover look, pink→white gradient on hero/face/contact
  primaries, grey hairline border kept, marker
  `pd-primary-static-gradient-1228`. Hover/press/focus keep the
  same gradient; focus ring still distinguishes focus.
- 2026-12-28 — sea arch window (Iryna): arched sea view behind
  the hero desk, curtain + waves only move, marker
  `pd-sea-arch-1228`; five tokens added (130 locked).
- 2026-12-28 — secondary one touch lighter (Iryna): weight
  500 → 400 (`--pd-weight-regular`), marker
  `pd-secondary-400-1228`; size/ink/tracking/baseline/underline
  unchanged, primary/contact stay 500.
- 2026-12-28 — hero body letter-spacing a tiny bit more spacious
  (Iryna): `--pd-tracking-hero-body` −0.006em → −0.003em
  (mobile −0.096→−0.048px, desktop −0.102→−0.051px), hero only,
  marker `pd-hero-body-tracking2-1228`.
- 2026-12-28 — sea arch desktop only (Iryna): mobile arch
  removed, it floated beside the copy from nowhere; clean
  mobile hero, desktop unchanged, marker
  `pd-sea-arch-mobile-off-1228`; mobile opacity token removed
  (129 locked).

- Hero frame (Iryna 2026-12-28, marker `pd-hero-frame-live-1228`,
  approved from preview): headline Plus Jakarta Sans weight 200,
  `--pd-grey-4a`, tracking -0.04em (header links are Jakarta 500
  at 12.5px; stroke scales with size, 200 at headline size matches
  their perceived thinness). Hero button text same Jakarta,
  17px rendered (2px smaller than first preview), centred in the
  pill, primary/secondary baseline-aligned, buttons 20% closer
  to body. Headline+body+buttons one frame centred in hero
  height on desktop, equal space above/below (measured 1440x900).
  Jakarta preloaded via next/font (`--font-jakarta`, layout) and
  hero entrance animations off on this page — hero paints once,
  no 2-3 laggy loads. Contact button stays Newsreader.
- Buttons/headings (Iryna 2026-12-28, `pd-hero-buttons-headings-1228`):
  hero button text 17px = hero body size, primary weight 600,
  secondary weight 300. Section headings (How I work, Why work
  with me, contact) Jakarta 200 tracking -0.04em at current
  sizes; light-section headings grey-4a, contact on black keeps
  light colour.

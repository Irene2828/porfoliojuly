export default function AboutMe() {
  return (
    <section className="am-section" aria-label="About me" data-reveal>
      <style>{`
        .am-section {
          /* Top continues the FAQ ground above it (that section's
             gradient ends in full var(--ds-warm-surface)); from there this section
             fades vertically into white, so it ends with white against
             the dark footer (Iryna, 2026-12-05). Ramp updated at her
             word (2026-12-07, later the same evening): start sooner
             and smoother. The blend starts immediately at 0% — no
             flat beige plateau — and travels as a long ease-out:
             most movement early, a gentle tail, pure white reached
             by 38% of the height and held to the end (0% var(--ds-warm-surface),
             6% var(--ds-warm-surface-3), 12% var(--ds-warm-surface-4), 20% var(--ds-warm-surface-5), 28% var(--ds-warm-surface-6),
             38% white). This supersedes the same-day 15% profile
             (which read as an abrupt band on tall screens), the 30%
             profile before it and the earlier 55% linear mirror of
             the FAQ profile. The lower 62%, including the doubled
             bottom padding zone, is full white. Bottom padding is doubled
             against the original clamp(72px, 8vw, 110px) at her word
             (2026-12-05). Same tokens as Faq. */
          --am-bg: var(--ds-warm-surface);
          --am-ink: var(--ds-ink-warm);
          --am-muted: var(--ds-warm-muted);
          --am-gray: var(--ds-warm-caption);
          background: linear-gradient(180deg, var(--ds-warm-surface) 0%, var(--ds-warm-surface-3) 6%, var(--ds-warm-surface-4) 12%, var(--ds-warm-surface-5) 20%, var(--ds-warm-surface-6) 28%, var(--ds-surface) 38%, var(--ds-surface) 100%);
          color: var(--am-ink);
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif;
          -webkit-font-smoothing: antialiased;
          padding: clamp(20px, 3vw, 44px) 0 clamp(144px, 16vw, 220px);
        }
        /* Same content box as the FAQ wrap (the unified homepage grid). */
        .am-wrap { max-width: 1584px; margin: 0 auto; padding: 0 clamp(20px, 3.5vw, 52px); }
        @media (max-width: 1699px) {
          .am-wrap { max-width: 1267.2px; padding: 0 28.16px; }
        }
        .am-eyebrow {
          /* The eyebrow is a chip now (Iryna, 2026-12-06) — the shared
             section-chip system, replacing the plain text eyebrow in
             the same spot above the headline. */
          display: inline-flex; align-items: center;
          margin: 0 0 18px; padding: 4px 10px;
          border: 1px solid rgba(18, 17, 15, 0.20); border-radius: 999px;
          background: transparent;
          font-size: 10px; font-weight: 600; letter-spacing: 0.14em;
          text-transform: uppercase; line-height: 1.2; color: var(--ds-warm-body);
        }
        /* Large expressive headline beside smaller human copy (chart
           row 28): headline left, copy right, one focal point made of
           the headline and the chain line inside the copy column. */
        .am-grid {
          display: grid;
          grid-template-columns: 1.12fr 1fr;
          gap: clamp(40px, 5vw, 88px);
          align-items: start;
        }
        .am-h {
          margin: 0;
          /* Sans section-heading treatment (Iryna approved the
             mockup, 2026-12-07): this headline leaves the Cormorant
             display treatment and takes the pricing heading's spec
             (.pk-h) — same family stack, weight 500, line-height
             1.08 — at 0.8× its size since the hierarchy pass
             (Iryna, 2026-12-08): pricing stays the only 58px
             headline, so this clamp is pricing's clamp scaled by
             0.8 — clamp(29.94px, 3.2928vw, 46.4px).
             No letter-spacing is declared here, so the shared
             h1–h6 rule in index.css supplies −0.02em, exactly as
             the pricing heading renders. Previous state: Cormorant
             at the ClosingFooter size clamp, weight 400,
             line-height 0.935, letter-spacing 0. */
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(29.94px, 3.2928vw, 46.4px);
          line-height: 1.08; font-weight: 500;
          color: var(--am-ink);
        }
        .am-h .am-h-q { color: var(--ds-warm-faint); } /* keyword grey unified with the contact heading's grey (2026-12-08) */
        /* Win over the global serif/peach section-heading rules in
           index.css, the same way Faq and CaseStudyModal do. */
        .v2-theme section.am-section h2.am-h {
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif !important;
          color: var(--ds-ink-warm) !important;
          -webkit-text-fill-color: var(--ds-ink-warm) !important;
        }
        .v2-theme section.am-section h2.am-h * {
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif !important;
        }
        .v2-theme section.am-section h2.am-h .am-h-q {
          color: var(--ds-warm-faint) !important;
          -webkit-text-fill-color: var(--ds-warm-faint) !important;
        }
        /* Weight 500, restated at the higher specificity of
           index.css's blanket ".v2-theme section:not(#home) h2"
           rule so this file pins the value itself (in the serif
           era this block pinned 400 against the blanket 500;
           since the sans move, 2026-12-07, the headline carries
           the standard section-heading 500). */
        .v2-theme section:not(#home) h2.am-h,
        .v2-theme section:not(#home) h2.am-h .am-h-q {
          font-weight: 500 !important;
        }
        .am-copy p {
          margin: 0 0 18px;
          font-size: 16px; line-height: 1.65;
          color: var(--am-muted);
          max-width: 560px;
        }
        .am-copy p.am-lead { color: var(--am-ink); }
        .am-copy p:last-child { margin-bottom: 0; }
        /* The chain: the second half of the focal point. Set in ink at
           a semibold weight so it reads as one deliberate line, with
           the arrows quieted to the palette gray. */
        .am-copy p.am-chain {
          /* Bottom margin 24px -> 48px (Iryna, 2026-12-06): double the
             air between the chain line and the "Read my story" link. */
          margin: 28px 0 48px;
          font-size: 16.5px; font-weight: 600; letter-spacing: -0.01em;
          line-height: 1.5; color: var(--am-ink);
        }
        .am-chain .am-arr { color: var(--am-gray); font-weight: 400; }
        /* "Read my story" link (chart row 29): a quiet text link in the
           section's own tokens — ink text, hairline underline in the
           palette gray that deepens to ink on hover/focus. Right-aligned
           with the copy above (Iryna, 2026-12-05): the anchor is a block
           on the same 560px measure as the paragraphs, text set right,
           so its right edge sits flush with the text's right edge; the
           underline lives on the inner span so it hugs the words only. */
        .am-more {
          display: block;
          max-width: 560px;
          text-align: right;
          font-size: 15px; font-weight: 600; letter-spacing: -0.01em;
          line-height: 1.5; color: var(--am-ink);
          text-decoration: none;
          /* Touch target (WCAG 2.2 AA 2.5.8, chart row 38): 2px of block
             padding takes the link's hit height from 22.5px to 26.5px;
             the text and underline don't move. */
          padding-top: 2px; padding-bottom: 2px;
        }
        .am-more-t {
          border-bottom: 1px solid var(--am-gray);
          padding-bottom: 2px;
          transition: border-color 0.25s ease;
        }
        /* The global reset makes every svg display:block, which dropped
           this link's arrow onto its own line at the left of the span;
           inline-block keeps it on the text line, after the words. */
        .am-more-t svg { display: inline-block; }
        .am-more:hover .am-more-t, .am-more:focus-visible .am-more-t { border-color: var(--am-ink); }
        @media (max-width: 900px) {
          /* Mobile only (Iryna, 2026-12-06): the white gap between
             this section and the dark footer read as too much empty
             space on her phone — bottom padding halved, 144px -> 72px.
             Desktop keeps the doubled 220px. */
          .am-section { padding-bottom: 72px; }
          .am-grid { grid-template-columns: 1fr; gap: 26px; }
          .am-copy p { max-width: none; }
          .am-more { max-width: none; }
        }
      `}</style>
      <div className="am-wrap">
        <p className="am-eyebrow">About me</p>
        <div className="am-grid">
          <h2 className="am-h">
            I notice what could work. <span className="am-h-q">Then I make sure it does.</span>
          </h2>
          <div className="am-copy">
            {/* Brief version only (chart row 29): the full story now
                lives on /about, reached through the link below.
                Copy replaced verbatim (chart row 35, 2026-12-06). */}
            <p className="am-lead">
              I launched my own clothing brand at 23. It was my first business school: every decision, every cost, every customer was mine to carry. I directed people and processes from vision to product in a store. Now I use the same pattern with AI: notice what matters, decide what to build, direct the technology, and verify the result until it works for the business.
            </p>
            <p className="am-chain">
              Notice <span className="am-arr" aria-hidden="true">&rarr;</span> decide <span className="am-arr" aria-hidden="true">&rarr;</span> direct <span className="am-arr" aria-hidden="true">&rarr;</span> verify <span className="am-arr" aria-hidden="true">&rarr;</span> ship
            </p>
            <a className="am-more" href="/about?story=clothing-brand"><span className="am-more-t">Read my story <svg aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'translateY(-0.5px)' }}><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg></span></a>
          </div>
        </div>
      </div>
    </section>
  );
}

import AutomationVideo from './AutomationVideo';

/* Automation demo section (chart row 25, 2026-12-04): sits between
   Isabelle's testimonial and the pricing section. No data-reveal on
   purpose — ScrollReveal's own rule excludes sections with perpetual
   motion inside (the autoplaying video): a transitioning ancestor over
   an animating subtree forces full-section repaint for the whole
   transition. The section simply sits still, like the case carousel. */
export default function AutomationDemo() {
  return (
    <section className="av-section" aria-label="Business automation demo">
      <style>{`
        .av-section {
          --av-ink: var(--ds-ink-warm);
          --av-muted: var(--ds-body-grey);
          background: var(--ds-surface);
          color: var(--av-ink);
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif;
          -webkit-font-smoothing: antialiased;
          padding: clamp(64px, 7vw, 100px) 0;
          /* The eyebrow chip takes 40px of the top air (Iryna,
             2026-12-06), so the section's total top spacing is
             unchanged. */
          padding-top: calc(clamp(64px, 7vw, 100px) - 40px);
        }
        .av-eyebrow-row { text-align: center; }
        .av-eyebrow {
          display: inline-flex; align-items: center;
          margin: 0 0 18px; padding: 4px 10px;
          border: 1px solid rgba(18, 17, 15, 0.20); border-radius: 999px;
          background: transparent;
          font-size: 10px; font-weight: 600; letter-spacing: 0.14em;
          text-transform: uppercase; line-height: 1.2; color: var(--ds-warm-body);
        }
        .av-wrap { max-width: 1584px; margin: 0 auto; padding: 0 clamp(20px, 3.5vw, 52px); }
        @media (max-width: 1699px) {
          .av-wrap { max-width: 1267.2px; padding: 0 28.16px; }
        }
        .av-h {
          margin: 0;
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(28.8px, 3.36vw, 46.4px);
          line-height: 1.08;
          font-weight: 500;
          letter-spacing: -0.01em;
          /* Centred over the video (Iryna, 2026-12-05): the header
             block reads as one centred unit with the intro under it. */
          text-align: center;
        }
        /* var(--ds-warm-caption) -> var(--ds-warm-caption-strong) (WCAG 2.2 AA, chart row 38) -> var(--ds-warm-faint)
           (2026-12-08, Iryna): keyword grey unified with the contact
           heading's grey — the footer alpha white resolved solid for
           light grounds. */
        .av-h .av-g { color: var(--ds-warm-faint); }
        /* Win over the global peach section-heading rules in index.css */
        .v2-theme section.av-section h2.av-h {
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif !important;
          color: var(--ds-ink-warm) !important;
          -webkit-text-fill-color: var(--ds-ink-warm) !important;
        }
        .v2-theme section.av-section h2.av-h * {
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif !important;
        }
        .v2-theme section.av-section h2.av-h .av-g {
          color: var(--ds-warm-faint) !important;
          -webkit-text-fill-color: var(--ds-warm-faint) !important;
        }
        /* Intro line above the video (Step F, Iryna 2026-12-05): the
           audit sentence moved up so the context lands before watching.
           Set in the section's caption type — muted, quiet. */
        .av-intro {
          margin: 16px auto 0;
          max-width: 760px;
          font-size: 16.5px;
          line-height: 1.65;
          color: var(--av-muted);
          text-align: center;
        }
        .av-frame {
          margin: clamp(24px, 2.6vw, 36px) auto 0;
          max-width: 864px;
          aspect-ratio: 16 / 9;
          /* The recording's own ground, sampled from the file, so the
             frame and the picture read as one surface. */
          background: var(--ds-warm-surface-8);
          border: 1px solid rgba(18, 17, 15, 0.10);
          border-radius: 18px;
          overflow: hidden;
        }
        .av-frame video {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .av-copy {
          margin: clamp(28px, 3.4vw, 44px) auto 0;
          max-width: 760px;
          text-align: center;
        }
        .av-lead {
          margin: 0;
          font-size: 17.5px;
          line-height: 1.6;
          font-weight: 500;
          color: var(--av-ink);
        }
        /* Proof line (chart row 32 point 3): real Terry Fox use, stated
           quietly in the caption system — a proof whisper under the
           custom-built caption, above the CTA. No invented quote or
           numbers; replace only if Iryna provides a permitted quote. */
        .av-proof {
          margin: 12px 0 0;
          font-size: 15px;
          line-height: 1.6;
          color: var(--av-muted);
        }
        /* CTA under the caption (chart row 32): same pill language as the
           pricing card buttons — black outline on the light section,
           generous padding. One obvious next step, spaced to belong to
           the caption block above it. Hover unified with .pk-card-btn
           (Iryna, 2026-12-05): the same quiet 4% ink wash, text and
           border unchanged, no transition — one hover behaviour for
           every black-outline pill on a light ground. */
        .av-btn {
          display: inline-flex; align-items: center; justify-content: center;
          gap: 0.45rem;
          margin-top: 24px;
          background: transparent; color: var(--av-ink);
          border: 1px solid var(--av-ink);
          /* Letter-spacing +0.02em (Iryna, 2026-12-06), page-wide
             button loosening. */
          font-size: 14.5px; font-weight: 600; letter-spacing: 0.01em;
          text-decoration: none;
          padding: 14px 30px;
          border-radius: 999px;
        }
        .av-btn:hover { background: rgba(18, 17, 15, 0.04); }
        @media (max-width: 640px) {
          .av-lead { font-size: 16.5px; }
          .av-intro { font-size: 15.5px; }
        }
      `}</style>
      <div className="av-wrap">
        <div className="av-eyebrow-row"><span className="av-eyebrow">Automation</span></div>
        <h2 className="av-h">Tired of repetitive <span className="av-g">work</span> that can be <span className="av-g">automated</span>?</h2>
        <p className="av-intro">I audit your routine and build it for you to own and run in the background. While you focus on more strategic tasks.</p>
        <div className="av-frame">
          <AutomationVideo />
        </div>
        <div className="av-copy">
          <p className="av-lead">Custom built — means it runs for your needs, your business, your clients.</p>
          <p className="av-proof">Already in real use: Terry Fox Foundation volunteers create on-brand posters themselves.</p>
          <a className="av-btn" href="#contact-form">
            Ask about automation
            <svg aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'translateY(-0.5px)' }}>
              <line x1="7" y1="17" x2="17" y2="7"></line>
              <polyline points="7 7 17 7 17 17"></polyline>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

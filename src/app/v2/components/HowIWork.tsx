const STEPS = [
  { num: '01', text: 'Talk through your business — what is costing time, calls or trust.' },
  { num: '02', text: 'Prototype first — you react to a working direction, not a deck.' },
  { num: '03', text: 'Build and verify — design, technology, checks, fixes.' },
  { num: '04', text: 'Handoff — you own code, domain, hosting and accounts.' },
];

/* The steps are a prop so the Product Designer page (chart row 45)
   can run her real product process in the same section design; the
   homepage keeps the default steps above, unchanged. */
/* The intro is a prop for the same reason (chart row 47): the
   Product Designer page runs its own intro line; the homepage
   keeps the default below, unchanged. */
export default function HowIWork({ steps = STEPS, intro = 'You bring the problem. I bring the judgement, taste and build — and stay responsible until it works.', splitGrey = false }: { steps?: { num: string; text: string }[]; intro?: string; splitGrey?: boolean } = {}) {
  return (
    <section className="hw-section" id="how-it-works" aria-label="How I work" data-reveal>
      <style>{`
        .hw-section {
          --hw-ink: var(--ds-ink-warm);
          /* var(--ds-warm-caption) -> var(--ds-warm-caption-strong) (WCAG 2.2 AA, chart row 38) -> var(--ds-warm-faint) (2026-12-08, Iryna): keyword grey unified with the
             contact heading's grey — the footer alpha white resolved
             solid for light grounds. */
          --hw-gray: var(--ds-warm-faint);
          /* Solid white; the blend into beige happens inside the FAQ
             section below (white reaches into its second half). */
          background: var(--ds-surface);
          color: var(--hw-ink);
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif;
          -webkit-font-smoothing: antialiased;
          padding: clamp(64px, 7vw, 100px) 0;
          scroll-margin-top: 88px;
        }
        /* The eyebrow chip takes 40px of the top air (Iryna, 2026-12-06).
           This section's top padding is in practice forced by a legacy
           global rule in index.css — .v2-theme #how-it-works {
           padding-top: var(--section-entry-space) !important } — so the
           clamp above never applied (measured: 5.1rem at every width).
           The compensation meets that rule on its own terms and tracks
           the same variable, so the total top spacing is unchanged. */
        .v2-theme #how-it-works.hw-section {
          padding-top: calc(var(--section-entry-space, 5.1rem) - 40px) !important;
        }
        .hw-eyebrow {
          display: inline-flex; align-items: center;
          margin: 0 0 18px; padding: 4px 10px;
          border: 1px solid rgba(18, 17, 15, 0.20); border-radius: 999px;
          background: transparent;
          font-size: 10px; font-weight: 600; letter-spacing: 0.14em;
          text-transform: uppercase; line-height: 1.2; color: var(--ds-warm-body);
        }
        .hw-wrap { max-width: 1584px; margin: 0 auto; padding: 0 clamp(20px, 3.5vw, 52px); }
        @media (max-width: 1699px) {
          .hw-wrap { max-width: 1267.2px; padding: 0 28.16px; }
        }
        .hw-h {
          margin: 0;
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(28.8px, 3.36vw, 46.4px);
          line-height: 1.08;
          font-weight: 500;
          letter-spacing: -0.01em;
        }
        .hw-h .hw-g { color: var(--hw-gray); }
        /* Win over the global peach section-heading rules in index.css */
        .v2-theme section.hw-section h2.hw-h {
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif !important;
          color: var(--ds-ink-warm) !important;
          -webkit-text-fill-color: var(--ds-ink-warm) !important;
        }
        .v2-theme section.hw-section h2.hw-h * {
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif !important;
        }
        .v2-theme section.hw-section h2.hw-h .hw-g {
          color: var(--ds-warm-faint) !important;
          -webkit-text-fill-color: var(--ds-warm-faint) !important;
        }
        .hw-intro { margin-top: clamp(26px, 3vw, 38px); max-width: 780px; }
        .hw-intro-lead {
          font-size: clamp(19px, 1.55vw, 22.5px);
          font-weight: 500;
          line-height: 1.5;
          letter-spacing: -0.01em;
          color: var(--hw-ink);
        }
        .hw-intro-lead span { display: block; }
        .hw-intro-sub {
          margin-top: 18px;
          font-size: 17px;
          line-height: 1.6;
          color: var(--ds-warm-muted);
          max-width: 700px;
        }
        .hw-steps {
          margin-top: clamp(36px, 4.5vw, 60px);
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: clamp(24px, 3vw, 44px);
        }
        .hw-step { border-top: 1px solid var(--ds-warm-line-2); padding-top: 20px; }
        .hw-num {
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.18em;
          /* Step numbers are small text: they take the section's passing
             muted tone (var(--ds-warm-muted), 5.57:1) instead of the heading gray
             (WCAG 2.2 AA, chart row 38). */
          color: var(--ds-warm-muted);
        }
        .hw-text .hw-grey { color: var(--ds-warm-muted); }
        .hw-text {
          margin-top: 12px;
          font-size: 17.5px;
          font-weight: 500;
          line-height: 1.45;
          letter-spacing: -0.01em;
          color: var(--hw-ink);
        }
        @media (max-width: 900px) {
          .hw-steps { grid-template-columns: 1fr; gap: 28px; }
        }
      `}</style>
      <div className="hw-wrap">
        <span className="hw-eyebrow">Process</span>
        <h2 className="hw-h">
          How I <span className="hw-g">work</span>
        </h2>
        <div className="hw-intro">
          <p className="hw-intro-sub">
            {intro}
          </p>
        </div>
        <div className="hw-steps">
          {steps.map((step) => (
            <div className="hw-step" key={step.num}>
              <div className="hw-num">{step.num}</div>
              <div className="hw-text">{splitGrey ? (() => { const dash = step.text.indexOf(' — '); const cut = dash >= 0 ? dash + 3 : step.text.indexOf('. ') + 2; return <>{step.text.slice(0, cut)}<span className="hw-grey">{step.text.slice(cut)}</span></>; })() : step.text}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

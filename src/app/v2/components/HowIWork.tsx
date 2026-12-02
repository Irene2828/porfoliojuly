const STEPS = [
  { num: '01', text: 'Talk through your business.' },
  { num: '02', text: 'I come with a prototype.' },
  { num: '03', text: 'Build.' },
  { num: '04', text: 'Handoff — you own everything (code, domain, hosting, accounts).' },
];

export default function HowIWork() {
  return (
    <section className="hw-section" id="how-it-works" aria-label="How I work">
      <style>{`
        .hw-section {
          --hw-ink: #12110F;
          --hw-gray: #A79E92;
          /* Gentle blend into the beige FAQ below (Iryna, 2026-12-01):
             white through the steps, fading to the FAQ beige #EFE9E2
             across the last stretch so there is no hard edge. */
          background: linear-gradient(to bottom, #FFFFFF 55%, #EFE9E2 100%);
          color: var(--hw-ink);
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif;
          -webkit-font-smoothing: antialiased;
          padding: clamp(64px, 7vw, 100px) 0;
          scroll-margin-top: 88px;
        }
        .hw-wrap { max-width: 1460px; margin: 0 auto; padding: 0 clamp(20px, 3.5vw, 52px); }
        .hw-h {
          margin: 0;
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(36px, 4.2vw, 58px);
          line-height: 1.08;
          font-weight: 500;
          letter-spacing: -0.01em;
        }
        .hw-h .hw-g { color: var(--hw-gray); }
        /* Win over the global peach section-heading rules in index.css */
        .v2-theme section.hw-section h2.hw-h {
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif !important;
          color: #12110F !important;
          -webkit-text-fill-color: #12110F !important;
        }
        .v2-theme section.hw-section h2.hw-h * {
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif !important;
        }
        .v2-theme section.hw-section h2.hw-h .hw-g {
          color: #A79E92 !important;
          -webkit-text-fill-color: #A79E92 !important;
        }
        .hw-steps {
          margin-top: clamp(36px, 4.5vw, 60px);
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: clamp(24px, 3vw, 44px);
        }
        .hw-step { border-top: 1px solid #DCD2C2; padding-top: 20px; }
        .hw-num {
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.18em;
          color: var(--hw-gray);
        }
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
        <h2 className="hw-h">
          How I <span className="hw-g">work</span>
        </h2>
        <div className="hw-steps">
          {STEPS.map((step) => (
            <div className="hw-step" key={step.num}>
              <div className="hw-num">{step.num}</div>
              <div className="hw-text">{step.text}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

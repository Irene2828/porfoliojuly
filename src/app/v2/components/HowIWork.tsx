const STEPS = [
  { num: '01', text: 'Talk through your business.' },
  { num: '02', text: 'After we align, I come with a prototype.' },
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
          /* Solid white; the blend into beige happens inside the FAQ
          section below (white reaches into its second half). */
          background: #FFFFFF;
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
          color: #6F675C;
          max-width: 700px;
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
        <div className="hw-intro">
          <p className="hw-intro-lead">
            <span>I don&rsquo;t type code. I direct the agents.</span>
            <span>I don&rsquo;t draw screens by hand anymore. I direct the agents.</span>
            <span>And I don&rsquo;t wait to be told what to build. I come prepared, suggest what would work best, and make sure your vision becomes a working product.</span>
          </p>
          <p className="hw-intro-sub">
            For people who could do it themselves — if their hands weren&rsquo;t full. Or who tried AI and got something far from what they actually wanted. I close that gap.
          </p>
        </div>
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

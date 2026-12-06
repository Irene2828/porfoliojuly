const SKILLS = [
  "Product strategy",
  "UX/UI design",
  "Spec-driven development",
  "AI agent design",
  "Workflow automation",
  "Process design",
  "Custom websites",
  "Product platforms",
];

export default function WhoStrip() {
  return (
    <section className="ws-section" aria-label="What I do">
      <style>{`
        .ws-section {
          background: #ffffff;
          color: #12110F;
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif;
          -webkit-font-smoothing: antialiased;
          border-top: 1px solid #e7e2da;
          border-bottom: 1px solid #e7e2da;
          padding: 26px 0 30px;
        }
        /* Services line (Iryna, 2026-12-01; behaviour changed 2026-12-06):
           the skills I bring as one line of names — no chips, no pills.
           The auto-looping marquee is gone: the row is static and the
           visitor scrolls it horizontally by hand. No animation or
           transition of any kind on the strip. The side insets follow the
           section wraps, so the first item starts on the content edge. */
        .ws-ticker {
          overflow-x: auto;
          overflow-y: hidden;
          scrollbar-width: none;
          overscroll-behavior-x: contain;
          -webkit-overflow-scrolling: touch;
          padding-left: max(28.16px, calc((100% - 1267.2px) / 2 + 28.16px));
          padding-right: max(28.16px, calc((100% - 1267.2px) / 2 + 28.16px));
        }
        .ws-ticker::-webkit-scrollbar { display: none; }
        @media (min-width: 1700px) {
          .ws-ticker {
            padding-left: max(52px, calc((100% - 1584px) / 2 + 52px));
            padding-right: max(52px, calc((100% - 1584px) / 2 + 52px));
          }
        }
        .ws-track {
          display: flex;
          flex-wrap: nowrap;
          width: max-content;
        }
        .ws-item {
          display: inline-flex;
          align-items: center;
          font-size: 16px;
          font-weight: 500;
          letter-spacing: -0.01em;
          color: #12110F;
          white-space: nowrap;
        }
        .ws-dot {
          margin: 0 26px;
          color: #f2908f;
          font-weight: 600;
        }
        .ws-own {
          /* Double spacing above the ownership line (Iryna, 2026-12-01). */
          margin-top: 40px;
          padding: 0 clamp(20px, 3.5vw, 52px);
          text-align: center;
          font-size: 16.5px;
          font-weight: 500;
          letter-spacing: -0.01em;
          color: #12110F;
        }
      `}</style>
      <div className="ws-ticker" aria-label={`Skills: ${SKILLS.join(", ")}`}>
        <div className="ws-track">
          {SKILLS.map((name) => (
            <span className="ws-item" key={name}>
              {name}
              <span className="ws-dot">&middot;</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

const TECH = [
  "Next.js",
  "React",
  "Vite",
  "Tailwind CSS",
  "Framer Motion",
  "Vercel",
  "Cloudflare",
  "Supabase",
  "Firebase",
  "Stripe",
  "Resend",
  "OpenAI",
  "Gemini",
  "Anthropic",
];

export default function WhoStrip() {
  return (
    <section className="ws-section" aria-label="Tools and ownership">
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
        /* Text ticker (Iryna, 2026-12-01): the tools I use as one scrolling
           line of names — no chips, no pills. */
        .ws-ticker {
          overflow: hidden;
          -webkit-mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent);
          mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent);
        }
        .ws-track {
          display: flex;
          width: max-content;
          animation: ws-tick 42s linear infinite;
        }
        .ws-ticker:hover .ws-track { animation-play-state: paused; }
        @keyframes ws-tick {
          to { transform: translateX(-50%); }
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
        @media (prefers-reduced-motion: reduce) {
          .ws-track { animation: none; flex-wrap: wrap; width: auto; justify-content: center; }
        }
      `}</style>
      <div className="ws-ticker" aria-label={`Built with ${TECH.join(", ")}`}>
        <div className="ws-track">
          {[0, 1].map((copy) => (
            <span key={copy} style={{ display: "inline-flex" }} aria-hidden={copy === 1}>
              {TECH.map((name) => (
                <span className="ws-item" key={`${copy}-${name}`}>
                  {name}
                  <span className="ws-dot">&middot;</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
      <div className="ws-own">You own everything: code, domain, hosting, accounts.</div>
    </section>
  );
}

/* Two stats (Iryna, 2026-12-04): the BuyUkrainian stat left with the
   case — it now lives in Build Lab as a community product. */
const PROOFS = [
  { phrase: 'Calls every day', label: 'Isabelle Guertin' },
  { phrase: 'Hours to seconds', label: 'Terry Fox Foundation' },
];

export default function ProofStrip() {
  return (
    <section className="pf-section" aria-label="Results" data-reveal>
      <style>{`
        .pf-section {
          background: #ffffff;
          color: #12110F;
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif;
          -webkit-font-smoothing: antialiased;
        }
        .pf-wrap {
          max-width: 1584px;
          margin: 0 auto;
          padding: 26px clamp(20px, 3.5vw, 52px) clamp(52px, 5vw, 72px);
        }
        @media (max-width: 1699px) {
          .pf-wrap { max-width: 1267.2px; padding: 6px 28.16px clamp(52px, 5vw, 72px); }
        }
        .pf-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
        }
        .pf-item {
          text-align: center;
          padding: 10px 24px;
        }
        /* Match each result to the center of its case visual above. */
        .pf-item:first-child { transform: translateX(clamp(-52px, -3.7vw, -24px)); }
        .pf-item:nth-child(2) { transform: translateX(clamp(14px, 2vw, 28px)); }
        .pf-item + .pf-item {
          border-left: 1px solid #e7e2da;
        }
        .pf-phrase {
          font-size: 22px;
          font-weight: 500;
          letter-spacing: -0.015em;
          line-height: 1.25;
          color: #12110F;
        }
        .pf-label {
          margin-top: 7px;
          font-size: 13.5px;
          line-height: 1.5;
          color: #6F675C;
        }
        @media (max-width: 760px) {
          .pf-grid { grid-template-columns: 1fr; }
          .pf-wrap { padding-top: 6px; }
          .pf-item { padding: 18px 12px; }
          .pf-item:first-child,
          .pf-item:nth-child(2) { transform: none; }
          .pf-item + .pf-item {
            border-left: none;
            border-top: 1px solid #e7e2da;
          }
        }
      `}</style>
      <div className="pf-wrap">
        <div className="pf-grid">
          {PROOFS.map((proof) => (
            <div className="pf-item" key={proof.phrase}>
              <div className="pf-phrase">{proof.phrase}</div>
              <div className="pf-label">{proof.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

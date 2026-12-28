/* Two stats (Iryna, 2026-12-04): the BuyUkrainian stat left with the
   case — it now lives in Build Lab as a community product. */
const PROOFS = [
  { phrase: 'Calls every day', label: 'Isabelle Guertin' },
  { phrase: 'Hours to seconds', label: 'Terry Fox Foundation' },
];

/* The homepage renders ProofStrip with the default PROOFS. A page
   can pass its own pair (the Product Designer page passes
   decision-first phrasings, chart row 46, 2026-12-09) — the strip's
   design and position are the component's, identical either way. */
export default function ProofStrip({ proofs = PROOFS }: { proofs?: typeof PROOFS }) {
  return (
    <section className="pf-section" aria-label="Results" data-reveal>
      <style>{`
        .pf-section {
          background: var(--ds-surface);
          color: var(--ds-ink-warm);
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
        /* Centred on the section axis (Iryna, 2026-12-08): the strip
           now sits above the cards, so the two columns stay mirror-
           equal around the wrap centre and the divider (the second
           item's left border) lands exactly on the CASES chip's axis.
           The old per-item translateX offsets dated from when the
           strip sat below the cards, matching their arc centres. */
        .pf-item + .pf-item {
          border-left: 1px solid var(--ds-warm-line);
        }
        .pf-phrase {
          font-size: 22px;
          font-weight: 500;
          letter-spacing: -0.015em;
          line-height: 1.25;
          color: var(--ds-ink-warm);
        }
        .pf-label {
          margin-top: 7px;
          font-size: 13.5px;
          line-height: 1.5;
          color: var(--ds-warm-muted);
        }
        @media (max-width: 760px) {
          .pf-grid { grid-template-columns: 1fr; }
          .pf-wrap { padding-top: 6px; }
          .pf-item { padding: 18px 12px; }
          .pf-item + .pf-item {
            border-left: none;
            border-top: 1px solid var(--ds-warm-line);
          }
        }
      `}</style>
      <div className="pf-wrap">
        <div className="pf-grid">
          {proofs.map((proof) => (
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

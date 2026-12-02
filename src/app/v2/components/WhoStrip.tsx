export default function WhoStrip() {
  return (
    <section className="ws-section" aria-label="Who builds this">
      <style>{`
        .ws-section {
          background: #ffffff;
          color: #12110F;
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif;
          -webkit-font-smoothing: antialiased;
          border-top: 1px solid #e7e2da;
          border-bottom: 1px solid #e7e2da;
        }
        .ws-wrap {
          max-width: 1460px;
          margin: 0 auto;
          padding: 30px clamp(20px, 3.5vw, 52px) 32px;
          text-align: center;
        }
        .ws-who {
          font-size: 16.5px;
          font-weight: 500;
          letter-spacing: -0.01em;
          color: #12110F;
        }
        .ws-stack {
          margin-top: 7px;
          font-size: 14px;
          line-height: 1.55;
          color: #6F675C;
        }
        .ws-own {
          margin-top: 16px;
          font-size: 16.5px;
          font-weight: 500;
          letter-spacing: -0.01em;
          color: #12110F;
        }
      `}</style>
      <div className="ws-wrap">
        <div className="ws-who">One person + AI agents</div>
        <div className="ws-stack">
          React &middot; Vite &middot; Next.js &middot; Tailwind CSS &middot; Supabase &middot; Vercel &middot; Stripe &middot; Resend
        </div>
        <div className="ws-own">You own everything: code, domain, hosting, accounts.</div>
      </div>
    </section>
  );
}

export default function Testimonial() {
  return (
    <section className="tm-section" aria-label="Client testimonial" data-reveal="fade">
      <style>{`
        .tm-section {
          background: #ffffff;
          color: #161617;
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif;
        }
        .tm-wrap {
          max-width: 1440px;
          margin: 0 auto;
          padding: clamp(76px, 8.5vw, 120px) clamp(20px, 9.7vw, 140px);
          /* The eyebrow chip takes 40px of the top air (Iryna,
             2026-12-06), so the section's total top spacing is
             unchanged. */
          padding-top: calc(clamp(76px, 8.5vw, 120px) - 40px);
        }
        .tm-eyebrow {
          display: inline-flex; align-items: center;
          margin: 0 0 18px; padding: 4px 10px;
          border: 1px solid rgba(18, 17, 15, 0.20); border-radius: 999px;
          background: transparent;
          font-size: 10px; font-weight: 600; letter-spacing: 0.14em;
          text-transform: uppercase; line-height: 1.2; color: #55504A;
        }
        .tm-mark {
          font-family: 'Newsreader', 'Source Serif 4', Georgia, serif;
          font-size: 64px;
          line-height: 0.6;
          color: #e8b4a0;
          margin-bottom: 34px;
        }
        .tm-quote {
          font-family: 'Newsreader', 'Source Serif 4', Georgia, serif;
          font-size: clamp(29px, 3vw, 42px);
          line-height: 1.28;
          font-weight: 400;
          max-width: 1020px;
          margin: 0;
        }
        .tm-body {
          margin: 36px 0 0;
          font-size: 17px;
          line-height: 1.65;
          color: #4a4a4f;
          max-width: 880px;
        }
        .tm-who {
          margin-top: 44px;
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .tm-rule { width: 44px; height: 1px; background: #161617; flex: none; }
        .tm-name { font-size: 12.5px; letter-spacing: 0.22em; font-weight: 600; }
        @media (max-width: 640px) {
          .tm-mark { font-size: 52px; margin-bottom: 26px; }
          .tm-body { font-size: 16px; }
          .tm-name { font-size: 11.5px; }
        }
      `}</style>
      <div className="tm-wrap">
        <span className="tm-eyebrow">Testimonial</span>
        <div className="tm-mark" aria-hidden="true">&ldquo;</div>
        <blockquote className="tm-quote">
          What sets her apart is her ability to go beyond what&rsquo;s asked, anticipate needs, and offer thoughtful solutions.
        </blockquote>
        <p className="tm-body">
          Working with Iryna was a great experience from start to finish. She is professional, patient, and truly listens to her clients. She delivered a website that perfectly reflects my business and values. I couldn&rsquo;t be happier with the result and highly recommend her services!
        </p>
        <div className="tm-who">
          <div className="tm-rule" aria-hidden="true" />
          <div className="tm-name">ISABELLE GUERTIN, INSURANCE CLAIMS EXPERT, MONTREAL</div>
        </div>
      </div>
    </section>
  );
}

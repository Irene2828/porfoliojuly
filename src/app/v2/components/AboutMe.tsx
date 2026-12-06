export default function AboutMe() {
  return (
    <section className="am-section" aria-label="About me" data-reveal>
      <style>{`
        .am-section {
          /* Continues the FAQ ground above it: that section's gradient
             ends in full #EFE9E2, so this section sits on the same
             colour and the two read as one calm field before the dark
             footer. Same tokens as Faq (ink / muted / gray). */
          --am-bg: #EFE9E2;
          --am-ink: #12110F;
          --am-muted: #6F675C;
          --am-gray: #A79E92;
          background: var(--am-bg);
          color: var(--am-ink);
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif;
          -webkit-font-smoothing: antialiased;
          padding: clamp(20px, 3vw, 44px) 0 clamp(72px, 8vw, 110px);
        }
        /* Same content box as the FAQ wrap (the unified homepage grid). */
        .am-wrap { max-width: 1584px; margin: 0 auto; padding: 0 clamp(20px, 3.5vw, 52px); }
        @media (max-width: 1699px) {
          .am-wrap { max-width: 1267.2px; padding: 0 28.16px; }
        }
        .am-eyebrow {
          margin: 0 0 clamp(22px, 2.8vw, 36px);
          font-size: 12px; font-weight: 600; letter-spacing: 0.22em;
          text-transform: uppercase; color: var(--am-muted);
        }
        /* Large expressive headline beside smaller human copy (chart
           row 28): headline left, copy right, one focal point made of
           the headline and the chain line inside the copy column. */
        .am-grid {
          display: grid;
          grid-template-columns: 1.12fr 1fr;
          gap: clamp(40px, 5vw, 88px);
          align-items: start;
        }
        .am-h {
          margin: 0;
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(38px, 4.4vw, 64px);
          line-height: 1.12; font-weight: 500; letter-spacing: 0;
          color: var(--am-ink);
        }
        .am-h .am-h-q { color: var(--am-muted); }
        /* Win over the global serif/peach section-heading rules in
           index.css, the same way Faq and CaseStudyModal do. */
        .v2-theme section.am-section h2.am-h {
          font-family: 'Cormorant Garamond', Georgia, serif !important;
          color: #12110F !important;
          -webkit-text-fill-color: #12110F !important;
        }
        .v2-theme section.am-section h2.am-h * {
          font-family: 'Cormorant Garamond', Georgia, serif !important;
        }
        .v2-theme section.am-section h2.am-h .am-h-q {
          color: #6F675C !important;
          -webkit-text-fill-color: #6F675C !important;
        }
        .am-copy p {
          margin: 0 0 18px;
          font-size: 16px; line-height: 1.65;
          color: var(--am-muted);
          max-width: 560px;
        }
        .am-copy p.am-lead { color: var(--am-ink); }
        .am-copy p:last-child { margin-bottom: 0; }
        /* The chain: the second half of the focal point. Set in ink at
           a semibold weight so it reads as one deliberate line, with
           the arrows quieted to the palette gray. */
        .am-copy p.am-chain {
          margin: 28px 0 24px;
          font-size: 16.5px; font-weight: 600; letter-spacing: -0.01em;
          line-height: 1.5; color: var(--am-ink);
        }
        .am-chain .am-arr { color: var(--am-gray); font-weight: 400; }
        @media (max-width: 900px) {
          .am-grid { grid-template-columns: 1fr; gap: 26px; }
          .am-copy p { max-width: none; }
        }
      `}</style>
      <div className="am-wrap">
        <p className="am-eyebrow">About me</p>
        <div className="am-grid">
          <h2 className="am-h">
            I notice what could work. <span className="am-h-q">Then I make sure it does.</span>
          </h2>
          <div className="am-copy">
            <p className="am-lead">
              When I was 23, I launched my own clothing brand in Ukraine. What started as a dream to make feminine clothing locally became my first business school, right after my MA in Political Sciences.
            </p>
            <p>
              I wore every hat — from solo designer to team manager for tailors, photographers and models, to customer and vendor relationships. Just like now with AI, I had to direct people and processes to turn a vision into reality: a brand and a product in a store.
            </p>
            <p>
              Now I use the same pattern in design and build. I direct intelligent technology to get the result a product or a business needs. And just like with a physical brand, human touch and judgement matter on top of everything.
            </p>
            <p className="am-chain">
              Notice <span className="am-arr" aria-hidden="true">&rarr;</span> decide <span className="am-arr" aria-hidden="true">&rarr;</span> direct <span className="am-arr" aria-hidden="true">&rarr;</span> verify <span className="am-arr" aria-hidden="true">&rarr;</span> ship
            </p>
            <p>
              The interesting part? I paused my project for several reasons. One was that my own business needed a tech solution to scale, and when I hired someone to build it, the result was not how I had envisioned it. Back then, I wished I knew what I know now — and that the tech we have now existed.
            </p>
            <p>
              I had seen a Coca-Cola website where customers could have fun generating digital sweaters for Christmas. I needed to scale my custom-made winter sweaters, and I wanted a generator clients could use themselves without losing the unique designs they wanted. Back then, the generator did not turn out the way I saw it.
            </p>
            <p>
              But it led me here: I can envision your product and make it happen. One creative person who can direct AI is the personal builder your business needs to scale.
            </p>
            <p>
              I&apos;m glad you landed on my page. Let&apos;s build something.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

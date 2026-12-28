'use client';

import { useState, type ReactNode } from 'react';

const FAQS = [
  {
    question: 'Can’t I just do this myself with AI?',
    answer:
      'You can — and many of my clients tried. What they got was close, but not what they saw in their head: generic where it should sound like them, pretty where it should bring inquiries. Or they simply had no hours left to direct it. That’s where I come in: judgement, taste, testing, and a result I stand behind. My AI tools are my cost, included in the fee.',
  },
  {
    question: 'How fast is this, and what happens after launch?',
    answer:
      'First version in days, not weeks, so you react to a working thing while changes are still cheap. After launch: fixes and new features per request, or on a monthly care plan.',
  },
  {
    question: 'What do you need from me to start?',
    answer:
      'A short call, or a voice note. No brief to write. Missing copy or files? I write them.',
  },
  {
    question: 'I already generated a draft. Can you fix it and launch it?',
    answer:
      'Yes. I’ll tell you honestly whether a polish is enough or it needs rebuilding.',
  },
  {
    question: 'Who owns it, and can I update it myself?',
    answer:
      'You own the code, domain, hosting and accounts, with a documented handoff. Complex sites come with a CMS you run yourself.',
  },
];

/* The homepage renders Faq with the default FAQS. A page can pass
   its own set (the Product Designer page passes a team-facing set,
   chart row 46, 2026-12-09) — design and placement are the
   component's, identical either way. */
export default function Faq({ faqs = FAQS, hideFootLink = false, eyebrow = 'FAQ', heading }: { faqs?: typeof FAQS; hideFootLink?: boolean; eyebrow?: string; heading?: ReactNode }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="fq-section" aria-label="Frequently asked questions" data-reveal>
      <style>{`
        .fq-section {
          --fq-bg: var(--ds-warm-surface);
          --fq-panel: var(--ds-surface);
          --fq-ink: var(--ds-ink-warm);
          /* var(--ds-warm-caption) -> var(--ds-warm-caption-strong) (WCAG 2.2 AA, chart row 38) -> var(--ds-warm-faint) (2026-12-08, Iryna): keyword grey unified with the
             contact heading's grey — the footer alpha white resolved
             solid for light grounds. */
          --fq-gray: var(--ds-warm-faint);
          --fq-muted: var(--ds-warm-muted);
          --fq-line: var(--ds-warm-line-3);
          --fq-line-soft: var(--ds-warm-surface-2);
          /* The white from How I work above reaches into this section and
             only becomes full beige in its second half (Iryna, 2026-12-01:
             white goes much lower, till the second half of FAQ). */
          background: linear-gradient(to bottom, var(--ds-surface) 0%, var(--fq-bg) 55%);
          color: var(--fq-ink);
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif;
          -webkit-font-smoothing: antialiased;
          padding: clamp(64px, 7vw, 104px) 0 clamp(72px, 8vw, 110px);
          /* The eyebrow chip takes 40px of the top air (Iryna,
             2026-12-06), so the section's total top spacing is
             unchanged. */
          padding-top: calc(clamp(64px, 7vw, 104px) - 40px);
        }
        .fq-eyebrow {
          display: inline-flex; align-items: center;
          margin: 0 0 18px; padding: 4px 10px;
          border: 1px solid rgba(18, 17, 15, 0.20); border-radius: 999px;
          background: transparent;
          font-size: 10px; font-weight: 600; letter-spacing: 0.14em;
          text-transform: uppercase; line-height: 1.2; color: var(--ds-warm-body);
        }
        .fq-wrap { max-width: 1584px; margin: 0 auto; padding: 0 clamp(20px, 3.5vw, 52px); }
        @media (max-width: 1699px) {
          .fq-wrap { max-width: 1267.2px; padding: 0 28.16px; }
        }
        .fq-head {
          display: flex; align-items: flex-end; justify-content: space-between; gap: 24px;
          margin-bottom: clamp(30px, 4vw, 52px);
        }
        .fq-h {
          margin: 0;
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(28.8px, 3.36vw, 46.4px);
          line-height: 1.08; font-weight: 500; letter-spacing: -0.01em;
        }
        .fq-h .fq-g { color: var(--fq-gray); }
        /* Win over the global peach section-heading rules in index.css */
        .v2-theme section.fq-section h2.fq-h {
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif !important;
          color: var(--ds-ink-warm) !important;
          -webkit-text-fill-color: var(--ds-ink-warm) !important;
        }
        .v2-theme section.fq-section h2.fq-h * {
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif !important;
        }
        .v2-theme section.fq-section h2.fq-h .fq-g {
          color: var(--ds-warm-faint) !important;
          -webkit-text-fill-color: var(--ds-warm-faint) !important;
        }
        .fq-side {
          flex: none; padding-bottom: 8px;
          font-size: 16px; font-weight: 600; letter-spacing: -0.01em; color: var(--fq-ink); text-decoration: none;
          display: inline-flex; align-items: center; gap: 8px;
        }
        .fq-foot {
          margin-top: clamp(26px, 3vw, 40px);
          display: flex; justify-content: flex-end;
        }
        .fq-box { border: 1px solid var(--fq-line); border-radius: 18px; overflow: hidden; background: var(--fq-panel); }
        .fq-hatch {
          height: 52px;
          background: repeating-linear-gradient(-45deg, transparent 0 9px, rgba(18,17,15,0.055) 9px 10px);
        }
        .fq-list { border-top: 1px solid var(--fq-line); border-bottom: 1px solid var(--fq-line); }
        .fq-item { border-bottom: 1px solid var(--fq-line-soft); background: var(--ds-surface); }
        .fq-item:last-child { border-bottom: none; }
        .fq-q {
          width: 100%;
          display: flex; align-items: center; justify-content: space-between; gap: 16px;
          background: none; border: none; cursor: pointer; text-align: left;
          font: inherit; font-size: 16.5px; font-weight: 600; letter-spacing: 0.005em; /* readability Iryna 2026-12-20 */ color: var(--fq-ink);
          padding: 21px 26px;
        }
        .fq-toggle {
          flex: none; width: 26px; height: 26px; border-radius: 50%;
          border: 1px solid var(--fq-line);
          position: relative;
        }
        /* The plus/minus are drawn bars, not font glyphs (Iryna, 2026-12-02):
           glyph ink sits off-centre in its em box, so the + always looked
           slightly high in the circle. Bars centre exactly. */
        .fq-bar {
          position: absolute; left: 50%; top: 50%;
          background: var(--fq-muted); border-radius: 1px;
        }
        .fq-bar-h { width: 10px; height: 1.6px; transform: translate(-50%, -50%); }
        .fq-bar-v { width: 1.6px; height: 10px; transform: translate(-50%, -50%); }
        .fq-a { display: none; padding: 0 26px 24px; }
        .fq-item.fq-open .fq-a { display: block; }
        .fq-a p { margin: 0; max-width: 880px; font-size: 16px; /* +2px Iryna 2026-12-20 */ line-height: 1.6; color: var(--fq-muted); }
        @media (max-width: 900px) {
          .fq-head { flex-direction: column; align-items: flex-start; gap: 14px; }
          .fq-side { padding-bottom: 0; }
          .fq-q { padding: 19px 20px; font-size: 15.5px; }
          .fq-a { padding: 0 20px 22px; }
        }
      `}</style>
      <div className="fq-wrap">
        <span className="fq-eyebrow">{eyebrow}</span>
        <div className="fq-head">
          <h2 className="fq-h">
            {heading ?? <>Questions, <span className="fq-g">answered</span></>}
          </h2>
        </div>

        <div className="fq-box">
          <div className="fq-hatch" aria-hidden="true" />
          <div className="fq-list">
            {faqs.map((faq, i) => {
              const open = openIndex === i;
              return (
                <div className={open ? 'fq-item fq-open' : 'fq-item'} key={faq.question}>
                  <button
                    className="fq-q"
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenIndex(open ? null : i)}
                  >
                    <span>{faq.question}</span>
                    <span className="fq-toggle" aria-hidden="true"><span className="fq-bar fq-bar-h" />{!open && <span className="fq-bar fq-bar-v" />}</span>
                  </button>
                  <div className="fq-a">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="fq-hatch" aria-hidden="true" />
        </div>

        {/* The closing "Ask me a question" link is cut on the
            Product Designer page only (fix #16, Iryna 2026-12-09
            18:50); the homepage keeps it. */}
        {!hideFootLink && (
          <div className="fq-foot">
            <a className="fq-side" href="#contact-form">
              Ask me a question <span aria-hidden="true"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'translateY(-0.5px)' }}><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg></span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

import React from 'react';
import { CASE_STUDIES } from '../../v2/components/caseStudyContent';

/* Isabelle Guertin case-study page (chart row 39 follow-through, Iryna
   2026-12-07): the approved mockup v3 layout built as a real page.
   Every sentence traces to caseStudyContent.ts (the approved row 27/34
   texts) or the homepage caption — no invented numbers, quotes or
   claims. Visual slots without a real asset stay clean empty frames;
   real screenshots fill them later. */

const study = CASE_STUDIES.find((c) => c.id === 'isabelle')!;
const challenge = study.sections.find((s) => s.label === 'Challenge')!.bullets;
const decision = study.sections.find((s) => s.label === 'Decision')!.bullets;
const result = study.sections.find((s) => s.label === 'Result')!.bullets;

const ROWS: { num: string; title: string; body: string }[] = [
  {
    num: '01',
    title: 'One call, and a live prototype instead of a deck',
    body: decision[0],
  },
  {
    num: '02',
    /* Title replaced (chart row 46, 2026-12-09): the old title —
       "Her voice first — French-first, bilingual" — claimed what
       no approved source supports. The new title is the body's own
       words; the body itself is untouched. */
    title: 'A regulated profession — no louder brand, no promises it cannot make',
    body: challenge[2],
  },
  {
    num: '03',
    title: 'Red-pen comments instead of correction calls',
    body: decision[1],
  },
  {
    num: '04',
    title: 'SEO that survived the move, plus an AI-search layer',
    body: result[2],
  },
];

export default function IsabelleCase() {
  return (
    <div className="ic-wrap">
      {/* HERO */}
      <div className="ic-hero">
        <div>
          <p className="ic-eyebrow">
            Website rebuild <span className="ic-dot">·</span> Insurance claims practice
          </p>
          <h1 className="ic-h1">
            The hardest decision was not how to modernize the site. It was{' '}
            <em>what had to carry over.</em>
          </h1>
          <p className="ic-intro">
            My role: I designed and built the rebuild end to end. A practice
            she had led with her father was now hers alone, on a dated
            WordPress site — trust and the legacy domain had to carry over.
            Within weeks of launch, calls from potential clients every day —
            sometimes as many as three a day.
          </p>

          <div className="ic-rows">
            {ROWS.map((r) => (
              <div className="ic-row" key={r.num}>
                <div className="ic-num">{r.num}</div>
                <div>
                  <h3 className="ic-row-title">{r.title}</h3>
                  <p className="ic-row-body">{r.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="ic-vcard">
            <div className="ic-browser">
              <div className="ic-chrome" aria-hidden="true">
                <i />
                <i />
                <i />
                <span className="ic-url">rguertin.ca</span>
              </div>
              <div className="ic-screen">
                <img
                  src="/assets/guertin-desktop.png"
                  alt="The R. Guertin & Associés website — desktop view"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CHALLENGE */}
      <section className="ic-section">
        <div className="ic-secgrid">
          <div>
            <p className="ic-eyebrow">Why it mattered</p>
            <h2 className="ic-h2">
              A practice she had led with her father, <em>now on her own.</em>
            </h2>
          </div>
          <div className="ic-paras">
            {challenge.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>

        <div className="ic-ba-panel">
          <div className="ic-ba-grid">
            <div className="ic-ba-card ic-ba-old">
              <p className="ic-ba-tag">Before — WordPress</p>
              <h3 className="ic-ba-h">A site that looked and felt dated</h3>
              <div className="ic-frame" aria-hidden="true" />
            </div>
            <div className="ic-ba-arrow" aria-hidden="true">
              <svg width="34" height="14" viewBox="0 0 34 14" fill="none">
                <path
                  d="M1 7h30M26 1.5 31.5 7 26 12.5"
                  stroke="#f2908f"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="ic-ba-card">
              <p className="ic-ba-tag">After — new platform</p>
              <h3 className="ic-ba-h">The same domain, carrying its weight</h3>
              <div className="ic-frame ic-frame-img">
                <img
                  src="/assets/guertin-desktop.png"
                  alt="The rebuilt R. Guertin & Associés website — desktop view"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
          <p className="ic-ba-note">
            <strong>The legacy domain carried over.</strong> Its SEO results were
            unknown — the move had to protect whatever weight it already had.
          </p>
        </div>
      </section>

      {/* DECISION */}
      <section className="ic-section">
        <div className="ic-secgrid ic-flip">
          <div>
            <div className="ic-pen-panel">
              <div className="ic-frame ic-frame-tall" aria-hidden="true" />
            </div>
          </div>
          <div>
            <p className="ic-eyebrow">The call I made</p>
            <h2 className="ic-h2">
              Point at the exact place. <em>No string of calls.</em>
            </h2>
            <div className="ic-paras ic-paras-under">
              {decision.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* RESULT */}
      <section className="ic-section">
        <div className="ic-secgrid">
          <div>
            <p className="ic-eyebrow">What changed</p>
            <h2 className="ic-h2">
              Found through ChatGPT — <em>by the problem, not the name.</em>
            </h2>
            <div className="ic-paras ic-paras-under">
              <p>{result[1]}</p>
              <p>{result[2]}</p>
            </div>
          </div>
          <div>
            <div className="ic-search-panel">
              <div className="ic-search-box" aria-hidden="true">
                <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
                  <circle cx="7.5" cy="7.5" r="5.5" stroke="rgba(201,206,214,.78)" strokeWidth="2" />
                  <path d="M11.8 11.8 15 15" stroke="rgba(201,206,214,.78)" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <div className="ic-result">
                <div className="ic-rank">1st</div>
                <p className="ic-rlabel">Her name</p>
              </div>
              <div className="ic-result">
                <div className="ic-rank">1st</div>
                <p className="ic-rlabel">The generic service query</p>
              </div>
              <div className="ic-result ic-ai-row">
                <div className="ic-rank">AI</div>
                <p className="ic-rlabel">Found through ChatGPT on launch day</p>
              </div>
              <p className="ic-caveat">Search snapshot — 17 November 2026</p>
            </div>
          </div>
        </div>
      </section>

      {/* QUOTE */}
      <div className="ic-quote-sec">
        <div className="ic-quote-card">
          <p className="ic-eyebrow ic-eyebrow-light">What changed</p>
          <blockquote className="ic-quote">
            “Within weeks of launch, calls from potential clients every day —{' '}
            <em>sometimes as many as three a day.</em>”
          </blockquote>
          <p className="ic-quote-meta">R. Guertin &amp; Associés — website rebuild</p>
        </div>
      </div>

      {/* CLOSING : built-with line only, centred — the CTA that sat
          here was removed (Iryna, 2026-12-07); the contact form lives
          in the ClosingFooter below. */}
      <div className="ic-closing">
        <p className="ic-builtwith">
          <strong>Built with:</strong>{' '}
          {study.builtWith?.replace(/^Built with:\s*/, '')}
        </p>
      </div>
    </div>
  );
}

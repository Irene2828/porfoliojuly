import React from 'react';

/* Netflix discovery concept case-study page (Iryna, 2026-12-09):
   the Isabelle/Terry Fox case-page format with the Build Lab
   "Reducing decision fatigue" concept content and her case notes
   (netflix-decision-fatigue-case-study-2026-12-07.md). Honest
   label throughout: independent concept prototype, not client
   work, not affiliated with Netflix, no metrics claimed. */

const ROWS: { num: string; title: string; body: string }[] = [
  {
    num: '01',
    title: 'Start from tonight’s intent',
    body: 'Ask intent in human words — mood, time, company, energy — instead of opening with catalogue rows built from the past.',
  },
  {
    num: '02',
    title: 'A shortlist, not a catalogue',
    body: 'Return fewer, better options, each with a clear reason why it fits tonight. Confidence over volume.',
  },
  {
    num: '03',
    title: 'Tune in one tap',
    body: 'Lighter, shorter, not this — the user steers without starting over, and rejections carry across home and discovery.',
  },
  {
    num: '04',
    title: 'Measure time-to-play',
    body: 'Success is how fast a tired user presses play, and how rarely they give up — not clicks.',
  },
];

export default function NetflixCase() {
  return (
    <div className="ic-wrap">
      {/* HERO */}
      <div className="ic-hero">
        <div>
          <p className="ic-eyebrow">
            Concept prototype <span className="ic-dot">·</span> Intent-driven AI discovery
          </p>
          <h1 className="ic-h1">
            The hardest decision: what to show a tired user,{' '}
            <em>without taking away control.</em>
          </h1>
          <p className="ic-intro">
            My role: independent concept — I designed and prototyped it. Rows
            reflect my past, not my evening, and choosing can take longer than
            watching. No shipped numbers to claim: I would measure time-to-play
            and abandonment, not clicks.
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
                <span className="ic-url">Discovery concept — intent first</span>
              </div>
              <div className="ic-screen">
                <img
                  src="/lab/decision-fatigue-poster.jpg"
                  alt="Intent-first streaming prototype — a “What’s the feeling?” intake with mood chips over a familiar title backdrop"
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
              Choosing takes longer <em>than watching.</em>
            </h2>
          </div>
          <div className="ic-paras">
            <p>
              As a daily user I noticed it in myself: rows reflect my past,
              not my evening, and scrolling creates fatigue before the film
              starts. I do not need more choice. I need a confident shortlist.
            </p>
            <p>
              The stake is quiet churn — when choosing takes longer than
              watching, the evening ends with nothing played. The metrics I
              would move are time-to-play and abandonment: how fast a tired
              user presses play, and how rarely they give up.
            </p>
            <p>
              My investigation was honest and small: my own evenings as a
              daily user, then what Netflix is already testing — an AI
              Discover theme picker on TV and natural-language mood search
              on iOS. The gap I saw: neither starts from tonight’s intent,
              and neither carries a rejection across home and discovery.
            </p>
          </div>
        </div>
      </section>

      {/* DECISION */}
      <section className="ic-section">
        <div className="ic-secgrid ic-flip">
          <div>
            <div className="ic-pen-panel">
              <div className="ic-frame ic-frame-img ic-frame-tall">
                <img
                  src="/lab/decision-fatigue-poster.jpg"
                  alt="The prototype intake — mood chips suggest titles based on how the evening feels, catalog visible underneath"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
          <div>
            <p className="ic-eyebrow">The call I made</p>
            <h2 className="ic-h2">
              No search bar. <em>Intent first.</em>
            </h2>
            <div className="ic-paras ic-paras-under">
              <p>
                An intake field and mood chips suggest titles based on how
                the evening feels, while the catalog stays visible underneath
                — guidance without taking the shelf away.
              </p>
              <p>
                The constraint I set myself: a perception prototype, not a
                live AI system — the 80/20 split
                is deliberate — mood chips answer instantly, no LLM — so the
                interaction has to feel right before any AI is added.
              </p>
              <p>
                Show the reason for each title, earn trust, reduce scroll
                fatigue. Voice on TV, typing on phone, same intent model.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* RESULT — concept status, stated honestly */}
      <section className="ic-section">
        <div className="ic-secgrid">
          <div>
            <p className="ic-eyebrow">What I would measure</p>
            <h2 className="ic-h2">
              A prototype that asks <em>before it recommends.</em>
            </h2>
            <div className="ic-paras ic-paras-under">
              <p>
                This is a concept prototype, not shipped product and not
                client work — no usage numbers exist, so none are claimed.
                What it proves is the interaction: intent in human words, a
                shortlist with reasons, one-tap tuning. What I learned:
                guidance only earns trust when the shelf stays visible and
                every title says why it fits tonight.
              </p>
              <p>
                Netflix is testing in this direction — an AI Discover theme
                picker on TV and natural-language mood search on iOS. Where I
                would go further: sync rejections across home and discovery,
                and measure time-to-play and abandonment, not clicks.
              </p>
            </div>
          </div>
          <div>
            <div className="ic-vcard">
              <div className="ic-browser">
                <div className="ic-chrome" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <span className="ic-url">Concept prototype — not affiliated with Netflix</span>
                </div>
                <div className="ic-screen">
                  <img
                    src="/lab/decision-fatigue-poster.jpg"
                    alt="Intent-first discovery concept — mood intake over the catalog"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATEMENT — her own concept line, not a quote */}
      <div className="ic-quote-sec">
        <div className="ic-quote-card">
          <p className="ic-eyebrow ic-eyebrow-light">Concept prototype</p>
          <blockquote className="ic-quote">
            Can streaming start with intent{' '}
            <em>instead of endless browsing?</em>
          </blockquote>
          <p className="ic-quote-meta">
            Independent concept by Iryna Sheremeta — not affiliated with Netflix
          </p>
        </div>
      </div>

      {/* CLOSING : built-with line only, centred (same as Isabelle). */}
      <div className="ic-closing">
        <p className="ic-builtwith">
          <strong>Built with:</strong> Antigravity · React · Motion · OKLCH colour system
        </p>
      </div>
    </div>
  );
}

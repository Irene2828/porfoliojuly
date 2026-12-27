import React from 'react';

/* BuyUkrainian.ca case-study page (chart row 45, 2026-12-09): the
   Isabelle case-page format with this case's existing content — the
   /hire case story steps. Every line traces to those steps; the
   Challenge / Decision / Result bullets are the steps' own sentences
   with punctuation-level joins only. The store count is deliberately
   not restated: the site's own pages disagree on it (28 on /hire, 34
   in Build Lab), so no number is carried into this page.
   The H1 (chart row 46, 2026-12-09) raises the hardest decision —
   the approval gate — into the same "The hardest decision was…"
   lead frame as the other two cases, built only from this page's
   own substance (the Decision heading's line, verbatim). */

const ROWS: { num: string; title: string; body: string }[] = [
  {
    num: '01',
    title: 'No dead ends',
    body: 'Land, explore, act — no dead ends. An interactive map with a “Recently added” strip, search, and province and category filters that open upward so nothing is cut off. A store card carries the products, directions and share — every screen answers “what do I do next”.',
  },
  {
    num: '02',
    title: 'Edits wait for approval',
    body: 'Anyone can add a missing store in one form; the submit always ends in a visible thank-you or a specific error — never silence. Owners suggest edits from their card, but the live card does not change until the edit is approved. A removal request never deletes anything — it flags the card for review. Duplicates are caught before they become a second listing.',
  },
  {
    num: '03',
    title: 'One inbox runs the whole site',
    body: 'One inbox runs the whole site: pending stores, suggested edits shown as a field-by-field diff, deletion flags. And an email for every event, the moment it happens — two real stores once sat unseen in the queue for days. That gap is what the notifications fixed.',
  },
  {
    num: '04',
    title: 'Edge cases, handled',
    body: 'An address that cannot be geocoded is accepted but flagged for review, not pinned to the middle of Canada. A suggested edit that leaves a field empty means “unchanged” — approving it can never wipe data. When the database connection broke, the public site stayed up on a fallback path while the admin side was repaired.',
  },
];

const CHALLENGE = [
  'Ukrainian-made products are sold in stores all across Canada, but there was no one place to find them.',
  'A directory like this dies without fresh data — so the real product is not the map. It is the flows that keep the map alive.',
  'Two real stores once sat unseen in the queue for days.',
];

const DECISION = [
  'Land, explore, act — no dead ends. An interactive map with a “Recently added” strip, search, and province and category filters that open upward so nothing is cut off.',
  'Anyone can add a missing store in one form; owners suggest edits from their card, but the live card does not change until the edit is approved.',
  'A removal request never deletes anything — it flags the card for review. Duplicates are caught before they become a second listing.',
];

const RESULT = [
  'One inbox runs the whole site: pending stores, suggested edits shown as a field-by-field diff, deletion flags — and an email for every event, the moment it happens.',
  'An address that cannot be geocoded is accepted but flagged for review, not pinned to the middle of Canada; an edit that leaves a field empty can never wipe data.',
  'Live today: I scoped it, designed the flows, built it — and I still run it. The community feeds it, one person operates it.',
];

export default function BuyUkrainianCase() {
  return (
    <div className="ic-wrap">
      {/* HERO */}
      <div className="ic-hero">
        <div>
          <p className="ic-eyebrow">
            Live product <span className="ic-dot">·</span> Community
          </p>
          <h1 className="ic-h1">
            The hardest decision was not building the map. It was{' '}
            <em>what could change it: nothing changes until it is approved.</em>
          </h1>
          <p className="ic-intro">
            My role: I scoped it, designed the flows, built it — and I still
            run it. Ukrainian-made products are sold in stores all across
            Canada, but there was no one place to find them. Live today: the
            community feeds it, one person operates it.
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
                <span className="ic-url">buyukrainian.ca</span>
              </div>
              <div className="ic-screen">
                <img
                  src="/assets/buyukrainian-desktop.jpg"
                  alt="BuyUkrainian.ca — interactive map of stores selling products made in Ukraine"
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
              No one place <em>to find them.</em>
            </h2>
          </div>
          <div className="ic-paras">
            {CHALLENGE.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>

        <div className="ic-ba-panel">
          <div className="ic-ba-grid">
            <div className="ic-ba-card ic-ba-old">
              <p className="ic-ba-tag">Before — no directory</p>
              <h3 className="ic-ba-h">Stores scattered across Canada</h3>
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
              <p className="ic-ba-tag">After — one map</p>
              <h3 className="ic-ba-h">Every store on one map</h3>
              <div className="ic-frame ic-frame-img">
                <img
                  src="/assets/buyukrainian-desktop.jpg"
                  alt="BuyUkrainian.ca — the map of Ukrainian stores across Canada"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
          <p className="ic-ba-note">
            <strong>Live today.</strong> The community feeds it, one person
            operates it — and anyone can add a missing store.
          </p>
        </div>
      </section>

      {/* DECISION */}
      <section className="ic-section">
        <div className="ic-secgrid ic-flip">
          <div>
            <div className="ic-vcard">
              <div className="ic-browser">
                <div className="ic-chrome" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <span className="ic-url">buyukrainian.ca — mobile</span>
                </div>
                <div className="ic-screen">
                  <img
                    src="/assets/buyukrainian-mobile.jpg"
                    alt="BuyUkrainian.ca on mobile — the map and a store card with products, directions and share"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
          <div>
            <p className="ic-eyebrow">The call I made</p>
            <h2 className="ic-h2">
              Nothing changes <em>until it is approved.</em>
            </h2>
            <div className="ic-paras ic-paras-under">
              {DECISION.map((p, i) => (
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
              One inbox <em>runs the whole site.</em>
            </h2>
          </div>
          <div className="ic-paras">
            {RESULT.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* STATEMENT — her own words from the case story, not a quote */}
      <div className="ic-quote-sec">
        <div className="ic-quote-card">
          <p className="ic-eyebrow ic-eyebrow-light">Live today</p>
          <blockquote className="ic-quote">
            I scoped it, designed the flows, built it — and I still run it: the
            community feeds it, <em>one person operates it.</em>
          </blockquote>
          <p className="ic-quote-meta">BuyUkrainian.ca — a live product of my own</p>
        </div>
      </div>

      {/* CLOSING : built-with line only, centred (same as Isabelle). */}
      <div className="ic-closing">
        <p className="ic-builtwith">
          <strong>Built with:</strong> Codex · Antigravity · Figma
        </p>
      </div>
    </div>
  );
}

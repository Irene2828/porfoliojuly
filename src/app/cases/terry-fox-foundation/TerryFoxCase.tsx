import React from 'react';
import { CASE_STUDIES } from '../../v2/components/caseStudyContent';

/* Terry Fox Foundation case-study page (chart row 45, 2026-12-09):
   the Isabelle case-page format with this case's existing content —
   the approved modal text in caseStudyContent.ts, the homepage
   caption, and the /hire case story. No invented numbers, quotes or
   claims. The closing card carries her own approved result lines as
   a statement — the Foundation gave no quote, so none is implied. */

const study = CASE_STUDIES.find((c) => c.id === 'terry')!;
const challengeAll = study.sections.find((s) => s.label === 'Challenge')!.bullets;
const decision = study.sections.find((s) => s.label === 'Decision')!.bullets;
const result = study.sections.find((s) => s.label === 'Result')!.bullets;

/* The rejected alternatives (chart row 46, 2026-12-09): the last
   two Challenge bullets are not constraints — they are options she
   weighed and set aside, so on this page they move into Decision,
   framed as such. The wording is the Challenge text itself with
   only the framing added; nothing is invented. The shared modal
   content in caseStudyContent.ts keeps its original arrangement. */
const challenge = [challengeAll[0]];
const ALTERNATIVES = [
  'Hiring freelancers for every small change was weighed and set aside — a charity cannot hire freelancers for every small change.',
  'Handing volunteers the design itself was weighed and set aside — it risked the one thing the Foundation cannot afford to lose: a consistent, recognizable brand.',
];

const ROWS: { num: string; title: string; body: string }[] = [
  {
    num: '01',
    title: 'The design is locked into the system',
    body: decision[0],
  },
  {
    num: '02',
    title: 'The wrong result is impossible',
    body: decision[1],
  },
  {
    num: '03',
    title: 'Real use shaped the tool',
    body: decision[2],
  },
  {
    num: '04',
    title: 'Posters in seconds',
    body: result[1],
  },
];

export default function TerryFoxCase() {
  return (
    <div className="ic-wrap">
      {/* HERO */}
      <div className="ic-hero">
        <div>
          <p className="ic-eyebrow">
            Poster generator <span className="ic-dot">·</span> Charity foundation
          </p>
          <h1 className="ic-h1">
            The hardest decision was not how to design the poster. It was{' '}
            <em>who gets to make it.</em>
          </h1>
          <p className="ic-intro">
            My role: I designed and built the internal poster tool. Volunteers
            across the country waited days for one poster while every version
            sat with a busy team designer. Now volunteers make on-brand posters
            themselves — hours of repetitive work became custom posters in
            seconds.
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
                <span className="ic-url">Terry Fox Foundation — poster tool</span>
              </div>
              <div className="ic-screen">
                <img
                  src="/assets/poster-tool/01-details-and-download.png"
                  alt="The Terry Fox Foundation poster generator — event details and download"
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
              Every poster waited on <em>one designer.</em>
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
              <p className="ic-ba-tag">Before — by hand in Figma</p>
              <h3 className="ic-ba-h">One poster at a time</h3>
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
              <p className="ic-ba-tag">After — the locked-template tool</p>
              <h3 className="ic-ba-h">One set of details, every format</h3>
              <div className="ic-frame ic-frame-img">
                <img
                  src="/assets/poster-tool/03-templates.png"
                  alt="The poster generator templates — the locked formats"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
          <p className="ic-ba-note">
            <strong>Posters were made by hand in Figma, one at a time.</strong>{' '}
            Volunteers waited days for a single poster, and the designers were
            pulled away from bigger work.
          </p>
        </div>
      </section>

      {/* DECISION */}
      <section className="ic-section">
        <div className="ic-secgrid ic-flip">
          <div>
            <div className="ic-pen-panel">
              <div className="ic-frame ic-frame-img ic-frame-tall">
                <img
                  src="/assets/poster-tool/02-full-editor.png"
                  alt="The poster generator's full editor — placement controls for the posters the simple flow can't cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
          <div>
            <p className="ic-eyebrow">The call I made</p>
            <h2 className="ic-h2">
              Volunteers fill in fields. <em>The brand stays locked.</em>
            </h2>
            <div className="ic-paras ic-paras-under">
              {ALTERNATIVES.map((p, i) => (
                <p key={`alt-${i}`}>{p}</p>
              ))}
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
              Hours of work became <em>posters in seconds.</em>
            </h2>
            <div className="ic-paras ic-paras-under">
              <p>{result[0]}</p>
              <p>{result[2]}</p>
            </div>
          </div>
          <div>
            <div className="ic-vcard">
              <div className="ic-browser">
                <div className="ic-chrome" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <span className="ic-url">Poster tool — templates and preview</span>
                </div>
                <div className="ic-screen">
                  <img
                    src="/terry-fox-desktop-static.png"
                    alt="A Terry Fox Run poster generated by the tool"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATEMENT — her own approved result lines, not a client quote */}
      <div className="ic-quote-sec">
        <div className="ic-quote-card">
          <p className="ic-eyebrow ic-eyebrow-light">What changed</p>
          <blockquote className="ic-quote">
            Volunteers create on-brand posters themselves — hours of repetitive
            work became <em>custom posters in seconds.</em>
          </blockquote>
          <p className="ic-quote-meta">Terry Fox Foundation — poster generator</p>
        </div>
      </div>

      {/* CLOSING : built-with line only, centred (same as Isabelle). */}
      <div className="ic-closing">
        <p className="ic-builtwith">
          <strong>Built with:</strong> Codex · Antigravity · Google Stitch
        </p>
      </div>
    </div>
  );
}

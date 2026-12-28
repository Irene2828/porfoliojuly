'use client';

import { useEffect, useRef } from 'react';
import type { CaseStudy } from './caseStudyContent';

/* Case-study reader for the homepage case screens (chart row 27).
   Follows the site's own modal language (ContactModal): dark panel,
   hairline border, circular close, dim scrim — flat, no shadow.
   The texts come from caseStudyContent.ts (chart row 34: scannable
   bullet sections — Challenge / Decision / Result — under one lead
   line; the facts are the approved row 27 texts). */

export default function CaseStudyModal({
  study,
  onClose,
}: {
  study: CaseStudy | null;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const open = study !== null;

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const t = setTimeout(() => closeRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      /* Focus trap (WCAG 2.2 AA, chart row 38): Tab and Shift+Tab cycle
         inside the panel, so keyboard focus can't wander into the page
         behind the dialog. Focus returns to the invoking card via
         ArcCarousel's closeStudy. */
      if (e.key !== 'Tab' || !panelRef.current) return;
      const focusables = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => el.offsetParent !== null || el === document.activeElement);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      clearTimeout(t);
    };
  }, [open, onClose]);

  if (!study) return null;

  return (
    <div
      className="csm-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="csm-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <style>{`
        .csm-overlay {
          position: fixed; inset: 0; z-index: 2000;
          background: rgba(8, 8, 10, 0.72);
          display: flex; align-items: center; justify-content: center;
          padding: 1.25rem;
          animation: csmFade 0.24s ease both;
        }
        .csm-panel {
          background: var(--ds-ink); color: var(--ds-warm-surface-strong);
          border: 1px solid var(--ds-dark-5); border-radius: 20px;
          width: 100%; max-width: 680px;
          max-height: calc(100dvh - 2.5rem);
          overflow-y: auto; overscroll-behavior: contain;
          position: relative;
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif;
          -webkit-font-smoothing: antialiased;
          animation: csmRise 0.32s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        @keyframes csmFade { from { opacity: 0; } to { opacity: 1; } }
        @keyframes csmRise {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .csm-overlay, .csm-panel { animation: none; }
        }
        .csm-head {
          position: sticky; top: 0; z-index: 2;
          background: var(--ds-ink);
          display: flex; align-items: flex-start; justify-content: space-between;
          gap: 1rem;
          padding: 1.7rem 2.5rem 1.1rem;
        }
        .csm-kicker {
          font-size: 11px; font-weight: 600;
          letter-spacing: 0.14em; text-transform: uppercase;
          color: rgba(244, 241, 236, 0.5);
          margin: 0 0 0.45rem;
        }
        .csm-title { font-size: 27px; line-height: 1.15; margin: 0; }
        /* index.css forces every section h2 to peach serif (0,2,1,
           !important). Outrank it, scoped: the modal title stays the
           page white in Jakarta 500, like the v2 section headings. */
        .csm-overlay .csm-panel h2.csm-title {
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif !important;
          font-weight: 500 !important;
          letter-spacing: -0.015em !important;
          color: var(--ds-warm-surface-strong) !important;
          -webkit-text-fill-color: var(--ds-warm-surface-strong) !important;
        }
        .csm-close {
          flex: none;
          width: 36px; height: 36px; border-radius: 50%;
          background: transparent; border: 1px solid var(--ds-dark-5);
          color: rgba(244, 241, 236, 0.75);
          font-size: 15px; line-height: 1; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          font-family: inherit;
        }
        .csm-close:hover { border-color: var(--ds-peach); color: var(--ds-peach); }
        .csm-close:focus-visible { outline: 2px solid var(--ds-peach); outline-offset: 2px; }
        .csm-body { padding: 0.4rem 2.5rem 2.6rem; }
        .csm-p {
          margin: 0 0 1.15rem;
          font-size: 16px; line-height: 1.7;
        }
        /* The body-text colour lives on one grouped rule, so the lead
           paragraph and the bullets always share it. */
        .csm-p, .csm-li { color: var(--ds-warm-on-dark); }
        .csm-p:last-child { margin-bottom: 0; }
        .csm-lead { font-size: 17.5px; color: var(--ds-warm-on-dark); }
        .csm-builtwith {
          font-size: 13.5px; line-height: 1.6;
          color: rgba(244, 241, 236, 0.55);
          margin: 0 0 1.4rem;
        }
        /* Bullet sections (chart row 34): labels in the kicker's quiet
           system; bullets are a minimal peach dot with a hanging
           indent — the site's list marker, no icon bullets. */
        .csm-section { margin-top: 1.65rem; }
        .csm-section-label {
          font-size: 11px; font-weight: 600;
          letter-spacing: 0.14em; text-transform: uppercase;
          color: rgba(244, 241, 236, 0.5);
          margin: 0 0 0.55rem;
        }
        .csm-list { list-style: none; margin: 0; padding: 0; }
        .csm-li {
          position: relative;
          padding-left: 20px;
          margin-bottom: 0.5rem;
          font-size: 16px; line-height: 1.65;
        }
        .csm-li:last-child { margin-bottom: 0; }
        .csm-li::before {
          content: "•"; position: absolute; left: 3px; top: 0;
          color: var(--ds-peach); font-weight: 700;
        }
        @media (max-width: 760px) {
          .csm-overlay { padding: 0.75rem; }
          .csm-panel { max-height: calc(100dvh - 1.5rem); border-radius: 16px; }
          .csm-head { padding: 1.25rem 1.4rem 0.9rem; }
          .csm-title { font-size: 23px; }
          .csm-body { padding: 0.3rem 1.4rem 1.9rem; }
          .csm-p { font-size: 15.5px; }
          .csm-li { font-size: 15.5px; }
          .csm-lead { font-size: 16.5px; }
        }
      `}</style>

      <div className="csm-panel" ref={panelRef}>
        <div className="csm-head">
          <div>
            <p className="csm-kicker">Case study</p>
            <h2 className="csm-title" id="csm-title">{study.title}</h2>
          </div>
          <button
            type="button"
            ref={closeRef}
            className="csm-close"
            aria-label="Close case study"
            onClick={onClose}
          >
            ✕
          </button>
        </div>
        <div className="csm-body">
          {study.builtWith ? (
            <p className="csm-builtwith">{study.builtWith}</p>
          ) : null}
          <p className="csm-p csm-lead">{study.lead}</p>
          {study.sections.map((section) => (
            <div className="csm-section" key={section.label}>
              <p className="csm-section-label">{{ Challenge: 'Why it mattered', Decision: 'The call I made', Result: 'What changed' }[section.label] ?? section.label}</p>
              <ul className="csm-list">
                {section.bullets.map((bullet) => (
                  <li className="csm-li" key={bullet}>
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

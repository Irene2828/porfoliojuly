'use client';

import { useState } from 'react';
import DustStrip from './DustStrip';

type Status = { kind: 'idle' | 'sending' | 'success' | 'error'; message: string };

export default function ClosingFooter() {
  const [status, setStatus] = useState<Status>({ kind: 'idle', message: '' });
  const [copied, setCopied] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      message: String(data.get('message') ?? ''),
      company: String(data.get('company') ?? ''),
    };
    setStatus({ kind: 'sending', message: 'Sending…' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (res.ok && json.ok) {
        form.reset();
        setStatus({ kind: 'success', message: 'Message sent. I read and reply to every message myself.' });
      } else {
        setStatus({ kind: 'error', message: json.error || 'Could not send. Please try again or email me directly.' });
      }
    } catch {
      setStatus({ kind: 'error', message: 'Could not send. Please try again or email me directly.' });
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText('iryna@irynasheremeta.com');
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <footer className="cf-footer" id="contact">
      <div className="cf-magic-full" aria-hidden="true"><DustStrip /></div>
      <style>{`
        .cf-footer {
          background: #121316;
          color: #f4f1ec;
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif;
          -webkit-font-smoothing: antialiased;
        }
        .cf-wrap {
          /* Same container as the hero (max-width 1440px, 32px sides), so
             the footer's left column starts exactly where the hero's left
             content starts (Iryna, 2026-12-01). The boutique narrowing
             lives on .cf-cols / .cf-bottom inside it. */
          max-width: 1440px;
          margin: 0 auto;
          padding: clamp(72px, 8vw, 104px) 32px 0;
        }
        /* The hero's legacy container sits ~86-91px further right than a
           plain 1440px container at desktop widths; this offset aligns the
           footer block's left edge with the hero's left content edge. */
        .cf-cols { display: flex; gap: clamp(48px, 7.6vw, 110px); max-width: none; margin-left: calc(8vw - 32px); margin-right: calc(8vw - 32px); }
        .cf-left { flex: 1.15; }
        .cf-right { flex: 1; padding-top: 14px; }
        .cf-h {
          margin: 0;
          /* Section-heading font (Iryna, 2026-12-01): same sans as the
             Pricing / FAQ / How I work headings, not the hero serif.
             One touch less bold: 400. */
          font-family: var(--font-body);
          font-weight: 400;
          /* 10% smaller than the original clamp(34px, 3.6vw, 51px) (Iryna, 2026-12-01). */
          font-size: clamp(30.6px, 3.24vw, 45.9px);
          line-height: 1.22;
          color: #f4f1ec;
        }
        /* Apple-style quiet tail on dark (mockup, Iryna, 2026-12-02): only
           the last part of the sentence sits in a quiet tone, the rest
           stays full white. The tone is alpha 0.55, not lower — over the
           #131417 background it resolves to about #8f8e8c, a measured
           contrast of 5.6:1, which passes WCAG AA (4.5:1) at any size. */
        .cf-h .cf-q { color: rgba(244, 241, 236, 0.55); }
        .cf-h .cf-fix-word { color: #f4f1ec; }
        /* Quiet tail of the same sentence (Iryna, 2026-12-03): after a
           comma, on its own row but inside the same paragraph - inline,
           no block gap. */
        .cf-h .cf-sub { color: rgba(244, 241, 236, 0.55); }
        .cf-h .cf-fix {
          display: block;
          width: fit-content;
          margin-top: 0.95em;
          /* Same as the headline sentence (Iryna, 2026-12-01): same sans,
             same weight, no italic serif. */
          font-family: inherit;
          font-weight: inherit;
          font-style: normal;
          color: inherit;
          /* Underline removed (Iryna, 2026-12-02). */
          border-bottom: none;
          padding-bottom: 2px;
        }
        .cf-cta-label {
          margin-top: 0;
          margin-bottom: 20px;
          font-size: 13px; letter-spacing: 0.26em; font-weight: 600;
          background: linear-gradient(315deg, #d6b792 0%, #f2908f 100%);
          -webkit-background-clip: text; background-clip: text;
          -webkit-text-fill-color: transparent; color: transparent;
        }
        .cf-cta-label .cf-arr { margin-left: 8px; }
        .cf-cta-label .cf-arr { color: #f2908f; -webkit-text-fill-color: #f2908f; }
        .cf-intro { font-size: 17.5px; line-height: 1.6; color: #c9c7c2; max-width: 460px; margin: 0; }
        .cf-intro b { color: #fff; font-weight: 600; }
        .cf-form { margin-top: 38px; }
        .cf-field { margin-bottom: 26px; }
        .cf-field label {
          display: block;
          font-size: 11px; letter-spacing: 0.22em; font-weight: 600; color: #9d9b96;
          margin-bottom: 9px;
        }
        .cf-field input, .cf-field textarea {
          width: 100%;
          background: transparent;
          border: none;
          border-bottom: 1px solid rgba(244,241,236,0.28);
          border-radius: 0;
          padding: 0 0 10px;
          font: inherit;
          font-size: 16px;
          color: #f4f1ec;
          outline: none;
          resize: none;
        }
        .cf-field input:focus, .cf-field textarea:focus { border-bottom-color: rgba(244,241,236,0.65); }
        .cf-field input::placeholder, .cf-field textarea::placeholder { color: rgba(244,241,236,0.38); }
        .cf-honeypot { position: absolute; left: -9999px; width: 1px; height: 1px; opacity: 0; }
        .cf-btn {
          margin: 8px auto 0;
          display: block;
          width: 78%;
          min-width: 340px;
          /* Brand peach gradient, same as the hero CTA (Iryna, 2026-12-01:
             gradient again, not frosted white). Size stays large. */
          background: linear-gradient(315deg, #d6b792 0%, #f2908f 100%);
          color: #121316;
          font: inherit;
          font-size: 12.5px; font-weight: 600; letter-spacing: 0.2em;
          padding: 16px 34px;
          border: 1px solid rgba(0, 0, 0, 0.06);
          border-radius: 999px;
          cursor: pointer;
        }
        .cf-btn:hover { background: linear-gradient(315deg, #e0c19d 0%, #f59d9c 100%); }
        .cf-btn[disabled] { opacity: 0.65; cursor: default; }
        .cf-status { margin-top: 18px; font-size: 14.5px; line-height: 1.5; }
        .cf-status-success { color: #a8d5a2; }
        .cf-status-error { color: #f0a3a3; }
        /* Centred under the SEND MESSAGE button above it (Iryna, 2026-12-01). */
        .cf-alt { margin-top: 22px; font-size: 14px; letter-spacing: 0.04em; color: #9d9b96; text-align: center; }
        .cf-copy {
          background: none; border: none; padding: 0; cursor: pointer;
          font: inherit; font-size: 14px;
          /* Subtle, not clean white (Iryna, 2026-12-01): same muted tone
             as the "Prefer email?" text around it. */
          color: #9d9b96; text-decoration: underline; text-underline-offset: 3px;
        }
        .cf-copy:hover { color: #c9c7c2; }
        .cf-bottom {
          max-width: none;
          margin-left: calc(8vw - 32px);
          margin-right: calc(8vw - 32px);
          margin-top: clamp(64px, 7vw, 96px);
          border-top: 1px solid rgba(244,241,236,0.14);
          padding: 26px 0 30px;
          /* Only the LinkedIn icon + © line, right side (Iryna, 2026-12-01). */
          display: flex; justify-content: center; align-items: center; gap: 14px; flex-wrap: wrap;
          font-size: 11.5px; letter-spacing: 0.22em; color: #8a8883; font-weight: 500;
        }
        .cf-li { color: #8a8883; display: inline-flex; }
        .cf-li:hover { color: #c9c7c2; }
        .cf-copy-line { letter-spacing: 0.08em; text-transform: none; }
        /* Large screens (mockup, Iryna, 2026-12-02): the contact section
           widens with the hero and header — the wrap spans the full layout
           width and the columns take the same wide box, so the left edge
           stays on the hero headline's line and the form reaches the
           hero's right edge. Solved from measured rendered edges. */
        @media (min-width: 821px) and (max-width: 1499px) {
          .cf-cols { max-width: 1210.88px; margin-left: auto; margin-right: auto; }
          .cf-bottom { max-width: 1210.88px; margin-left: auto; margin-right: auto; }
        }
        @media (min-width: 1500px) and (max-width: 1699px) {
          .cf-cols { margin-left: 81px; margin-right: 81px; }
          .cf-bottom { margin-left: 81px; margin-right: 81px; }
        }
        @media (min-width: 1700px) {
          .cf-wrap { max-width: none; padding-left: 0; padding-right: 0; }
          .cf-cols { max-width: 1479.68px; margin-left: auto; margin-right: auto; }
          .cf-bottom { max-width: 1479.68px; margin-left: auto; margin-right: auto; }
        }
        /* Constellation flows through the whole contact section
           (Iryna, 2026-12-03): no divider - the field fades in gradually
           from transparent so there is no hard edge. The same field was
           removed from the pricing strip, which stays clean dark. */
        .cf-footer { position: relative; }
        .cf-magic-full {
          position: absolute; inset: 0; overflow: hidden; pointer-events: none;
          -webkit-mask-image: linear-gradient(to bottom, transparent 26%, black 74%);
          mask-image: linear-gradient(to bottom, transparent 26%, black 74%);
        }
        .cf-wrap { position: relative; }
        .cf-bottom { border-top: none; }
        /* Mobile contact: no letters, no dots in the field (Iryna,
           2026-12-03) - they distract on the narrow screen; the lines
           and question marks stay. Desktop keeps everything. */
        @media (max-width: 820px) {
          .cf-magic-full .ds-word { display: none !important; }
          .cf-magic-full .ds-field circle { display: none !important; }
          .cf-magic-full .ds-qm { display: none !important; }
          /* The field lives only in the top band of the section on
             mobile (Iryna, 2026-12-03): the top lines are fine, but
             nothing may cross the form fields below. */
          .cf-magic-full {
            height: 36%;
            bottom: auto;
            -webkit-mask-image: linear-gradient(to bottom, transparent 0%, black 22%, black 55%, transparent 98%);
            mask-image: linear-gradient(to bottom, transparent 0%, black 22%, black 55%, transparent 98%);
          }
        }
        @media (max-width: 900px) {
          .cf-cols { flex-direction: column; margin-left: 0; margin-right: 0; }
          /* Mobile: the LinkedIn icon and © line sit centred, not at the
             right edge (Iryna, 2026-12-02). Desktop keeps them right. */
          .cf-bottom { margin-left: 0; margin-right: 0; justify-content: center; }
          /* Mobile only (mockup, Iryna, 2026-12-02): the pink label sits too
             close to "Let's fix that." — ×3 air was 156px, she asked 20% less
             → 125px. */
          .cf-cta-label { margin-top: 125px; }
          .cf-right { padding-top: 0; }
          .cf-btn { width: 100%; min-width: 0; }
        }
      `}</style>
      <div className="cf-wrap" data-reveal>
        <div className="cf-cols">
          <div className="cf-left">
            <h2 className="cf-h">
              Stop envisioning <span className="cf-q">how your website or automation should look.</span>
              <br />
              <span className="cf-fix">Let me build it for you,<br /><span className="cf-sub">end-to-end.</span></span>
            </h2>
          </div>
          <div className="cf-right">
            <div className="cf-cta-label">
              SEND YOUR PROBLEM MY WAY <span className="cf-arr" aria-hidden="true">&darr;</span>
            </div>
            <p className="cf-intro">
              Tell me what you need built or fixed. I read and reply to every message myself.
            </p>
            <form className="cf-form" onSubmit={handleSubmit}>
              <div className="cf-field">
                <label htmlFor="cf-name">YOUR NAME</label>
                <input id="cf-name" name="name" type="text" autoComplete="name" required />
              </div>
              <div className="cf-field">
                <label htmlFor="cf-email">YOUR EMAIL</label>
                <input id="cf-email" name="email" type="email" autoComplete="email" required />
              </div>
              <div className="cf-field">
                <label htmlFor="cf-message">MESSAGE</label>
                <textarea id="cf-message" name="message" rows={3} required />
              </div>
              <input
                className="cf-honeypot"
                type="text"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />
              <button className="cf-btn" type="submit" disabled={status.kind === 'sending'}>
                SEND MESSAGE
              </button>
              {status.kind === 'success' || status.kind === 'error' ? (
                <div className={`cf-status cf-status-${status.kind}`} role="status">
                  {status.message}
                </div>
              ) : null}
              <div className="cf-alt">
                Prefer email?{' '}
                <button className="cf-copy" type="button" onClick={copyEmail}>
                  {copied ? 'Copied' : 'Copy email'}
                </button>
              </div>
            </form>
          </div>
        </div>
        <div className="cf-bottom">
          <a
            className="cf-li"
            href="https://www.linkedin.com/in/iryna-sheremeta-643316414"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.55V9h3.57v11.45z" />
            </svg>
          </a>
          <div className="cf-copy-line">&copy; 2026 Iryna Sheremeta</div>
        </div>
      </div>
    </footer>
  );
}

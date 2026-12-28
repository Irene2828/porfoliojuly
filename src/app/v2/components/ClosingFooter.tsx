'use client';

import { useState } from 'react';

type Status = { kind: 'idle' | 'sending' | 'success' | 'error'; message: string };

export default function ClosingFooter({ pdLink = false, pdVariant = false }: { pdLink?: boolean; pdVariant?: boolean }) {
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
        try {
          const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
          [880, 1318.5].forEach((f, i) => {
            const o = ctx.createOscillator(); const g = ctx.createGain();
            o.frequency.value = f; o.type = 'sine';
            g.gain.setValueAtTime(0.12, ctx.currentTime + i * 0.12);
            g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.12 + 0.35);
            o.connect(g); g.connect(ctx.destination);
            o.start(ctx.currentTime + i * 0.12); o.stop(ctx.currentTime + i * 0.12 + 0.4);
          });
        } catch {}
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
      <style>{`
        .cf-footer {
          background: var(--ds-ink);
          color: var(--ds-warm-surface-strong);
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
          /* The full About Me headline treatment (Iryna, 2026-12-08,
             correction): this headline takes the .am-h spec whole —
             Plus Jakarta Sans, weight 500, line-height 1.08, the
             .am-h size clamp below — not just colours and size. It
             was the Cormorant display serif at 350 / 0.935 (row 37)
             with a 0.8px per-span stroke and -0.01em tracking of its
             own; the stroke is gone (About Me has none) and no
             letter-spacing is declared here, so the shared h1-h6
             rule in index.css supplies -0.02em, exactly as .am-h
             renders. */
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif;
          font-weight: 500;
          font-size: clamp(29.94px, 3.2928vw, 46.4px);
          line-height: 1.08;
          /* Base tone is white (2026-12-08); the spans below carry
             both tones explicitly. */
          color: var(--ds-surface);
        }
        /* Desktop 15% smaller (Iryna, 2026-12-08): the whole size
           clamp scaled by 0.85 at >=821px — 46.4px renders 39.44px.
           Mobile (<=820px) keeps the clamp above. Font, weight,
           line-height, tracking and the span tones are untouched. */
        @media (min-width: 821px) {
          .cf-h { font-size: clamp(25.449px, 2.79888vw, 39.44px); }
        }
        /* Tone split follows the OLD emphasis spans, not sentences
           (Iryna, 2026-12-08, second correction): the two spans that
           were peach var(--ds-peach) before today's changes — "Stop
           envisioning" and "Let me build it for you," — are now pure
           white var(--ds-surface); everything else is the quiet grey this
           headline carried in its loved earlier version (verified
           2026-12-08 from her screenshot + git history at 1369e98 /
           baf3f6f): rgba(244, 241, 236, 0.55) — var(--ds-warm-surface-strong) at alpha
           0.55 over the dark ground, resolving to about var(--ds-warm-faint).
           The solid var(--ds-header-title) shipped earlier the same day was a
           different, lighter and cooler grey — replaced. No peach
           in the headline anymore. (Class names are historical:
           .cf-peach carries white, .cf-q the grey, .cf-fix white
           with its nested .cf-sub in grey.) */
        .cf-h .cf-peach { color: var(--ds-surface); }
        .cf-h .cf-q { color: rgba(244, 241, 236, 0.55); }
        .cf-h .cf-fix-word { color: var(--ds-warm-surface-strong); }
        /* No text stroke on this headline (Iryna, 2026-12-08): the
           0.8px per-span stroke from earlier today is removed — the
           About Me treatment it now mirrors has none, and the global
           h1-h6 rule already zeroes the h2's own stroke, which the
           spans inherit. */
        /* Quiet tail of the same sentence (Iryna, 2026-12-03): after a
           comma, on its own row but inside the same paragraph - inline,
           no block gap. */
        .cf-h .cf-sub { color: rgba(244, 241, 236, 0.55); }
        .cf-h .cf-fix {
          display: block;
          width: fit-content;
          margin-top: 0.95em;
          /* Same as the headline sentence (Iryna, 2026-12-01): inherits
             the headline's family and weight (Plus Jakarta Sans 500
             since the About Me treatment, 2026-12-08), no italic. */
          font-family: inherit;
          font-weight: inherit;
          font-style: normal;
          /* White var(--ds-surface) (Iryna, 2026-12-08): this block carries
             "Let me build it for you," — one of the two old peach
             emphasis spans, now white; its nested .cf-sub tail
             ("end-to-end.") carries the quiet grey
             rgba(244, 241, 236, 0.55). */
          color: var(--ds-surface);
          /* Underline removed (Iryna, 2026-12-02). */
          border-bottom: none;
          padding-bottom: 2px;
        }
        .cf-cta-label {
          margin-top: 0;
          margin-bottom: 20px;
          font-size: 13px; letter-spacing: 0.26em; font-weight: 600;
          /* Back to brand peach (Iryna, 2026-12-08): text and arrow in
             var(--ds-peach), in harmony with the gradient button; size and
             letter-spacing unchanged from the grey era. */
          color: var(--ds-peach);
        }
        /* Eyebrow chip over the form column (Iryna, 2026-12-06): the
           shared section-chip system, dark-ground variant. */
        .cf-eyebrow {
          display: inline-flex; align-items: center;
          margin: 0 0 18px; padding: 4px 10px;
          border: 1px solid rgba(255, 255, 255, 0.28); border-radius: 999px;
          background: transparent;
          font-size: 10px; font-weight: 600; letter-spacing: 0.14em;
          text-transform: uppercase; line-height: 1.2; color: var(--ds-header-title);
        }
        .cf-cta-label .cf-arr { margin-left: 8px; }
        .cf-cta-label .cf-arr { color: var(--ds-peach); -webkit-text-fill-color: var(--ds-peach); }
        /* Letter-spacing: body's inherited -0.011em plus a very slight
           +0.01em opening (Iryna, 2026-12-07) = -0.001em. */
        .cf-intro { font-size: 17.5px; line-height: 1.6; letter-spacing: -0.001em; color: var(--ds-warm-on-dark); max-width: 460px; margin: 0; }
        .cf-intro b { color: var(--ds-surface); font-weight: 600; }
        .cf-form { margin-top: 38px; scroll-margin-top: 96px; }
        .cf-field { margin-bottom: 26px; }
        .cf-field label {
          display: block;
          font-size: 11px; letter-spacing: 0.22em; font-weight: 600; color: var(--ds-closing-grey);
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
          color: var(--ds-warm-surface-strong);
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
             gradient again, not frosted white). Text size and letter
             spacing match the price-card buttons (Iryna, 2026-12-06):
             14.5px / 0.0079em, up from 12.5px / 0.2em. */
          background: linear-gradient(315deg, var(--ds-gold) 0%, var(--ds-peach) 100%);
          color: var(--ds-ink);
          font: inherit;
          font-size: 14.5px; font-weight: 600; letter-spacing: 0.0079em;
          padding: 16px 34px;
          border: 1px solid rgba(0, 0, 0, 0.06);
          border-radius: 999px;
          cursor: pointer;
        }
        .cf-btn:hover { background: linear-gradient(315deg, var(--ds-gold-light) 0%, var(--ds-cta-peach-1) 100%); }
        .cf-btn[disabled] { opacity: 0.65; cursor: default; }
        /* Send icon inside the submit (Iryna, 2026-12-06): the label and
           the drawn paper plane sit in one inline-flex row, the same
           0.45rem gap pattern as the site's ↗ buttons. */
        .cf-btn-in { display: inline-flex; align-items: center; gap: 0.45rem; }
        .cf-status { margin-top: 18px; font-size: 14.5px; line-height: 1.5; }
        .cf-status-success { color: var(--ds-success-soft); }
        .cf-status-error { color: var(--ds-error-soft); }
        /* Centred under the SEND MESSAGE button above it (Iryna, 2026-12-01). */
        .cf-alt { margin-top: 22px; font-size: 14px; letter-spacing: 0.04em; color: var(--ds-closing-grey); text-align: center; }
        .cf-copy {
          background: none; border: none; cursor: pointer;
          /* Touch target (WCAG 2.2 AA 2.5.8, chart row 38): padding grows
             the hit area past 24px tall; the negative margins hand the
             space back, so the line's layout is pixel-identical. */
          padding: 5px 4px; margin: -5px -4px;
          font: inherit; font-size: 14px;
          /* Subtle, not clean white (Iryna, 2026-12-01): same muted tone
             as the "Prefer email?" text around it. */
          color: var(--ds-closing-grey); text-decoration: underline; text-underline-offset: 3px;
        }
        .cf-copy:hover { color: var(--ds-warm-on-dark); }
        .cf-bottom {
          max-width: none;
          margin-left: calc(8vw - 32px);
          margin-right: calc(8vw - 32px);
          margin-top: clamp(64px, 7vw, 96px);
          border-top: 1px solid rgba(244,241,236,0.14);
          padding: 26px 0 30px;
          /* Only the LinkedIn icon + © line, right side (Iryna, 2026-12-01). */
          display: flex; justify-content: center; align-items: center; gap: 14px; flex-wrap: wrap;
          font-size: 11.5px; letter-spacing: 0.22em; color: var(--ds-closing-grey-2); font-weight: 500;
        }
        /* 4px padding takes the 17px icon link to a 25px touch target
           (WCAG 2.2 AA 2.5.8, chart row 38); the glyph doesn't move. */
        .cf-li { color: var(--ds-closing-grey-2); display: inline-flex; padding: 4px; }
        .cf-li:hover { color: var(--ds-warm-on-dark); }
        .cf-copy-line { letter-spacing: 0.08em; text-transform: none; }
        /* Product Designer page link (Iryna, 2026-12-09): homepage
           footer only, passed in as a prop — the same quiet bottom-row
           treatment as the © line (0.08em, sentence case), 4px padding
           for the touch target like .cf-li. */
        .cf-pd-link { color: var(--ds-closing-grey-2); text-decoration: none; letter-spacing: 0.08em; text-transform: none; padding: 4px; }
        .cf-pd-link:hover { color: var(--ds-warm-on-dark); }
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
          /* Track the section wraps' content box exactly (Iryna,
             2026-12-06): the wraps are max-width 1584px with 52px side
             padding, so their content is 1479.68px — but in the
             1700–1742px band the page's 1.1 zoom leaves less than
             1584px of layout width, the wraps narrow, and these boxes
             used to stay wide. width: calc(100% - 104px) narrows them
             with the wraps in that band; the 1479.68px cap keeps the
             established box at wider screens. */
          .cf-cols { width: calc(100% - 104px); max-width: 1479.68px; margin-left: auto; margin-right: auto; }
          .cf-bottom { width: calc(100% - 104px); max-width: 1479.68px; margin-left: auto; margin-right: auto; }
        }
        @media (max-width: 900px) {
          .cf-cols { flex-direction: column; margin-left: 0; margin-right: 0; }
          /* Mobile: the LinkedIn icon and © line sit centred, not at the
             right edge (Iryna, 2026-12-02). Desktop keeps them right. */
          .cf-bottom { margin-left: 0; margin-right: 0; justify-content: center; }
          /* Mobile only (mockup, Iryna, 2026-12-02): the pink label sits too
             close to "Let's fix that." — ×3 air was 156px, she asked 20% less
             → 125px. */
          /* The 125px of air now sits above the chip + label group. */
          .cf-eyebrow { margin-top: 125px; }
          .cf-cta-label { margin-top: 0; }
          .cf-right { padding-top: 0; }
          .cf-btn { width: 100%; min-width: 0; }
        }
        /* Mobile only (Iryna, 2026-12-06): half the air between the
           footer headline and the CONTACT chip. At 390px the rendered
           gap measured 173px — the stacked columns' 48px flex gap plus
           the 125px chip margin parked in the ≤900px block above. The
           margin drops to 38.5px, so the rendered gap at 390px halves
           to 86.5px. Widths above 820px keep the values they had. */
        @media (max-width: 820px) {
          .cf-eyebrow { margin-top: 38.5px; }
          /* Mobile button text +2px (Iryna, 2026-12-08): the Send
             message submit takes the same +2px bump as the hero
             primary CTA (14.47 → 16.47px there), so the primary
             buttons share one text style on phones: 14.5 → 16.5px
             here. Desktop keeps 14.5px. */
          .cf-btn { font-size: 16.5px; }
        }
      `}</style>
      <div className="cf-wrap">
        <div className="cf-cols">
          <div className="cf-left">
            {pdVariant && <span className="cf-eyebrow">Contact me</span>}
            <h2 className="cf-h">
              {pdVariant ? (
                /* PD footer headline (fix #15, Iryna 2026-12-09
                   17:41): her words for a hiring team replace the
                   freelance headline on /product-designer only —
                   first sentence in the footer's ink, the last in
                   the quiet grey the "end-to-end." span carries
                   (.cf-sub, #8E8C8B under .pd-page). Same size,
                   weight and line-height: the .cf-h/.cf-fix
                   treatment is untouched. */
                /* Fix #16 (Iryna, 2026-12-09 18:51): the grey moves
                   into the middle of the sentence — "someone to
                   ship design intent" takes the silver grey
                   (.cf-mid, #8E8C8B under .pd-page) while "Need"
                   and "?" keep the dark ink; and the tail returns
                   to black on its own line with doubled air above
                   it (.cf-tail under .pd-page in page.tsx). */
                <span className="cf-fix">Need someone to <span className="cf-mid"><span className="cf-key">ship design intent</span>, <span className="cf-row2">not just the mockup?</span></span><span className="cf-tail"><span className="cf-tail-ink">Let&rsquo;s talk.</span></span></span>
              ) : (
                <>
                  <span className="cf-peach">Stop envisioning</span> <span className="cf-q">how your website or automation should look.</span>
                  <br />
                  <span className="cf-fix">Let me build it for you,<br /><span className="cf-sub">end-to-end.</span></span>
                </>
              )}
            </h2>
          </div>
          <div className="cf-right">
            {/* Eyebrow cut on /product-designer only
                (Iryna, 2026-12-09): no "CONTACT ME" chip there;
                every other footer keeps "CONTACT" (the chip's
                uppercase treatment comes from .cf-eyebrow). */}
            {!pdVariant && <span className="cf-eyebrow">Contact</span>}
            {/* The peach label is cut on /product-designer only
                (fix #15, Iryna 2026-12-09 17:41); every other
                footer keeps it. */}
            
            {/* Intro cut on /product-designer only
                (Iryna, 2026-12-09); every other footer keeps it. */}
            {!pdVariant && (
              <p className="cf-intro">
                Tell me what you need built or fixed. I read and reply to every message myself.
              </p>
            )}
            <form className="cf-form" id="contact-form" onSubmit={handleSubmit}>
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
                <span className="cf-btn-in">
                  Send message
                  {pdVariant ? (
                    <svg className="cf-arrow" aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'inherit', flexShrink: 0 }}>
                      <line x1="6" y1="18" x2="18" y2="6"></line>
                      <polyline points="8 6 18 6 18 16"></polyline>
                    </svg>
                  ) : (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transform: 'translateY(-0.5px)' }}>
                      <path d="M22 2 L2.5 9.8 L10.5 13.5 L14.8 22 Z" />
                      <path d="M10.5 13.5 L22 2" />
                    </svg>
                  )}
                </span>
              </button>
              {status.kind === 'success' || status.kind === 'error' ? (
                /* Errors announce assertively, success politely
                   (WCAG 2.2 AA, chart row 38). */
                <div
                  className={`cf-status cf-status-${status.kind}`}
                  role={status.kind === 'error' ? 'alert' : 'status'}
                >
                  {status.message}
                </div>
              ) : null}
              <div className="cf-alt">
                
                <button className="cf-copy" type="button" onClick={copyEmail}>
                  {copied ? 'Copied' : 'or copy my email'}  ⧉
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
          {pdLink ? (
            <a className="cf-pd-link" href="/product-designer">Product design engineer</a>
          ) : null}
        </div>
      </div>
    </footer>
  );
}

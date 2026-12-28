"use client";

import React, { useState, useRef, useEffect } from 'react';
import { stories } from '../../about/storiesData';

/* Product Designer About section (fix #15, Iryna 2026-12-09 17:37):
   at her word the section's homepage content (headline, clothing-
   brand paragraph, chain, "Read my story" link) is replaced by the
   /about page's tagline and its four story chips — same story data
   (src/app/about/storiesData.ts), same behaviour: tap opens the
   story popover, chips glide/swap like the hero watermark words,
   reduced motion rests. The section keeps the .am-section shell so
   this page's scoped treatment stands: matte-black ground and the
   doubled top padding (page.tsx). The ABOUT ME eyebrow chip was
   cut on this page only (fix #16, Iryna 2026-12-09 18:50).
   Everything here is scoped under .pd-stories; /about and the
   homepage AboutMe are untouched. */
export default function PdAbout() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const chipsWrapRef = useRef<HTMLDivElement>(null);
  const aboutVideoRef = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = aboutVideoRef.current;
    if (!v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
    }, { threshold: 0.1 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  const swapPausedRef = useRef(false);
  const remeasureRef = useRef<() => void>(() => {});

  /* The same four chips as /about: the Clothing brand story has no
     chip (it is the /about intro) and "The wall" lost its chip in
     2026-12-06; the data stays whole so indices — and with them
     the anchor slots — match /about exactly. */
  const chipless = (label: string) => label === 'Clothing brand' || label === 'The wall';

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpenIndex(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  /* Chip swapping, the /about mechanism verbatim: JS measures each
     item's home anchor, a CSS transform transition glides every
     chip to the next anchor — first swap ~2.5s after load, then
     every ~6.5s; opacity never leaves 1; swapping pauses while a
     popover is open; prefers-reduced-motion: no swapping. */
  useEffect(() => {
    swapPausedRef.current = openIndex !== null;
  }, [openIndex ]);

  useEffect(() => {
    const wrap = chipsWrapRef.current;
    if (!wrap) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const items = Array.from(wrap.querySelectorAll<HTMLElement>('.pd-story-item'));
    if (items.length < 2) return;
    let homes: Array<{ x: number; y: number }> = [];
    let cycle = 0;
    let startTimer = 0;
    let swapInterval = 0;
    let resizeTimer = 0;
    const apply = () => {
      items.forEach((item, i) => {
        const target = homes[(i + cycle) % items.length];
        const home = homes[i];
        if (!target || !home) return;
        let dx = target.x - home.x;
        /* Fix #16 containment: a chip wider than the chip that
           owns its target anchor would overshoot the field's
           edge by the width difference mid-glide, so the glide
           is clamped — every chip stays fully inside the field
           at any width. */
        const chip = item.querySelector<HTMLElement>('.pd-story-chip');
        if (chip) {
          const chipLeft = home.x + chip.offsetLeft;
          dx = Math.max(-chipLeft, Math.min(dx, wrap.clientWidth - chipLeft - chip.offsetWidth));
        }
        item.style.transform = `translate(${dx}px, ${target.y - home.y}px)`;
      });
    };
    const measure = () => {
      homes = items.map((item) => ({ x: item.offsetLeft, y: item.offsetTop }));
      apply();
    };
    remeasureRef.current = measure;
    measure();
    /* Iryna 2026-12-27: do not start swapping on page load.
       The cycle used to run while the section was far below
       the fold, so by the time she scrolled to it the chips
       were mid-glide, stacked and overlapping instead of in
       their zigzag homes. Start only when the chips field
       first scrolls into view. pd-chips-inview */
    const startSwapping = () => {
    startTimer = window.setTimeout(() => {
      if (!swapPausedRef.current) {
        cycle = 1;
        measure();
      }
      swapInterval = window.setInterval(() => {
        if (swapPausedRef.current) return;
        cycle = (cycle + 1) % items.length;
        measure();
      }, 6500);
    }, 2500);
    };
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect();
        startSwapping();
      }
    }, { threshold: 0.2 });
    io.observe(wrap);
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(measure, 200);
    };
    window.addEventListener('resize', onResize);
    return () => {
      io.disconnect();
      window.clearTimeout(startTimer);
      window.clearTimeout(resizeTimer);
      if (swapInterval) window.clearInterval(swapInterval);
      window.removeEventListener('resize', onResize);
      remeasureRef.current = () => {};
    };
  }, []);

  /* Mobile popovers render in flow; closing one restores the rows
     below, so re-measure the anchors then (never while open). */
  useEffect(() => {
    if (openIndex !== null) return;
    const id = window.setTimeout(() => remeasureRef.current(), 60);
    return () => window.clearTimeout(id);
  }, [openIndex]);

  return (
    <section className="am-section pd-stories" aria-label="About me" data-reveal>
      <style>{`
        /* Section shell: the AboutMe base values, restated here
           because that component is not rendered on this page. The
           .pd-page overrides in page.tsx (matte black, doubled top
           padding, eyebrow treatment) outrank these. */
        .pd-stories {
          --am-ink: var(--ds-warm-on-dark);
          --am-muted: var(--ds-warm-on-dark);
          --am-gray: var(--ds-warm-faint);
          background: var(--ds-ink);
          color: var(--ds-warm-on-dark);
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif;
          -webkit-font-smoothing: antialiased;
          padding: clamp(20px, 3vw, 44px) 0 clamp(36px, 4vw, 55px);
        }
        @media (max-width: 900px) {
          .pd-stories { padding-bottom: 36px; }
        }
        /* Wrap and eyebrow bases (AboutMe.tsx values, restated
           for the same reason as the shell above). */
        .pd-stories .am-wrap { max-width: 1584px; margin: 0 auto; padding: 0 clamp(20px, 3.5vw, 52px); }
        @media (max-width: 1699px) {
          .pd-stories .am-wrap { max-width: 1267.2px; padding: 0 28.16px; }
        }
        .pd-stories .am-eyebrow {
          display: inline-flex; align-items: center;
          margin: 0 0 18px; padding: 4px 10px;
          border: 1px solid rgba(18, 17, 15, 0.20); border-radius: 999px;
          background: transparent;
          font-size: 10px; font-weight: 600; letter-spacing: 0.14em;
          text-transform: uppercase; line-height: 1.2; color: var(--ds-warm-body);
        }
        /* Tagline: the /about note's own treatment (page.css
           .about-hero-cta-note) — quiet var(--ds-warm-on-dark) on the black. */
        .pd-stories-tagline {
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(14px, 1.05vw, 15px);
          line-height: 1.6;
          letter-spacing: calc(-0.176px + 0.01em);
          color: var(--ds-warm-on-dark);
          max-width: 460px;
          margin: 0 auto;
          text-align: center;
        }
        /* Chips field and chips: the /about values (page.css),
           scoped under .pd-stories with pd- class names. */
        /* Iryna 2026-12-20: headline + chips left, story video right. */
        .pd-about-grid { display: grid; grid-template-columns: 1fr 1.15fr; gap: clamp(36px, 5vw, 80px); align-items: center; }
        .pd-about-video video { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 18px; display: block; }
        @media (max-width: 900px) { .pd-about-grid { grid-template-columns: 1fr; } }
        /* Iryna 2026-12-27: the tap-a-chip line is no longer a
           heading over the chips; it is a centred caption under
           the story video. New class name so the old heading
           overrides in page.tsx cannot restyle it. */
        .pd-stories-caption {
          margin: 16px auto 0;
          text-align: center;
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(14px, 1.05vw, 15px);
          line-height: 1.6;
          letter-spacing: calc(-0.176px + 0.01em);
          color: var(--ds-warm-on-dark);
          max-width: 560px;
        }
        .pd-stories-caption .pd-tagline-pink {
          color: var(--pd-accent-line, var(--ds-pink-line));
          -webkit-text-fill-color: var(--pd-accent-line, var(--ds-pink-line));
        }
        .pd-stories-caption .pd-tagline-pink em { font-style: italic; }
        .pd-chips {
          position: relative;
          width: min(100%, 560px);
          margin: 0;
          height: 300px;
        }
        .pd-story-item {
          position: absolute;
          z-index: 10;
          transition: transform 1.8s ease-in-out;
        }
        .pd-story-item.is-active { z-index: 60; }
        @media (prefers-reduced-motion: reduce) {
          .pd-story-item { transition: none; }
        }
        .pd-story-item-0 { top: 4%; left: 6%; }
        .pd-story-item-1 { top: 2%; right: 6%; }
        .pd-story-item-4 { top: 40%; left: 22%; }
        .pd-story-item-5 { top: 64%; left: 48%; }
        .pd-story-chip {
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.22);
          border-radius: 40px;
          padding: 10px 22px;
          color: var(--ds-surface);
          font-family: var(--font-label), 'Plus Jakarta Sans', sans-serif;
          font-size: 13.5px;
          font-weight: 500;
          letter-spacing: 0.03em;
          cursor: pointer;
          transition: background 0.3s ease, border-color 0.3s ease;
          white-space: nowrap;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          box-shadow: none;
        }
        .pd-story-chip:hover {
          background: rgba(255, 255, 255, 0.14);
          border-color: rgba(240, 163, 141, 0.6);
          box-shadow: none;
        }
        .pd-story-chip.active {
          background: var(--ds-surface);
          color: var(--ds-ink);
          border-color: var(--ds-surface);
          font-weight: 600;
          box-shadow: none;
          transform: none !important;
        }
        .pd-popover-card {
          position: absolute;
          top: calc(100% + 10px);
          width: 330px;
          background: rgba(24, 26, 31, 0.96);
          border: 1px solid rgba(255, 255, 255, 0.22);
          border-radius: 12px;
          padding: 1.15rem 1.35rem;
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.06);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          z-index: 100;
          display: flex;
          flex-direction: column;
          animation: pdPopoverFadeIn 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .pd-story-item-0 .pd-popover-card,
        .pd-story-item-4 .pd-popover-card { left: 0; right: auto; }
        .pd-story-item-1 .pd-popover-card,
        .pd-story-item-5 .pd-popover-card { right: 0; left: auto; }
        @keyframes pdPopoverFadeIn {
          from { opacity: 0; transform: translateY(-6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .pd-popover-close {
          position: absolute;
          top: 10px;
          right: 12px;
          background: transparent;
          border: none;
          color: rgba(255, 255, 255, 0.55);
          cursor: pointer;
          font-size: 14px;
          padding: 4px 6px;
          line-height: 1;
          border-radius: 4px;
          transition: all 0.2s ease;
          z-index: 2;
        }
        .pd-popover-close:hover {
          color: var(--ds-surface);
          background: rgba(255, 255, 255, 0.12);
        }
        .pd-popover-body {
          overflow-y: auto;
          padding-right: 18px;
          max-height: 240px;
        }
        .pd-popover-body::-webkit-scrollbar { width: 4px; }
        .pd-popover-body::-webkit-scrollbar-track { background: rgba(255, 255, 255, 0.05); border-radius: 4px; }
        .pd-popover-body::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.25); border-radius: 4px; }
        .pd-popover-body::-webkit-scrollbar-thumb:hover { background: rgba(255, 255, 255, 0.45); }
        .pd-popover-body p {
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif;
          font-size: 13.5px;
          line-height: 1.65;
          color: rgba(255, 255, 255, 0.85);
          margin: 0;
        }
        .pd-popover-body p + p { margin-top: 0.85em; }
        .pd-popover-body strong { color: var(--ds-surface); font-weight: 600; }
        /* Mobile (the /about max-767px treatment): chips in flow,
           staggered; the card opens under its chip, centred, at
           most two thirds of the screen wide. */
        @media (max-width: 767px) {
          .pd-chips {
            width: 100%;
            height: auto;
            display: flex;
            flex-direction: column;
            gap: 1.25rem;
            margin-bottom: 0;
          }
          .pd-story-item {
            position: relative;
            width: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          /* Fix #16 containment (Iryna, 2026-12-09 18:50, her
             screenshot): the desktop anchor offsets (the top /
             left / right percentages on the item classes) were
             never reset in this block, so as relative offsets
             they shoved the in-flow items sideways — item-5's
             left: 48% pushed its chip, "The spider web", off the
             right screen edge. In flow the anchors are inert:
             position comes from the column layout and the
             per-chip align-self stagger below. */
          .pd-story-item-0, .pd-story-item-1,
          .pd-story-item-4, .pd-story-item-5 {
            top: auto; left: auto; right: auto;
          }
          .pd-story-item-0 .pd-story-chip { align-self: flex-start; margin-left: 6%; }
          .pd-story-item-1 .pd-story-chip { align-self: flex-end; margin-right: 6%; }
          .pd-story-item-4 .pd-story-chip { align-self: flex-start; margin-left: 8%; }
          .pd-story-item-5 .pd-story-chip { align-self: flex-end; margin-right: 4%; }
          .pd-popover-card {
            position: relative;
            top: auto;
            left: auto;
            right: auto;
            transform: none;
            align-self: center !important;
            margin: 12px auto 0 auto;
            width: 66.67vw;
            max-width: 66.67vw;
            box-sizing: border-box;
            padding: 1rem 1.15rem;
            max-height: 220px;
          }
          .pd-popover-body { max-height: 140px; }
        }
      `}</style>
      <div className="am-wrap pd-about-grid">
        <div ref={containerRef}>
          <div className="pd-chips" ref={chipsWrapRef}>
            {stories.map((story, i) => chipless(story.chipLabel) ? null : (
              <div
                key={i}
                className={`pd-story-item pd-story-item-${i} ${openIndex === i ? 'is-active' : ''}`}
              >
                <button
                  type="button"
                  className={`pd-story-chip ${openIndex === i ? 'active' : ''}`}
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  aria-expanded={openIndex === i}
                >
                  {story.chipLabel}
                </button>

                {openIndex === i && (
                  <div className="pd-popover-card">
                    <button
                      type="button"
                      className="pd-popover-close"
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpenIndex(null);
                      }}
                      aria-label="Close story"
                    >
                      ✕
                    </button>
                    <div className="pd-popover-body">
                      <p>
                        <strong>{story.lead}</strong> {story.text}
                      </p>
                      {story.paras?.map((para, j) => (
                        <p key={j}>
                          {para.text}
                          {para.tail ? ` ${para.tail}` : ''}
                        </p>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="pd-about-video">
          <video ref={aboutVideoRef} muted loop playsInline preload="metadata" aria-label="Illustrated story of Iryna's life, from childhood blocks to building digital products">
            <source src="/assets/about-story-hq.webm" type="video/webm" />
            <source src="/assets/about-story-hq.mp4" type="video/mp4" />
          </video>
          <p className="pd-stories-caption">
            Tap any chip to read <span className="pd-tagline-pink">short stories that made me - <em>me</em></span>
          </p>
        </div>
      </div>
    </section>
  );
}

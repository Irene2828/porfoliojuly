'use client';

import { useEffect, useRef } from 'react';
import '@/app/components/Hero.css';
import './HeroFreelanceResponsive.css';
import { openContact } from '@/app/components/ContactModal';
import heroImage from '@/app/assets/new_me.jpg';

export default function HeroV2({ variant = 'client' }: { variant?: 'client' | 'hire' | 'websites' | 'tools' | 'freelance' | 'productDesigner' } = {}) {
  const isHire = variant === 'hire';
  const isWebsites = variant === 'websites';
  const isTools = variant === 'tools';
  const isFreelance = variant === 'freelance';
  /* Product Designer & Builder page (chart row 45, 2026-12-09): the
     freelance hero layout with a job-title headline. The headline is
     set in the site's section-heading sans (Plus Jakarta Sans 500) —
     the serif statement treatment cannot carry a 46-character title —
     via the .hero-pd override block after the main style block. */
  const isProductDesigner = variant === 'productDesigner';
  /* Watermark words swap (Iryna, 2026-12-05): a few seconds after load the
     three words quietly glide to each other's anchor spots and keep cycling,
     so all three carry equal weight. Deltas are measured from the words' own
     layout positions (offsetLeft/offsetTop ignore transforms), which makes
     the same code correct for the desktop and mobile anchor sets.
     prefers-reduced-motion: no swap, words stay at their home anchors. */
  const wmRef = useRef<HTMLDivElement | null>(null);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);
  const archVideoRef = useRef<HTMLVideoElement | null>(null);
  useEffect(() => {
    const v = heroVideoRef.current;
    if (!v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
    }, { threshold: 0.1 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  /* Sea arch curtain video (pd-sea-arch-video-1228): same gate as
     the hero video — plays only when visible, never under
     prefers-reduced-motion (poster frame rests instead). */
  useEffect(() => {
    const v = archVideoRef.current;
    if (!v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
    }, { threshold: 0.1 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!isFreelance && !isProductDesigner) return;
    const wrap = wmRef.current;
    if (!wrap) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const words = Array.from(wrap.querySelectorAll<HTMLElement>('.hero-wm'));
    if (words.length !== 3) return;
    let homes: Array<{ x: number; y: number }> = [];
    let cycle = 0;
    let startTimer = 0;
    let swapInterval = 0;
    let resizeTimer = 0;
    const apply = () => {
      words.forEach((word, i) => {
        const target = homes[(i + cycle) % words.length];
        const home = homes[i];
        if (!target || !home) return;
        word.style.transform = `translate(${target.x - home.x}px, ${target.y - home.y}px)`;
      });
    };
    const measure = () => {
      homes = words.map((word) => ({ x: word.offsetLeft, y: word.offsetTop }));
      apply();
    };
    measure();
    startTimer = window.setTimeout(() => {
      cycle = 1;
      measure();
      swapInterval = window.setInterval(() => {
        cycle = (cycle + 1) % words.length;
        measure();
      }, 6500);
    }, 2500);
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(measure, 200);
    };
    window.addEventListener('resize', onResize);
    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(resizeTimer);
      if (swapInterval) window.clearInterval(swapInterval);
      window.removeEventListener('resize', onResize);
    };
  }, [isFreelance, isProductDesigner]);
  const heroVisualSrc = isTools ? '/assets/poster-tool/01-details-and-download.png' : heroImage.src;
  const heroVisualAlt = isTools ? 'Terry Fox Foundation poster generator' : 'Iryna Sheremeta';
    
  return (
    <section className={isHire ? 'section hero-section hero-hire' : isWebsites ? 'section hero-section hero-websites' : isTools ? 'section hero-section hero-tools' : isProductDesigner ? 'section hero-section hero-websites hero-freelance hero-pd' : isFreelance ? 'section hero-section hero-websites hero-freelance' : 'section hero-section'} id="home" style={isProductDesigner ? { backgroundColor: 'var(--ds-surface)', background: 'var(--ds-surface)' } : { backgroundColor: 'var(--ds-ink)', background: 'var(--ds-ink)' }}>
      {/* Off-black matte theme rules */}
      <style>{`
        .hero-section,
        .v2-theme .hero-section {
          background: var(--ds-ink) !important;
          background-color: var(--ds-ink) !important;
        }
        .hero-bg-split {
          display: none !important;
        }
        /* Headline scaled down (now +5% larger on desktops: 0.84) */
        /* Websites hero headline: italic pink "Custom" and "yours.", everything else white (all screens) */
        .hero-websites .hero-text .hero-statement .headline-desktop *,
        .hero-websites .hero-text .hero-statement .headline-mobile * {
          font-family: 'Newsreader', 'Source Serif 4', Georgia, serif !important;
          font-weight: 300 !important;
        }
        .hero-websites .hero-text .hero-statement .headline-desktop-accent,
        .hero-websites .hero-text .hero-statement .headline-mobile-accent {
          color: var(--ds-surface) !important;
          -webkit-text-fill-color: var(--ds-surface) !important;
        }
        .hero-websites .hero-text .hero-statement .headline-desktop-serif,
        .hero-websites .hero-text .hero-statement .headline-mobile-serif {
          color: var(--ds-surface) !important;
          -webkit-text-fill-color: var(--ds-surface) !important;
          font-style: normal !important;
        }
        .hero-websites .hero-text .hero-statement .headline-websites-yours {
          font-style: italic !important;
        }
        .hero-websites .hero-text .hero-statement .headline-mobile-serif.headline-websites-yours,
        .hero-websites .hero-text .hero-statement .headline-desktop-serif.headline-websites-yours {
          font-style: italic !important;
        }
        .hero-websites .hero-text .hero-statement .headline-websites-pink {
          color: var(--ds-peach) !important;
          -webkit-text-fill-color: var(--ds-peach) !important;
        }
        .hero-websites .hero-statement .headline-supporting {
          font-size: 100% !important;
        }
        .hero-websites .hero-statement .headline-line:first-child {
          font-size: 100% !important;
        }
        .hero-websites .hero-statement .headline-supporting,
        .hero-websites .hero-statement .headline-supporting *,
        .hero-websites .hero-statement .headline-line:first-child .headline-desktop-accent,
        .hero-websites .hero-statement .headline-line:first-child .headline-mobile-accent {
          font-weight: 400 !important;
        }
        .hero-websites .hero-statement {
          font-size: 125% !important;
        }
        @media (max-width: 900px) {
          .hero-websites .hero-statement .headline-mobile {
            font-size: 105% !important;
          }
          .hero-websites .hero-statement .headline-mobile .headline-line:first-child {
            font-size: 95% !important;
          }
          .hero-websites .hero-statement .headline-mobile,
          .hero-websites .hero-statement .headline-mobile * {
            font-weight: 300 !important;
          }
          .hero-websites .hero-statement .headline-mobile .headline-mobile-serif-normal,
          .hero-websites .hero-statement .headline-mobile .headline-mobile-accent:not(.headline-websites-pink) {
            font-weight: 300 !important;
          }
          .hero-websites .hero-statement .headline-mobile .headline-websites-pink {
            letter-spacing: 0.005em !important;
          }
          .hero-websites .hero-statement .headline-mobile .headline-mobile-serif {
            font-weight: 400 !important;
          }
          .hero-websites .hero-statement .headline-mobile .headline-mobile-white {
            letter-spacing: -0.006em !important;
          }
        }
        @media (min-width: 901px) {
          .hero-websites .hero-statement .headline-desktop .headline-desktop-serif-normal,
          .hero-websites .hero-statement .headline-desktop .headline-desktop-accent:not(.headline-websites-pink) {
            font-weight: 300 !important;
          }
          .hero-websites .hero-statement .headline-desktop .headline-desktop-serif {
            font-weight: 400 !important;
          }
        }
        .hero-websites .hero-frame-paragraph .hero-body-bold {
          letter-spacing: 0.04em !important;
        }
        @media (min-width: 901px) {
          .v2-theme .hero-websites .hero-frame-paragraph .hero-body-bold,
          .hero-websites .hero-frame-paragraph .hero-body-bold {
            display: inline-block !important;
            margin-top: 0.6rem !important;
          }
        }
        .hero-websites .hero-text .hero-statement .headline-line:first-child .headline-desktop-serif-normal,
        .hero-websites .hero-text .hero-statement .headline-line:first-child .headline-mobile-serif-normal {
          color: var(--ds-surface) !important;
          -webkit-text-fill-color: var(--ds-surface) !important;
          font-style: normal !important;
        }
        .hero-websites .hero-statement .headline-line:first-child .headline-desktop-serif-normal,
        .hero-websites .hero-statement .headline-line:first-child .headline-desktop-accent,
        .hero-websites .hero-statement .headline-line:first-child .headline-mobile-serif-normal,
        .hero-websites .hero-statement .headline-line:first-child .headline-mobile-accent {
          font-weight: 500 !important;
        }
        .hero-tools .hero-image {
          border-radius: 10px !important;
          object-fit: contain !important;
          object-position: center !important;
          background: var(--ds-surface) !important;
        }
        .hero-tools .hero-image-container {
          background: transparent !important;
          border-radius: 10px !important;
          overflow: hidden !important;
          box-shadow: none !important;
        }
        .hero-tools .hero-tools-image-space {
          width: 100%;
          height: 100%;
          background: transparent !important;
        }
        .hero-freelance .hero-freelance-microcopy {
          margin: 0.75rem 0 0;
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif;
          font-size: 0.82rem;
          font-weight: 300;
          line-height: 1.55;
          letter-spacing: 0.015em;
          color: rgba(255, 255, 255, 0.68);
          -webkit-text-fill-color: rgba(255, 255, 255, 0.68);
          text-align: center;
          width: 100%;
        }
        .hero-freelance .headline-desktop,
        .hero-freelance .headline-mobile {
          max-width: 100% !important;
        }
        .hero-freelance .headline-desktop .headline-line,
        .hero-freelance .headline-mobile .headline-line {
          white-space: normal !important;
          overflow-wrap: normal !important;
        }
        @media (max-width: 900px) {
          .hero-freelance .hero-freelance-microcopy {
            margin-top: 0.75rem;
            font-size: 0.82rem;
          }
        }
        .hero-tools .headline-line {
          white-space: normal !important;
          max-width: 100% !important;
          overflow-wrap: normal !important;
        }
        .hero-tools .headline-mobile,
        .hero-tools .headline-desktop {
          max-width: 100% !important;
        }
        .v2-theme .hero-statement,
        .hero-statement {
          zoom: 0.84;
        }
        @media (min-width: 901px) {
          .v2-theme .hero-statement,
          .hero-statement,
          .hero-name-group .hero-text h1.hero-statement {
            zoom: 1 !important;
            font-size: clamp(60px, 5.4vw, 76.8px) !important;
            line-height: 0.921 !important;
            letter-spacing: -0.018em !important;
          }
          .headline-desktop {
            display: flex !important;
            flex-direction: column !important;
            gap: 0px !important;
          }
            .headline-desktop .headline-line {
    display: block !important;
    line-height: 0.921 !important;
    white-space: nowrap !important;
  }
  .hero-websites .headline-desktop .headline-line {
    line-height: 1.03 !important;
  }
  .hero-frame-paragraph {
    font-size: 1.2555rem !important;
    letter-spacing: 0.018em !important;
  }
  .hero-frame-paragraph .hero-body-light,
  .hero-frame-paragraph .hero-body-normal {
    letter-spacing: 0.018em !important;
  }
        }
        @media (min-width: 901px) and (max-width: 1200px) {
          .v2-theme .hero-statement,
          .hero-statement,
          .hero-name-group .hero-text h1.hero-statement {
            font-size: clamp(46px, 4.14vw, 58.9px) !important;
          }
          .hero-frame-paragraph {
            font-size: 1.067rem !important;
          }
        }
        @media (min-width: 901px) {
          .hero-websites .hero-statement,
          .hero-websites .hero-name-group .hero-text h1.hero-statement {
            font-size: clamp(56.7px, 5.103vw, 72.58px) !important;
          }
        }
        @media (min-width: 901px) and (max-width: 1200px) {
          .hero-websites .hero-statement,
          .hero-websites .hero-name-group .hero-text h1.hero-statement {
            font-size: clamp(43.47px, 3.9123vw, 55.66px) !important;
          }
        }
        .headline-desktop-light,
        .headline-mobile-light {
          font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", Helvetica, Arial, sans-serif !important;
          font-weight: 400 !important;
          color: var(--ds-surface) !important;
          -webkit-text-fill-color: var(--ds-surface) !important;
          letter-spacing: -0.018em !important;
        }
        .headline-desktop-accent,
        .headline-mobile-accent {
          font-family: 'Plus Jakarta Sans', -apple-system, 'system-ui', 'Segoe UI', Roboto, sans-serif !important;
          font-weight: 400 !important;
          background: none !important;
          -webkit-background-clip: border-box !important;
          background-clip: border-box !important;
          color: var(--ds-peach) !important;
          -webkit-text-fill-color: var(--ds-peach) !important;
          display: inline-block !important;
          letter-spacing: 0.015em !important;
        }
        .headline-desktop-serif,
        .headline-mobile-serif {
          font-family: 'Newsreader', 'Source Serif 4', Georgia, serif !important;
          font-style: italic !important;
          font-weight: 500 !important;
          color: var(--ds-surface) !important;
          -webkit-text-fill-color: var(--ds-surface) !important;
          letter-spacing: -0.01em !important;
        }
        .headline-desktop-serif-accent,
        .headline-mobile-serif-accent {
          font-family: 'Newsreader', 'Source Serif 4', Georgia, serif !important;
          font-style: italic !important;
          font-weight: 400 !important;
          color: var(--ds-peach) !important;
          -webkit-text-fill-color: var(--ds-peach) !important;
          letter-spacing: -0.01em !important;
        }
        .headline-desktop-serif-normal,
        .headline-mobile-serif-normal {
          font-family: 'Newsreader', 'Source Serif 4', Georgia, serif !important;
          font-style: normal !important;
          font-weight: 400 !important;
          color: var(--ds-surface) !important;
          -webkit-text-fill-color: var(--ds-surface) !important;
          letter-spacing: -0.01em !important;
        }
        .v2-theme .hero-statement,
        .hero-statement {
          color: rgba(255, 255, 255, 0.8) !important;
          -webkit-text-fill-color: rgba(255, 255, 255, 0.8) !important;
        }
        .v2-theme .headline-mockup-bold,
        .headline-mockup-bold {
          font-weight: 500 !important;
          letter-spacing: 0.025em !important;
          color: var(--ds-peach) !important;
          -webkit-text-fill-color: var(--ds-peach) !important;
        }
        .v2-theme .headline-mockup-light,
        .headline-mockup-light {
          font-weight: 300 !important;
          letter-spacing: normal !important;
          color: rgba(255, 255, 255, 0.8) !important;
          -webkit-text-fill-color: rgba(255, 255, 255, 0.8) !important;
        }
        .v2-theme .headline-light,
        .headline-light {
          font-weight: 400 !important;
          color: rgba(255, 255, 255, 0.8) !important;
          -webkit-text-fill-color: rgba(255, 255, 255, 0.8) !important;
        }
        .v2-theme .hero-frame-paragraph,
        .hero-frame-paragraph {
          color: var(--header-title-color) !important;
          -webkit-text-fill-color: var(--header-title-color) !important;
          font-weight: 300 !important;
        }
        .v2-theme .hero-frame-paragraph .hero-body-light,
        .hero-frame-paragraph .hero-body-light,
        .hero-body-light {
          font-weight: 400 !important;
        font-style: normal !important;
        }
        .v2-theme .hero-frame-paragraph .hero-body-normal,
        .hero-frame-paragraph .hero-body-normal,
        .hero-body-normal {
          font-weight: 500 !important; /* one touch bolder on desktop hero */
          font-style: normal !important;
          color: var(--header-title-color) !important;
          -webkit-text-fill-color: var(--header-title-color) !important;
        }
        .v2-theme .hero-frame-paragraph .hero-body-bold {
          color: var(--header-title-color) !important;
          -webkit-text-fill-color: var(--header-title-color) !important;
        }
        .hero-body-finish {
          display: inline-block;
          white-space: nowrap;
        }
        .v2-theme .hero-frame-paragraph em,
        .hero-frame-paragraph em {
          color: var(--header-title-color) !important;
          -webkit-text-fill-color: var(--header-title-color) !important;
          font-style: normal !important;
        }
        .hero-offer-item {
          display: inline;
          cursor: pointer;
          font-weight: 700 !important;
          letter-spacing: 0.025em !important;
          text-decoration: underline transparent !important;
          text-decoration-thickness: 1.5px;
          text-underline-offset: 4.5px;
          transition: text-decoration-color 0.22s ease;
        }
        .hero-offer-item:hover {
          text-decoration-color: var(--ds-cta-cream-2) !important;
        }
        .hero-body-desktop {
          display: block;
        }
        .hero-body-desktop .hero-body-row {
          display: block !important;
        }
        .hero-body-mobile {
          display: none;
        }
        @media (min-width: 901px) {
          .hero-body-mobile {
            display: none !important;
          }
          .hero-body-desktop {
            display: block !important;
          }
        }
        @media (max-width: 900px) {
          .v2-theme .hero-statement,
          .hero-statement {
            zoom: 0.845 !important; /* +5% headline size on mobile */
          }
          .hero-websites .hero-statement {
            zoom: 0.976 !important; /* +5% over the previous homepage mobile size (0.9295 x 1.05); longest line still fits 390px at the standard inset */
          }
          .v2-theme .hero-name-group .hero-text,
          .hero-name-group .hero-text,
          .hero-text {
            align-items: flex-start !important;
            text-align: left !important;
          }
          .hero-websites .hero-name-group,
          .hero-websites .hero-name-group .hero-text,
          .hero-websites .hero-text {
            align-items: center !important;
            text-align: center !important;
          }
          .v2-theme .hero-text .hero-frame-paragraph,
          .hero-text .hero-frame-paragraph,
          .v2-theme .hero-frame-paragraph,
          .hero-frame-paragraph {
            font-family: var(--font-body) !important;
            font-size: 17.33px !important; /* +10% text size */
            font-weight: 400 !important;
            color: var(--header-title-color) !important;
            -webkit-text-fill-color: var(--header-title-color) !important;
            text-align: left !important;
            align-self: flex-start !important;
            margin-left: 0 !important;
            margin-top: 1.26rem !important; /* headline-body spacing, tightened 10% from 1.4rem */
            line-height: 1.5225 !important;
          }
          .hero-websites .hero-frame-paragraph {
            font-size: 17.85px !important;
            text-align: center !important;
            align-self: center !important;
          }
          .hero-websites .hero-statement,
          .hero-websites .headline-mobile {
            text-align: center !important;
            align-self: center !important;
          }
          .v2-theme .hero-frame-paragraph .hero-body-mobile-text,
          .hero-frame-paragraph .hero-body-mobile-text,
          .hero-body-mobile .hero-body-row,
          .hero-body-mobile,
          .hero-body-mobile-text {
            font-family: var(--font-body) !important;
            font-size: 15.6px !important; /* -10% text size from 17.33px */
            font-weight: 400 !important;
        font-style: normal !important;
            color: var(--header-title-color) !important;
            -webkit-text-fill-color: var(--header-title-color) !important;
            line-height: 1.5225 !important;
            letter-spacing: 0.005em !important;
          }
          .hero-body-mobile .hero-body-finish {
            font-size: 15.6px;
            margin-top: 0.5225em;
          }
          .hero-body-mobile .hero-mobile-next-line {
            display: block !important;
            white-space: nowrap !important;
          }
          .hero-body-desktop {
            display: none !important;
          }
          .hero-body-mobile {
            display: block !important;
            max-width: 100% !important;
            width: 100% !important;
          }
          .hero-body-row {
            display: block !important;
          }
          .v2-theme .hero-image-wrapper,
          .hero-image-wrapper {
            padding-top: 1.2rem !important;
            padding-bottom: 0rem !important; /* tight: text pulled up toward image */
            margin-bottom: 0rem !important;
          }
          .v2-theme .hero-image-container,
          .hero-image-container {
            transform: scale(0.733) !important; /* circled image +15% larger on mobile */
            transform-origin: center center !important;
            box-shadow: none !important;
            -webkit-box-shadow: none !important;
          }
          .v2-theme .hero-image,
          .hero-image {
            box-shadow: none !important;
            -webkit-box-shadow: none !important;
          }
          .v2-theme .hero-dot-overlay,
          .hero-dot-overlay {
            display: none !important;
          }
          .v2-theme .hero-content,
          .hero-content {
            margin-top: 0.325rem !important; /* equal spacing: space below shapes matches space above (46px) */
          }
          .v2-theme .hero-container,
          .hero-container {
            gap: 0rem !important; /* equal spacing: space below shapes matches space above (46px) */
          }
          .v2-theme .hero-statement,
          .hero-statement,
          .v2-theme .headline-mobile,
          .headline-mobile {
            font-size: clamp(2.82rem, 12.77vw, 4.18rem) !important; /* +20% mobile hero headline */
            line-height: 0.979 !important; /* mobile hero line spacing increased by 20% */
          }
          .v2-theme .hero-hire .hero-name-group .hero-text .headline-mobile,
          .hero-hire .hero-name-group .hero-text .headline-mobile {
            font-size: clamp(2.92rem, 13.21vw, 4.33rem) !important; /* 10% smaller than the previous mobile size */
            line-height: 0.89 !important; /* serif needs 0.89 to match the Jakarta sections' visible gap */
          }
          .v2-theme .hero-hire .hero-name-group .hero-text .headline-mobile .headline-line,
          .hero-hire .hero-name-group .hero-text .headline-mobile .headline-line,
          .v2-theme .hero-hire .hero-name-group .hero-text .headline-mobile .headline-line *,
          .hero-hire .hero-name-group .hero-text .headline-mobile .headline-line * {
            line-height: 0.89 !important;
          }
          .v2-theme .headline-mobile,
          .hero-statement .headline-mobile,
          .headline-mobile {
            line-height: 0.979 !important;
            gap: 0 !important;
          }
          .v2-theme .headline-mobile .headline-line,
          .headline-mobile .headline-line {
            display: block !important;
            line-height: 0.979 !important;
            font-size: 1em !important;
            margin: 0 !important;
            padding: 0 !important;
            white-space: nowrap !important;
          }
          .v2-theme .headline-mobile .headline-line *,
          .headline-mobile .headline-line * {
            display: inline !important;
            line-height: 0.979 !important;
            font-size: 1em !important;
            margin: 0 !important;
            padding: 0 !important;
            vertical-align: baseline !important;
          }
          /* Websites mobile hero: original size (long lines already fill the width), tighter leading.
             0.92 -> 0.88 saves ~8px over the 4 lines; margin-top returns that space above the
             headline, so the headline sits lower and everything below it keeps its place */
          .hero-websites .hero-name-group .hero-text .headline-mobile {
            line-height: 0.88 !important;
            margin-top: 0.5rem !important;
          }
          .hero-websites .hero-name-group .hero-text .headline-mobile .headline-line,
          .hero-websites .hero-name-group .hero-text .headline-mobile .headline-line * {
            line-height: 0.88 !important;
          }
          .v2-theme .headline-pair-gap,
          .headline-pair-gap {
            margin-top: 0rem !important; /* same spacing between 2 & 3 as between 1 & 2 */
          }
          .v2-theme .hero-ctas,
          .v2-theme .hero-ctas-outside {
            margin-top: 2.1735rem !important; /* body-buttons spacing +20% from 1.81125rem */
            gap: 0.765rem !important; /* button-button spacing tightened 10% from 0.85rem */
            justify-content: center !important;
            align-items: center !important;
            width: 100% !important;
          }
          .v2-theme .hero-ctas-outside .prefooter-btn-primary,
          .v2-theme .hero-ctas-outside .face-cta,
          .v2-theme .hero-ctas-outside .btn-primary-outline.btn-primary,
          .v2-theme .hero-ctas-outside .btn-primary,
          .v2-theme .hero-ctas-outside .btn-primary-outline {
            background: linear-gradient(315deg, var(--ds-gold) 0%, var(--ds-peach) 100%) !important;
            height: 3.25rem !important; /* -10% from 3.612rem */
            width: auto !important;
            padding: 0 1.88rem !important; /* -10% from 2.088rem */
            margin: 0 auto !important;
            justify-content: center !important;
            white-space: nowrap !important;
            border-radius: 44px !important;
            border: 1px solid var(--ds-surface) !important;
            box-shadow: none !important;
            transform: none;
            box-sizing: border-box !important;
            gap: 0.49rem !important;
          }
          .v2-theme .hero-ctas-outside .prefooter-btn-primary span,
          .v2-theme .hero-ctas-outside .face-cta span,
          .v2-theme .hero-ctas-outside .btn-primary-outline span {
            font-size: 0.78rem !important; /* -10% from 0.864rem */
            font-weight: 700 !important;
            letter-spacing: 0.08em !important;
            white-space: nowrap !important;
            display: inline-block !important;
          }
          .v2-theme .hero-ctas-outside .prefooter-btn-primary svg,
          .v2-theme .hero-ctas-outside .face-cta svg,
          .v2-theme .hero-ctas-outside .btn-primary-outline svg {
            width: 11px !important;
            height: 11px !important;
          }
          .v2-theme .badge-anchor-websites,
          .badge-anchor-websites {
            bottom: -51px !important;
            left: -12px !important;
          }
          .v2-theme .hero-ring-badge,
          .hero-ring-badge,
          .badge-designer {
            font-size: 11.5px !important;
            padding: 5px 20px !important;
            width: fit-content !important;
            max-width: none !important;
            display: inline-flex !important;
            align-items: center !important;
            justify-content: center !important;
            text-align: center !important;
            box-sizing: border-box !important;
            white-space: nowrap !important;
            letter-spacing: 0.02em !important;
            transform: scale(1.44) !important;
            transform-origin: bottom left !important;
          }
        }
        /* Button case system (chart row 33, 2026-12-06): buttons read in
           sentence case, like the rest of the site — only eyebrow/kicker
           labels stay uppercase. index.css still forces uppercase on
           .face-cta / .btn-secondary-stacked (and the primary's span)
           with !important; these scoped rules outrank it at every width.
           The DOM labels themselves carry the sentence case, so no
           transform is wanted on the hero CTAs at all. */
        .v2-theme .hero-ctas-outside .face-cta,
        .v2-theme .hero-ctas-outside a.btn-secondary-stacked {
          text-transform: none !important;
        }
        .v2-theme .hero-ctas-outside .face-cta .hero-cta-label,
        .v2-theme .hero-ctas-outside .btn-secondary-stacked .hero-cta-label {
          text-transform: none !important;
        }
        /* Primary CTA: matching prefooter pill button style (mixed beige & peach gradient, border-radius: 40px) */
        @media (min-width: 901px) {
          .v2-theme .hero-ctas-outside .prefooter-btn-primary,
          .v2-theme .hero-ctas-outside .face-cta,
          .v2-theme .hero-ctas-outside .btn-primary-outline.btn-primary,
          .v2-theme .hero-ctas-outside .btn-primary,
          .v2-theme .hero-ctas-outside .btn-primary-outline,
          .hero-ctas-outside .btn-primary-outline {
            font-family: var(--font-label), sans-serif !important;
            font-size: 0.72rem !important;
            font-weight: 700 !important;
            text-transform: none !important;
            letter-spacing: 0.08em !important;
            height: 3.01rem !important;
            padding: 0 1.74rem !important;
            background: linear-gradient(315deg, var(--ds-gold) 0%, var(--ds-peach) 100%) !important;
            border: 1px solid var(--ds-surface) !important;
            color: var(--ds-black) !important;
            -webkit-text-fill-color: var(--ds-black) !important;
            border-radius: 40px !important;
            box-shadow: none !important;
            transform: none !important;
            transition: all 0.25s ease !important;
          }
          .v2-theme .hero-ctas-outside .prefooter-btn-primary span,
          .v2-theme .hero-ctas-outside .face-cta span,
          .v2-theme .hero-ctas-outside .btn-primary-outline span {
            font-size: 0.72rem !important;
            font-weight: 700 !important;
            letter-spacing: 0.08em !important;
          }
          .v2-theme .hero-ctas-outside .prefooter-btn-primary:hover,
          .v2-theme .hero-ctas-outside .face-cta:hover,
          .v2-theme .hero-ctas-outside .btn-primary-outline.btn-primary:hover,
          .v2-theme .hero-ctas-outside .btn-primary:hover,
          .v2-theme .hero-ctas-outside .btn-primary-outline:hover,
          .hero-ctas-outside .btn-primary-outline:hover {
            background: linear-gradient(315deg, var(--ds-gold-mid) 0%, var(--ds-cta-peach-2) 100%) !important;
            border-color: var(--ds-surface) !important;
            color: var(--ds-black) !important;
            -webkit-text-fill-color: var(--ds-black) !important;
            border-radius: 40px !important;
            transform: translateY(-2px) !important;
            box-shadow: 0 8px 24px rgba(242, 144, 143, 0.28) !important;
          }
          .v2-theme .hero-ctas-outside .prefooter-btn-primary:hover svg,
          .v2-theme .hero-ctas-outside .face-cta:hover svg,
          .v2-theme .hero-ctas-outside .btn-primary-outline.btn-primary:hover svg,
          .v2-theme .hero-ctas-outside .btn-primary-outline:hover svg {
            stroke: var(--ds-black) !important;
          }
        }
        /* CTA row alignment: at min-width 1200px the primary button is counter-scaled (1.13636) about its right edge, so its visual left edge sits about 40px left of the row and the headline. Shift the row right by the same amount so the button's left edge lines up with the headline. */ @media (min-width: 1200px) { .v2-theme .hero-ctas-outside, .hero-ctas-outside { margin-left: 45px !important; } } /* Desktop size matching: .hero-container has transform: scale(0.88) at min-width: 1200px.
           Counter-scale by 1 / 0.88 = 1.13636 so the rendered button dimensions match prefooter CTA exactly. */
        @media (min-width: 1200px) {
          .v2-theme .hero-ctas-outside .prefooter-btn-primary,
          .v2-theme .hero-ctas-outside .face-cta,
          .v2-theme .hero-ctas-outside .btn-primary-outline.btn-primary,
          .v2-theme .hero-ctas-outside .btn-primary,
          .v2-theme .hero-ctas-outside .btn-primary-outline {
            transform: scale(1.13636) !important;
            transform-origin: right center !important;
          }
          .v2-theme .hero-ctas-outside .prefooter-btn-primary:hover,
          .v2-theme .hero-ctas-outside .face-cta:hover,
          .v2-theme .hero-ctas-outside .btn-primary-outline.btn-primary:hover,
          .v2-theme .hero-ctas-outside .btn-primary:hover,
          .v2-theme .hero-ctas-outside .btn-primary-outline:hover {
            transform: translateY(-2px) scale(1.13636) !important;
          }
        }
        /* Button text size (Iryna, 2026-12-06; hero primary raised
           to 16px then lowered to 14px, both 2026-12-07): the
           gradient primaries first matched the price-card buttons
           at 14.5px rendered; the HERO primary alone renders at
           14px with weight 600 (the footer submit and the /about
           CTA stay at 14.5px in their own files). Declared here at
           0.875rem (14px) with the price cards' 0.0079em
           letter-spacing, on the button and its label span, after
           both size blocks above so it wins at equal specificity.
           Scale math: at >=1200px the hero container's 0.88 scale
           and the button's 1.13636 counter-scale cancel (net 1.0),
           so 14px declared renders 14px; at >=1600px the freelance
           copy column's net factor is 1.034 (its scale: 0.94
           property combined with a transform scale(1.1)), so the
           freelance primary is compensated by 1/1.034 below
           (0.875rem / 1.034 = 0.84623rem = 13.5397px declared,
           rendering 14px). Letter-spacing is in em, so it tracks
           the size through every scale. */
        .v2-theme .hero-ctas-outside .prefooter-btn-primary,
        .v2-theme .hero-ctas-outside .face-cta {
          font-size: 0.875rem !important;
          font-weight: 600 !important;
          letter-spacing: 0.0079em !important;
        }
        .v2-theme .hero-ctas-outside .prefooter-btn-primary span,
        .v2-theme .hero-ctas-outside .face-cta span {
          font-size: 0.875rem !important;
          font-weight: 600 !important;
          letter-spacing: 0.0079em !important;
        }
        /* Desktop +2px (Iryna, 2026-12-08): the freelance hero
           primary's rendered text rises from 14px to 16px at
           >=1201px. Declared 1rem (16px) in the 1201-1599px band,
           where the 0.88 container scale and the button's 1.13636
           counter-scale cancel (net 1.0); the >=1600px block below
           re-compensates for that band's net 1.034 chain factor
           (1rem / 1.034 = 0.96712rem declared, rendering 16px).
           Weight, letter-spacing, padding and the gradient are
           untouched — the pill grows with its text. The tablet
           band (601-1200px, 11px labels in
           HeroFreelanceResponsive.css) and the phone band
           (<=600px, 16.47px) are unchanged, as are the other hero
           variants and every other primary button. */
        /* -1px (Iryna, 2026-12-09): the hero primary's rendered text
           drops one step in every band — 16px to 15px at >=1201px.
           Declared 0.9375rem (15px) in the 1201-1599px band (net
           factor 1.0); the >=1600px block re-compensates by the
           same 15/16 ratio (0.96712rem x 15/16 = 0.90668rem,
           rendering 15px through the band's 1.034 chain factor).
           The phone band drops separately below. */
        @media (min-width: 1201px) {
          html body #home#home.hero-freelance .hero-ctas-outside .prefooter-btn-primary,
          html body #home#home.hero-freelance .hero-ctas-outside .face-cta,
          html body #home#home.hero-freelance .hero-ctas-outside .prefooter-btn-primary span,
          html body #home#home.hero-freelance .hero-ctas-outside .face-cta span {
            font-size: 0.9375rem !important;
          }
        }
        @media (min-width: 1600px) {
          html body #home#home.hero-freelance .hero-ctas-outside .prefooter-btn-primary,
          html body #home#home.hero-freelance .hero-ctas-outside .face-cta,
          html body #home#home.hero-freelance .hero-ctas-outside .prefooter-btn-primary span,
          html body #home#home.hero-freelance .hero-ctas-outside .face-cta span {
            font-size: 0.90668rem !important;
          }
        }
        /* Hero edge symmetry (Iryna, 2026-12-08): she likes the
           rendered distance on the right — header right edge
           (CONTACT's right edge) to the portrait's right edge — and
           asked for the same rendered distance on the left, from the
           header's left edge (the logo text) to the hero headline.
           Measured on the live build (rendered px): right distance
           A = 69.42 at 1440 and 322.71 at both 1700 and 1920 (the
           >=1700 header widens to its 1536px step while the portrait
           keeps the hero's own inset, so A is much larger there);
           left distance B was 52.80 / 68.65 / 61.69. The whole left
           column (.hero-content: headline, body and CTAs move as one
           unit, staying mutually aligned) is shifted right by a
           margin-left per band; the portrait is the reference and
           does not move (verified: its rect is unchanged, and the
           watermark anchors live inside the portrait container, so
           they do not move either). A margin renders through the
           hero chain at 0.88 px per declared px at 1201-1599px and
           0.968 above 1600px (both probed live), hence:
           1201-1599: +16.62 rendered = 18.89px declared;
           1600-1699: best-fit 15px (A-B is 12.7-16.8 in this band);
           1700-1859: +254.06 rendered = 262.46px (exact at 1700);
           >=1860: +261.02 rendered = 269.65px (exact at 1920).
           Scoped to .portfolio-home, so only the homepage hero
           moves; the 821-1200px tablet grid keeps its own centred
           geometry, and phones are untouched. */
        @media (min-width: 1201px) and (max-width: 1599px) {
          html body .portfolio-home #home#home.hero-freelance .hero-content {
            margin-left: 18.89px !important;
          }
        }
        @media (min-width: 1600px) and (max-width: 1699px) {
          html body .portfolio-home #home#home.hero-freelance .hero-content {
            margin-left: 15px !important;
          }
        }
        @media (min-width: 1700px) and (max-width: 1859px) {
          html body .portfolio-home #home#home.hero-freelance .hero-content {
            margin-left: 262.46px !important;
          }
        }
        @media (min-width: 1860px) {
          html body .portfolio-home #home#home.hero-freelance .hero-content {
            margin-left: 269.65px !important;
          }
        }
        /* Mobile hierarchy swap (Iryna, 2026-12-08): on phones the
           secondary link rendered larger than the primary button
           (14.47px vs 14px at 390px), inverting the hierarchy. In
           the max-width: 600px band the two swap sizes exactly: the
           primary takes the secondary's 14.47px (0.904375rem; the
           chain factor is 1.0 in this band, so declared = rendered)
           and the secondary drops to 14px in its own rule below.
           Weight, letter-spacing, colour and spacing unchanged;
           every other band untouched.
           +2px bump (Iryna, 2026-12-08): the primary's phone text
           rises one step — 1.029375rem, rendering 16.47px at 390px —
           and the same +2px is mirrored on mobile by the footer
           submit and the pricing audit pill, so the three primary
           buttons share one text style on phones. Desktop bands
           keep 14px; the secondary stays 14px in this band. */
        /* -1px (Iryna, 2026-12-09): phone band follows the desktop
           drop — 16.47px to 15.47px rendered (chain factor 1.0 in
           this band, so declared 0.966875rem = 15.47px). The footer
           submit and audit pill keep their own mirrored 16.47px in
           their own files; only the hero primary drops. */
        @media (max-width: 600px) {
          html body #home#home.hero-freelance .hero-ctas-outside .prefooter-btn-primary,
          html body #home#home.hero-freelance .hero-ctas-outside .face-cta,
          html body #home#home.hero-freelance .hero-ctas-outside .prefooter-btn-primary span,
          html body #home#home.hero-freelance .hero-ctas-outside .face-cta span {
            font-size: 0.966875rem !important;
          }
        }
        /* Secondary CTA size (Iryna, 2026-12-07): +2px rendered over
           the index.css 12.47px base at every width, through the same
           scale compensation as the primary. The link carries no
           counter-scale, so its declared size is grossed up by the
           hero chain factor of its band: 1.0 up to 600px (14.47px
           declared), 0.88 at 1201-1599px (14.743px declared) and
           0.88 x 1.034 at >=1600px (14.658px declared) — landing at
           +2.00px rendered at 390, 1440 and 1700 alike. The
           601-1200px tablet matching rules further below stay as
           they are; colour, weight and letter-spacing unchanged.
           Swap (Iryna, 2026-12-08): the max-width: 600px value is
           now 14px — the primary takes 14.47px in this band (see
           the swap block above), restoring the size hierarchy on
           phones. Desktop bands keep the +2px raise. */
        @media (max-width: 600px) {
          html body #home#home.hero-freelance .hero-ctas-outside > .btn-secondary-stacked,
          html body #home#home.hero-freelance .hero-ctas-outside > .btn-secondary-stacked .hero-cta-label {
            font-size: 14px !important;
          }
        }
        @media (min-width: 1201px) {
          html body #home#home.hero-freelance .hero-ctas-outside > .btn-secondary-stacked,
          html body #home#home.hero-freelance .hero-ctas-outside > .btn-secondary-stacked .hero-cta-label {
            font-size: 14.743px !important;
          }
        }
        @media (min-width: 1600px) {
          html body #home#home.hero-freelance .hero-ctas-outside > .btn-secondary-stacked,
          html body #home#home.hero-freelance .hero-ctas-outside > .btn-secondary-stacked .hero-cta-label {
            font-size: 14.658px !important;
          }
        }
        /* Secondary CTA in hero: match headline unbolded text rgba(255, 255, 255, 0.8) */
        .v2-theme .hero-ctas-outside .btn-secondary-stacked,
        .hero-ctas-outside .btn-secondary-stacked,
        .btn-secondary-stacked {
          color: rgba(255, 255, 255, 0.8) !important;
          -webkit-text-fill-color: rgba(255, 255, 255, 0.8) !important;
          letter-spacing: 0.12em !important;
        }
        .v2-theme .hero-ctas-outside .btn-secondary-stacked .arrow,
        .hero-ctas-outside .btn-secondary-stacked .arrow {
          color: rgba(255, 255, 255, 0.8) !important;
        }
        .v2-theme .hero-ctas-outside .btn-secondary-stacked::after {
          background-color: rgba(255, 255, 255, 0.8) !important;
        }
        @media (min-width: 901px) {
          .v2-theme .hero-image-container,
          .hero-image-container {
            box-shadow: -8px -8px 0px 0px var(--ds-dark-7) !important;
          }
          .v2-theme .hero-image-wrapper,
          .hero-image-wrapper {
            top: -5.4rem !important;
          }
          .hero-websites .hero-image-wrapper {
            transform: translateX(10%) !important;
          }
        }
        /* Mobile hero body line width (350px to 900px, covers iPhone 13, 13 mini, display zoom, 12, 14, 15) */
        @media (max-width: 900px) {
          .v2-theme .hero-name-group,
          .hero-name-group {
            width: 100% !important;
            max-width: 100% !important;
          }
          .v2-theme .hero-text,
          .hero-text {
            width: 100% !important;
            max-width: 100% !important;
          }
          .v2-theme .hero-text .hero-frame-paragraph,
          .hero-text .hero-frame-paragraph,
          .v2-theme .hero-frame-paragraph,
          .hero-frame-paragraph {
            width: calc(100% + 0.85rem) !important;
            max-width: 520px !important;
            margin-right: -0.85rem !important;
          }
          .hero-body-mobile {
            width: 100% !important;
            max-width: 100% !important;
          }
        }
        @media (min-width: 414px) and (max-width: 900px) {
          .v2-theme .hero-image-wrapper,
          .hero-image-wrapper {
            padding-top: 1.32rem !important;
          }
          .v2-theme .hero-section,
          .hero-section {
            padding-bottom: 3.85rem !important;
          }
        }
        /* Mobile websites hero: fill the viewport height (min-height only, nothing ever shrinks);
           extra space collects around the portrait — headline and CTA block keep their spacing */
        @media (max-width: 900px) {
          .v2-theme .hero-section.hero-websites,
          .hero-section.hero-websites {
            min-height: 100vh !important;
            min-height: 100svh !important;
          }
          .v2-theme .hero-websites .hero-container,
          .hero-websites .hero-container {
            flex: 1 1 auto !important;
          }
          .v2-theme .hero-websites .hero-image-wrapper,
          .hero-websites .hero-image-wrapper {
            margin-top: auto !important;
            margin-bottom: auto !important;
          }
          .v2-theme .hero-websites .hero-content,
          .hero-websites .hero-content {
            flex: 0 0 auto !important; /* content keeps its natural height, so the auto margins around the portrait can absorb the free space */
          }
          /* White text sits a touch tighter */
          .v2-theme .hero-websites .headline-mobile,
          .hero-websites .headline-mobile,
          .v2-theme .hero-websites .headline-mobile *,
          .hero-websites .headline-mobile * {
            letter-spacing: -0.021em !important; /* +0.005em letter-spacing trial 22.11.2026 (was -0.026em) */
          }
          .v2-theme .hero-websites .hero-frame-paragraph .hero-body-mobile-text,
          .hero-websites .hero-frame-paragraph .hero-body-mobile-text,
          .v2-theme .hero-websites .hero-frame-paragraph .hero-body-mobile,
          .hero-websites .hero-frame-paragraph .hero-body-mobile {
            letter-spacing: -0.004em !important;
          }
          /* Keep the mobile accent weight; the white-word rule below handles the white accents. */
          .v2-theme .hero-websites .hero-text .hero-statement .headline-mobile .headline-mobile-accent,
          .hero-websites .hero-text .hero-statement .headline-mobile .headline-mobile-accent {
            font-weight: 400 !important;
          }
        }
        /* Headline +5% on iPhone 13 and larger (390px and up); smaller phones keep 0.976.
           Verified at 390px: the longest line ("designed and built") fits with room to spare */
        @media (min-width: 390px) and (max-width: 900px) {
          .v2-theme .hero-websites .hero-statement,
          .hero-websites .hero-statement {
            zoom: 1.0248 !important;
          }
        }
        /* Very small screens (<= 349px, e.g. iPhone 5 / SE 1st gen) */
        @media (max-width: 349px) {
          .v2-theme .hero-frame-paragraph,
          .hero-frame-paragraph {
            width: 100% !important;
            max-width: 100% !important;
            margin-right: auto !important;
          }
          .hero-body-mobile {
            width: 100% !important;
            max-width: 100% !important;
          }
        }

        /* ─────────────────────────────────────────────────────────────────────────
           MOBILE HERO CHOREOGRAPHY — Designer-Builder Precision Load (<= 900px)
           ───────────────────────────────────────────────────────────────────────── */
        @media (max-width: 900px) {
          /* 1. Portrait Crisp Scale & Rise (no blur so face is razor-sharp) */
          @keyframes mobilePortraitReveal {
            0% {
              opacity: 0;
              transform: scale(0.91) translate3d(0, 10px, 0);
            }
            100% {
              opacity: 1;
              transform: scale(1) translate3d(0, 0, 0);
            }
          }

          /* Subtle orbital calibration pulse around the circular portrait */
          @keyframes mobileOrbitalPulse {
            0% {
              opacity: 0;
              transform: scale(0.88);
            }
            35% {
              opacity: 0.7;
            }
            100% {
              opacity: 0;
              transform: scale(1.08);
            }
          }

          /* 2. Architectural CAD Wireframe Expansion & Stroke Drawing */
          @keyframes mobileWireframeTopRight {
            0% {
              opacity: 0;
              transform: translate3d(-20px, 20px, 0) scale(0.86);
            }
            100% {
              opacity: 1;
              transform: translate3d(0, 0, 0) scale(1);
            }
          }

          @keyframes mobileWireframeBottomLeft {
            0% {
              opacity: 0;
              transform: translate3d(20px, -20px, 0) scale(0.86);
            }
            100% {
              opacity: 1;
              transform: translate3d(0, 0, 0) scale(1);
            }
          }

          @keyframes mobileWireframeStrokeDraw {
            0% {
              stroke-dashoffset: 760;
              stroke-opacity: 0.85;
            }
            60% {
              stroke-opacity: 0.65;
            }
            100% {
              stroke-dashoffset: 0;
              stroke-opacity: 0.4;
            }
          }

          @keyframes mobileWireframeDashSettle {
            0% {
              stroke-dashoffset: 36;
              stroke-opacity: 0.75;
            }
            100% {
              stroke-dashoffset: 0;
              stroke-opacity: 0.35;
            }
          }

          /* 3. Editorial 4-Line Headline Staggered Rise (no filter on parent so background-clip:text stays vibrant from frame 1) */
          @keyframes mobileHeadlineLineReveal {
            0% {
              opacity: 0;
              transform: translate3d(0, 16px, 0);
            }
            100% {
              opacity: 1;
              transform: translate3d(0, 0, 0);
            }
          }

          /* 4. Two-Beat Body Copy Glide */
          @keyframes mobileBodyBlockReveal {
            0% {
              opacity: 0;
              transform: translate3d(0, 14px, 0);
            }
            100% {
              opacity: 1;
              transform: translate3d(0, 0, 0);
            }
          }

          /* 5. Primary CTA Pill Rise, Specular Silk Sheen & Arrow Vector Lock */
          @keyframes mobilePrimaryCtaReveal {
            0% {
              opacity: 0;
              transform: translate3d(0, 14px, 0) scale(0.96);
            }
            100% {
              opacity: 1;
              transform: translate3d(0, 0, 0) scale(1);
            }
          }

          @keyframes mobileCtaSpecularSweep {
            0% {
              transform: translate3d(-140%, 0, 0) skewX(-22deg);
              opacity: 0;
            }
            20% {
              opacity: 0.9;
            }
            100% {
              transform: translate3d(240%, 0, 0) skewX(-22deg);
              opacity: 0;
            }
          }

          @keyframes mobileCtaArrowLaunch {
            0% {
              opacity: 0;
              transform: translate3d(-5px, 5px, 0) scale(0.8);
            }
            65% {
              opacity: 1;
              transform: translate3d(1px, -1.5px, 0) scale(1.06);
            }
            100% {
              opacity: 1;
              transform: translate3d(0, -0.5px, 0) scale(1);
            }
          }

          @keyframes mobileSecondaryCtaReveal {
            0% {
              opacity: 0;
              transform: translate3d(0, 10px, 0);
            }
            100% {
              opacity: 1;
              transform: translate3d(0, 0, 0);
            }
          }

          @keyframes mobileSecondaryArrowNudge {
            0% {
              transform: translate3d(0, -4px, 0);
              opacity: 0;
            }
            60% {
              transform: translate3d(0, 2px, 0);
              opacity: 1;
            }
            100% {
              transform: translate3d(0, 0, 0);
              opacity: 1;
            }
          }

          /* Apply Portrait & Wireframe Choreography */
          .v2-theme .hero-image-container {
            position: relative !important;
          }
          .v2-theme .hero-image-container::after {
            content: '';
            position: absolute;
            inset: -2px;
            border-radius: 50%;
            border: 1.2px solid rgba(242, 144, 143, 0.45);
            pointer-events: none;
            z-index: 3;
            animation: mobileOrbitalPulse 1.05s cubic-bezier(0.16, 1, 0.3, 1) 0.06s both;
          }
          .v2-theme .hero-image-container .hero-image,
          .hero-image-container .hero-image {
            will-change: transform, opacity;
            animation: mobilePortraitReveal 0.78s cubic-bezier(0.16, 1, 0.3, 1) 0.02s both !important;
          }
          .v2-theme .hero-shape-top-right,
          .hero-shape-top-right {
            will-change: transform, opacity;
            animation: mobileWireframeTopRight 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.1s both !important;
          }
          .v2-theme .hero-shape-bottom-left,
          .hero-shape-bottom-left {
            will-change: transform, opacity;
            animation: mobileWireframeBottomLeft 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.16s both !important;
          }
          .hero-shape-top-right svg rect:not([stroke-dasharray]),
          .hero-shape-bottom-left svg rect:not([stroke-dasharray]) {
            stroke-dasharray: 760;
            animation: mobileWireframeStrokeDraw 1.1s cubic-bezier(0.16, 1, 0.3, 1) 0.12s both;
          }
          .hero-shape-top-right svg rect[stroke-dasharray],
          .hero-shape-bottom-left svg rect[stroke-dasharray] {
            animation: mobileWireframeDashSettle 1.15s cubic-bezier(0.16, 1, 0.3, 1) 0.16s both;
          }

          /* Apply 4-Line Editorial Headline Cascade */
          .v2-theme .headline-mobile > .headline-line,
          .headline-mobile > .headline-line {
            will-change: transform, opacity;
            animation: mobileHeadlineLineReveal 0.72s cubic-bezier(0.16, 1, 0.3, 1) both !important;
          }
          .v2-theme .headline-mobile > .headline-line:nth-child(1),
          .headline-mobile > .headline-line:nth-child(1) {
            animation-delay: 0.08s !important;
          }
          .v2-theme .headline-mobile > .headline-line:nth-child(2),
          .headline-mobile > .headline-line:nth-child(2) {
            animation-delay: 0.15s !important;
          }
          .v2-theme .headline-mobile > .headline-line:nth-child(3),
          .headline-mobile > .headline-line:nth-child(3) {
            animation-delay: 0.22s !important;
          }
          .v2-theme .headline-mobile > .headline-line:nth-child(4),
          .headline-mobile > .headline-line:nth-child(4) {
            animation-delay: 0.29s !important;
          }

          /* Accent Words Solid Peach Brand Color */
          .v2-theme .headline-mobile .headline-mobile-accent,
          .headline-mobile .headline-mobile-accent {
            background: none !important;
            -webkit-background-clip: border-box !important;
            background-clip: border-box !important;
            color: var(--ds-peach) !important;
            -webkit-text-fill-color: var(--ds-peach) !important;
          }

          /* Apply Two-Beat Body Copy Glide */
          .v2-theme .hero-body-mobile .hero-body-mobile-text,
          .hero-body-mobile .hero-body-mobile-text {
            display: block !important;
            will-change: transform, opacity;
            animation: mobileBodyBlockReveal 0.72s cubic-bezier(0.16, 1, 0.3, 1) 0.38s both !important;
          }
          .v2-theme .hero-body-mobile .hero-body-bold,
          .hero-body-mobile .hero-body-bold {
            will-change: transform, opacity;
            animation: mobileBodyBlockReveal 0.72s cubic-bezier(0.16, 1, 0.3, 1) 0.46s both !important;
          }

          /* Apply CTA Entrance, Specular Sheen & Arrow Vectors */
          .v2-theme .hero-ctas-outside .face-cta,
          .hero-ctas-outside .face-cta {
            position: relative !important;
            overflow: hidden !important;
            will-change: transform, opacity;
            animation: mobilePrimaryCtaReveal 0.76s cubic-bezier(0.16, 1, 0.3, 1) 0.54s both !important;
          }
          .v2-theme .hero-ctas-outside .face-cta::after,
          .hero-ctas-outside .face-cta::after {
            content: '';
            position: absolute;
            top: -10%;
            left: 0;
            width: 36%;
            height: 120%;
            background: linear-gradient(
              90deg,
              rgba(255, 255, 255, 0) 0%,
              rgba(255, 255, 255, 0.48) 50%,
              rgba(255, 255, 255, 0) 100%
            );
            pointer-events: none;
            animation: mobileCtaSpecularSweep 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.82s both;
          }
          .v2-theme .hero-ctas-outside .face-cta svg,
          .hero-ctas-outside .face-cta svg {
            animation: mobileCtaArrowLaunch 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.68s both !important;
          }
          .v2-theme .hero-ctas-outside .btn-secondary-stacked,
          .hero-ctas-outside .btn-secondary-stacked {
            will-change: transform, opacity;
            animation: mobileSecondaryCtaReveal 0.72s cubic-bezier(0.16, 1, 0.3, 1) 0.62s both !important;
          }
          .v2-theme .hero-ctas-outside .btn-secondary-stacked .arrow,
          .hero-ctas-outside .btn-secondary-stacked .arrow {
            display: inline-block !important;
            animation: mobileSecondaryArrowNudge 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.78s both !important;
          }
        }

        /* Respect Reduced Motion Preferences on Mobile */
        @media (max-width: 900px) and (prefers-reduced-motion: reduce) {
          .v2-theme .hero-image-container::after,
          .v2-theme .hero-ctas-outside .face-cta::after {
            display: none !important;
            animation: none !important;
          }
          .v2-theme .hero-image-container .hero-image,
          .v2-theme .hero-shape-top-right,
          .v2-theme .hero-shape-bottom-left,
          .hero-shape-top-right svg rect,
          .hero-shape-bottom-left svg rect,
          .v2-theme .headline-mobile > .headline-line,
          .v2-theme .headline-mobile .headline-mobile-accent,
          .v2-theme .headline-mobile .headline-mobile-serif,
          .v2-theme .hero-body-mobile .hero-body-mobile-text,
          .v2-theme .hero-body-mobile .hero-body-bold,
          .v2-theme .hero-ctas-outside .face-cta,
          .v2-theme .hero-ctas-outside .face-cta svg,
          .v2-theme .hero-ctas-outside .btn-secondary-stacked,
          .v2-theme .hero-ctas-outside .btn-secondary-stacked .arrow {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
            filter: none !important;
          }
        }
        /* Match the process introduction's typography without changing hero sizes. */
        .v2-theme .hero-section .hero-frame-paragraph,
        .v2-theme .hero-section .hero-frame-paragraph span {
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif !important;
          font-weight: 300 !important;
          font-style: normal !important;
          line-height: var(--lh-body) !important;
          letter-spacing: 0.015em !important;
          color: rgba(255, 255, 255, 0.72) !important;
          -webkit-text-fill-color: rgba(255, 255, 255, 0.72) !important;
        }
        .v2-theme .hero-section .hero-frame-paragraph .hero-body-bold {
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif !important;
          font-weight: 700 !important;
          font-style: normal !important;
          letter-spacing: 0.015em !important;
          color: rgba(255, 255, 255, 0.72) !important;
          -webkit-text-fill-color: rgba(255, 255, 255, 0.72) !important;
        }
        .v2-theme .hero-websites .hero-frame-paragraph .hero-body-light {
          color: rgba(255, 255, 255, 0.94) !important;
          -webkit-text-fill-color: currentColor !important;
        }
        @media (max-width: 900px) {
          .hero-websites .hero-text .hero-statement .headline-mobile .headline-line:first-child {
            font-size: 100% !important;
          }
          .hero-websites .hero-text .hero-statement .headline-mobile .headline-websites-pink {
            font-weight: 400 !important;
            letter-spacing: 0.010em !important; /* +0.005em letter-spacing trial 22.11.2026 (was 0.005em) */
            color: var(--ds-surface) !important; /* swap 22.11.2026: designed/built white on mobile */
            -webkit-text-fill-color: var(--ds-surface) !important;
          }
          .hero-websites .hero-text .hero-statement .headline-mobile .headline-line > .headline-mobile-white.headline-websites-yours {
            color: var(--ds-peach) !important; /* swap 22.11.2026: yours peach italic on mobile */
            -webkit-text-fill-color: var(--ds-peach) !important;
            font-style: italic !important;
          }
          .hero-websites .hero-text .hero-statement .headline-mobile .headline-line > .headline-mobile-white {
            font-family: 'Newsreader', 'Source Serif 4', Georgia, serif !important;
            font-size: 100% !important;
            font-weight: 325 !important;
            letter-spacing: -0.015em !important; /* +0.005em letter-spacing trial 22.11.2026 (was -0.020em) */
            font-style: normal !important;
            font-synthesis: none !important;
            color: var(--ds-surface) !important;
            -webkit-text-fill-color: var(--ds-surface) !important;
            text-shadow: none !important;
          }
        }
        .hero-websites .hero-frame-paragraph .hero-body-bold {
          white-space: nowrap;
          color: inherit !important;
          -webkit-text-fill-color: currentColor !important;
          font-size: inherit !important;
        }
        @media (min-width: 901px) {
          .v2-theme .hero-section.hero-websites .hero-frame-paragraph .hero-body-bold {
            font-weight: 600 !important;
            color: rgba(255, 255, 255, 0.95) !important;
            -webkit-text-fill-color: rgba(255, 255, 255, 0.95) !important;
          }
        }
        /* CTA row: exact left alignment with the headline on desktop.
           The primary button is counter-scaled (1.13636, origin right) above 1200px,
           so its visual left edge sits (buttonWidth x 0.13636) left of the row box.
           38.14px / 37.01px = measured headline offset + that overflow at each layout regime. */
        @media (min-width: 1200px) {
          .v2-theme .hero-websites .hero-ctas-outside {
            margin-left: 37.22px !important;
          }
        }
        @media (min-width: 1600px) {
          .v2-theme .hero-websites .hero-ctas-outside {
            margin-left: 37.6px !important;
          }
        }
        .hero-websites .headline-websites-yours {
          font-style: italic !important;
        }
        @media (min-width: 901px) {
          .hero-websites .hero-frame-paragraph .hero-body-desktop .hero-body-bold {
            letter-spacing: 0.02em !important;
          }
          .hero-websites .hero-text .hero-statement .headline-desktop .headline-line:first-child .headline-desktop-serif-normal,
          .hero-websites .hero-text .hero-statement .headline-desktop .headline-line:first-child .headline-desktop-accent:not(.headline-websites-pink),
          .hero-websites .hero-text .hero-statement .headline-desktop .headline-line:not(:first-child) .headline-desktop-serif-normal,
          .hero-websites .hero-text .hero-statement .headline-desktop .headline-desktop-accent:not(.headline-websites-pink),
          .hero-websites .hero-text .hero-statement .headline-desktop .headline-desktop-serif {
            font-weight: 400 !important;
          }
          .hero-websites .headline-desktop .headline-desktop-serif-normal,
          .hero-websites .headline-desktop .headline-desktop-serif {
            letter-spacing: -0.016em !important;
          }
          .hero-websites .headline-desktop .headline-desktop-accent:not(.headline-websites-pink) {
            letter-spacing: 0.019em !important;
          }
        }
        /* Tablet hero: keep the copy block centered on the screen while its type stays left-aligned. */
        @media (min-width: 601px) and (max-width: 1200px) {
          .v2-theme .hero-section.hero-websites,
          .hero-section.hero-websites {
            min-height: 100svh !important;
          }
          .v2-theme .hero-websites .hero-container,
          .hero-websites .hero-container {
            flex-direction: column !important;
            justify-content: center !important;
            align-items: stretch !important;
            gap: 1.5rem !important;
          }
          .v2-theme .hero-websites .hero-image-wrapper,
          .hero-websites .hero-image-wrapper {
            order: 0 !important;
            top: auto !important;
            right: auto !important;
            transform: none !important;
            margin: 0 calc(-1 * var(--space-md, 2rem)) 0 auto !important;
            align-self: flex-end !important;
          }
          .v2-theme .hero-websites .hero-content,
          .hero-websites .hero-content {
            order: 1 !important;
            flex: 0 1 auto !important;
            width: 100% !important;
            max-width: none !important;
            margin: 0 !important;
            align-self: stretch !important;
            transform: none !important;
            align-items: flex-start !important;
            text-align: left !important;
          }
          .v2-theme .hero-websites .hero-copy-motion,
          .hero-websites .hero-copy-motion,
          .v2-theme .hero-websites .hero-name-group,
          .hero-websites .hero-name-group,
          .v2-theme .hero-websites .hero-text,
          .hero-websites .hero-text {
            width: 100% !important;
            max-width: 100% !important;
            align-items: flex-start !important;
            text-align: left !important;
          }
          .v2-theme .hero-websites .hero-statement,
          .hero-websites .hero-statement,
          .v2-theme .hero-websites .hero-frame-paragraph,
          .hero-websites .hero-frame-paragraph {
            text-align: left !important;
            align-self: flex-start !important;
          }
          .v2-theme .hero-websites .hero-statement,
          .hero-websites .hero-statement,
          .v2-theme .hero-websites .headline-desktop,
          .hero-websites .headline-desktop,
          .v2-theme .hero-websites .headline-mobile,
          .hero-websites .headline-mobile {
            width: 100% !important;
            max-width: none !important;
            align-items: flex-start !important;
            text-align: left !important;
          }
          .v2-theme .hero-websites .headline-desktop .headline-line,
          .hero-websites .headline-desktop .headline-line,
          .v2-theme .hero-websites .headline-mobile .headline-line,
          .hero-websites .headline-mobile .headline-line {
            width: 100% !important;
            display: block !important;
            align-self: flex-start !important;
            text-align: left !important;
          }
        }
        @media (min-width: 601px) and (max-width: 1200px) and (orientation: portrait) {
          .v2-theme .hero-websites .hero-content,
          .hero-websites .hero-content {
            margin-top: clamp(5rem, 10vh, 9rem) !important;
          }
          .v2-theme .hero-websites .hero-ctas,
          .hero-websites .hero-ctas {
            flex-direction: row !important;
            flex-wrap: nowrap !important;
            justify-content: flex-start !important;
            align-items: center !important;
            gap: 1.5rem !important;
          }
          .v2-theme .hero-websites .hero-ctas > a,
          .hero-websites .hero-ctas > a {
            flex: 0 0 auto !important;
            margin: 0 !important;
          }
        }
        @media (min-width: 601px) and (max-width: 1200px) {
          .hero-websites .hero-static-quote-card {
            right: 0 !important;
          }
        }
        .hero-static-quote-card {
          position: absolute;
          left: auto;
          right: 0;
          bottom: -3.25rem;
          z-index: 4;
          width: min(260px, 18vw);
          padding: 0.8rem 0.95rem;
          border: 1px solid rgba(255, 255, 255, 0.24);
          border-radius: 12px;
          background: var(--ds-ink);
          box-sizing: border-box;
          color: rgba(255, 255, 255, 0.9);
          text-align: left;
          pointer-events: none;
          animation: heroQuoteCycle 7s ease-in-out infinite;
        }
        @keyframes heroQuoteCycle {
          0%, 10% { opacity: 0; }
          20%, 50% { opacity: 1; }
          60%, 100% { opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-static-quote-card {
            animation: none;
            opacity: 1;
          }
        }
        .hero-static-quote-card::after {
          content: '';
          position: absolute;
          right: 0.9rem;
          bottom: -0.45rem;
          width: 0.8rem;
          height: 0.8rem;
          background: var(--ds-ink);
          border-right: 1px solid rgba(255, 255, 255, 0.24);
          border-bottom: 1px solid rgba(255, 255, 255, 0.24);
          transform: rotate(45deg);
        }
        .hero-static-quote-card p {
          margin: 0;
          font-family: var(--font-body), sans-serif;
          font-size: 0.895rem;
          line-height: 1.35;
          font-weight: 400;
        }
        .hero-static-quote-card small {
          display: block;
          margin-top: 0.45rem;
          color: rgba(255, 255, 255, 0.58);
          font-family: var(--font-body), sans-serif;
          font-size: 0.75rem;
          line-height: 1.3;
        }
        @media (max-width: 900px) {
          .v2-theme .hero-websites .hero-image-wrapper,
          .hero-websites .hero-image-wrapper {
            padding-bottom: 4.25rem !important;
          }
          .hero-static-quote-card {
            left: auto;
            right: 0;
            bottom: 0;
            top: auto;
            transform: none;
            width: min(280px, calc(100vw - 3rem));
            text-align: left;
          }
        }
        @media (min-width: 901px) {
          .hero-websites .hero-static-quote-card {
            right: 0;
          }
        }
        .v2-theme .hero-tools .hero-text h1,
        .v2-theme .hero-tools .headline-mobile,
        .v2-theme .hero-tools .headline-desktop {
          width: 100% !important;
          max-width: 100% !important;
          white-space: normal !important;
        }
        .v2-theme .hero-tools .headline-mobile .headline-line,
        .v2-theme .hero-tools .headline-desktop .headline-line {
          width: 100% !important;
          max-width: 100% !important;
          white-space: normal !important;
          overflow-wrap: anywhere !important;
        }
        @media (max-width: 900px) {
          .v2-theme .hero-tools .hero-hover-surface,
          .hero-tools .hero-hover-surface {
            display: none !important;
          }
          .v2-theme .hero-websites .headline-mobile,
          .hero-websites .headline-mobile {
            font-size: 92.4% !important; /* +10% mobile headline trial 22.11.2026 (was 84%) */
          }
          .v2-theme .hero-websites .hero-image-wrapper,
          .hero-websites .hero-image-wrapper {
            padding-top: 5.6rem !important;
            padding-bottom: 0 !important;
            margin-bottom: 0 !important;
          }
          .v2-theme .hero-websites .hero-image-container,
          .hero-websites .hero-image-container {
            width: 176px !important;
            height: 176px !important;
            max-width: 176px !important;
            max-height: 176px !important;
            transform: translateY(-25px) scale(0.8) !important;
            transform-origin: center center !important;
          }
          .v2-theme .hero-websites .hero-static-quote-card,
          .hero-websites .hero-static-quote-card {
            display: none !important;
          }
          .v2-theme .hero-websites .hero-frame-paragraph,
          .hero-websites .hero-frame-paragraph {
            width: calc(100vw - 3rem) !important;
            max-width: calc(100vw - 3rem) !important;
            box-sizing: border-box !important;
          }
        }
        @media (min-width: 600px) and (max-width: 900px) {
          .v2-theme .hero-websites .hero-image-wrapper,
          .hero-websites .hero-image-wrapper {
            justify-content: flex-end !important;
            padding-right: 4rem !important;
            box-sizing: border-box !important;
          }
        }
        @media (max-width: 900px) {
          /* Final website-hero override: later tablet/mobile rules must not undo centering. */
          .v2-theme .hero-section.hero-websites,
          .hero-section.hero-websites {
            padding-left: 2.25rem !important;
          }
          .v2-theme .hero-websites .hero-content,
          .hero-websites .hero-content,
          .v2-theme .hero-websites .hero-copy-motion,
          .hero-websites .hero-copy-motion,
          .v2-theme .hero-websites .hero-name-group,
          .hero-websites .hero-name-group,
          .v2-theme .hero-websites .hero-text,
          .hero-websites .hero-text {
            align-items: center !important;
            text-align: center !important;
          }
          .v2-theme .hero-websites .hero-statement,
          .hero-websites .hero-statement,
          .v2-theme .hero-websites .headline-mobile,
          .hero-websites .headline-mobile,
          .v2-theme .hero-websites .headline-mobile .headline-line,
          .hero-websites .headline-mobile .headline-line,
          .v2-theme .hero-websites .hero-statement,
          .hero-websites .hero-statement {
            text-align: center !important;
            align-self: center !important;
          }
          .v2-theme .hero-websites .hero-frame-paragraph,
          .hero-websites .hero-frame-paragraph,
          .v2-theme .hero-websites .hero-body-mobile,
          .hero-websites .hero-body-mobile,
          .v2-theme .hero-websites .hero-body-mobile-text,
          .hero-websites .hero-body-mobile-text {
            text-align: left !important;
            align-self: flex-start !important;
          }
          .v2-theme .hero-websites .hero-frame-paragraph .hero-body-mobile .hero-body-bold,
          .hero-websites .hero-frame-paragraph .hero-body-mobile .hero-body-bold {
            display: block !important;
            width: 100% !important;
            white-space: normal !important;
            text-align: center !important;
            margin-top: 1em !important;
          }
          .v2-theme .hero-websites .hero-body-mobile .hero-body-mobile-row,
          .hero-websites .hero-body-mobile .hero-body-mobile-row {
            display: block !important;
            width: 100% !important;
            text-align: center !important;
          }
          /* Mobile test: move the geometric frame treatment from the portrait to the headline. */
          .v2-theme .hero-websites .hero-image-container .hero-shape-bottom-left,
          .v2-theme .hero-websites .hero-image-container .hero-shape-top-right,
          .hero-websites .hero-image-container .hero-shape-bottom-left,
          .hero-websites .hero-image-container .hero-shape-top-right {
            display: none !important;
          }
          .v2-theme .hero-websites .hero-statement,
          .hero-websites .hero-statement {
            position: relative !important;
            overflow: visible !important;
          }
          .v2-theme .hero-websites .hero-statement::before,
          .v2-theme .hero-websites .hero-statement::after,
          .hero-websites .hero-statement::before,
          .hero-websites .hero-statement::after {
            content: '';
            position: absolute;
            width: 58px;
            height: 58px;
            pointer-events: none;
            z-index: 0;
          }
          .v2-theme .hero-websites .hero-statement::before,
          .hero-websites .hero-statement::before {
            top: -1.35rem;
            left: 0.2rem;
            background:
              linear-gradient(rgba(255, 255, 255, 0.28), rgba(255, 255, 255, 0.28)) 0 0 / 58px 1px no-repeat,
              linear-gradient(rgba(255, 255, 255, 0.18), rgba(255, 255, 255, 0.18)) 0 4px / 58px 1px no-repeat,
              linear-gradient(rgba(255, 255, 255, 0.28), rgba(255, 255, 255, 0.28)) 0 0 / 1px 58px no-repeat,
              linear-gradient(rgba(255, 255, 255, 0.18), rgba(255, 255, 255, 0.18)) 4px 0 / 1px 58px no-repeat;
          }
          .v2-theme .hero-websites .hero-statement::after,
          .hero-websites .hero-statement::after {
            right: 0.2rem;
            bottom: -1.35rem;
            background:
              linear-gradient(rgba(247, 214, 208, 0.32), rgba(247, 214, 208, 0.32)) 100% 100% / 58px 1px no-repeat,
              linear-gradient(rgba(247, 214, 208, 0.2), rgba(247, 214, 208, 0.2)) 100% calc(100% - 4px) / 58px 1px no-repeat,
              linear-gradient(rgba(247, 214, 208, 0.32), rgba(247, 214, 208, 0.32)) 100% 100% / 1px 58px no-repeat,
              linear-gradient(rgba(247, 214, 208, 0.2), rgba(247, 214, 208, 0.2)) calc(100% - 4px) 100% / 1px 58px no-repeat;
          }
          .v2-theme .hero-websites .hero-frame-paragraph,
          .hero-websites .hero-frame-paragraph {
            width: 82.5% !important;
            max-width: 82.5% !important;
            margin-left: 0 !important;
            margin-right: 0 !important;
            margin-top: 2.52rem !important;
            align-self: center !important;
            text-align: left !important;
          }
          .v2-theme .hero-websites .hero-image-wrapper,
          .hero-websites .hero-image-wrapper {
            padding-top: 5.6rem !important;
            padding-bottom: 0 !important;
            margin-top: 0 !important;
            margin-bottom: 0 !important;
          }
          .v2-theme .hero-websites .hero-content,
          .hero-websites .hero-content,
          .v2-theme .hero-websites .hero-copy-motion,
          .hero-websites .hero-copy-motion,
          .v2-theme .hero-websites .hero-name-group,
          .hero-websites .hero-name-group,
          .v2-theme .hero-websites .hero-text,
          .hero-websites .hero-text {
            align-items: flex-start !important;
            text-align: left !important;
          }
          .v2-theme .hero-websites .hero-content,
          .hero-websites .hero-content {
            margin-left: -1rem !important;
            width: calc(100% + 1rem) !important;
          }
          .v2-theme .hero-websites .hero-statement,
          .hero-websites .hero-statement,
          .v2-theme .hero-websites .headline-mobile,
          .hero-websites .headline-mobile,
          .v2-theme .hero-websites .headline-mobile .headline-line,
          .hero-websites .headline-mobile .headline-line,
          .v2-theme .hero-websites .hero-frame-paragraph,
          .hero-websites .hero-frame-paragraph,
          .v2-theme .hero-websites .hero-body-mobile,
          .hero-websites .hero-body-mobile,
          .v2-theme .hero-websites .hero-body-mobile-text,
          .hero-websites .hero-body-mobile-text,
          .v2-theme .hero-websites .hero-frame-paragraph .hero-body-mobile .hero-body-bold,
          .hero-websites .hero-frame-paragraph .hero-body-mobile .hero-body-bold {
            text-align: left !important;
            align-self: flex-start !important;
          }
          .v2-theme .hero-websites .hero-frame-paragraph .hero-body-mobile .hero-body-bold,
          .hero-websites .hero-frame-paragraph .hero-body-mobile .hero-body-bold {
            margin-left: 0 !important;
            margin-right: 0 !important;
          }
          .v2-theme .hero-websites .hero-frame-paragraph,
          .hero-websites .hero-frame-paragraph {
            margin-top: 0.63rem !important;
          }
          .v2-theme .hero-websites .hero-ctas,
          .hero-websites .hero-ctas,
          .v2-theme .hero-websites .hero-ctas-outside,
          .hero-websites .hero-ctas-outside {
            align-items: center !important;
            justify-content: center !important;
          }
          .v2-theme .hero-websites .hero-ctas > a,
          .hero-websites .hero-ctas > a,
          .v2-theme .hero-websites .hero-ctas-outside > a,
          .hero-websites .hero-ctas-outside > a {
            align-self: center !important;
            margin-left: 0 !important;
            margin-right: 0 !important;
          }
          .v2-theme .hero-websites .hero-image-container .hero-shape-bottom-left,
          .v2-theme .hero-websites .hero-image-container .hero-shape-top-right,
          .hero-websites .hero-image-container .hero-shape-bottom-left,
          .hero-websites .hero-image-container .hero-shape-top-right {
            display: block !important;
          }
          .v2-theme .hero-websites .hero-statement::before,
          .v2-theme .hero-websites .hero-statement::after,
          .hero-websites .hero-statement::before,
          .hero-websites .hero-statement::after {
            display: none !important;
          }
          .v2-theme .hero-websites .hero-body-mobile .hero-body-mobile-row,
          .hero-websites .hero-body-mobile .hero-body-mobile-row {
            text-align: left !important;
          }
          .v2-theme .hero-websites .hero-ctas .btn-secondary-stacked,
          .hero-websites .hero-ctas .btn-secondary-stacked,
          .v2-theme .hero-websites .hero-ctas-outside .btn-secondary-stacked,
          .hero-websites .hero-ctas-outside .btn-secondary-stacked {
            display: inline-flex !important;
            position: relative !important;
            left: 0 !important;
            right: auto !important;
            width: max-content !important;
            max-width: 100% !important;
            align-self: flex-start !important;
            margin: 0 !important;
            text-align: left !important;
            transform: none !important;
          }
          .v2-theme .hero-websites .hero-ctas,
          .hero-websites .hero-ctas {
            margin-top: 2.1735rem !important;
          }
          .v2-theme .hero-websites .hero-ctas-outside .face-cta,
          .hero-websites .hero-ctas-outside .face-cta,
          .v2-theme .hero-websites .hero-ctas-outside .btn-secondary-stacked,
          .hero-websites .hero-ctas-outside .btn-secondary-stacked {
            justify-content: flex-start !important;
            text-align: left !important;
          }
          .v2-theme .hero-websites .hero-text .hero-statement .headline-mobile .headline-line > .headline-mobile-white.headline-websites-yours,
          .hero-websites .hero-text .hero-statement .headline-mobile .headline-line > .headline-mobile-white.headline-websites-yours {
            font-style: italic !important;
          }
          .v2-theme .hero-section.hero-websites,
          .hero-section.hero-websites {
            padding-left: 1.5rem !important;
            padding-right: 1.5rem !important;
          }
          .v2-theme .hero-websites .hero-content,
          .hero-websites .hero-content {
            margin-left: 0 !important;
            width: 100% !important;
          }
          .v2-theme .hero-websites .hero-content,
          .hero-websites .hero-content,
          .v2-theme .hero-websites .hero-copy-motion,
          .hero-websites .hero-copy-motion,
          .v2-theme .hero-websites .hero-name-group,
          .hero-websites .hero-name-group,
          .v2-theme .hero-websites .hero-text,
          .hero-websites .hero-text {
            align-items: center !important;
            text-align: center !important;
          }
          .v2-theme .hero-websites .hero-statement,
          .hero-websites .hero-statement,
          .v2-theme .hero-websites .headline-mobile,
          .hero-websites .headline-mobile,
          .v2-theme .hero-websites .headline-mobile .headline-line,
          .hero-websites .headline-mobile .headline-line {
            align-self: center !important;
            text-align: center !important;
            line-height: 0.968 !important;
          }
          .v2-theme .hero-websites .headline-mobile .headline-line *,
          .hero-websites .headline-mobile .headline-line * {
            line-height: 0.968 !important;
          }
          .v2-theme .hero-websites .hero-frame-paragraph,
          .hero-websites .hero-frame-paragraph,
          .v2-theme .hero-websites .hero-body-mobile,
          .hero-websites .hero-body-mobile,
          .v2-theme .hero-websites .hero-body-mobile-text,
          .hero-websites .hero-body-mobile-text {
            align-self: center !important;
            text-align: center !important;
          }
          .v2-theme .hero-websites .hero-body-mobile .hero-body-mobile-row,
          .hero-websites .hero-body-mobile .hero-body-mobile-row,
          .v2-theme .hero-websites .hero-frame-paragraph .hero-body-mobile .hero-body-bold,
          .hero-websites .hero-frame-paragraph .hero-body-mobile .hero-body-bold {
            text-align: center !important;
          }
          .v2-theme .hero-websites .hero-ctas,
          .hero-websites .hero-ctas,
          .v2-theme .hero-websites .hero-ctas-outside,
          .hero-websites .hero-ctas-outside {
            align-items: center !important;
            justify-content: center !important;
          }
          .v2-theme .hero-websites .hero-ctas > a,
          .hero-websites .hero-ctas > a,
          .v2-theme .hero-websites .hero-ctas-outside > a,
          .hero-websites .hero-ctas-outside > a {
            align-self: center !important;
          }
          .v2-theme .hero-websites .hero-ctas-outside .face-cta,
          .hero-websites .hero-ctas-outside .face-cta,
          .v2-theme .hero-websites .hero-ctas-outside .btn-secondary-stacked,
          .hero-websites .hero-ctas-outside .btn-secondary-stacked {
            justify-content: center !important;
            text-align: center !important;
          }
          .v2-theme .hero-websites .hero-statement .headline-mobile,
          .hero-websites .hero-statement .headline-mobile {
            font-size: 93.55% !important; /* +10% mobile headline 25.11.2026 (was 85.05%) */
            transform: none !important;
            width: 100% !important;
            max-width: 100% !important;
            box-sizing: border-box !important;
          }
          .v2-theme .hero-websites .headline-mobile .headline-line,
          .hero-websites .headline-mobile .headline-line {
            width: 100% !important;
            max-width: 100% !important;
            white-space: normal !important;
            box-sizing: border-box !important;
          }
          .v2-theme .hero-websites .headline-mobile .headline-line *,
          .hero-websites .headline-mobile .headline-line * {
            white-space: normal !important;
          }
          .v2-theme .hero-websites .headline-mobile .headline-line:first-child,
          .hero-websites .headline-mobile .headline-line:first-child,
          .v2-theme .hero-websites .headline-mobile .headline-line:first-child *,
          .hero-websites .headline-mobile .headline-line:first-child * {
            white-space: nowrap !important;
          }
          .v2-theme .hero-websites .hero-ctas-outside .btn-secondary-stacked,
          .hero-websites .hero-ctas-outside .btn-secondary-stacked {
            align-self: center !important;
            margin-left: 0 !important;
            margin-right: 0 !important;
            justify-content: center !important;
            text-align: center !important;
          }
          .v2-theme .hero-websites .hero-statement .headline-mobile .headline-websites-pink,
          .hero-websites .hero-statement .headline-mobile .headline-websites-pink,
          .v2-theme .hero-websites .hero-statement .headline-mobile .headline-websites-yours,
          .hero-websites .hero-statement .headline-mobile .headline-websites-yours {
            font-weight: 400 !important;
          }
          .v2-theme .hero-websites .hero-statement .headline-mobile .headline-line,
          .hero-websites .hero-statement .headline-mobile .headline-line,
          .v2-theme .hero-websites .hero-statement .headline-mobile .headline-line *,
          .hero-websites .hero-statement .headline-mobile .headline-line * {
            font-size: 100% !important;
            letter-spacing: 0.010em !important;
          }
          .v2-theme .hero-websites .hero-text .hero-statement .headline-mobile .headline-line,
          .v2-theme .hero-websites .hero-text .hero-statement .headline-mobile .headline-line *,
          .hero-websites .hero-text .hero-statement .headline-mobile .headline-line,
          .hero-websites .hero-text .hero-statement .headline-mobile .headline-line * {
            font-family: 'Newsreader', 'Source Serif 4', Georgia, serif !important;
            font-size: 100% !important;
            font-weight: 300 !important;
            letter-spacing: 0.010em !important;
            line-height: 0.968 !important;
          }
          .v2-theme .hero-websites .hero-text .hero-statement .headline-mobile .headline-mobile-serif-normal,
          .v2-theme .hero-websites .hero-text .hero-statement .headline-mobile .headline-mobile-accent:not(.headline-websites-pink),
          .hero-websites .hero-text .hero-statement .headline-mobile .headline-mobile-serif-normal,
          .hero-websites .hero-text .hero-statement .headline-mobile .headline-mobile-accent:not(.headline-websites-pink) {
            font-family: 'Source Serif 4', Georgia, serif !important;
            font-style: normal !important;
          }
          .v2-theme .hero-websites .hero-text .hero-statement .headline-mobile > .headline-line:nth-child(-n+2),
          .hero-websites .hero-text .hero-statement .headline-mobile > .headline-line:nth-child(-n+2) {
            font-size: 115% !important;
            letter-spacing: 0.010em !important;
          }
          .v2-theme .hero-websites .hero-text .hero-statement .headline-mobile .headline-mobile-serif-normal,
          .v2-theme .hero-websites .hero-text .hero-statement .headline-mobile .headline-mobile-accent:not(.headline-websites-pink),
          .hero-websites .hero-text .hero-statement .headline-mobile .headline-mobile-serif-normal,
          .hero-websites .hero-text .hero-statement .headline-mobile .headline-mobile-accent:not(.headline-websites-pink) {
            letter-spacing: 0em !important;
          }
          .v2-theme .hero-websites .hero-text .hero-statement .headline-mobile .headline-line > .headline-mobile-white.headline-websites-yours,
          .hero-websites .hero-text .hero-statement .headline-mobile .headline-line > .headline-mobile-white.headline-websites-yours {
            font-size: 110% !important;
            letter-spacing: 0.010em !important;
          }
          .v2-theme .hero-websites .hero-frame-paragraph,
          .hero-websites .hero-frame-paragraph {
            width: 90.75% !important;
            max-width: 90.75% !important;
            margin-top: 1.26rem !important;
          }
          .v2-theme .hero-websites .hero-content,
          .hero-websites .hero-content,
          .v2-theme .hero-websites .hero-copy-motion,
          .hero-websites .hero-copy-motion,
          .v2-theme .hero-websites .hero-name-group,
          .hero-websites .hero-name-group,
          .v2-theme .hero-websites .hero-text,
          .hero-websites .hero-text {
            align-items: flex-start !important;
            text-align: left !important;
          }
          .v2-theme .hero-websites .hero-statement,
          .hero-websites .hero-statement,
          .v2-theme .hero-websites .headline-mobile,
          .hero-websites .headline-mobile,
          .v2-theme .hero-websites .headline-mobile .headline-line,
          .hero-websites .headline-mobile .headline-line,
          .v2-theme .hero-websites .hero-frame-paragraph,
          .hero-websites .hero-frame-paragraph,
          .v2-theme .hero-websites .hero-body-mobile,
          .hero-websites .hero-body-mobile,
          .v2-theme .hero-websites .hero-body-mobile-text,
          .hero-websites .hero-body-mobile-text {
            align-self: flex-start !important;
            text-align: left !important;
          }
          .v2-theme .hero-websites .hero-body-mobile .hero-body-mobile-row,
          .hero-websites .hero-body-mobile .hero-body-mobile-row,
          .v2-theme .hero-websites .hero-frame-paragraph .hero-body-mobile .hero-body-bold,
          .hero-websites .hero-frame-paragraph .hero-body-mobile .hero-body-bold {
            text-align: left !important;
          }
          .v2-theme .hero-websites .hero-frame-paragraph .hero-body-mobile .hero-body-lead,
          .v2-theme .hero-websites .hero-frame-paragraph .hero-body-mobile .hero-body-bold,
          .hero-websites .hero-frame-paragraph .hero-body-mobile .hero-body-lead,
          .hero-websites .hero-frame-paragraph .hero-body-mobile .hero-body-bold {
            font-weight: 500 !important;
          }
          .v2-theme .hero-websites .hero-frame-paragraph .hero-body-mobile .hero-body-lead,
          .v2-theme .hero-websites .hero-frame-paragraph .hero-body-mobile .hero-body-bold,
          .hero-websites .hero-frame-paragraph .hero-body-mobile .hero-body-lead,
          .hero-websites .hero-frame-paragraph .hero-body-mobile .hero-body-bold {
            color: rgba(255, 255, 255, 0.8) !important;
            -webkit-text-fill-color: rgba(255, 255, 255, 0.8) !important;
          }
          .v2-theme .hero-websites .hero-frame-paragraph .hero-body-mobile .hero-body-lead,
          .v2-theme .hero-websites .hero-frame-paragraph .hero-body-mobile .hero-body-bold,
          .hero-websites .hero-frame-paragraph .hero-body-mobile .hero-body-lead,
          .hero-websites .hero-frame-paragraph .hero-body-mobile .hero-body-bold {
            display: block !important;
            width: 100% !important;
            font-family: inherit !important;
            font-size: inherit !important;
            font-weight: 500 !important;
            line-height: inherit !important;
            letter-spacing: inherit !important;
            box-sizing: border-box !important;
          }
          .v2-theme .hero-websites .hero-ctas,
          .hero-websites .hero-ctas,
          .v2-theme .hero-websites .hero-ctas-outside,
          .hero-websites .hero-ctas-outside {
            align-items: center !important;
            justify-content: center !important;
          }
          .v2-theme .hero-websites .hero-ctas > a,
          .hero-websites .hero-ctas > a,
          .v2-theme .hero-websites .hero-ctas-outside > a,
          .hero-websites .hero-ctas-outside > a {
            align-self: center !important;
          }
          .v2-theme .hero-websites .hero-ctas-outside .face-cta,
          .hero-websites .hero-ctas-outside .face-cta,
          .v2-theme .hero-websites .hero-ctas-outside .btn-secondary-stacked,
          .hero-websites .hero-ctas-outside .btn-secondary-stacked {
            justify-content: center !important;
            text-align: center !important;
          }
        }
        @media (min-width: 901px) {
          .v2-theme .hero-websites .hero-frame-paragraph,
          .v2-theme .hero-websites .hero-frame-paragraph .hero-body-row,
          .v2-theme .hero-websites .hero-frame-paragraph .hero-body-light,
          .v2-theme .hero-websites .hero-frame-paragraph .hero-body-bold,
          .hero-websites .hero-frame-paragraph,
          .hero-websites .hero-frame-paragraph .hero-body-row,
          .hero-websites .hero-frame-paragraph .hero-body-light,
          .hero-websites .hero-frame-paragraph .hero-body-bold {
            color: rgba(255, 255, 255, 0.72) !important;
            -webkit-text-fill-color: rgba(255, 255, 255, 0.72) !important;
          }
          .v2-theme .hero-websites .hero-frame-paragraph .hero-body-desktop .hero-body-bold,
          .hero-websites .hero-frame-paragraph .hero-body-desktop .hero-body-bold {
            color: var(--ds-mist) !important;
            -webkit-text-fill-color: var(--ds-mist) !important;
          }
          .v2-theme .hero-websites .headline-desktop .headline-line,
          .hero-websites .headline-desktop .headline-line {
            line-height: 0.824 !important;
          }
          .v2-theme .hero-websites .hero-frame-paragraph,
          .hero-websites .hero-frame-paragraph {
            line-height: 1.4 !important;
          }
        }
        @media (min-width: 1201px) {
          .v2-theme .hero-websites .hero-statement,
          .v2-theme .hero-websites .hero-name-group .hero-text h1.hero-statement,
          .hero-websites .hero-statement,
          .hero-websites .hero-name-group .hero-text h1.hero-statement {
            font-size: clamp(71.726px, 6.4553vw, 91.814px) !important;
          }
          .v2-theme .hero-websites .hero-static-quote-card,
          .hero-websites .hero-static-quote-card {
            transform: scale(1.1) !important;
            transform-origin: bottom right !important;
            padding: 0.88rem 1.045rem !important;
          }
        }
        .v2-theme .hero-websites .hero-frame-paragraph .hero-body-bold,
        .hero-websites .hero-frame-paragraph .hero-body-bold {
          font-family: inherit !important;
          font-size: inherit !important;
          font-weight: 400 !important;
          font-style: normal !important;
          letter-spacing: inherit !important;
          line-height: inherit !important;
          color: inherit !important;
          -webkit-text-fill-color: currentColor !important;
        }
        .v2-theme .hero-websites .hero-frame-paragraph .hero-body-lead,
        .v2-theme .hero-websites .hero-frame-paragraph .hero-body-bold,
        .hero-websites .hero-frame-paragraph .hero-body-lead,
        .hero-websites .hero-frame-paragraph .hero-body-bold {
          font-family: inherit !important;
          font-size: inherit !important;
          font-weight: 600 !important;
          font-style: normal !important;
          letter-spacing: inherit !important;
          line-height: inherit !important;
          color: inherit !important;
          -webkit-text-fill-color: currentColor !important;
        }
        @media (min-width: 1201px) {
          .v2-theme .hero-websites .hero-frame-paragraph .hero-body-desktop .hero-body-lead,
          .hero-websites .hero-frame-paragraph .hero-body-desktop .hero-body-lead {
            font-weight: 400 !important;
          }
          .v2-theme .hero-websites .hero-frame-paragraph .hero-body-desktop .hero-body-bold,
          .hero-websites .hero-frame-paragraph .hero-body-desktop .hero-body-bold {
            font-weight: 400 !important;
          }
        }
        @media (max-width: 900px) {
          .v2-theme .hero-websites .hero-frame-paragraph .hero-body-mobile .hero-body-lead,
          .v2-theme .hero-websites .hero-frame-paragraph .hero-body-mobile .hero-body-bold,
          .hero-websites .hero-frame-paragraph .hero-body-mobile .hero-body-lead,
          .hero-websites .hero-frame-paragraph .hero-body-mobile .hero-body-bold {
            font-weight: 400 !important;
            color: rgba(255, 255, 255, 0.72) !important;
            -webkit-text-fill-color: rgba(255, 255, 255, 0.72) !important;
          }
        }
        @media (min-width: 1201px) {
          .hero-websites .hero-frame-paragraph .hero-body-desktop .hero-body-lead,
          .hero-websites .hero-frame-paragraph .hero-body-desktop .hero-body-bold {
            color: rgba(255, 255, 255, 0.94) !important;
            -webkit-text-fill-color: rgba(255, 255, 255, 0.94) !important;
          }
          .hero-websites .headline-desktop .headline-desktop-serif-normal,
          .hero-websites .headline-desktop .headline-desktop-accent:not(.headline-websites-pink) {
            letter-spacing: -0.022em !important;
          }
          .hero-websites .headline-desktop .headline-websites-pink,
          .hero-websites .headline-desktop .headline-desktop-serif.headline-websites-yours {
            letter-spacing: -0.016em !important;
          }
          .hero-websites .hero-static-quote-card p {
            line-height: 1.45 !important;
            letter-spacing: 0.01em !important;
          }
          .hero-websites .hero-static-quote-card small {
            margin-top: 0.55rem !important;
            line-height: 1.4 !important;
            letter-spacing: 0.01em !important;
          }
        }
        @media (max-width: 900px) {
          .v2-theme .hero-websites .headline-mobile .headline-line:nth-child(2) > *,
          .hero-websites .headline-mobile .headline-line:nth-child(2) > * {
            color: var(--ds-peach) !important;
            -webkit-text-fill-color: var(--ds-peach) !important;
          }
        }
        @media (max-width: 600px) {
          .v2-theme .hero-websites .hero-frame-paragraph .hero-body-mobile .hero-body-bold,
          .hero-websites .hero-frame-paragraph .hero-body-mobile .hero-body-bold {
            margin-top: 0.5em !important;
          }
          .v2-theme .hero-websites .headline-mobile,
          .hero-websites .headline-mobile,
          .v2-theme .hero-websites .headline-mobile .headline-line,
          .hero-websites .headline-mobile .headline-line {
            line-height: 0.8712 !important;
          }
        }
        @media (min-width: 1201px) {
          .hero-websites .headline-desktop,
          .hero-websites .headline-desktop .headline-line {
            line-height: 1.0815 !important;
          }
          .hero-websites .hero-frame-paragraph {
            font-size: 1.1927rem !important;
            margin-top: 1.87rem !important;
          }
          .hero-websites .hero-static-quote-card {
            box-shadow: 0 16px 36px rgba(0, 0, 0, 0.2), 0 2px 9px rgba(255, 255, 255, 0.05) !important;
          }
        }
        .hero-websites .hero-image-container .hero-shape-bottom-left,
        .hero-websites .hero-image-container .hero-shape-top-right {
          filter: none !important;
        }
        .hero-websites .hero-image-container {
          box-shadow: none !important;
          -webkit-box-shadow: none !important;
        }
        .hero-websites .hero-image-container .hero-shape-bottom-left svg,
        .hero-websites .hero-image-container .hero-shape-top-right svg {
          filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.34)) drop-shadow(0 0 3px rgba(255, 255, 255, 0.12)) !important;
        }
        @media (max-width: 600px) {
          .v2-theme .hero-websites .hero-ctas,
          .hero-websites .hero-ctas,
          .v2-theme .hero-websites .hero-ctas-outside,
          .hero-websites .hero-ctas-outside {
            width: 90.75% !important;
            max-width: 90.75% !important;
            align-self: center !important;
            align-items: center !important;
            justify-content: center !important;
          }
          .v2-theme .hero-websites .hero-ctas > a,
          .hero-websites .hero-ctas > a,
          .v2-theme .hero-websites .hero-ctas-outside > a,
          .hero-websites .hero-ctas-outside > a {
            align-self: center !important;
            margin-left: 0 !important;
            margin-right: 0 !important;
          }
          .v2-theme .hero-websites .hero-ctas-outside .btn-secondary-stacked,
          .hero-websites .hero-ctas-outside .btn-secondary-stacked {
            display: inline-flex !important;
            align-self: center !important;
            justify-content: center !important;
            text-align: center !important;
            padding-inline: 0.5rem !important;
            margin-left: 0 !important;
            transform: none !important;
          }
          .v2-theme .hero-websites .hero-image-wrapper,
          .hero-websites .hero-image-wrapper {
            align-self: center !important;
            width: 100% !important;
            max-width: 100% !important;
            justify-content: center !important;
            padding-left: 0 !important;
            padding-right: 0 !important;
            margin-left: 0 !important;
            margin-right: 0 !important;
            box-sizing: border-box !important;
          }
          .v2-theme .hero-websites .hero-image-container,
          .hero-websites .hero-image-container {
            margin-left: 0 !important;
            margin-right: 0 !important;
            left: 0 !important;
            transform: translateY(-25px) scale(0.8) !important;
            transform-origin: center center !important;
          }
          .v2-theme .hero-websites .hero-image-container .hero-shape-bottom-left,
          .hero-websites .hero-image-container .hero-shape-bottom-left {
            left: -34px !important;
          }
          .v2-theme .hero-websites .hero-image-container .hero-shape-top-right,
          .hero-websites .hero-image-container .hero-shape-top-right {
            right: -34px !important;
          }
        }
        @media (max-width: 900px) {
          /* Mobile body text centered (25.11.2026) — final override, beats the earlier left rules */
          .v2-theme .hero-websites .hero-frame-paragraph,
          .hero-websites .hero-frame-paragraph,
          .v2-theme .hero-websites .hero-body-mobile,
          .hero-websites .hero-body-mobile,
          .v2-theme .hero-websites .hero-body-mobile-text,
          .hero-websites .hero-body-mobile-text,
          .v2-theme .hero-websites .hero-frame-paragraph .hero-body-mobile,
          .hero-websites .hero-frame-paragraph .hero-body-mobile,
          .v2-theme .hero-websites .hero-frame-paragraph .hero-body-mobile-text,
          .hero-websites .hero-frame-paragraph .hero-body-mobile-text,
          .v2-theme .hero-websites .hero-frame-paragraph .hero-body-mobile .hero-body-mobile-row,
          .hero-websites .hero-frame-paragraph .hero-body-mobile .hero-body-mobile-row,
          .v2-theme .hero-websites .hero-body-mobile .hero-body-mobile-row,
          .hero-websites .hero-body-mobile .hero-body-mobile-row {
            text-align: center !important;
            align-self: center !important;
          }
        }
        @media (max-width: 900px) {
          /* Mobile headline centered (25.11.2026) — variant B: current breaks, centered. Flex container needs align-items; lines need width 100% + text-align. 6-class selectors + last in file beat the later left rules. */
          .v2-theme .hero-websites .hero-name-group .hero-text .headline-mobile,
          .hero-websites .hero-name-group .hero-text .headline-mobile {
            align-items: center !important;
            justify-content: center !important;
            text-align: center !important;
          }
          .v2-theme .hero-websites .hero-name-group .hero-text .hero-statement .headline-mobile .headline-line,
          .hero-websites .hero-name-group .hero-text .hero-statement .headline-mobile .headline-line {
            width: 100% !important;
            text-align: center !important;
            align-self: center !important;
          }
        }
        @media (max-width: 600px) {
          .v2-theme .hero-websites .hero-text .hero-statement .headline-mobile .headline-line,
          .v2-theme .hero-websites .hero-text .hero-statement .headline-mobile .headline-line *,
          .hero-websites .hero-text .hero-statement .headline-mobile .headline-line,
          .hero-websites .hero-text .hero-statement .headline-mobile .headline-line * {
            font-weight: 400 !important;
          }
        }
        @media (min-width: 901px) {
          .v2-theme .hero-websites .hero-text .hero-statement .headline-desktop .headline-line,
          .v2-theme .hero-websites .hero-text .hero-statement .headline-desktop .headline-line *,
          .hero-websites .hero-text .hero-statement .headline-desktop .headline-line,
          .hero-websites .hero-text .hero-statement .headline-desktop .headline-line * {
            font-weight: 500 !important;
          }
        }
        .v2-theme .hero-websites .headline-dash,
        .hero-websites .headline-dash {
          display: inline-block !important;
          transform: scaleX(0.88) !important;
          transform-origin: center center !important;
          margin-inline: -0.018em !important;
        }
        @media (max-width: 900px) {
          .v2-theme .hero-section.hero-websites .hero-ctas-outside {
            align-self: center !important;
            align-items: center !important;
            justify-content: center !important;
          }
          .v2-theme .hero-section.hero-websites .hero-ctas-outside > .btn {
            display: inline-grid !important;
            grid-template-columns: 1fr auto 1fr;
            align-items: center;
            align-self: center !important;
            text-align: center !important;
          }
          .v2-theme .hero-section.hero-websites .hero-ctas-outside > .btn-secondary-stacked {
            padding-inline: 0.5rem !important;
          }
          .hero-websites .hero-ctas-outside > .btn > .hero-cta-label {
            grid-column: 2;
          }
          .hero-websites .hero-ctas-outside > .btn > .hero-cta-arrow {
            grid-column: 3;
            justify-self: start;
          }
        }
        @media (max-width: 375px) {
          .v2-theme .hero-websites .hero-text .hero-statement .headline-mobile,
          .hero-websites .hero-text .hero-statement .headline-mobile {
            font-size: min(93.55%, 10.6vw) !important;
          }
          .v2-theme .hero-section.hero-websites .hero-ctas-outside > .face-cta {
            padding-inline: 0.5rem !important;
          }
          .v2-theme .hero-section.hero-websites .hero-ctas-outside > .face-cta > span {
            font-size: 0.72rem !important;
          }
        }
        /* Wide screens: keep the hero-to-header rhythm independent of viewport height. */
        @media (min-width: 1600px) {
          html body #home.hero-section.hero-websites {
            height: 792px !important;
            min-height: 792px !important;
            max-height: 792px !important;
            align-items: center !important;
          }
          html body #home.hero-section.hero-websites > .hero-container {
            padding-top: 1.5rem !important;
          }
          html body #home.hero-section.hero-websites .hero-content {
            margin-left: 0 !important;
          }
        }
        @media (max-width: 900px) {
          /* Keep the mobile hero body centered consistently across every variant. */
          html body #home.hero-section .hero-frame-paragraph,
          html body #home.hero-section .hero-body-mobile,
          html body #home.hero-section .hero-body-mobile-text,
          html body #home.hero-section .hero-body-mobile-row,
          html body #home.hero-section .hero-body-mobile .hero-body-bold {
            text-align: center !important;
            align-self: center !important;
          }
        }
        @media (min-width: 601px) and (max-width: 900px) {
          /* Tablet portrait hero image: center the portrait and its decor as one unit. */
          html body #home.hero-section .hero-image-wrapper {
            align-self: center !important;
            justify-content: center !important;
            padding-left: 0 !important;
            padding-right: 0 !important;
            margin-left: auto !important;
            margin-right: auto !important;
            transform: none !important;
          }
          html body #home.hero-section .hero-image-container {
            margin-left: auto !important;
            margin-right: auto !important;
          }
        }
        @media (min-width: 901px) {
          /* Desktop hero headline: increase the existing line spacing by 10%. */
          html body #home.hero-section .headline-desktop,
          html body #home.hero-section .headline-desktop .headline-line {
            line-height: 0.85 !important;
          }
          html body #home.hero-section .headline-desktop {
            font-size: 95% !important;
          }
          html body #home.hero-section .headline-desktop .headline-dash {
            transform: scaleX(0.82) !important;
          }
          html body #home.hero-section .hero-static-quote-card {
            padding-left: 16.72px !important;
            padding-right: 16.72px !important;
            border-width: 1.25px !important;
            bottom: -8rem !important;
            background: rgba(255, 255, 255, 0.10) !important;
            width: min(273px, 18.9vw) !important;
          }
          html body #home.hero-section .hero-static-quote-card::after {
            border-right-width: 1.25px !important;
            border-bottom-width: 1.25px !important;
            background: rgba(255, 255, 255, 0.10) !important;
          }
        }
        @media (max-width: 900px) {
          /* Normalize every mobile headline row so Custom/websites matches the rest. */
          html body #home.hero-section .headline-mobile .headline-line,
          html body #home.hero-section .headline-mobile .headline-line * {
            font-size: 100% !important;
          }
        }
        @media (max-width: 1200px) {
          /* Match the desktop white treatment on mobile and tablet. */
          html body #home.hero-section.hero-websites .headline-websites-yours {
            color: var(--ds-surface) !important;
            -webkit-text-fill-color: var(--ds-surface) !important;
          }
        }
        @media (max-width: 900px) {
          /* One shared mobile headline size: remove all row-specific scaling. */
          html body #home.hero-section.hero-websites .headline-mobile .headline-line,
          html body #home.hero-section.hero-websites .headline-mobile .headline-line * {
            font-size: inherit !important;
          }
          html body #home.hero-section.hero-websites .headline-mobile .headline-websites-pink,
          html body #home.hero-section.hero-websites .headline-mobile .headline-websites-yours {
            /* Cormorant italic has a smaller visible body than the normal face. */
            font-size: 108% !important;
          }
        }
        .v2-theme .hero-websites .headline-websites-yours,
        .hero-websites .headline-websites-yours {
          position: relative !important;
          display: inline-block !important;
        }
        .v2-theme .hero-websites .headline-websites-yours::after,
        .hero-websites .headline-websites-yours::after {
          content: '';
          position: absolute;
          left: 7%;
          right: 1%;
          bottom: -0.12em;
          height: 0.08em;
          border-top: 2px solid var(--ds-peach);
          border-radius: 50%;
          opacity: 0.9;
          transform: rotate(-3deg);
          transform-origin: left center;
          pointer-events: none;
        }
        @media (max-width: 900px) {
          .v2-theme .hero-websites .headline-websites-yours::after,
          .hero-websites .headline-websites-yours::after {
            bottom: -0.14em;
            border-top-width: 1.5px;
          }
        }

        /* Freelance hero refinements: keep the supporting line matched to its lead,
           stack the microcopy under CTA 1, and give tablets a narrower editorial column. */
        .hero-freelance .hero-frame-paragraph .hero-body-lead,
        .hero-freelance .hero-frame-paragraph .hero-freelance-subline {
          color: rgba(255, 255, 255, 0.72) !important;
          -webkit-text-fill-color: rgba(255, 255, 255, 0.72) !important;
        }
        .hero-freelance .hero-frame-paragraph .hero-freelance-subline {
          font-family: inherit !important;
          font-size: inherit !important;
          font-style: normal !important;
          font-weight: 600 !important;
          letter-spacing: inherit !important;
          line-height: inherit !important;
          display: inline-block !important;
          margin-top: 0.24em !important;
        }
        .hero-freelance .headline-freelance-italic {
          font-style: italic !important;
        }
        .hero-freelance .headline-freelance-punctuation,
        .hero-freelance .headline-freelance-dash {
          color: rgba(255, 255, 255, 0.94) !important;
          -webkit-text-fill-color: rgba(255, 255, 255, 0.94) !important;
          font-style: normal !important;
        }
        .hero-freelance .headline-freelance-dash {
          display: inline-block !important;
          transform: none !important;
          margin-inline: 0.02em !important;
        }
        html body #home.hero-section.hero-websites.hero-freelance .headline-websites-yours {
          color: var(--ds-peach) !important;
          -webkit-text-fill-color: var(--ds-peach) !important;
          font-style: italic !important;
        }
        .hero-freelance .hero-primary-cta-stack {
          display: flex !important;
          flex: 0 0 auto !important;
          flex-direction: column !important;
          align-items: center !important;
          justify-content: flex-start !important;
        }
        .hero-freelance .hero-primary-cta-stack .hero-freelance-microcopy {
          width: 100% !important;
          margin: 0.75rem 0 0 !important;
          text-align: left !important;
          align-self: center !important;
        }
        .hero-freelance .hero-ctas-outside {
          align-items: flex-start !important;
        }
        .hero-freelance .hero-ctas-outside > .btn-secondary-stacked {
          align-self: flex-start !important;
          margin-top: 0.25rem !important;
        }
        @media (min-width: 1201px) {
          .hero-freelance .hero-frame-paragraph .hero-body-lead,
          .hero-freelance .hero-frame-paragraph .hero-freelance-subline {
            color: rgba(255, 255, 255, 0.94) !important;
            -webkit-text-fill-color: rgba(255, 255, 255, 0.94) !important;
          }
          .hero-freelance .hero-frame-paragraph .hero-freelance-subline {
            font-weight: 400 !important;
          }
          /* The freelance headline is intentionally one touch quieter than the main hero. */
          html body #home.hero-section.hero-websites.hero-freelance .hero-statement,
          html body #home.hero-section.hero-websites.hero-freelance .hero-name-group .hero-text h1.hero-statement {
            font-size: clamp(64.553px, 5.80977vw, 82.633px) !important;
          }
        }
        @media (max-width: 900px) {
          .hero-freelance .hero-frame-paragraph .hero-freelance-subline {
            font-weight: 400 !important;
          }
          .hero-freelance .hero-ctas-outside {
            align-items: center !important;
          }
          .hero-freelance .hero-ctas-outside > .btn-secondary-stacked {
            align-self: center !important;
            margin-top: 0 !important;
          }
        }
        @media (min-width: 601px) and (max-width: 1200px) {
          /* Tablet freelance hero: use the desktop relationship at a tablet scale. */
          html body #home.hero-section.hero-websites.hero-freelance .hero-container {
            display: grid !important;
            grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) !important;
            align-items: center !important;
            justify-content: normal !important;
            gap: clamp(1rem, 3vw, 2.5rem) !important;
            width: 100% !important;
            max-width: 100% !important;
            margin: 0 !important;
            transform: none !important;
          }
          html body #home.hero-section.hero-websites.hero-freelance .hero-content {
            grid-column: 1 !important;
            grid-row: 1 !important;
            order: initial !important;
            width: 100% !important;
            max-width: 100% !important;
            margin: 0 !important;
            align-self: center !important;
            align-items: flex-start !important;
          }
          html body #home.hero-section.hero-websites.hero-freelance .hero-copy-motion,
          html body #home.hero-section.hero-websites.hero-freelance .hero-name-group,
          html body #home.hero-section.hero-websites.hero-freelance .hero-text {
            width: 100% !important;
            max-width: 100% !important;
            align-items: flex-start !important;
            text-align: left !important;
          }
          html body #home.hero-section.hero-websites.hero-freelance .hero-statement,
          html body #home.hero-section.hero-websites.hero-freelance .hero-frame-paragraph {
            width: 100% !important;
            max-width: 100% !important;
            margin-left: 0 !important;
            margin-right: 0 !important;
            align-self: flex-start !important;
          }
          html body #home.hero-section.hero-websites.hero-freelance .hero-statement .headline-desktop,
          html body #home.hero-section.hero-websites.hero-freelance .hero-statement .headline-mobile,
          html body #home.hero-section.hero-websites.hero-freelance .hero-statement .headline-line {
            width: 100% !important;
            max-width: 100% !important;
          }
          html body #home.hero-section.hero-websites.hero-freelance .hero-frame-paragraph {
            text-align: left !important;
          }
          html body #home.hero-section.hero-websites.hero-freelance .hero-ctas-outside {
            width: 100% !important;
            max-width: 100% !important;
            justify-content: flex-start !important;
          }
          html body #home.hero-section.hero-websites.hero-freelance .hero-image-wrapper {
            grid-column: 2 !important;
            grid-row: 1 !important;
            order: initial !important;
            width: 100% !important;
            max-width: 100% !important;
            height: auto !important;
            flex: none !important;
            align-self: center !important;
            justify-content: center !important;
            padding-left: 0 !important;
            padding-right: 0 !important;
            margin-left: auto !important;
            margin-right: auto !important;
            padding-top: 0 !important;
            padding-bottom: 0 !important;
            align-items: center !important;
          }
          html body #home.hero-section.hero-websites.hero-freelance .hero-frame-paragraph {
            font-size: 1.07343rem !important;
          }
          html body #home.hero-section.hero-websites.hero-freelance .hero-frame-paragraph .hero-body-lead,
          html body #home.hero-section.hero-websites.hero-freelance .hero-frame-paragraph .hero-freelance-subline {
            color: rgba(255, 255, 255, 0.94) !important;
            -webkit-text-fill-color: rgba(255, 255, 255, 0.94) !important;
            font-weight: 400 !important;
          }
        }
        @media (min-width: 601px) and (max-width: 900px) {
          /* Portrait tablets: anchor both columns to the headline frame. */
          html body #home.hero-section.hero-websites.hero-freelance .hero-content {
            align-self: flex-start !important;
          }
          html body #home.hero-section.hero-websites.hero-freelance .hero-image-wrapper {
            align-self: flex-start !important;
            margin-top: clamp(3rem, calc(543px - 55vw), 8rem) !important;
          }
        }
        @media (min-width: 901px) and (max-width: 1200px) {
          /* Landscape tablets: lift the image so its frame centers on the headline, not the body copy. */
          html body #home.hero-section.hero-websites.hero-freelance .hero-image-wrapper {
            align-self: flex-start !important;
            margin-top: -3rem !important;
          }
        }
        @media (min-width: 1201px) {
          html body #home.hero-section.hero-websites.hero-freelance .hero-freelance-microcopy {
            font-size: 0.902rem !important;
          }
        }
        html body #home.hero-section.hero-websites.hero-freelance .headline-desktop .headline-desktop-serif,
        html body #home.hero-section.hero-websites.hero-freelance .headline-desktop .headline-desktop-serif-normal,
        html body #home.hero-section.hero-websites.hero-freelance .headline-mobile .headline-mobile-serif,
        html body #home.hero-section.hero-websites.hero-freelance .headline-mobile .headline-mobile-serif-normal {
          font-family: 'Source Serif 4', Georgia, serif !important;
        }
        @media (min-width: 601px) and (max-width: 900px) {
          /* Keep the portrait tablet image centered against the copy frame. */
          html body #home.hero-section.hero-websites.hero-freelance .hero-image-container {
            transform: scale(0.56) !important;
            transform-origin: center center !important;
          }
        }
        @media (min-width: 901px) and (max-width: 1200px) {
          /* The wider tablet image has no mobile scale to compound, so use a direct 70% scale. */
          html body #home.hero-section.hero-websites.hero-freelance .hero-image-container {
            width: min(100%, 300px) !important;
            height: 300px !important;
            margin: 0 auto !important;
          }
        }
        @media (min-width: 601px) and (max-width: 900px) {
          html body #home.hero-section.hero-websites.hero-freelance .hero-image-container {
            margin-left: auto !important;
            margin-right: auto !important;
          }
        }
        @media (min-width: 901px) and (max-width: 1200px) {
          /* The wider tablet image has no mobile scale to compound, so use a direct 70% scale. */
          html body #home.hero-section.hero-websites.hero-freelance .hero-image-container {
            transform: scale(0.7) !important;
            transform-origin: center center !important;
          }
        }
        html body #home.hero-section.hero-websites.hero-freelance .headline-freelance-italic {
          font-style: italic !important;
        }
        html body #home.hero-section.hero-websites.hero-freelance .headline-freelance-dash {
          color: rgba(255, 255, 255, 0.94) !important;
          -webkit-text-fill-color: rgba(255, 255, 255, 0.94) !important;
          font-style: normal !important;
          transform: none !important;
          margin-inline: 0.02em !important;
        }
        @media (min-width: 901px) {
          /* Freelance-only final spacing: 10% more headline leading and support-line separation. */
          html body #home.hero-section.hero-websites.hero-freelance .headline-desktop,
          html body #home.hero-section.hero-websites.hero-freelance .headline-desktop .headline-line {
            line-height: 0.935 !important;
          }
          html body #home.hero-section.hero-websites.hero-freelance .hero-frame-paragraph .hero-freelance-subline {
            margin-top: 0.264em !important;
          }
        }
        @media (min-width: 601px) and (max-width: 1200px) {
          /* Tablet freelance hero: 10% smaller body copy and CTA 2 label matched to CTA 1. */
          html body #home.hero-section.hero-websites.hero-freelance .hero-frame-paragraph {
            font-size: 0.966087rem !important;
          }
          html body #home.hero-section.hero-websites.hero-freelance .hero-ctas-outside > .btn-secondary-stacked,
          html body #home.hero-section.hero-websites.hero-freelance .hero-ctas-outside > .btn-secondary-stacked .hero-cta-label {
            font-size: 0.72rem !important;
          }
        }
        @media (min-width: 601px) and (max-width: 900px) {
          html body #home.hero-section.hero-websites.hero-freelance .hero-body-mobile,
          html body #home.hero-section.hero-websites.hero-freelance .hero-body-mobile-text,
          html body #home.hero-section.hero-websites.hero-freelance .hero-body-mobile-row,
          html body #home.hero-section.hero-websites.hero-freelance .hero-body-mobile-row .hero-body-lead {
            font-size: 14.04px !important;
          }
          html body #home.hero-section.hero-websites.hero-freelance .hero-ctas-outside > .btn-secondary-stacked,
          html body #home.hero-section.hero-websites.hero-freelance .hero-ctas-outside > .btn-secondary-stacked .hero-cta-label {
            font-size: 0.78rem !important;
          }
        }
        html body #home.hero-section.hero-websites.hero-freelance .headline-desktop .headline-websites-yours,
        html body #home.hero-section.hero-websites.hero-freelance .headline-mobile .headline-websites-yours {
          color: var(--ds-surface) !important;
          -webkit-text-fill-color: var(--ds-surface) !important;
          font-style: italic !important;
        }
        html body #home.hero-section.hero-websites.hero-freelance .headline-websites-yours::after {
          content: '' !important;
          position: absolute !important;
          left: 7% !important;
          right: 1% !important;
          bottom: -0.12em !important;
          height: 0.08em !important;
          border-top: 2px solid var(--ds-peach) !important;
          border-radius: 50% !important;
          opacity: 0.9 !important;
          transform: rotate(-3deg) !important;
          transform-origin: left center !important;
          pointer-events: none !important;
        }
        @media (max-width: 900px) {
          html body #home.hero-section.hero-websites.hero-freelance .headline-websites-yours::after {
            bottom: -0.14em !important;
            border-top-width: 1.5px !important;
          }
        }

        /* Final freelance hero contract: three intentional layout bands only.
           Desktop keeps the two-column composition, tablets use the same composition
           inside one centered frame, and mobile gets a bounded wrapping headline. */
        html body #home.hero-section.hero-websites.hero-freelance .hero-frame-paragraph .hero-freelance-subline {
          font-weight: 450 !important;
        }
        @media (min-width: 1201px) {
          /* Desktop-only request: reduce the freelance headline by 10%. */
          html body #home.hero-section.hero-websites.hero-freelance .hero-statement,
          html body #home.hero-section.hero-websites.hero-freelance .hero-name-group .hero-text h1.hero-statement {
            font-size: clamp(58.098px, 5.228793vw, 74.37px) !important;
          }
        }
        @media (min-width: 601px) and (max-width: 1200px) {
          /* Tablets: copy and portrait are one centered, balanced frame. */
          html body #home.hero-section.hero-websites.hero-freelance > .hero-container {
            display: grid !important;
            grid-template-columns: minmax(0, 1.25fr) minmax(220px, 0.75fr) !important;
            align-items: center !important;
            justify-content: center !important;
            column-gap: clamp(1.25rem, 4vw, 3rem) !important;
            width: min(1120px, calc(100% - clamp(2rem, 8vw, 5rem))) !important;
            max-width: 1120px !important;
            margin-inline: auto !important;
            padding: 0 !important;
            transform: none !important;
            box-sizing: border-box !important;
          }
          html body #home.hero-section.hero-websites.hero-freelance > .hero-container > .hero-content {
            grid-column: 1 !important;
            grid-row: 1 !important;
            width: auto !important;
            max-width: 100% !important;
            min-width: 0 !important;
            margin: 0 !important;
            align-self: center !important;
          }
          html body #home.hero-section.hero-websites.hero-freelance .hero-copy-motion,
          html body #home.hero-section.hero-websites.hero-freelance .hero-name-group,
          html body #home.hero-section.hero-websites.hero-freelance .hero-text {
            width: auto !important;
            max-width: 100% !important;
            min-width: 0 !important;
            box-sizing: border-box !important;
          }
          html body #home.hero-section.hero-websites.hero-freelance .hero-statement,
          html body #home.hero-section.hero-websites.hero-freelance .hero-frame-paragraph,
          html body #home.hero-section.hero-websites.hero-freelance .hero-ctas-outside {
            width: auto !important;
            max-width: 100% !important;
            min-width: 0 !important;
            align-self: stretch !important;
          }
          html body #home.hero-section.hero-websites.hero-freelance .headline-desktop {
            display: flex !important;
            flex-direction: column !important;
            width: auto !important;
            max-width: 100% !important;
            min-width: 0 !important;
            font-size: clamp(2.5rem, 6.25vw, 4.2rem) !important;
            line-height: 0.95 !important;
          }
          html body #home.hero-section.hero-websites.hero-freelance .headline-mobile {
            display: none !important;
          }
          html body #home.hero-section.hero-websites.hero-freelance .headline-desktop .headline-line {
            display: block !important;
            width: auto !important;
            max-width: 100% !important;
            min-width: 0 !important;
            white-space: normal !important;
            overflow-wrap: break-word !important;
            line-height: 0.95 !important;
          }
          html body #home.hero-section.hero-websites.hero-freelance .hero-frame-paragraph {
            font-size: clamp(0.95rem, 1.5vw, 1.08rem) !important;
            text-align: left !important;
          }
          html body #home.hero-section.hero-websites.hero-freelance > .hero-container > .hero-image-wrapper {
            grid-column: 2 !important;
            grid-row: 1 !important;
            width: 100% !important;
            max-width: 100% !important;
            min-width: 0 !important;
            height: auto !important;
            min-height: clamp(240px, 34vw, 360px) !important;
            margin: 0 !important;
            padding: 0 !important;
            align-self: center !important;
            justify-self: stretch !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            transform: none !important;
            box-sizing: border-box !important;
          }
          html body #home.hero-section.hero-websites.hero-freelance .hero-image-container {
            width: min(100%, 300px) !important;
            height: auto !important;
            aspect-ratio: 1 / 1 !important;
            max-width: 300px !important;
            max-height: 300px !important;
            margin: 0 auto !important;
            transform: none !important;
            transform-origin: center center !important;
          }
        }
        @media (max-width: 600px) {
          /* Mobile: stop the freelance headline from sizing itself to its long text. */
          html body #home.hero-section.hero-websites.hero-freelance .hero-content,
          html body #home.hero-section.hero-websites.hero-freelance .hero-copy-motion,
          html body #home.hero-section.hero-websites.hero-freelance .hero-name-group,
          html body #home.hero-section.hero-websites.hero-freelance .hero-text,
          html body #home.hero-section.hero-websites.hero-freelance .hero-statement,
          html body #home.hero-section.hero-websites.hero-freelance .headline-mobile,
          html body #home.hero-section.hero-websites.hero-freelance .headline-mobile .headline-line {
            min-width: 0 !important;
            box-sizing: border-box !important;
          }
          html body #home.hero-section.hero-websites.hero-freelance .headline-mobile {
            width: 100% !important;
            max-width: 100% !important;
            align-self: stretch !important;
            /* Preserve italic descenders; width and wrapping constrain the text. */
            overflow: visible !important;
            white-space: normal !important;
          }
          html body #home.hero-section.hero-websites.hero-freelance .headline-mobile .headline-line {
            display: block !important;
            width: 100% !important;
            max-width: 100% !important;
            align-self: stretch !important;
            white-space: normal !important;
            overflow-wrap: break-word !important;
            word-break: normal !important;
          }
          html body #home.hero-section.hero-websites.hero-freelance .headline-mobile .headline-mobile-serif-normal {
            display: block !important;
            width: 100% !important;
            max-width: 100% !important;
            min-width: 0 !important;
            white-space: normal !important;
            overflow-wrap: break-word !important;
          }
          html body #home.hero-section.hero-websites.hero-freelance .hero-frame-paragraph .hero-freelance-subline {
            margin-top: 0.288em !important;
            font-weight: 450 !important;
          }
        }
        /* Freelance headline: "websites & AI solutions" in brand peach
           (Iryna, 2026-12-01). ID-scoped to outrank the white-forcing
           headline rules on desktop and mobile. */
        html body #home#home.hero-freelance .headline-websites-pink {
          color: var(--ds-peach) !important;
          -webkit-text-fill-color: var(--ds-peach) !important;
        }
        /* Freelance headline: ONE font for every word (Iryna, 2026-12-01).
           The headline mixed Source Serif 4 and Cormorant Garamond spans;
           at the same point size Cormorant reads smaller, so words looked
           different heights. She loves the "websites &" look — that is
           Cormorant — so every headline span now renders in Cormorant at
           the shared size: uniform height, the smaller read. */
        /* Signature under the portrait (Iryna, 2026-12-01 mockup): the
           "One person directing AI…" line moves from the subline to under
           her photo, set like a signature — serif italic, centred. */
        html body #home#home.hero-freelance .hero-signature {
          position: absolute;
          top: calc(100% + 56px);
          left: 50%;
          transform: translateX(-50%);
          width: 350px;
          /* Both lines right-aligned under the portrait (Iryna, 2026-12-02).
             She also tried anchoring the block to the circle's right edge
             and rejected it the same day — the line breaks read weird;
             the centred block is the version she kept. */
          text-align: right;
          font-family: 'Newsreader', 'Source Serif 4', Georgia, serif;
          font-style: italic;
          font-weight: 400;
          font-size: 20.5px;
          line-height: 1.5;
          color: rgba(244, 241, 236, 0.85);
          z-index: 3;
        }
        html body #home#home.hero-freelance .hero-signature-line { display: block; }
        html body #home#home.hero-freelance .hero-signature-end {
          display: block;
          text-align: right;
        }
        /* Large screens (Iryna, 2026-12-02): the hero content sits too low
           under the header at 1700px+. The container keeps its 0.88 scale
           and shifts up — visually about 56px — so the headline and the
           portrait start higher; smaller screens are untouched. */
        @media (min-width: 1700px) {
          html body #home#home.hero-freelance > .hero-container {
            transform: scale(0.88) translateY(-64px) !important;
            /* Wider content on large screens (Iryna, 2026-12-02, mockup):
               +15% over the 1584px step the base stylesheet applies here. */
            max-width: 1822px !important;
          }
          /* A 10%-smaller headline was tried here (Iryna, 2026-12-02) and
             not kept — she approved the widened layout with the original
             headline size ("this version, go change live"). */
        }
        /* Both hero body sentences share one weight (Iryna, 2026-12-02):
           "Strategy, design and build." was 450 while the sentence above
           it is 350 on desktop — same family and size, now same weight. */
        html body #home#home.hero-freelance .hero-frame-paragraph .hero-freelance-subline {
          font-weight: 400 !important;
        }
        /* On mobile the stacked hero has no free band under the portrait,
           so the image wrapper reserves the room the floating signature
           needs and the text column starts below it. */
        @media (max-width: 820px) {
          /* Mobile lead sentence is 400 — the subline matches it. */
          html body #home#home.hero-freelance .hero-frame-paragraph .hero-freelance-subline {
            font-weight: 400 !important;
          }
          html body #home#home.hero-freelance .hero-image-wrapper { margin-bottom: 72px !important; }
          /* Mobile hero mockup (Iryna, 2026-12-02): portrait + signature to
             the RIGHT side, headline / body to the LEFT, buttons stay
             centred. Mobile only; desktop untouched. */
          html body #home#home.hero-freelance .hero-image-wrapper {
            display: flex !important;
            justify-content: flex-end !important;
            align-self: flex-end !important;
            width: 100% !important;
            /* The top-right decor frame stuck out 27px past the content's
               right line (measured 433 vs 406 at 430px wide) — pull the
               whole composition left so the frames end exactly on the
               right line, same as the header. */
            padding-right: 27px !important;
            box-sizing: border-box !important;
            /* Half the empty band above the portrait (Iryna, 2026-12-02):
               the base mobile padding-top is 89.6px, which left ~98px of
               empty dark between the fixed header and the portrait.
               Halved again (Iryna, 2026-12-08): the visible band between
               the fixed header and the portrait measured 86.6px at 390px
               wide; this padding and the wrapper margin below were scaled
               by the same factor (x0.445) so the band is now 43.3px.
               Halved a third time (Iryna, 2026-12-09): the pair scaled
               by x0.376 (17.8 -> 6.7 here, margin 16.9 -> 6.36 below)
               so the band lands at ~21.6px; the ~8.6px constant under
               the pair is untouched, as are all distances below the
               portrait.
               Raised 10% (Iryna, 2026-12-09): the pair scaled by
               x1.165 (17.8 -> 6.7 -> 7.81 here, margin 6.36 -> 7.41
               below) so the band lands at ~23.8px at 390px.
               Raised 5% more (Iryna, 2026-12-09 17:14): the pair
               scaled by x1.0782 (7.81 -> 8.42 here, margin
               7.41 -> 7.99 below) so the band lands at ~25.0px
               at 390px; the constant under the pair is untouched,
               as is everything below the portrait.
               Raised 10% more (Iryna, 2026-12-09 19:12): the +5%
               was not enough - the pair scaled by x1.1524
               (8.42 -> 9.70 here, margin 7.99 -> 9.21 below)
               so the band lands at ~27.5px at 390px.
               Doubled (Iryna, 2026-12-09 19:57): the merged
               one-paragraph hero body frees the room - the pair
               scaled by x2.4527 (9.70 -> 23.79 here, margin
               9.21 -> 22.59 below) so the band doubles from
               ~27.5px to ~55px at 390px; the ~8.6px constant
               under the pair is untouched. */
            padding-top: 23.79px !important;
          }
          html body #home#home.hero-freelance .hero-image-container {
            transform-origin: right center !important;
            margin-left: auto !important;
            margin-right: 0 !important;
          }
          html body #home#home.hero-freelance .hero-text {
            align-items: flex-start !important;
            text-align: left !important;
          }
          html body #home#home.hero-freelance .hero-statement,
          html body #home#home.hero-freelance .headline-mobile {
            text-align: left !important;
            align-self: flex-start !important;
          }
          html body #home#home.hero-freelance .hero-frame-paragraph {
            text-align: left !important;
            align-self: flex-start !important;
            /* Wider body lines (Iryna, 2026-12-02): the base rule caps the
               paragraph at 90.75% of the column (width AND max-width); full
               width lets about one more word fit on each line, matching
               the headline's width. */
            width: 100% !important;
            max-width: 100% !important;
          }
          html body #home#home.hero-freelance .hero-body-mobile { text-align: left !important; }
          html body #home#home.hero-freelance .hero-body-mobile-row,
          html body #home#home.hero-freelance .hero-freelance-subline { text-align: left !important; }
          /* The headline is one wrapping block whose lines kept
             text-align: center from the websites rules — set the lines
             themselves to the left. */
          html body #home#home.hero-freelance .headline-mobile .headline-line,
          html body #home#home.hero-freelance .headline-mobile .headline-line * { text-align: left !important; }
          /* With the portrait on the right, the centred signature block
             would spill past the right edge — anchor it to the portrait's
             right edge instead (mobile only). */
          html body #home#home.hero-freelance .hero-signature {
            left: auto;
            /* Ends at the decor frame's right edge, not the circle's
               (Iryna, 2026-12-02): the top-right frame overhangs the
               portrait container by 27px rendered; the container is
               scaled 0.8, so the offset is -27 / 0.8 = -34 in CSS px. */
            right: 0;
            transform: none;
          }
        }
        /* Hero body in the case-caption style (Iryna, 2026-12-02): same
           typography as the ArcCarousel outcome line — 15px / 400 / 1.45 /
           -0.011em — while the hero's own colours stay untouched. */
        html body #home#home.hero-freelance .hero-frame-paragraph,
        html body #home#home.hero-freelance .hero-frame-paragraph * {
          font-size: 15px !important;
          font-weight: 400 !important;
          line-height: 1.45 !important;
          letter-spacing: -0.136px !important;
        }
        html body #home#home.hero-freelance .hero-frame-paragraph .hero-freelance-subline {
          margin-top: 0 !important;
        }
        /* Desktop counter-scale (Iryna, 2026-12-02): at >=1200px the hero
           container renders at scale(0.88), so the caption-matching size
           must be pre-divided by 0.88 to LAND at a true 15px on screen;
           at >=1700px the extra 1.1 lift changes the factor to 0.88*1.1. */
        @media (min-width: 1200px) {
          html body #home#home.hero-freelance .hero-frame-paragraph,
          html body #home#home.hero-freelance .hero-frame-paragraph * {
            font-size: calc(15px / 0.88) !important;
            letter-spacing: -0.2px !important;
          }
        }
        @media (min-width: 1700px) {
          html body #home#home.hero-freelance .hero-frame-paragraph,
          html body #home#home.hero-freelance .hero-frame-paragraph * {
            font-size: calc(15px / (0.88 * 1.1)) !important;
            letter-spacing: -0.182px !important;
          }
        }
        /* Desktop freelance body: 10% larger with slightly more open
           tracking. Mobile and tablet body rules remain unchanged. */
        @media (min-width: 1200px) {
          html body #home#home.hero-freelance .hero-frame-paragraph,
          html body #home#home.hero-freelance .hero-frame-paragraph * {
            font-size: calc(15px / 0.88 * 1.1) !important;
            letter-spacing: 0.014em !important;
          }
        }
        /* Desktop: portrait block lifted toward the header, signature
           20% closer to the portrait (Iryna, 2026-12-02). */
        @media (min-width: 1200px) and (max-width: 1440px) {
          html body #home#home.hero-freelance .hero-text {
            transform: translateX(calc((100vw - 1440px) * 0.494));
          }
        }
        @media (min-width: 1700px) and (max-width: 1999px) {
          html body #home#home.hero-freelance .hero-text {
            transform: translateX(calc((100vw - 1920px) * 0.408));
          }
        }
        @media (min-width: 2000px) {
          html body #home#home.hero-freelance .hero-text {
            transform: translateX(34px);
          }
        }
        @media (min-width: 821px) {
          html body #home#home.hero-freelance .hero-image-wrapper {
            margin-top: -76px !important;
          }
          html body #home#home.hero-freelance .hero-signature {
            top: calc(100% + 45px);
          }
        }
                /* Mobile headline: every word one size - the smallest value the
           headline already uses (Iryna, 2026-12-03). The pink spans carried
           a 1.08em bump on mobile only; desktop is uniform already. */
        @media (max-width: 820px) {
          html body #home#home.hero-freelance .headline-mobile .headline-line * {
            font-size: 1em !important;
          }
        }
        /* Hero CTA on the headline line + portrait column closer on wide screens
           (Iryna, 2026-12-03). Hero only - the header and every other section
           keep the shared frame. The CTA is counter-scaled from its right edge,
           which pushed it off the headline line; translate puts it back. */
        @media (min-width: 1200px) and (max-width: 1440px) {
          html body #home#home.hero-freelance .hero-primary-cta-stack .face-cta {
            translate: calc((100vw - 1440px) * 0.494) 0 !important;
          }
        }
        @media (min-width: 1200px) and (max-width: 1699px) {
          html body #home#home.hero-freelance .hero-text,
          html body #home#home.hero-freelance .hero-ctas {
            translate: 60px 0 !important;
          }
          html body #home#home.hero-freelance .hero-image-wrapper {
            translate: -60px 0 !important;
          }
        }
        @media (min-width: 1700px) and (max-width: 1999px) {
          html body #home#home.hero-freelance .hero-primary-cta-stack .face-cta {
            translate: calc((100vw - 1920px) * 0.408) 0 !important;
          }
          /* Same shift for the secondary CTA in this band (Iryna,
             2026-12-06): without it the pair's gap ballooned to ~114px
             at 1700px while the primary travelled alone. Mirrors the
             >=2000px rule below, which shifts both by 34px. */
          html body #home#home.hero-freelance .hero-ctas .btn-secondary-stacked {
            translate: calc((100vw - 1920px) * 0.408) 0 !important;
          }
        }
        @media (min-width: 1700px) {
          html body #home#home.hero-freelance .hero-text,
          html body #home#home.hero-freelance .hero-ctas {
            translate: 110px 0 !important;
          }
          html body #home#home.hero-freelance .hero-image-wrapper {
            translate: -110px 0 !important;
          }
        }
        @media (min-width: 2000px) {
          html body #home#home.hero-freelance .hero-primary-cta-stack .face-cta {
            translate: 34px 0 !important;
          }
          html body #home#home.hero-freelance .hero-ctas .btn-secondary-stacked {
            translate: 34px 0 !important;
          }
        }
                /* Large screens (1600+): hero content slightly smaller so it sits
           against the hero viewport the way it does at 1440 (Iryna, 2026-12-03).
           Content only - the hero section height and layout are untouched. */
        @media (min-width: 1600px) {
          html body #home#home.hero-freelance .hero-copy-motion {
            scale: 0.94 !important;
          }
          html body #home#home.hero-freelance .hero-image-wrapper {
            scale: 0.94 !important;
          }
        }
        /* Homepage hero headline font: Newsreader (Iryna, 2026-12-09).
           She loves the testimonial quote font and asked for it here too.
           Only the family changes - sizes, weights, letter-spacing and
           the 0.5px stroke all stay exactly as they were. */
        html body #home#home.hero-freelance .headline-desktop .headline-line *,
        html body #home#home.hero-freelance .headline-mobile .headline-line * {
          font-family: 'Newsreader', 'Source Serif 4', Georgia, serif !important;
        }
        /* Freelance hero primary CTA: brand peach gradient pill
           (Iryna, 2026-12-01: gradient again, not frosted white).
           Style only — size stays the hero button's original size from
           the base rules (the unified large size is kept for the footer
           SEND MESSAGE button only).
           ID-scoped so it also outranks the tablet-band .btn rule in
           HeroFreelanceResponsive.css. Transforms are intentionally left
           untouched so the >=1200px counter-scale keeps working. */
        html body #home#home.hero-freelance .hero-ctas-outside .prefooter-btn-primary,
        html body #home#home.hero-freelance .hero-ctas-outside .face-cta {
          background: linear-gradient(315deg, var(--ds-gold) 0%, var(--ds-peach) 100%) !important;
          color: var(--ds-ink) !important;
          -webkit-text-fill-color: var(--ds-ink) !important;
          border: 1px solid rgba(0, 0, 0, 0.06) !important;
          border-radius: 999px !important;
          box-shadow: none !important;
        }
        html body #home#home.hero-freelance .hero-ctas-outside .prefooter-btn-primary span,
        html body #home#home.hero-freelance .hero-ctas-outside .face-cta span {
          color: var(--ds-ink) !important;
          -webkit-text-fill-color: var(--ds-ink) !important;
        }
        html body #home#home.hero-freelance .hero-ctas-outside .prefooter-btn-primary svg,
        html body #home#home.hero-freelance .hero-ctas-outside .face-cta svg {
          stroke: var(--ds-ink) !important;
        }
        html body #home#home.hero-freelance .hero-ctas-outside .prefooter-btn-primary:hover,
        html body #home#home.hero-freelance .hero-ctas-outside .face-cta:hover {
          background: linear-gradient(315deg, var(--ds-gold-light) 0%, var(--ds-cta-peach-1) 100%) !important;
          border-color: rgba(0, 0, 0, 0.06) !important;
          color: var(--ds-ink) !important;
          -webkit-text-fill-color: var(--ds-ink) !important;
          box-shadow: none !important;
        }
        /* One hover for the whole gradient-primary family (Iryna,
           2026-12-06): the quiet gradient shift only — no lift, no
           shadow, matching the footer SEND MESSAGE button. The base
           rules add translateY(-2px) on hover; that lift is removed
           here, while the resting >=1200px counter-scale (1.13636)
           is preserved so the button does not change size on hover. */
        html body #home#home.hero-freelance .hero-ctas-outside .prefooter-btn-primary:hover,
        html body #home#home.hero-freelance .hero-ctas-outside .face-cta:hover {
          transform: none !important;
        }
        @media (min-width: 1200px) {
          html body #home#home.hero-freelance .hero-ctas-outside .prefooter-btn-primary:hover,
          html body #home#home.hero-freelance .hero-ctas-outside .face-cta:hover {
            transform: scale(1.13636) !important;
          }
        }
        /* Same canonical hover for the /websites, /hire and /tools hero
           primary CTAs (Iryna, 2026-12-06): the quiet gradient shift
           only — no lift, no shadow — so the gradient-primary family
           behaves identically on every hero variant. Resting styles are
           untouched; on hover the >=1200px counter-scale (1.13636) is
           preserved exactly as on the freelance hero, so the button
           does not change size or position. */
        html body #home#home.hero-websites:not(.hero-freelance) .hero-ctas-outside .prefooter-btn-primary:hover,
        html body #home#home.hero-websites:not(.hero-freelance) .hero-ctas-outside .face-cta:hover,
        html body #home#home.hero-hire .hero-ctas-outside .prefooter-btn-primary:hover,
        html body #home#home.hero-hire .hero-ctas-outside .face-cta:hover,
        html body #home#home.hero-tools .hero-ctas-outside .prefooter-btn-primary:hover,
        html body #home#home.hero-tools .hero-ctas-outside .face-cta:hover {
          background: linear-gradient(315deg, var(--ds-gold-light) 0%, var(--ds-cta-peach-1) 100%) !important;
          box-shadow: none !important;
          transform: none !important;
        }
        @media (min-width: 1200px) {
          html body #home#home.hero-websites:not(.hero-freelance) .hero-ctas-outside .prefooter-btn-primary:hover,
          html body #home#home.hero-websites:not(.hero-freelance) .hero-ctas-outside .face-cta:hover,
          html body #home#home.hero-hire .hero-ctas-outside .prefooter-btn-primary:hover,
          html body #home#home.hero-hire .hero-ctas-outside .face-cta:hover,
          html body #home#home.hero-tools .hero-ctas-outside .prefooter-btn-primary:hover,
          html body #home#home.hero-tools .hero-ctas-outside .face-cta:hover {
            transform: scale(1.13636) !important;
          }
        }
        /* Keep the supporting line clearly separated from the lead sentence
           at every responsive size. Desktop signature text ends on the
           portrait's right edge. */
        html body #home#home.hero-freelance .hero-frame-paragraph .hero-freelance-subline {
          margin-top: 1.2rem !important;
        }
        html body #home#home.hero-freelance .hero-signature {
          top: calc(100% + 28px) !important;
          letter-spacing: 0.02em !important;
          width: max-content !important;
          max-width: none !important;
          white-space: nowrap !important;
        }
        @media (min-width: 821px) {
          html body #home#home.hero-freelance .hero-signature {
            top: calc(100% + 22.5px) !important;
            left: 0 !important;
            right: auto !important;
            width: 100% !important;
            transform: none !important;
            text-align: center !important;
          }
          html body #home#home.hero-freelance .hero-signature-end {
            text-align: center !important;
          }
        }
        /* Desktop only: bring the complete copy/CTA block halfway toward the
           left edge of the hero frame, keeping its internal alignment intact. */
        @media (min-width: 1201px) {
          html body #home#home.hero-freelance .hero-copy-motion {
            translate: -50px 0 !important;
          }
        }
        /* Bring the portrait/signature composition halfway closer to the
           site's right edge. */
        @media (max-width: 820px) {
          html body #home#home.hero-freelance .hero-image-wrapper {
            padding-right: 13.5px !important;
          }
        }
        @media (min-width: 1200px) and (max-width: 1699px) {
          html body #home#home.hero-freelance .hero-image-wrapper {
            translate: 46px 0 !important;
          }
        }
        @media (min-width: 1700px) {
          html body #home#home.hero-freelance .hero-image-wrapper {
            translate: 55px 0 !important;
          }
        }
        /* Laptop band: preserve the desktop headline's authored rows instead
           of letting the 901–1200px tablet rules reflow them inline. */
        @media (min-width: 901px) and (max-width: 1099px) {
          /* Match the portrait's right edge to the tablet header brand's
             2rem right gutter; mobile keeps its separate centered treatment. */
          html body #home.hero-section.hero-websites.hero-freelance .hero-image-wrapper {
            justify-content: flex-end !important;
            align-items: center !important;
            padding-right: 2rem !important;
            padding-left: 0 !important;
            translate: clamp(0px, 10vw, 108px) 0 !important;
          }
          html body #home#home.hero-freelance .headline-desktop {
            display: flex !important;
            flex-direction: column !important;
            gap: 0 !important;
            width: 100% !important;
          }
          html body #home#home.hero-freelance .headline-desktop .headline-line {
            display: block !important;
            white-space: nowrap !important;
            line-height: 0.921 !important;
          }
          html body #home#home.hero-freelance .hero-signature {
            width: max-content !important;
            max-width: none !important;
            white-space: nowrap !important;
            left: auto !important;
            right: 0 !important;
            text-align: center !important;
          }
        }
        @media (min-width: 601px) and (max-width: 1099px) {
          html body #home#home.hero-freelance .hero-signature-line {
            font-size: 13.44px !important;
          }
        }
        /* Keep the long portrait caption elegant and centered at every size. */
        html body #home#home.hero-freelance .hero-signature {
          left: 0 !important;
          right: auto !important;
          width: 100% !important;
          max-width: none !important;
          transform: none !important;
          text-align: center !important;
        }
        html body #home#home.hero-freelance .hero-signature-line {
          display: block !important;
          font-family: 'Plus Jakarta Sans', -apple-system, 'system-ui', 'Segoe UI', Roboto, sans-serif !important;
          font-style: italic !important;
          font-weight: 500 !important;
          font-size: 16.8px !important;
          letter-spacing: 0.015em !important;
          position: relative !important;
          left: 50% !important;
          width: 300px !important;
          max-width: 300px !important;
          margin: 0 !important;
          transform: translateX(-50%) !important;
          white-space: normal !important;
          text-align: center !important;
          line-height: 23.1px !important;
        }
        .hero-caption-tablet-break { display: none; }
        @media (min-width: 601px) and (max-width: 1099px) {
          html body #home#home.hero-freelance .hero-signature-line {
            font-size: 13.44px !important;
          }
          .hero-caption-tablet-break { display: inline; }
        }
        /* Lift the image/caption composition above mobile while preserving
           each breakpoint's existing horizontal placement. */
        @media (min-width: 601px) and (max-width: 900px) {
          html body #home.hero-section.hero-websites.hero-freelance .hero-image-wrapper {
            translate: 0 -20% !important;
          }
        }
        @media (min-width: 901px) and (max-width: 1099px) {
          html body #home.hero-section.hero-websites.hero-freelance .hero-image-wrapper {
            translate: clamp(0px, 10vw, 108px) -20% !important;
          }
        }
        @media (min-width: 1200px) and (max-width: 1699px) {
          html body #home.hero-section.hero-websites.hero-freelance .hero-image-wrapper {
            translate: 46px -20% !important;
          }
        }
        @media (min-width: 1700px) {
          html body #home.hero-section.hero-websites.hero-freelance .hero-image-wrapper {
            translate: 55px -20% !important;
          }
        }
        /* The earlier percentage was relative to the small image wrapper.
           Use the hero viewport so the requested lift is visibly consistent. */
        @media (min-width: 601px) and (max-width: 900px) {
          html body #home.hero-section.hero-websites.hero-freelance .hero-image-wrapper {
            translate: 0 -20vh !important;
          }
        }
        @media (min-width: 901px) and (max-width: 1099px) {
          html body #home.hero-section.hero-websites.hero-freelance .hero-image-wrapper {
            translate: clamp(0px, 10vw, 108px) -20vh !important;
          }
        }
        @media (min-width: 1200px) and (max-width: 1699px) {
          html body #home.hero-section.hero-websites.hero-freelance .hero-image-wrapper {
            translate: 46px -20vh !important;
          }
        }
        @media (min-width: 1700px) {
          html body #home.hero-section.hero-websites.hero-freelance .hero-image-wrapper {
            translate: 55px -20vh !important;
          }
        }
        @media (min-width: 601px) and (max-width: 900px) {
          html body #home.hero-section.hero-websites.hero-freelance .hero-image-wrapper {
            transform: translateY(-10vh) !important;
          }
        }
        @media (min-width: 901px) and (max-width: 1099px) {
          html body #home.hero-section.hero-websites.hero-freelance .hero-image-wrapper {
            transform: translateX(clamp(0px, 10vw, 108px)) translateY(-10vh) !important;
          }
        }
        @media (min-width: 1200px) and (max-width: 1699px) {
          html body #home.hero-section.hero-websites.hero-freelance .hero-image-wrapper {
            transform: translateX(46px) translateY(-10vh) !important;
          }
        }
        @media (min-width: 1100px) and (max-width: 1199px) {
          html body #home.hero-section.hero-websites.hero-freelance .hero-image-wrapper {
            transform: translateY(-5vh) !important;
          }
        }
        @media (min-width: 1700px) {
          html body #home.hero-section.hero-websites.hero-freelance .hero-image-wrapper {
            transform: translateX(55px) translateY(-10vh) !important;
          }
        }
        @media (min-width: 901px) and (max-width: 1099px) {
          html body #home#home.hero-section.hero-websites.hero-freelance .hero-image-wrapper {
            transform: translateX(clamp(0px, 10vw, 108px)) translateY(0) !important;
            margin-top: 0 !important;
            top: 4rem !important;
          }
        }
        html body #home#home.hero-freelance .hero-body-lead-secondary {
          display: inline-block !important;
          margin-top: 0.5em !important;
        }
        html body #home#home.hero-freelance .hero-frame-paragraph .hero-body-desktop,
        html body #home#home.hero-freelance .hero-frame-paragraph .hero-body-desktop * {
          color: var(--header-title-color) !important;
          -webkit-text-fill-color: var(--header-title-color) !important;
        }
        @media (max-width: 820px) {
          html body #home#home.hero-freelance .hero-body-lead-secondary {
            display: block !important;
            margin-top: 0.5em !important;
          }
        }
        @media (min-width: 1100px) {
          html body #home#home.hero-freelance .hero-frame-paragraph {
            font-size: calc(1.395rem * 0.756) !important;
          }
          html body #home#home.hero-freelance .hero-frame-paragraph .hero-body-desktop,
          html body #home#home.hero-freelance .hero-frame-paragraph .hero-body-desktop .hero-body-row,
          html body #home#home.hero-freelance .hero-frame-paragraph .hero-body-desktop * {
            font-size: inherit !important;
          }
        }
        /* Portrait arc (Iryna, 2026-12-05, replacing the closed ring from
           grounding mockup C): one faint silver hairline arc floating
           10px off the portrait, concentric with it — solid and
           uninterrupted across the whole right side, cut only on the
           left: an ~80° gap centred on the left point, ends symmetric
           above/below it with round caps, so the curve reads as
           intentionally unfinished. Inline SVG (one explicit arc
           path carries the geometry — no dash pattern, so nothing
           can re-tile); static; sits behind the portrait and the
           watermark words. */
        html body #home#home.hero-freelance .hero-portrait-arc {
          position: absolute !important;
          inset: -10px !important;
          width: calc(100% + 20px) !important;
          height: calc(100% + 20px) !important;
          max-width: none !important;
          overflow: visible !important;
          pointer-events: none !important;
          z-index: 1 !important;
        }
        /* Freelance hero watermark words (Iryna, 2026-12-05): strategy /
           design / build scattered around the portrait as quiet watermarks
           (brand pink + beige at 12% opacity), replacing the straight grey
           caption. A few seconds after load the words slowly trade places
           (JS-driven transform glide, 1.8s ease-in-out, long rests between
           swaps) so all three carry equal weight; prefers-reduced-motion
           keeps them perfectly still. */
        html body #home#home.hero-freelance .hero-watermark-words {
          position: absolute !important;
          inset: 0 !important;
          pointer-events: none !important;
          z-index: 3 !important;
        }
        html body #home#home.hero-freelance .hero-wm {
          position: absolute !important;
          font-family: var(--font-heading), -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif !important;
          font-weight: 600 !important;
          letter-spacing: -0.01em !important;
          line-height: 1 !important;
          white-space: nowrap !important;
          opacity: 0.12 !important;
          pointer-events: none !important;
          transition: transform 1.8s ease-in-out !important;
          will-change: transform;
        }
        /* "strategy" alone is 5% smaller on desktop (Iryna,
           2026-12-07): 54px -> 51.3px; then another 5% (Iryna,
           2026-12-08): 51.3px -> 48.735px; then another 5% (Iryna,
           2026-12-08): 48.735px -> 46.29825px. The <=820px override
           below still sets mobile to 38px, so mobile is unchanged;
           the glide-swap only moves transforms, so each word keeps
           its own size while swapping, as before. */
        /* Watermark constellation tightened 5% toward the portrait
           (Iryna, 2026-12-08): on desktop each word's centre offset
           from the portrait centre is scaled x0.95, so the three
           anchors below are the old anchors moved by -5% of their
           centre offsets (strategy left -95% -> -89.95%, top +6px ->
           -0.46px; design 55% -> 53.17%, +120px -> +108px; build
           -55% -> -50.63%, +215px -> +198.5px). Sizes, colours and
           opacity are untouched; the <=820px overrides below still
           carry the mobile anchors, so mobile does not move. The
           glide measures offsetLeft/offsetTop at runtime, so it
           travels between these new anchors automatically. */
        html body #home#home.hero-freelance .hero-wm-strategy {
          color: var(--ds-peach) !important;
          -webkit-text-fill-color: var(--ds-peach) !important;
          font-size: 46.29825px !important;
          top: calc(100% - 0.46px) !important;
          left: -85.45% !important;
        }
        html body #home#home.hero-freelance .hero-wm-design {
          color: var(--ds-gold) !important;
          -webkit-text-fill-color: var(--ds-gold) !important;
          font-size: 40px !important;
          top: calc(100% + 102.6px) !important;
          left: 50.51% !important;
        }
        html body #home#home.hero-freelance .hero-wm-build {
          color: var(--ds-peach) !important;
          -webkit-text-fill-color: var(--ds-peach) !important;
          font-size: 30px !important;
          top: calc(100% + 188.6px) !important;
          left: -48.1% !important;
        }
        @media (max-width: 820px) {
          html body #home#home.hero-freelance .hero-wm-strategy {
            font-size: 38px !important;
            top: calc(100% + 2px) !important;
            left: -52% !important;
          }
          html body #home#home.hero-freelance .hero-wm-design {
            font-size: 29px !important;
            top: calc(100% + 48px) !important;
            left: 30% !important;
          }
          html body #home#home.hero-freelance .hero-wm-build {
            font-size: 22px !important;
            top: 30% !important;
            left: -115% !important;
          }
        }
        /* Mobile: no watermark words at all (Iryna, 2026-12-09
           20:52) — the layer does not render at <=820px. The
           desktop constellation and its swap glide above are
           untouched. */
        @media (max-width: 820px) {
          html body #home#home.hero-freelance .hero-watermark-words {
            display: none !important;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          html body #home#home.hero-freelance .hero-wm {
            transition: none !important;
          }
        }
        /* Desktop: the whole portrait group lifted 10% higher
           (Iryna, 2026-12-07). The container carries the photo, the
           arc and the watermark words, so one translate moves the
           group with its internal geometry untouched. The group's
           local height is 445px (200px portrait + words reaching
           245px below it), so 10% = 44.5px local — and because the
           group and the lift scale by the same ancestor factors,
           the rendered lift is exactly 10% of the rendered group
           height at desktop widths (verified 35.24px @1440 and
           36.44px @1700). Transform only: layout — headline, copy,
           CTAs — does not move. Mobile (<=820px) is untouched.
           Shifted 5% LEFT in the same transform (Iryna,
           2026-12-08): translateX(-5%) is 5% of the container's
           own width, and the width and the shift scale by the
           same ancestor factors, so the rendered shift is
           exactly 5% of the rendered group width at every
           desktop width. The vertical lift is unchanged. */
        @media (min-width: 821px) {
          html body #home#home.hero-freelance .hero-image-container {
            transform: translateX(-5%) translateY(-44.5px) !important;
          }
        }
        /* Desktop: portrait photo + arc 5% smaller (Iryna,
           2026-12-07). The standalone scale property shrinks the
           pair visually around their shared centre without touching
           layout, so the container, the lift above and the
           watermark words keep their exact geometry; the arc's
           ~10px offset scales with the pair (to ~9.5px) and its
           angular gap (140°-237°) is unchanged. Mobile (<=820px)
           is untouched. */
        @media (min-width: 821px) {
          html body #home#home.hero-freelance .hero-image-container .hero-image {
            scale: 0.95 !important;
          }
          html body #home#home.hero-freelance .hero-portrait-arc {
            scale: 0.95 !important;
          }
        }
        /* Curved label UNDER the portrait (Iryna's idea; even arc fix
           2026-12-03, flipped under the image the same day - over the top
           it read as a crown): ONE SVG textPath on the bottom circular
           arc, concentric with the portrait - every letter follows the
           same curve, no per-word rotations. The box is 144% of the
           portrait, centred on it. */
        html body #home#home.hero-freelance .hero-signature-arch {
          position: absolute !important;
          left: 50% !important;
          top: 50% !important;
          bottom: auto !important;
          width: 144% !important;
          aspect-ratio: 1 / 1 !important;
          transform: translate(-50%, -50%) !important;
          pointer-events: none !important;
          z-index: 4 !important;
        }
        html body #home#home.hero-freelance .hero-signature-arch svg {
          display: block !important;
          width: 100% !important;
          height: 100% !important;
          overflow: visible !important;
        }
        html body #home#home.hero-freelance .hero-arc-text {
          font-family: 'Plus Jakarta Sans', -apple-system, 'Segoe UI', sans-serif !important;
          font-size: 15px !important;
          font-style: italic !important;
          font-weight: 500 !important;
          letter-spacing: 0.06em !important;
          fill: var(--header-title-color) !important;
        }
        /* Mobile: the arc label under the portrait runs 20% smaller
           (Iryna, 2026-12-03). */
        @media (max-width: 820px) {
          html body #home#home.hero-freelance .hero-arc-text {
            font-size: 12px !important;
          }
        }
        /* Mobile: the portrait + arc is ONE frame, centred between the
           header and the headline - equal distance above and below
           (Iryna, 2026-12-03): the gaps measured 86 / 21, both are now
           ~53. The content margin below mirrors the same shift.
           Superseded in part (Iryna, 2026-12-08): the top band read
           twice too much, so this margin and the wrapper padding above
           were scaled by x0.445 - the visible header-to-portrait band
           halves (86.6 -> 43.3px at 390px). The paired content margin
           below is untouched, so the portrait-to-headline distance
           does not change.
           Halved again (Iryna, 2026-12-09): the pair scaled by
           x0.376 (this margin 16.9 -> 6.36, the padding 17.8 -> 6.7)
           so the band lands at ~21.6px at 390px.
           Raised 10% (Iryna, 2026-12-09): the pair scaled by
           x1.165 (this margin 6.36 -> 7.41, the padding 6.7 -> 7.81)
           so the band lands at ~23.8px at 390px.
           Raised 5% more (Iryna, 2026-12-09 17:14): the pair
           scaled by x1.0782 (this margin 7.41 -> 7.99, the
           padding 7.81 -> 8.42) so the band lands at ~25.0px
           at 390px.
           Raised 10% more (Iryna, 2026-12-09 19:12): the pair
           scaled by x1.1524 (this margin 7.99 -> 9.21, the
           padding 8.42 -> 9.70) so the band lands at ~27.5px
           at 390px.
           Doubled (Iryna, 2026-12-09 19:57): the pair scaled
           by x2.4527 (this margin 9.21 -> 22.59, the padding
           9.70 -> 23.79) so the band doubles from ~27.5px to
           ~55px at 390px. */
        @media (max-width: 820px) {
          html body #home#home.hero-freelance .hero-image-wrapper {
            margin-top: 22.59px !important;
          }
        }
        /* Mobile: paired with the wrapper margin above - together they
           centre the portrait frame between header and headline. */
        @media (max-width: 820px) {
          html body #home#home.hero-freelance .hero-content {
            margin-top: -38px !important;
          }
        }

        /* Inner content frame (Iryna, 2026-12-03): the headline's left
           inset and the portrait's right inset are EQUAL at every desktop
           width, stepped ~60px in from the header frame - one inner frame
           inside the wider header frame. Text side: +50 below 1700 (at
           1700+ it already sits on the frame). Portrait side: per-zone
           baked translate, calibrated at zone centres against the live
           geometry (logo + 60 = target inset). */
        @media (min-width: 1200px) and (max-width: 1699px) {
          html body #home#home.hero-freelance .hero-text { translate: 110px 0 !important; }
          html body #home#home.hero-freelance .hero-ctas { translate: 110px 0 !important; }
        }
        @media (min-width: 1200px) and (max-width: 1300px) {
          html body #home#home.hero-freelance .hero-image-wrapper { translate: 91px 0 !important; }
        }
        @media (min-width: 1301px) and (max-width: 1380px) {
          html body #home#home.hero-freelance .hero-image-wrapper { translate: 48px 0 !important; }
        }
        @media (min-width: 1381px) and (max-width: 1480px) {
          html body #home#home.hero-freelance .hero-image-wrapper { translate: 21px 0 !important; }
        }
        @media (min-width: 1481px) and (max-width: 1699px) {
          html body #home#home.hero-freelance .hero-image-wrapper { translate: 38px 0 !important; }
        }
        @media (min-width: 1700px) and (max-width: 1799px) {
          html body #home#home.hero-freelance .hero-image-wrapper { translate: -119px 0 !important; }
        }
        @media (min-width: 1800px) and (max-width: 1899px) {
          html body #home#home.hero-freelance .hero-image-wrapper { translate: -162px 0 !important; }
        }
        @media (min-width: 1900px) and (max-width: 2047px) {
          html body #home#home.hero-freelance .hero-image-wrapper { translate: -219px 0 !important; }
        }
        @media (min-width: 2048px) {
          html body #home#home.hero-freelance .hero-image-wrapper { translate: -252px 0 !important; }
        }
        @media (min-width: 601px) {
          html body #home#home.hero-freelance .hero-image-wrapper {
            top: 0 !important;
          }
        }
        @media (min-width: 901px) and (max-width: 1099px) {
          html body #home#home.hero-freelance .hero-image-wrapper {
            top: 4rem !important;
          }
        }
        /* Keep the non-mobile 901–1099px portrait inside the hero frame's
           right grid cell. Earlier positioning tweaks could compound their
           translate/transform values and push the image beyond the frame. */
        @media (min-width: 901px) and (max-width: 1099px) {
          html body #home#home.hero-section.hero-websites.hero-freelance > .hero-container > .hero-image-wrapper {
            position: relative !important;
            top: auto !important;
            right: auto !important;
            bottom: auto !important;
            left: auto !important;
            width: 100% !important;
            max-width: 100% !important;
            min-width: 0 !important;
            min-height: 0 !important;
            height: auto !important;
            margin: 0 !important;
            padding: 0 !important;
            align-self: center !important;
            justify-self: center !important;
            transform: none !important;
            translate: 0 0 !important;
          }
          html body #home#home.hero-section.hero-websites.hero-freelance > .hero-container > .hero-image-wrapper > .hero-image-container {
            width: min(100%, 300px) !important;
            max-width: 300px !important;
            height: auto !important;
            aspect-ratio: 1 / 1 !important;
            max-height: 300px !important;
            margin: 0 auto !important;
            transform: scale(0.7) !important;
            transform-origin: center center !important;
          }
        }
        /* Give the middle widths one predictable composition. The portrait
           occupies its own grid space, so no viewport-height lifts or
           separate image scaling can clip it behind the header. */
        @media (min-width: 601px) and (max-width: 900px) {
          html body #home#home.hero-freelance > .hero-container {
            row-gap: 28px !important;
          }
          html body #home#home.hero-freelance > .hero-container > .hero-image-wrapper {
            grid-column: 1 !important;
            grid-row: 1 !important;
            min-height: 0 !important;
            height: auto !important;
            margin: 0 !important;
            padding: 0 !important;
            top: auto !important;
            right: auto !important;
            transform: none !important;
            translate: 0 0 !important;
            justify-self: center !important;
            align-self: center !important;
          }
          html body #home#home.hero-freelance > .hero-container > .hero-image-wrapper > .hero-image-container {
            width: clamp(138px, 18vw, 162px) !important;
            height: clamp(138px, 18vw, 162px) !important;
            max-width: none !important;
            max-height: none !important;
            margin: 0 auto !important;
            transform: none !important;
            scale: 1 !important;
          }
          html body #home#home.hero-freelance > .hero-container > .hero-content {
            grid-column: 1 !important;
            grid-row: 2 !important;
            margin: 0 !important;
            transform: none !important;
          }
        }
        @media (min-width: 901px) and (max-width: 1200px) {
          html body #home#home.hero-section.hero-websites.hero-freelance > .hero-container > .hero-image-wrapper {
            grid-column: 2 !important;
            grid-row: 1 !important;
            min-height: 0 !important;
            height: auto !important;
            margin: 0 !important;
            padding: 0 !important;
            top: auto !important;
            right: auto !important;
            transform: none !important;
            translate: 0 0 !important;
            align-self: start !important;
            justify-self: center !important;
          }
          html body #home#home.hero-section.hero-websites.hero-freelance > .hero-container > .hero-image-wrapper > .hero-image-container {
            width: clamp(145px, 14vw, 168px) !important;
            height: clamp(145px, 14vw, 168px) !important;
            max-width: none !important;
            max-height: none !important;
            margin: 0 auto !important;
            transform: none !important;
            scale: 1 !important;
          }
        }
        /* Desktop headline + body +5% (Iryna, 2026-12-07): every value below
           is exactly 1.05x the winning size it replaces in its band —
           headline was min(6vw, 50px) at 821-900, 4.5vw at 901-1200 and
           clamp(58.098px, 5.228793vw, 74.37px) at >=1201; body was 15px
           below 1100 and calc(1.395rem * 0.756) at >=1100. The transform /
           zoom scale chain is untouched, so rendered sizes grow the same
           5%. Mobile <=820px is not covered and stays as it was. */
        @media (min-width: 821px) and (max-width: 900px) {
          html body #home#home.hero-section.hero-websites.hero-freelance .hero-name-group .hero-text h1.hero-statement {
            font-size: clamp(44.1px, 6.3vw, 52.5px) !important;
          }
          html body #home#home.hero-section.hero-websites.hero-freelance .hero-frame-paragraph,
          html body #home#home.hero-section.hero-websites.hero-freelance .hero-frame-paragraph * {
            font-size: 15.75px !important;
          }
        }
        @media (min-width: 901px) and (max-width: 1099px) {
          html body #home#home.hero-section.hero-websites.hero-freelance .hero-name-group .hero-text h1.hero-statement {
            font-size: 4.725vw !important;
          }
          html body #home#home.hero-section.hero-websites.hero-freelance .hero-frame-paragraph,
          html body #home#home.hero-section.hero-websites.hero-freelance .hero-frame-paragraph * {
            font-size: 15.75px !important;
          }
        }
        @media (min-width: 1100px) and (max-width: 1200px) {
          html body #home#home.hero-section.hero-websites.hero-freelance .hero-name-group .hero-text h1.hero-statement {
            font-size: 4.725vw !important;
          }
          html body #home#home.hero-section.hero-websites.hero-freelance .hero-frame-paragraph,
          html body #home#home.hero-section.hero-websites.hero-freelance .hero-frame-paragraph * {
            font-size: calc(1.395rem * 0.7938) !important;
          }
        }
        @media (min-width: 1201px) {
          html body #home#home.hero-section.hero-websites.hero-freelance .hero-name-group .hero-text h1.hero-statement {
            font-size: clamp(61.0029px, 5.4902327vw, 78.0885px) !important;
          }
          html body #home#home.hero-section.hero-websites.hero-freelance .hero-frame-paragraph,
          html body #home#home.hero-section.hero-websites.hero-freelance .hero-frame-paragraph * {
            font-size: calc(1.395rem * 0.7938) !important;
          }
        }
        /* Desktop headline -10% (Iryna, 2026-12-08, approved from the
           mock): every headline value below is exactly 0.9x the +5%
           block above in its band — clamp(44.1px, 6.3vw, 52.5px) at
           821-900, 4.725vw at 901-1200 and clamp(61.0029px,
           5.4902327vw, 78.0885px) at >=1201. Headline only: the body
           paragraph sizes from the +5% block stand. The transform /
           zoom scale chain is untouched, so rendered sizes shrink the
           same 10%. Mobile <=820px is not covered and stays as it was. */
        @media (min-width: 821px) and (max-width: 900px) {
          html body #home#home.hero-section.hero-websites.hero-freelance .hero-name-group .hero-text h1.hero-statement {
            font-size: clamp(39.69px, 5.67vw, 47.25px) !important;
          }
        }
        @media (min-width: 901px) and (max-width: 1200px) {
          html body #home#home.hero-section.hero-websites.hero-freelance .hero-name-group .hero-text h1.hero-statement {
            font-size: 4.2525vw !important;
          }
        }
        @media (min-width: 1201px) {
          html body #home#home.hero-section.hero-websites.hero-freelance .hero-name-group .hero-text h1.hero-statement {
            font-size: clamp(54.90261px, 4.9412094vw, 70.27965px) !important;
          }
        }
        /* ============================================================
           Headline stroke + letter-spacing (Iryna, 2026-12-08): the
           homepage hero headline takes the approved "confident"
           stroke in each span's own colour — plus +0.01em
           letter-spacing against the values it replaces (measured
           live per band before the change; see the band blocks
           below). Stroke width/colour are declared on the spans
           themselves: the h1's own stroke is zeroed !important by
           Hero.css and the global h1-h6 rule in index.css, and the
           spans would otherwise inherit that zero — the silent-
           failure trap the mock pass hit first. Stroke width:
           shipped at 0.8px, softened to 0.5px on mobile the same
           day, then to 0.5px at ALL widths (Iryna, 2026-12-08
           evening: one touch less bold on desktop too).
           ============================================================ */
        .hero-freelance .hero-statement .headline-desktop-serif,
        .hero-freelance .hero-statement .headline-desktop-serif-normal,
        .hero-freelance .hero-statement .headline-mobile-serif,
        .hero-freelance .hero-statement .headline-mobile-serif-normal {
          -webkit-text-stroke-width: 0.5px !important;
          -webkit-text-stroke-color: var(--ds-surface) !important;
          paint-order: stroke fill;
        }
        .hero-freelance .hero-statement .headline-websites-pink {
          -webkit-text-stroke-width: 0.5px !important;
          -webkit-text-stroke-color: var(--ds-peach) !important;
          paint-order: stroke fill;
        }
        .hero-freelance .hero-statement .headline-freelance-punctuation,
        .hero-freelance .hero-statement .headline-dash {
          -webkit-text-stroke-width: 0.5px !important;
          -webkit-text-stroke-color: rgba(255, 255, 255, 0.94) !important;
          paint-order: stroke fill;
        }
        
        /* +0.01em letter-spacing — desktop band (was: h1 -0.018em,
           line -0.015em, serif/pink -0.016em, serif-normal -0.022em,
           punctuation -0.015em via the line; the dash inherits
           serif-normal, before and after). Rule order matters: the
           serif-normal rule precedes the pink rule so the dual-class
           "&" span keeps taking the pink value, as it did before. */
        @media (min-width: 1201px) {
          .hero-freelance .hero-name-group .hero-text h1.hero-statement {
            letter-spacing: -0.008em !important;
          }
          .hero-freelance .hero-text .hero-statement .headline-desktop .headline-line {
            letter-spacing: -0.005em !important;
          }
          .hero-freelance .hero-text .hero-statement .headline-desktop .headline-desktop-serif-normal {
            letter-spacing: -0.012em !important;
          }
          .hero-freelance .hero-text .hero-statement .headline-desktop .headline-desktop-serif {
            letter-spacing: -0.006em !important;
          }
          .hero-freelance .hero-text .hero-statement .headline-desktop .headline-websites-pink {
            letter-spacing: -0.006em !important;
          }
          .hero-freelance .hero-text .hero-statement .headline-desktop .headline-freelance-punctuation {
            letter-spacing: -0.005em !important;
          }
        }
        /* +0.01em letter-spacing — mid band: every desktop span sat
           at a uniform -0.025em here (the universal rule in
           HeroFreelanceResponsive.css), so one bumped value covers
           the band; the double-ID selector matches that rule's
           specificity pattern. */
        @media (min-width: 821px) and (max-width: 1200px) {
          #home#home.hero-freelance .headline-desktop .headline-line,
          #home#home.hero-freelance .headline-desktop .headline-desktop-serif,
          #home#home.hero-freelance .headline-desktop .headline-desktop-serif-normal,
          #home#home.hero-freelance .headline-desktop .headline-websites-pink,
          #home#home.hero-freelance .headline-desktop .headline-freelance-punctuation,
          #home#home.hero-freelance .headline-desktop .headline-dash {
            letter-spacing: -0.015em !important;
          }
        }
        @media (min-width: 821px) and (max-width: 900px) {
          .hero-freelance .hero-name-group .hero-text h1.hero-statement {
            letter-spacing: -0.005em !important; /* h1 was -0.015em */
          }
        }
        @media (min-width: 901px) and (max-width: 1200px) {
          .hero-freelance .hero-name-group .hero-text h1.hero-statement {
            letter-spacing: -0.008em !important; /* h1 was -0.018em */
          }
        }
        /* +0.01em letter-spacing — mobile band (was: h1 -0.015em,
           line +0.01em, the serif-normal wrapper -0.01em, every leaf
           span +0.01em). */
        @media (max-width: 820px) {
          .hero-freelance .hero-name-group .hero-text h1.hero-statement {
            letter-spacing: -0.005em !important;
          }
          .v2-theme .hero-websites.hero-freelance .hero-text .hero-statement .headline-mobile .headline-line {
            letter-spacing: 0.02em !important;
          }
          .hero-freelance .hero-text .hero-statement .headline-mobile .headline-line > .headline-mobile-serif-normal {
            letter-spacing: 0em !important;
          }
          .v2-theme .hero-websites.hero-freelance .hero-text .hero-statement .headline-mobile .headline-mobile-serif,
          .v2-theme .hero-websites.hero-freelance .hero-text .hero-statement .headline-mobile .headline-websites-pink,
          .v2-theme .hero-websites.hero-freelance .hero-text .hero-statement .headline-mobile .headline-freelance-punctuation,
          .v2-theme .hero-websites.hero-freelance .hero-text .hero-statement .headline-mobile .headline-dash {
            letter-spacing: 0.02em !important;
          }
        }
        /* Letter-spacing unification (Iryna, 2026-12-08): in every
           band, all headline spans take the band's tightest span
           value — the white text's tracking, not the pink's.
           Desktop >=1201: -0.012em (serif-normal/dash already sat
           there; serif/pink/yours were -0.006em, lines -0.005em).
           821-1200: -0.015em (the leaf spans already sat there; this
           extends it to the container and any unlisted span).
           Mobile <=820: 0em (the white wrapper span's value; the
           pink and the other leaf spans sat at +0.02em). The
           601-820 tablet band's desktop spans already sit uniform
           at -0.025em from HeroFreelanceResponsive.css.
           +0.005em in every band (Iryna, 2026-12-09: "slightly
           slightly increase letter spacing"): >=1201 -0.012 ->
           -0.007em, 821-1200 -0.015 -> -0.010em, mobile 0 ->
           +0.005em; the 601-820 value in
           HeroFreelanceResponsive.css moved -0.025 -> -0.020em
           with it.
           Another +0.005em, MOBILE ONLY (Iryna, 2026-12-09
           20:52): the <=820 rule below moves +0.005 -> +0.010em
           (that is the render at <=600, where the mobile spans
           show), and the 601-820 block after it lifts the desktop
           spans rendered in that band from -0.020em (the
           responsive file's value) to -0.015em. The 821+ bands
           are untouched. */
        /* +0.005em in every band (Iryna, 2026-12-10: headline read
           too tight against the testimonial quote's spacing; the
           quote inherits body tracking -0.011em, already tighter
           than the hero in every band, so the step loosens toward
           her read rather than copying the ratio literally):
           >=1201 -0.007 -> -0.002em, 821-1200 -0.010 -> -0.005em,
           mobile +0.010 -> +0.015em, 601-820 -0.015 -> -0.010em. */
        @media (min-width: 1201px) {
          #home#home.hero-freelance .hero-text .headline-desktop,
          #home#home.hero-freelance .hero-text .headline-desktop * {
            letter-spacing: 0.02em !important;
          }
        }
        @media (min-width: 821px) and (max-width: 1200px) {
          #home#home.hero-freelance .hero-text .headline-desktop,
          #home#home.hero-freelance .hero-text .headline-desktop * {
            letter-spacing: 0.005em !important;
          }
        }
        @media (max-width: 820px) {
          #home#home.hero-freelance .hero-text .headline-mobile,
          #home#home.hero-freelance .hero-text .headline-mobile * {
            letter-spacing: 0.025em !important;
          }
        }
        @media (min-width: 601px) and (max-width: 820px) {
          #home#home.hero-freelance .hero-text .headline-desktop,
          #home#home.hero-freelance .hero-text .headline-desktop * {
            letter-spacing: -0.010em !important;
          }
        }
        @media (max-width: 820px) {
          #home#home.hero-freelance .hero-text .headline-mobile,
          #home#home.hero-freelance .hero-text .headline-mobile * { line-height: 1.12 !important; }
        }
        @media (min-width: 821px) {
          #home#home.hero-freelance .hero-text .headline-desktop,
          #home#home.hero-freelance .hero-text .headline-desktop * { line-height: 1.08 !important; }
        }
        /* Hero body takes the testimonial body's size + spacing
           (Iryna, 2026-12-08): .tm-body measures 17px / line-height
           1.65 / letter-spacing -0.176px above 640px, and 16px / 1.65 /
           -0.176px at <=640px (its tracking is an inherited computed
           px value, identical at both sizes, so it is mirrored in px).
           Only size and spacing change here — the hero body's colour,
           family and weight stay exactly as they were.
           +0.05px tracking in every band (Iryna, 2026-12-09: body
           letter-spacing slightly bigger): base -0.176 -> -0.126px,
           1201-1599 -0.2 -> -0.15px, >=1600 -0.19342 -> -0.14342px.
           Second +0.05px step (Iryna, 2026-12-09, repeated order):
           base -> -0.076px, 1201-1599 -> -0.10px,
           >=1600 -> -0.09342px. */
        html body #home#home.hero-section.hero-websites.hero-freelance .hero-frame-paragraph,
        html body #home#home.hero-section.hero-websites.hero-freelance .hero-frame-paragraph span {
          font-size: 17px !important;
          line-height: 1.65 !important;
          letter-spacing: -0.076px !important;
        }
        @media (max-width: 640px) {
          html body #home#home.hero-section.hero-websites.hero-freelance .hero-frame-paragraph,
          html body #home#home.hero-section.hero-websites.hero-freelance .hero-frame-paragraph span {
            font-size: 16px !important;
          }
        }
        /* Third +0.05px step, MOBILE ONLY (Iryna, 2026-12-09
           20:52): at <=820px the base -0.076px above becomes
           -0.026px. The 1201+ bands keep their own values. */
        @media (max-width: 820px) {
          html body #home#home.hero-section.hero-websites.hero-freelance .hero-frame-paragraph,
          html body #home#home.hero-section.hero-websites.hero-freelance .hero-frame-paragraph span {
            letter-spacing: -0.026px !important;
          }
        }
        /* Hero body colour = /about story body colour (Iryna,
           2026-12-08 evening): the /about body is the reference —
           rgba(255, 255, 255, 0.72), except the 601-1200 tablet
           band where it computes rgba(255, 255, 255, 0.94). The
           desktop body container was painted
           var(--header-title-color) = rgba(201, 206, 214, 0.77) at
           every width; this block replaces that colour on the
           container and everything inside it, band by band. Size
           and spacing already match (block above); the mobile
           body already computes 0.72 and is untouched. */
        html body #home#home.hero-section.hero-websites.hero-freelance .hero-frame-paragraph .hero-body-desktop,
        html body #home#home.hero-section.hero-websites.hero-freelance .hero-frame-paragraph .hero-body-desktop * {
          color: rgba(255, 255, 255, 0.72) !important;
          -webkit-text-fill-color: rgba(255, 255, 255, 0.72) !important;
        }
        @media (min-width: 601px) and (max-width: 1200px) {
          html body #home#home.hero-section.hero-websites.hero-freelance .hero-frame-paragraph .hero-body-desktop,
          html body #home#home.hero-section.hero-websites.hero-freelance .hero-frame-paragraph .hero-body-desktop * {
            color: rgba(255, 255, 255, 0.94) !important;
            -webkit-text-fill-color: rgba(255, 255, 255, 0.94) !important;
          }
        }
        /* Body size swap (Iryna, 2026-12-08): the declared sizes
           were unified at 17px, but this body renders through the
           hero scale chain — x0.88 at 1201-1599px and x0.90992 at
           1600px+ (measured word-box ratios 16.72/19 and
           19.108/21 against the unscaled /about body) — while the
           /about story body renders unscaled, so on screen the
           hero body read SMALLER than /about's. The declared sizes
           below gross the hero body up by the reciprocal of each
           band's chain, so it renders at /about's 17px; page.css
           grosses the /about body DOWN by the same factors, to
           this body's old rendered size. Tracking scales with
           size (-0.176px at 17px, divided by the chain) so the
           rendered tracking swaps too. At <=1200px neither page
           is scaled; both stay 17px. Line-height stays 1.65. */
        @media (min-width: 1201px) and (max-width: 1599px) {
          html body #home#home.hero-section.hero-websites.hero-freelance .hero-frame-paragraph,
          html body #home#home.hero-section.hero-websites.hero-freelance .hero-frame-paragraph span {
            font-size: 19.3182px !important;
            letter-spacing: -0.10px !important;
          }
        }
        @media (min-width: 1600px) {
          html body #home#home.hero-section.hero-websites.hero-freelance .hero-frame-paragraph,
          html body #home#home.hero-section.hero-websites.hero-freelance .hero-frame-paragraph span {
            font-size: 18.6827px !important;
            letter-spacing: -0.09342px !important;
          }
        }

        /* Fast polish batch 3 (Iryna, 2026-12-09): end-to-end never
           hyphen-splits; desktop hero text+buttons 5% left. */
        .hero-endtoend { white-space: nowrap !important; }
        @media (min-width: 1201px) and (max-width: 1699px) {
          html body #home#home.hero-freelance:not(.hero-pd) .hero-text,
          html body #home#home.hero-freelance:not(.hero-pd) .hero-ctas { translate: calc(110px - 5vw) 0 !important; }
        }
        @media (min-width: 1700px) {
          html body #home#home.hero-freelance:not(.hero-pd) .hero-text,
          html body #home#home.hero-freelance:not(.hero-pd) .hero-ctas { translate: -5vw 0 !important; }
        }
      `}</style>
      {/* Product Designer headline treatment (chart row 45): the title
          was first set in the homepage hero's serif (fix #3), then
          set in the section-heading sans (addition 3), and Iryna
          reversed that again (2026-12-09 12:19, addition 2 of the
          white-hero fix): the headline now takes the TESTIMONIAL
          QUOTE's treatment, scaled for hero use. Measured quote
          (.tm-quote, probed 2026-12-09): Newsreader, weight 400,
          clamp(29px, 3vw, 42px) — 42px at 1440, 29px at 390 —
          line-height 1.28, ink #161617, upright. So pinned here:
          the Newsreader stack, weight 400, upright, NO text
          stroke. Line-height: the quote's 1.28 first, tightened
          to 1.08 on 2026-12-09 (fix #3 — Iryna: 1.28 read too
          loose for a headline), then to 1.0 later the same day
          (Iryna, 12:45 screenshot: the 1.08 spacing still read
          as way too much air between the three lines). The size scale is NOT redeclared
          here: it flows from the same wrapper rules the homepage
          hero spans live under, which put the desktop headline in
          the ~66px class; the mobile size is pinned separately in
          the white-hero block below, recomputed for serif widths.
          Line structure (addition 4): three controlled lines —
          "Intent-driven" / "product designer & builder" (via
          .pd-hl-pink — peach until fix #8, now the shared #161617
          ink) / "for AI-native teams" —
          and .headline-line is nowrap so no line can wrap
          internally. Scoped to .hero-pd so no other variant's
          headline moves.
          Fix #9 (Iryna, 2026-12-09 14:12): the lines are
          restructured to "Intent-driven" / "product designer" /
          "and AI builder for 0-1 teams" (the .pd-hl-pink span is
          gone; all three lines take the one #161617 ink) and the
          size is now pinned per band below — each the largest
          value at which the longest line, the new line 3, still
          fits its column at 98% (DOM probes on the real
          Newsreader, 2026-12-09). Honest arithmetic: line 3
          measures 1141.31 units at 100px against the old line
          2's 1080.27, so the desktop cap DROPS from the flowed
          66.77px to 63px even as the smaller bands grow:
          >=1201px 63px; 901-1200px 4.79vw; 821-900px 53.7px;
          601-820px 49.3px (white-hero block below); <=600px
          7.3vw (strut block below). Line-height untouched: 1.0
          on desktop, 0.94 at <=820px.
          Fix #10 (Iryna, 2026-12-09 14:31): the mobile headline
          still read as too small, so the lines re-break into
          FOUR — "Intent-driven" / "product designer" /
          "and AI builder" / "for 0-1 teams" — in BOTH the
          desktop and mobile JSX variants (the desktop bands'
          sizes do not move: >=1201px stays 63px, and the
          shorter lines only gain air there). Mobile sizes
          rise: 601-820px takes 63px and <=600px takes
          10.26vw (40.0px at 390), both pinned in the
          white-hero block below. */}
      <style>{`
        html body #home#home.hero-freelance.hero-pd .hero-text .hero-statement .pd-hl {
          font-family: 'Newsreader', 'Source Serif 4', Georgia, serif !important;
          font-style: normal !important;
          font-weight: 400 !important;
          line-height: 1 !important;
          color: var(--ds-surface) !important;
          -webkit-text-fill-color: var(--ds-surface) !important;
          -webkit-text-stroke-width: 0px !important;
          paint-order: stroke fill;
        }
        /* Fix #9 sizes (see the block comment above): per band,
           the largest size at which the restructured line 3 fits
           its column at 98%. The shared h1 clamp still runs
           underneath; these span pins outrank the inherited
           size. The <=820px bands are pinned in the white-hero
           block below (49.3px at 601-820px, 7.3vw at <=600px). */
        @media (min-width: 821px) and (max-width: 900px) {
          html body #home#home.hero-freelance.hero-pd .hero-text .hero-statement .pd-hl,
          html body #home#home.hero-freelance.hero-pd .hero-text .hero-statement .pd-hl .pd-hl-peach {
            font-size: 59.07px !important;
            /* Fix #14 (Iryna, 2026-12-09 16:41): headline
               letter-spacing tightened by 0.005em in every band.
               This band inherited -0.010em; the pins here and in
               the blocks below set each band to its probed
               computed value minus 0.005em. The nested peach
               span (AI builder) carries no .pd-hl class of its
               own and kept the inherited tracking, so every pin
               in this round names it explicitly as well. */
            letter-spacing: -0.015em !important;
          }
        }
        @media (min-width: 901px) and (max-width: 1200px) {
          html body #home#home.hero-freelance.hero-pd .hero-text .hero-statement .pd-hl,
          html body #home#home.hero-freelance.hero-pd .hero-text .hero-statement .pd-hl .pd-hl-peach {
            font-size: 5.269vw !important;
            letter-spacing: -0.015em !important;
          }
        }
        @media (min-width: 1201px) {
          html body #home#home.hero-freelance.hero-pd .hero-text .hero-statement .pd-hl,
          html body #home#home.hero-freelance.hero-pd .hero-text .hero-statement .pd-hl .pd-hl-peach {
            font-size: 69.3px !important;
            letter-spacing: -0.012em !important;
          }
        }
        /* Desktop-only two-row lock for the product-designer hero.
           The mobile JSX keeps its existing three-line reading rhythm. */
        @media (min-width: 901px) {
          html body #home#home.hero-freelance.hero-pd .headline-desktop > .headline-line {
            display: block !important;
            white-space: nowrap !important;
          }
        }
        html body #home#home.hero-freelance.hero-pd .hero-text .hero-statement .pd-hl-pink {
          font-family: 'Newsreader', 'Source Serif 4', Georgia, serif !important;
          font-style: normal !important;
          font-weight: 400 !important;
          font-size: inherit !important;
          /* Fix #8 addition (Iryna, 2026-12-09 13:58): the peach
             line is gone — the whole PD headline takes one ink,
             var(--ds-ink-raised), the same as lines 1 and 3. The class name is
             historical (it carried var(--ds-peach) until this change). */
          color: var(--ds-ink-raised) !important;
          -webkit-text-fill-color: var(--ds-ink-raised) !important;
          -webkit-text-stroke-width: 0px !important;
          paint-order: stroke fill;
        }
        html body #home#home.hero-freelance.hero-pd .headline-line,
        html body #home#home.hero-freelance.hero-pd .pd-hl,
        html body #home#home.hero-freelance.hero-pd .pd-hl-pink,
        html body #home#home.hero-freelance.hero-pd .pd-hl .pd-hl-peach {
          /* Fix #15 headline restructure (Iryna, 2026-12-09
             17:56): the headline is now one continuous text —
             "Product design engineer for AI-native teams" — that
             wraps naturally in its column, so the nowrap pin
             that held the old forced line breaks is released
             for the PD hero. Only the grey span on "design
             engineer" is marked up inside the text. The nested
             grey span is named explicitly: the base hero's
             nowrap otherwise still reaches it and the breaker
             treats it as one unbreakable unit. text-wrap is
             set alongside white-space for engines that carry
             the mode on the separate property. */
          white-space: normal !important;
          text-wrap: wrap !important;
        }
      `}</style>
      {/* White hero (chart row 45, Iryna 2026-12-09: "white and image
          hero like we mocked up"): the PD hero leaves the dark ground
          for the approved white mock — black serif headline on the
          left, her office scene on the right melting into the white
          via a horizontal gradient, no portrait circle, no arc, no
          watermark words. Everything is scoped to .hero-pd (and the
          header rules to the page's .pd-page root), so no other
          variant moves. The section's own background is switched to
          white inline in the section tag above. */}
      <style>{`
        html body #home#home.hero-freelance.hero-pd {
          position: relative !important;
          /* The base hero rule paints every hero var(--ds-ink) with
             !important, which also beats the section's inline style
             — so the white ground is declared here, at higher
             specificity, the same way. */
          background: var(--ds-surface) !important;
          background-color: var(--ds-surface) !important;
        }
        /* The scene: right 57% of the hero, full height, behind the
           copy. The image itself is a quiet office photo; the two
           fade layers do the blending the mock specified. */
        .pd-hero-media {
          position: absolute;
          /* Iryna 2026-12-20: scene must fit top/bottom, not tower
             over the hero; and it enters together with the headline,
             never before nav/copy. */
          /* Row 52 rework (Iryna 2026-12-20): 4:5 export fills the
             full hero height; no delayed fade-in — the scene is
             simply there with the headline, one load. */
          /* Iryna 2026-12-20 on real MacBook Air: full-height frame
             overflowed the hero right edge and pixelated at that
             size. Smaller frame inside the right side instead. */
          top: 9%;
          right: 3%;
          bottom: 9%;
          width: 38%;
          overflow: hidden;
          z-index: 0;
        }
        .pd-hero-media img,
        .pd-hero-media video {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
        }
        /* The zoom clip's subject sits in the left of the frame:
           anchor the crop to the left so her face is fully inside
           the media instead of half-cropped at its left edge. */
        .pd-hero-media video {
          object-fit: cover;
          /* Subject sits right of frame centre in several scenes. */
          object-position: center;
        }
        /* The melt (Iryna, 2026-12-09): the first pass ended at 36%
           and read as an abrupt wash that reached her face. The
           curve now drops fast over the bright office at the very
           edge, is down to a whisper before it reaches her, and
           tails to fully transparent at 60% of the media width —
           no visible band or step anywhere. */
        .pd-hero-fade-left {
          position: absolute;
          inset: 0;
          z-index: 2;
          pointer-events: none;
          /* Iryna 2026-12-20: the wide melt read as fog reaching the
             centre. Narrower and gentler: done by 32% of the media. */
          background: linear-gradient(to right,
            var(--ds-surface) 0%,
            rgba(255, 255, 255, 0.82) 4%,
            rgba(255, 255, 255, 0.48) 9%,
            rgba(255, 255, 255, 0.20) 15%,
            rgba(255, 255, 255, 0.07) 21%,
            rgba(255, 255, 255, 0.02) 26%,
            rgba(255, 255, 255, 0) 32%);
        }
        .pd-hero-fade-bottom {
          position: absolute;
          inset: 0;
          z-index: 2;
          pointer-events: none;
          background: linear-gradient(to top,
            rgba(255, 255, 255, 0.85) 0%,
            rgba(255, 255, 255, 0.35) 10%,
            rgba(255, 255, 255, 0) 20%);
        }
        /* PD hero CTA. Fix #22 (Iryna, 2026-12-09 20:33): the
           pale ramp of fix #21 read pale-dull on its dark side —
           she wants more sunshine in the colour and a subtler
           border. Rest is rebuilt from the SUNLIT petal band of
           the same hero frames (the bright warm range above the
           petal median): base var(--ds-cta-peach-4) (median of the brightest
           quartile of petal pixels) dissolving at the same
           315deg angle into warm near-white var(--ds-cta-cream); hover
           shifts lighter in the same relation (var(--ds-cta-peach-3) to
           var(--ds-surface)). The 1px border is now a soft tint of the
           same family, LIGHTER than the base (var(--ds-cta-cream-3)), so it
           reads as a gentle edge, not an outline. The shared
           beige-to-peach rules above are untouched, so every
           other page keeps the site gradient. Size, shape and
           the dark label are unchanged.
           Fix #23 (Iryna, 2026-12-09 20:50): the border goes
           entirely — none at rest or hover. The pill's height is
           fixed per band under border-box, so it cannot move;
           its width is auto (content + padding), so the removed
           1px per side is returned as padding — the base band's
           1.88rem here, the >=901px band's 1.74rem in the media
           block right below — and the outer size is unchanged. */
        html body #home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary,
        html body #home#home.hero-freelance.hero-pd .hero-ctas-outside .face-cta {
          background: linear-gradient(315deg, var(--ds-cta-peach-4) 0%, var(--ds-cta-cream) 100%) !important;
          border: none !important;
          border-width: 0 !important;
          padding: 0 calc(1.88rem + 1px) !important;
        }
        @media (min-width: 901px) {
          html body #home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary,
          html body #home#home.hero-freelance.hero-pd .hero-ctas-outside .face-cta {
            padding: 0 calc(1.74rem + 1px) !important;
          }
        }
        html body #home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary:hover,
        html body #home#home.hero-freelance.hero-pd .hero-ctas-outside .face-cta:hover {
          background: linear-gradient(315deg, var(--ds-cta-peach-3) 0%, var(--ds-surface) 100%) !important;
        }
        html body #home#home.hero-freelance.hero-pd .hero-container {
          z-index: 2 !important;
        }
        /* No portrait, arc or watermark words in this hero. */
        html body #home#home.hero-freelance.hero-pd .hero-image-wrapper {
          display: none !important;
        }
        /* Ink on white. Fix #20 (Iryna, 2026-12-09 20:05): the
           headline's black is the var(--ds-ink-raised) ink at 80% opacity —
           rgba(22,22,23,0.8), which computes to rgb(69,69,69)
           on the white hero ground. It covers "Intent-driven"
           and the tail "for AI-native teams"; "design engineer"
           takes the var(--ds-warm-faint) grey at the colour rule below. */
        html body #home#home.hero-freelance.hero-pd .hero-text .hero-statement .pd-hl {
          color: var(--ds-ink) !important; font-weight: 400 !important;
          -webkit-text-fill-color: var(--ds-ink) !important; font-weight: 400 !important;
          -webkit-text-stroke-color: var(--ds-ink) !important; font-weight: 400 !important;
        }
        /* Fix #11 addition (Iryna, 2026-12-09 15:13): colour
           accents in the PD headline, size frozen at the fix #10
           values — line 2 ("product designer") is wholly brand
           peach var(--ds-peach), and in line 3 only "AI builder" is peach
           while "and" keeps the var(--ds-ink-raised) ink, as do lines 1 and 4.
           Peach spans take the own-colour 0.5px stroke treatment
           the headline spans use elsewhere. The compound selector
           outranks the ink rule above; size, weight and spacing
           do not move. */
        /* Fix #12 (Iryna, 2026-12-09 15:31): "AI builder" rendered
           PALER than "product designer" although both spans probed
           var(--ds-peach) — the nested span is not a .pd-hl, so the .pd-hl
           typography pin never reached it and the generic headline
           descendant rules (.headline-desktop/.headline-mobile *)
           set it in Cormorant Garamond at weight 300/350 instead of
           Newsreader 400. Same fill, far thinner stems: about half
           the full-strength pixels per character, so the word reads
           lighter. The peach rule below now pins the .pd-hl
           typography (family / style / weight) on BOTH peach spans,
           so the nested span renders in the same face as line 2. */
        /* Fix #14 (Iryna, 2026-12-09 16:41, her production
           screenshot): the peach words rendered visibly THICKER
           than the black words in the same headline. Cause: this
           rule's 0.5px own-colour text stroke — the black .pd-hl
           spans carry stroke-width 0, so every peach glyph grew
           by the stroke's outer half while the black glyphs did
           not (measured on the real Newsreader: about 590
           full-colour px per character for peach against about
           400 for black at 390px). The stroke width is now 0,
           exactly the black spans' treatment; colour, size and
           weight do not move. */
        /* Fix #15 (Iryna, 2026-12-09 17:28): the peach is gone
           from the PD headline — the key words ("product designer"
           on line 2, "AI builder" on line 3) now take the quiet
           silver-grey var(--ds-warm-faint), the same grey the contact section
           uses, while every other span keeps the var(--ds-ink-raised) ink.
           Treatment is unchanged: Newsreader 400, stroke-width 0,
           the fix #14 sizes, tracking and pitch. The class name
           stays historical. */
        /* Fix #16 (Iryna, 2026-12-09 18:48): the grey moves to
           the tail of the headline — "Product design engineer"
           is now all var(--ds-ink-raised) ink and "for AI-native teams"
           takes this var(--ds-warm-faint) grey; the markup moves the
           .pd-hl-peach span onto the tail phrase. Treatment
           unchanged. */
        /* Fix #17 (Iryna, 2026-12-09 19:12): the wording
           changes again - "Intent-driven design engineer for
           AI-native teams"; the colour split is unchanged
           ("Intent-driven design engineer" in the var(--ds-ink-raised) ink,
           the tail in this grey). */
        /* Fix #20 (Iryna, 2026-12-09 20:05): the grey moves
           back onto the key words — "design engineer" takes
           this var(--ds-warm-faint) (the markup moves the .pd-hl-peach span
           back onto it) and the tail returns to the headline
           ink, now rgba(22,22,23,0.8). The fix #19 hibiscus
           underline under "design engineer" is removed
           entirely; the flower colour moves to the CTA. */
        html body #home#home.hero-freelance.hero-pd .hero-text .hero-statement .pd-hl.pd-hl-peach,
        html body #home#home.hero-freelance.hero-pd .hero-text .hero-statement .pd-hl .pd-hl-peach {
          font-family: 'Newsreader', 'Source Serif 4', Georgia, serif !important;
          font-style: normal !important;
          font-weight: 400 !important;
          color: var(--ds-ink) !important;
          -webkit-text-fill-color: var(--ds-ink) !important;
          -webkit-text-stroke-width: 0px !important;
          -webkit-text-stroke-color: var(--ds-ink) !important;
          paint-order: stroke fill;
        }
        /* Subline: the testimonial BODY's treatment, mirrored
           EXACTLY (Iryna, 2026-12-09 13:19 — "See body in quote?
           That's how I want body in hero"; corrected 13:31 —
           "hero body must match quote body", asked twice). The
           first pass shipped the body's size + 2px (19px / 18px);
           Iryna rejected that, so the subline now takes the
           body's computed values with NO scaling and NO offset.
           Measured on this page (.tm-body, probed 2026-12-09):
           Plus Jakarta Sans via var(--font-body), weight 400,
           ink var(--ds-body-grey), line-height 1.65, size 17px above 640px
           and 16px at ≤640px (the ≤820 and ≤640 blocks below),
           letter-spacing -0.176px — the body's tracking is an
           inherited computed px value (index.css body -0.011em
           at 16px), identical at both of its sizes, so it is
           mirrored in px; without this pin the hero's scaled-band
           rules (-0.2px / -0.19342px) win on desktop. The full
           class chain is spelled out because desktop-band rules
           elsewhere in this file size and track the body spans
           with the same double-ID chain — this rule must outrank
           them. */
        html body #home#home.hero-section.hero-websites.hero-freelance.hero-pd .hero-frame-paragraph,
        html body #home#home.hero-section.hero-websites.hero-freelance.hero-pd .hero-frame-paragraph span,
        html body #home#home.hero-section.hero-websites.hero-freelance.hero-pd .hero-frame-paragraph .hero-body-light,
        html body #home#home.hero-section.hero-websites.hero-freelance.hero-pd .hero-frame-paragraph .hero-body-lead,
        html body #home#home.hero-section.hero-websites.hero-freelance.hero-pd .hero-frame-paragraph .hero-body-bold {
          color: var(--ds-body-grey) !important;
          -webkit-text-fill-color: var(--ds-body-grey) !important;
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif !important;
          font-weight: 400 !important;
          font-size: 17px !important;
          line-height: 1.65 !important;
          letter-spacing: -0.176px !important;
        }
        /* Secondary CTA ("See how I work") reads dark on white. */
        html body #home#home.hero-freelance.hero-pd .btn-secondary-stacked,
        html body #home#home.hero-freelance.hero-pd .btn-secondary-stacked .hero-cta-arrow {
          color: var(--ds-ink) !important;
          -webkit-text-fill-color: var(--ds-ink) !important;
        }
        /* Secondary CTA type (Iryna, 2026-12-09 12:36): the "See
           how I work" text takes the SAME font-size as the primary
           pill's label, one weight step lighter — primary 600,
           secondary 500. Both labels then dropped 2px on
           2026-12-09 12:45 (Iryna: button text 2px smaller):
           14px on desktop here, and the ≤820px block below takes
           both to 14.47px (primary label /500, secondary /400). */
        html body #home#home.hero-freelance.hero-pd .btn-secondary-stacked,
        html body #home#home.hero-freelance.hero-pd .btn-secondary-stacked .hero-cta-label {
          font-size: 14px !important;
          font-weight: 500 !important;
        }
        /* Primary CTA type (Iryna, 2026-12-09 12:45): the pill's
           label drops the same 2px as the secondary — rendered
           16px to 14px on desktop, 16.47px to 14.47px on phones.
           The shared hero rules size the label per band through
           the hero scale chain (declared 1rem at >=1201px renders
           16px; the >=1600px band declares 0.96712rem for the
           same 16px; <=600px declares 1.029375rem = 16.47px,
           chain factor 1.0). The PD overrides below
           mirror those bands at 14/16 of the declared values, so
           the rendered label lands on 14px / 14.47px. Weight,
           letter-spacing, padding and the peach gradient are
           untouched; every other hero variant keeps 16px. */
        @media (min-width: 1201px) {
          html body #home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary,
          html body #home#home.hero-freelance.hero-pd .hero-ctas-outside .face-cta,
          html body #home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary span,
          html body #home#home.hero-freelance.hero-pd .hero-ctas-outside .face-cta span {
            font-size: 0.875rem !important;
          }
        }
        @media (min-width: 1600px) {
          html body #home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary,
          html body #home#home.hero-freelance.hero-pd .hero-ctas-outside .face-cta,
          html body #home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary span,
          html body #home#home.hero-freelance.hero-pd .hero-ctas-outside .face-cta span {
            font-size: 0.846225rem !important;
          }
        }
        @media (max-width: 600px) {
          html body #home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary,
          html body #home#home.hero-freelance.hero-pd .hero-ctas-outside .face-cta,
          html body #home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary span,
          html body #home#home.hero-freelance.hero-pd .hero-ctas-outside .face-cta span {
            font-size: 0.904375rem !important;
          }
        }
        /* Primary CTA tracking (Iryna, 2026-12-09 13:21): the
           pill's label takes the secondary link's letter-spacing.
           The secondary computes 0.12em at both probed widths
           (1.68px at its 14px desktop size, 1.7364px at its
           14.47px phone size), so the primary label is pinned to
           the same 0.12em in every band — it was 0.0079em. Size,
           weight and the peach gradient are unchanged; only the
           tracking moves. */
        html body #home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary,
        html body #home#home.hero-freelance.hero-pd .hero-ctas-outside .face-cta,
        html body #home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary span,
        html body #home#home.hero-freelance.hero-pd .hero-ctas-outside .face-cta span {
          letter-spacing: 0.12em !important;
        }
        /* Header on white for this page only, so header and hero
           read as one white surface. Scoped to .pd-page; the shared
           Header component is untouched. */
        .pd-page .premium-header {
          background: var(--ds-surface) !important;
          background-color: var(--ds-surface) !important;
          border-bottom: 1px solid rgba(18, 19, 22, 0.12) !important;
          box-shadow: none !important;
          backdrop-filter: none !important;
          -webkit-backdrop-filter: none !important;
        }
        .pd-page .premium-header.header-scrolled {
          background: rgba(255, 255, 255, 0.88) !important;
          background-color: rgba(255, 255, 255, 0.88) !important;
          border-bottom: 1px solid rgba(18, 19, 22, 0.12) !important;
          box-shadow: none !important;
          backdrop-filter: blur(20px) saturate(180%) !important;
          -webkit-backdrop-filter: blur(20px) saturate(180%) !important;
        }
        .pd-page .header-spacer-desktop a span:first-child {
          color: var(--ds-ink) !important;
          -webkit-text-fill-color: var(--ds-ink) !important;
        }
        .pd-page .header-spacer-desktop a span:last-child {
          color: rgba(18, 19, 22, 0.55) !important;
          -webkit-text-fill-color: rgba(18, 19, 22, 0.55) !important;
        }
        .pd-page .header-nav-desktop .nav-link {
          color: var(--ds-ink) !important;
          -webkit-text-fill-color: var(--ds-ink) !important;
        }
        .pd-page .premium-header .mobile-brand-name {
          color: var(--ds-ink) !important;
          -webkit-text-fill-color: var(--ds-ink) !important;
        }
        .pd-page .premium-header .mobile-brand-title {
          color: rgba(18, 19, 22, 0.55) !important;
          -webkit-text-fill-color: rgba(18, 19, 22, 0.55) !important;
        }
        .pd-page .hamburger-bar {
          background-color: var(--ds-ink) !important;
        }
        /* Mobile: copy first on white, the scene below it, melting
           in from its top edge — the mock's mobile treatment. */
        @media (max-width: 820px) {
          /* Fix #15: the copy container is flex-grow 1, so on a
             taller phone the section's extra height lands between
             the buttons and the scene and the gap grows with the
             viewport. Pinning the growth keeps the button-to-scene
             gap (the margin below, in the fix #14 block) exactly
             as set at any viewport height. PD mobile only: the
             media is in flow only in this band. */
          html body #home#home.hero-freelance.hero-pd .hero-container {
            flex-grow: 0 !important;
          }
          .pd-hero-media {
            position: relative;
            /* Full-bleed like the mock: the section carries 24px
               side padding at this width, the scene cancels it. */
            width: calc(100% + 48px);
            margin-left: -24px;
            margin-right: -24px;
            /* 4:5 export: taller box so cover does not zoom-crop her. */
            height: min(118vw, 520px);
          }
          .pd-hero-fade-left {
            background: linear-gradient(to bottom,
              var(--ds-surface) 0%,
              rgba(255, 255, 255, 0.72) 6%,
              rgba(255, 255, 255, 0.42) 12%,
              rgba(255, 255, 255, 0.20) 18%,
              rgba(255, 255, 255, 0.08) 25%,
              rgba(255, 255, 255, 0.03) 33%,
              rgba(255, 255, 255, 0) 45%);
          }
          .pd-hero-fade-bottom {
            background: linear-gradient(to top,
              rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.55) 8%,
              rgba(255,255,255,0.32) 16%, rgba(255,255,255,0.16) 26%,
              rgba(255,255,255,0.06) 38%, rgba(255,255,255,0) 55%);
          }
          /* Mobile CTA row (Iryna, 2026-12-09, addition 2): the row
             aligns to the headline's left edge instead of centring,
             and the primary label drops one weight step (600 to
             500). Desktop keeps the centred row and 600. The row is
             a shrink-wrapped flex item centred by its parent, so it
             is the row's own align-self that moves it to the edge. */
          html body #home#home.hero-freelance.hero-pd .hero-ctas-outside {
            justify-content: flex-start !important;
            align-items: flex-start !important;
            align-self: flex-start !important;
          }
          /* Mobile hero air (addition 3, then Iryna's correction
             2026-12-09 12:17): the generous 156px padding overshot
             (measured header-to-headline gap 73.2px at 390 — "too
             much"); the padding drops to 119px so the visible gap
             lands at a calm ~36px. Desktop spacing is untouched. */
          html body #home#home.hero-freelance.hero-pd {
            padding-top: 119px !important;
          }
          /* Mobile headline fit (Iryna, 2026-12-09 12:17 + 12:19):
             at the desktop-flowed 38.51px the pink line overflowed
             the 342px column (507.8px wide in the sans). In the
             serif, 31px still measured 344.8px for the pink line —
             2.8px over the column — so all three lines take 30px,
             which puts the widest line at ~334px, inside the
             column with margin. (Sandbox measures use its fallback
             serif; Newsreader itself is narrower, so the fit
             holds with more air on a real device.) Same size on
             every line, nowrap kept; desktop sizes are untouched
             (this block is ≤820px). */
          html body #home#home.hero-freelance.hero-pd .hero-text .hero-statement .pd-hl {
            /* Fix #9 (Iryna, 2026-12-09 14:12): this band
               (601-820px) took 49.3px — the largest size at
               which the restructured line 3 fits the 537px
               column at 601px (98% target, real-Newsreader DOM
               probe). It was 30px, sized for the OLD line 2 in
               the 342px phone column. Phone widths <=600px
               override with a vw rate in the strut block below.
               Fix #10 (Iryna, 2026-12-09 14:31): the headline
               re-breaks into FOUR lines ("Intent-driven" /
               "product designer" / "and AI builder" /
               "for 0-1 teams"), so the longest span is now
               "product designer" (629.25 units at 100px,
               desktop-variant chain) and this band rises to the
               desktop 63px: the longest span measures ~396px
               against the 537px column at 601px. Rendering in
               this band needed one companion fix, in the
               601-820px block after this one: the desktop
               variant's lines are inline here and the PD
               nowrap pin held all of them on ONE line that
               overflowed and clipped (true at 49.3px already —
               the fix #9 probe measured span widths only and
               missed it), so the band now stacks the authored
               rows the way the 901-1099px laptop band does. */
            font-size: 63px !important;
            /* Fix #7 (Iryna, 2026-12-09 13:47): the mobile line
               spacing still read as too much air, so the span
               line-height drops from 1.0 to 0.94 in this band. On
               its own that changes nothing visible — the line box
               is set by the .headline-line strut (the h1's 1.22
               line-height over its ~31.3px font, a 38.2px pitch at
               390px) — so the ≤600px block after this one pins the
               strut to the same 30px / 0.94. Desktop keeps 1.0.
               Newsreader metrics check (real woff2, opsz 30 /
               wght 400): ascent 0.735em, descent 0.265em; line 2's
               deepest descender ('p', 0.248em) over line 3's
               tallest ascender ('f', 0.717em) sums to 0.965em
               against the 0.94em pitch — a ~0.75px graze at that
               one letter pair; every other pair clears.
               Fix #14 additions (Iryna, 2026-12-09 16:47): the
               mobile pitch tightens once more, 0.94 to 0.90 —
               the rendered per-column ink clearance at 0.94
               measured about 11.5px at 390px (pair 2-3, real
               Newsreader), so the tighter pitch keeps a wide
               margin over the 1px floor; verified on the build
               after the change. */
            line-height: 0.90 !important;
          }
          /* Mobile subline: the exact testimonial-body mirror
             holds at 17px through this band (the body itself is
             17px down to 640px); the step down to 16px lives in
             the ≤640px block after this media block, mirroring
             the body's own breakpoint. */
          html body #home#home.hero-section.hero-websites.hero-freelance.hero-pd .hero-frame-paragraph,
          html body #home#home.hero-section.hero-websites.hero-freelance.hero-pd .hero-frame-paragraph span,
          html body #home#home.hero-section.hero-websites.hero-freelance.hero-pd .hero-frame-paragraph .hero-body-light,
          html body #home#home.hero-section.hero-websites.hero-freelance.hero-pd .hero-frame-paragraph .hero-body-lead,
          html body #home#home.hero-section.hero-websites.hero-freelance.hero-pd .hero-frame-paragraph .hero-body-bold {
            font-size: 17px !important;
          }
          /* Mobile CTA text alignment (Iryna, 2026-12-09 12:17):
             the secondary link sat centred under the pill
             (align-self: center) with its text starting ~64px
             right of the primary label's text. It now starts from
             the row's left edge with an 8.2px offset — the exact
             remainder from the measurements: the primary label's
             text starts at 55.1px (24px column edge + 1px border
             + 30.08px pill padding), the link's own text sits
             22.9px inside the link's box, so 55.1 − 24 − 22.9 =
             8.2px of margin lands both labels' text on one
             vertical line (verified by probe). After the
             2026-12-09 12:36 type change (secondary label up to
             the primary's 16.47px), the link's internal text
             offset grew 0.28px, so the margin became 7.92px and
             both text starts probed equal again. After the
             2026-12-09 12:45 −2px change (both labels down to
             14.47px), the link's internal offset shrank 0.24px
             and its text started at 54.84 against the primary's
             55.08, so the margin is 8.16px and the starts probe
             equal again. */
          html body #home#home.hero-freelance.hero-pd .hero-ctas-outside .btn-secondary-stacked {
            align-self: flex-start !important;
            justify-content: flex-start !important;
            margin-left: 8.16px !important;
            font-size: 14.47px !important;
            font-weight: 400 !important;
          }
          html body #home#home.hero-freelance.hero-pd .hero-ctas-outside .btn-secondary-stacked .hero-cta-label {
            font-size: 14.47px !important;
            font-weight: 400 !important;
          }
          html body #home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary,
          html body #home#home.hero-freelance.hero-pd .hero-ctas-outside .face-cta {
            margin-left: 0 !important;
            margin-right: 0 !important;
            font-weight: 500 !important;
          }
          html body #home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary .hero-cta-label,
          html body #home#home.hero-freelance.hero-pd .hero-ctas-outside .face-cta .hero-cta-label {
            font-weight: 500 !important;
          }
        }
        /* Fix #10 companion (Iryna, 2026-12-09 14:31): in the
           601-820px band the desktop headline variant is the
           visible one, but its .headline-line elements are
           inline there (HeroFreelanceResponsive.css, 601-1200px
           block) and the PD nowrap pin then holds every line on
           ONE row that runs past the column and clips — probed
           on the pre-fix build: all spans at one top, h1 height
           a single 59.2px line at 601px. The 901-1099px laptop
           band already solves this for the same variant by
           stacking the authored rows (flex column + block
           lines); this band takes the same treatment, scoped to
           .hero-pd. The mobile variant below 601px and the
           desktop bands above 820px are untouched. */
        @media (min-width: 601px) and (max-width: 820px) {
          html body #home#home.hero-freelance.hero-pd .headline-desktop {
            display: flex !important;
            flex-direction: column !important;
          }
          html body #home#home.hero-freelance.hero-pd .headline-desktop .headline-line {
            display: block !important;
          }
          /* Fix #14: this band's letter-spacing pin (inherited
             -0.020em, tightened by 0.005em like every band);
             the nested peach span is named for the same
             reason as in the desktop bands above. */
          html body #home#home.hero-freelance.hero-pd .hero-text .hero-statement .pd-hl,
          html body #home#home.hero-freelance.hero-pd .hero-text .hero-statement .pd-hl .pd-hl-peach {
            letter-spacing: -0.025em !important;
          }
        }
        /* Fix #7 (Iryna, 2026-12-09 13:47): in the 601–820px
           band the primary pill's LABEL fell through every PD
           size override (they cover ≥1201, ≥1600 and ≤600 only)
           and landed on the tablet rule in
           HeroFreelanceResponsive.css that sets .hero-cta-label
           to 11px — while the PD secondary is pinned to 14.47px
           in the ≤820px block above. On her phone in this band
           the primary therefore rendered a full size step
           SMALLER than the secondary. The band now takes the
           same 0.904375rem (14.47px) as the ≤600px block, so the
           two labels compute equal at every width ≤820px. The
           button's own 14px in this band is raised with it,
           mirroring the ≤600px block's button + span pairing. */
        @media (min-width: 601px) and (max-width: 820px) {
          html body #home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary,
          html body #home#home.hero-freelance.hero-pd .hero-ctas-outside .face-cta,
          html body #home#home.hero-freelance.hero-pd .hero-ctas-outside .prefooter-btn-primary span,
          html body #home#home.hero-freelance.hero-pd .hero-ctas-outside .face-cta span {
            font-size: 0.904375rem !important;
          }
        }
        /* Fix #7 strut companion (see the line-height note in the
           ≤820px block above): at phone widths the headline's
           line box is the .headline-line strut, not the span's
           own line-height — the h1 carries an inline 1.22
           line-height over a ~31.3px inherited font, which held
           the pitch at 38.2px no matter what the span declared.
           Pinning the line element to the span's own 30px /
           0.94 gives a true 28.2px pitch (before the hero
           statement's 1.0248 zoom, ~28.9px rendered). Scoped to
           ≤600px, the stacked-lines phone layout; the 601–820px
           tablet flow keeps its own geometry.
           Fix #9 (2026-12-09 14:12): both pins move from the
           flat 30px to 7.3vw — the largest rate at which the
           restructured line 3 fits the phone column (viewport
           minus 48px) at 98% across 360-600px: 28.5px at 390,
           31.4px at 430, 43.8px at 600. The strut tracks the
           span size so the 0.94 pitch scales with it. Canvas
           ink test on the real Newsreader at 28.47px / 0.94:
           minimum gap +1px (pair 2-3), +7px (pair 1-2) — no
           collision, the same clearance fix #7 shipped.
           Fix #10 (Iryna, 2026-12-09 14:31 — "make headline
           bigger even if becomes 4 lines, it's just too
           small"): with the four-line break the longest line
           is "product designer" (685.77 units at 100px on the
           mobile chain), whose geometric ceiling here is
           ~12.4vw (48px at 390). Both pins take 10.26vw —
           40.0px at 390, 36.9px at 360, 44.1px at 430, 61.6px
           at 600 — so the headline reads as a headline while
           the longest line keeps ~18% air in the column
           (274px of 342px at 390). The strut tracks the span
           size so the 0.94 pitch scales with it. */
        @media (max-width: 600px) {
          html body #home#home.hero-freelance.hero-pd .headline-line {
            font-size: 10.26vw !important;
            /* Fix #14 additions: pitch 0.94 to 0.90, matching
               the span pin in the ≤820px block above. */
            line-height: 0.90 !important;
          }
          html body #home#home.hero-freelance.hero-pd .hero-text .hero-statement .pd-hl,
          html body #home#home.hero-freelance.hero-pd .hero-text .hero-statement .pd-hl .pd-hl-peach {
            font-size: 10.26vw !important;
            line-height: 0.90 !important;
            /* Fix #14: this band inherited +0.005em of
               letter-spacing; tightened by 0.005em it lands
               on zero. */
            letter-spacing: 0px !important;
          }
        }
        /* Fix #14 additions (Iryna, 2026-12-09 16:47): tighten
           the mobile stack and double the air under the buttons.
           Measured at 390px before: the headline-to-subline gap
           is the subline's margin-top, 20.16px; the
           subline-to-buttons gap is the CTA row's margin-top,
           34.776px; the secondary-button-to-scene gap measured
           112.32px (the hero container's empty tail below the
           copy on a tall viewport — the scene's own margin-top
           is 0, and at a phone-height viewport the section no
           longer stretches, so the tail collapses and the
           scene all but touches the buttons). Each stack gap
           loses a quarter. For the scene gap, Iryna's word is
           exactly double: the margin below is sized so the
           rendered button-to-scene gap lands on 224.64px —
           twice the measured 112.32px — at phone height, where
           it no longer depends on the viewport. The 601-820px
           band's own margins (28px / 36px) lose the same
           quarter; its button-to-scene gap is 0 and stays 0. */
        @media (max-width: 600px) {
          html body #home#home.hero-section.hero-websites.hero-freelance.hero-pd .hero-frame-paragraph {
            margin-top: 15.12px !important;
          }
          html body #home#home.hero-freelance.hero-pd .hero-ctas-outside {
            margin-top: 26.08px !important;
          }
          /* Fix #15 (Iryna, 2026-12-09 17:28, screenshot): the
             fix #14 doubling was measured to the media BOX and
             overshot — on her phone the doubled 224.63px box gap
             reads as a huge white void above the scene. Her word
             was the gap as she sees it: button to where the photo
             visibly begins through its top fade. Measured on the
             pre-fix-#14 build at 390x844, that visible gap was
             9px (box gap -3.2px plus 12.2px of fade before photo
             content is visibly non-white); doubled, the target
             visible gap is 18px. This margin lands the box gap
             at about 4.3px, so the visible gap measures 18px. */
          html body #home#home.hero-freelance.hero-pd .pd-hero-media {
            margin-top: 7.5px !important;
          }
        }
        @media (min-width: 601px) and (max-width: 820px) {
          html body #home#home.hero-section.hero-websites.hero-freelance.hero-pd .hero-frame-paragraph {
            margin-top: 21px !important;
          }
          html body #home#home.hero-freelance.hero-pd .hero-ctas-outside {
            margin-top: 27px !important;
          }
        }
        /* Fix #14 additions 6-7 (Iryna, 2026-12-09 17:14):
           HOMEPAGE hero only — the section compound carries
           :not(.hero-pd), and the websites / tools variants do
           not carry .hero-freelance at all, so nothing here can
           reach another page. Item 6: the homepage headline's
           line-height grows 5% relative on mobile (her
           correction: mobile only, desktop untouched; the PD
           headline keeps the pitch set above). Measured
           computed ratios before: at 390px the h1 and its
           direct spans sit at 1.26, the line strut at 1.17,
           the spans inside a line at 1.205; at 601-820px the
           h1 is 1.26 and everything in the desktop-variant
           lines is 1.08. Each pin below is its band's value
           times 1.05. */
        /* Fix #17 (Iryna, 2026-12-09 19:12): the +5% read too
           loose on her phone - every pin in the two mobile
           blocks below is its fix #14 value times 0.90
           (1.323 -> 1.1907, 1.2285 -> 1.10565,
           1.26525 -> 1.138725, 1.134 -> 1.0206).
           Desktop untouched. */
        /* Fix #22 (Iryna, 2026-12-09 20:33): a tiny bit closer
           again - every pin in the two mobile blocks below is
           its fix #17 value times 0.98 (1.1907 -> 1.166886,
           1.10565 -> 1.083537, 1.138725 -> 1.115951,
           1.0206 -> 1.000188). Desktop untouched. */
        @media (max-width: 600px) {
          html body #home#home.hero-freelance:not(.hero-pd) .hero-text .hero-statement {
            line-height: 1.166886 !important;
          }
          html body #home#home.hero-freelance:not(.hero-pd) .hero-text .headline-mobile {
            line-height: 1.166886 !important;
          }
          html body #home#home.hero-freelance:not(.hero-pd) .hero-text .headline-line {
            line-height: 1.083537 !important;
          }
          html body #home#home.hero-freelance:not(.hero-pd) .hero-text .headline-line * {
            line-height: 1.115951 !important;
          }
        }
        @media (min-width: 601px) and (max-width: 820px) {
          html body #home#home.hero-freelance:not(.hero-pd) .hero-text .hero-statement {
            line-height: 1.166886 !important;
          }
          html body #home#home.hero-freelance:not(.hero-pd) .hero-text .headline-desktop,
          html body #home#home.hero-freelance:not(.hero-pd) .hero-text .headline-desktop *,
          html body #home#home.hero-freelance:not(.hero-pd) .hero-text .headline-line,
          html body #home#home.hero-freelance:not(.hero-pd) .hero-text .headline-line * {
            line-height: 1.000188 !important;
          }
        }
        /* Subline at ≤640px: the testimonial body steps down
           to 16px at this width, and the exact mirror steps
           with it — 16px, no offset. */
        @media (max-width: 640px) {
          html body #home#home.hero-section.hero-websites.hero-freelance.hero-pd .hero-frame-paragraph,
          html body #home#home.hero-section.hero-websites.hero-freelance.hero-pd .hero-frame-paragraph span,
          html body #home#home.hero-section.hero-websites.hero-freelance.hero-pd .hero-frame-paragraph .hero-body-light,
          html body #home#home.hero-section.hero-websites.hero-freelance.hero-pd .hero-frame-paragraph .hero-body-lead,
          html body #home#home.hero-section.hero-websites.hero-freelance.hero-pd .hero-frame-paragraph .hero-body-bold {
            font-size: 16px !important;
          }
        }

        /* Fast polish 2026-12-09 (Iryna): main hero letter-spacing
           slightly up; PD desktop subline + See how I work +2px. */
        html body #home#home.hero-freelance:not(.hero-pd) .hero-statement .headline-desktop *,
        html body #home#home.hero-freelance:not(.hero-pd) .hero-statement .headline-mobile * {
          letter-spacing: 0em !important;
        }
        @media (min-width: 901px) {
          html body #home#home.hero-freelance:not(.hero-pd) .hero-frame-paragraph .hero-body-lead {
            letter-spacing: 0.026em !important;
          }
          html body #home#home.hero-section.hero-websites.hero-freelance.hero-pd .hero-frame-paragraph .hero-body-desktop .hero-body-lead {
            font-size: 19px !important;
          }
          html body #home#home.hero-freelance.hero-pd .btn-secondary-stacked,
          html body #home#home.hero-freelance.hero-pd .btn-secondary-stacked .hero-cta-label {
            font-size: 16px !important;
          }
        }
        @media (max-width: 900px) {
          html body #home#home.hero-freelance:not(.hero-pd) .hero-frame-paragraph .hero-body-mobile .hero-body-lead {
            letter-spacing: 0.012em !important;
          }
        }

        /* Fast polish 2026-12-09 (Iryna): PD hero headline,
           subline and buttons 10% left from the previous +5vw
           position on desktop (net -5vw): PD keeps its 110px
           inner-frame offset below 1700 minus 5vw; at 1700+
           the shift is a plain -5vw. Mainpage/mobile untouched. */
        @media (min-width: 1201px) and (max-width: 1699px) {
          html body #home#home.hero-freelance.hero-pd .hero-text,
          html body #home#home.hero-freelance.hero-pd .hero-ctas { translate: calc(110px - 5vw) 0 !important; }
        }
        @media (min-width: 1700px) {
          html body #home#home.hero-freelance.hero-pd .hero-text,
          html body #home#home.hero-freelance.hero-pd .hero-ctas { translate: -5vw 0 !important; }
        }
      `}</style>

      <div className="container hero-container" style={{ position: 'relative' }}>
        {/* Left side (now visually Left): Content, Headline frame, and CTAs */}
        <div className="hero-content" style={{ position: 'relative' }}>
          <div className="hero-copy-motion" style={{ position: 'relative', zIndex: 1 }}>
            <div className="hero-name-group" style={{ position: 'relative', maxWidth: '100%' }}>
              <div
                className="hero-text"
              >
                <h1 className="hero-statement hero-statement-anim" style={{ display: 'flex', flexDirection: 'column', gap: '0px', lineHeight: '1.22', color: 'rgba(255, 255, 255, 0.8)', WebkitTextFillColor: 'rgba(255, 255, 255, 0.8)' }}>
                  {/* Desktop Headline (3 lines) */}
                  <span className="headline-desktop">
                    {isHire ? (
                      null
                    ) : isWebsites ? (
                      <>
                        <span className="headline-line">
                          <span className="headline-desktop-serif-normal">Custom</span>{' '}
                          <strong className="headline-desktop-accent">websites</strong>
                        </span>
                        <span className="headline-line headline-supporting">
                          <strong className="headline-desktop-accent headline-websites-pink" style={{ fontStyle: 'italic' }}>designed</strong>{' '}
                          <strong className="headline-desktop-accent">&amp;</strong>{' '}
                          <strong className="headline-desktop-accent headline-websites-pink" style={{ fontStyle: 'italic' }}>built</strong>{' '}
                          <span className="headline-desktop-serif-normal">around</span>
                        </span>
                        <span className="headline-line headline-supporting">
                          <span className="headline-desktop-serif-normal">one business <span className="headline-dash">&mdash;</span></span>{' '}
                          <em className="headline-desktop-serif headline-websites-yours">yours.</em>
                        </span>
                      </>
                    ) : isTools ? (
                      <span className="headline-line">
                        <span className="headline-desktop-serif-normal">Repetitive work, turned into a tool your team runs in a minute.</span>
                      </span>
                    ) : isProductDesigner ? (
                      <>
                        <span className="headline-line">
                          <span className="pd-hl">Product <span className="pd-hl-peach">designer</span></span>
                        </span>
                        <span className="headline-line">
                          <span className="pd-hl">for AI-native teams</span>
                        </span>
                      </>
                    ) : isFreelance ? (
                      <>
                        <span className="headline-line">
                          <span className="headline-desktop-serif">Custom <span className="headline-websites-pink">websites</span></span>{' '}
                          <span className="headline-desktop-serif-normal headline-websites-pink">&amp;</span>
                        </span>
                        <span className="headline-line">
                          <span className="headline-desktop-serif headline-websites-pink">AI solutions</span><span className="headline-freelance-punctuation">,</span>{' '}
                          <span className="headline-desktop-serif-normal">built around</span>
                        </span>
                        <span className="headline-line">
                          <span className="headline-desktop-serif-normal">one business <span className="headline-dash headline-freelance-dash">&mdash;</span></span>{' '}
                          <em className="headline-desktop-serif headline-websites-yours">yours.</em>
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="headline-line">
                          <span className="headline-desktop-serif-normal">Custom</span>{' '}
                          <strong className="headline-desktop-accent">websites,</strong>
                        </span>
                        <span className="headline-line">
                          <strong className="headline-desktop-accent">apps,</strong>{' '}
                          <strong className="headline-desktop-accent">and</strong>{' '}
                          <strong className="headline-desktop-accent">workflows.</strong>
                        </span>
                      </>
                    )}
                    {!isWebsites && !isTools && !isFreelance && !isProductDesigner && (
                      <span className="headline-line">
                        {isHire ? (
                          <>
                            <span className="headline-desktop-serif-normal">From problem &mdash;</span>
                          </>
                        ) : (
                          <>
                            <span className="headline-desktop-serif-normal">Built for one business &mdash;</span>{' '}
                            <em className="headline-desktop-serif">yours.</em>
                          </>
                        )}
                      </span>
                    )}
                    {isHire && (
                      <>
                        <span className="headline-line">
                          <span className="headline-desktop-serif-normal">to </span>
                          <em className="headline-desktop-serif-accent">designed and built</em>
                        </span>
                        <span className="headline-line">
                          <span className="headline-desktop-serif-normal">solution.</span>
                        </span>
                      </>
                    )}
                  </span>

                  {/* Mobile Headline (4 lines, left-aligned) */}
                  <span className="headline-mobile" style={{ gap: '0px', lineHeight: 1.02 }}>
                    {isHire ? (
                      null
                    ) : isWebsites ? (
                      <>
                        <span className="headline-line">
                          <span className="headline-mobile-serif-normal headline-mobile-white">Custom</span>{' '}
                          <strong className="headline-mobile-accent headline-mobile-white">websites</strong>
                        </span>
                        <span className="headline-line headline-supporting">
                          <strong className="headline-mobile-accent headline-websites-pink" style={{ fontStyle: 'italic' }}>designed</strong>{' '}
                          <strong className="headline-mobile-accent headline-mobile-white">&amp;</strong>{' '}
                          <strong className="headline-mobile-accent headline-websites-pink" style={{ fontStyle: 'italic' }}>built</strong>
                        </span>
                        <span className="headline-line headline-supporting">
                          <span className="headline-mobile-serif-normal headline-mobile-white">around one</span>
                        </span>
                        <span className="headline-line headline-supporting">
                          <span className="headline-mobile-serif-normal headline-mobile-white">business <span className="headline-dash">&mdash;</span></span>{' '}
                          <em className="headline-mobile-serif headline-mobile-white headline-websites-yours">yours.</em>
                        </span>
                      </>
                    ) : isTools ? (
                      <span className="headline-line">
                        <span className="headline-mobile-serif-normal headline-mobile-white">Repetitive work, turned into a tool your team runs in a minute.</span>
                      </span>
                    ) : isProductDesigner ? (
                      <>
                        <span className="headline-line">
                          <span className="pd-hl">Product <span className="pd-hl-peach">designer</span><br />for AI-native teams</span>
                        </span>
                      </>
                    ) : isFreelance ? (
                      <span className="headline-line">
                        <span className="headline-mobile-serif-normal headline-mobile-white">
                          <span className="headline-mobile-serif">Custom <span className="headline-websites-pink">websites</span></span>{' '}
                          <span className="headline-websites-pink">&amp;</span>{' '}
                          <span className="headline-mobile-serif headline-websites-pink">AI solutions</span><span className="headline-freelance-punctuation">,</span>{' '}
                          built around one business <span className="headline-dash headline-freelance-dash">&mdash;</span>{' '}
                          <em className="headline-mobile-serif headline-mobile-white headline-websites-yours headline-freelance-italic">yours.</em>
                        </span>
                      </span>
                    ) : (
                      <>
                        <span className="headline-line">
                          <span className="headline-mobile-serif-normal">Custom</span>{' '}
                          <strong className="headline-mobile-accent">websites,</strong>
                        </span>
                        <span className="headline-line">
                          <strong className="headline-mobile-accent">apps,</strong>{' '}
                          <strong className="headline-mobile-accent">and</strong>{' '}
                          <strong className="headline-mobile-accent">workflows.</strong>
                        </span>
                      </>
                    )}
                    {isHire ? (
                      <>
                        <span className="headline-line">
                          <span className="headline-mobile-serif-normal">From problem &mdash;</span>
                        </span>
                        <span className="headline-line">
                          <span className="headline-mobile-serif-normal">to </span>
                          <em className="headline-mobile-serif-accent">designed and built</em>
                        </span>
                        <span className="headline-line">
                          <span className="headline-mobile-serif-normal">solution.</span>
                        </span>
                      </>
                    ) : isWebsites || isTools || isFreelance || isProductDesigner ? null : (
                      <>
                        <span className="headline-line">
                          <span className="headline-mobile-serif-normal">Built for one</span>
                        </span>
                        <span className="headline-line">
                          <span className="headline-mobile-serif-normal">business &mdash;</span>{' '}
                          <em className="headline-mobile-serif">yours.</em>
                        </span>
                      </>
                    )}
                  </span>
                </h1>
                <p className="hero-frame-paragraph hero-paragraph-anim" style={{ marginTop: '1.7rem', fontSize: '1.395rem', lineHeight: '1.75', color: 'var(--header-title-color)', WebkitTextFillColor: 'var(--header-title-color)', fontWeight: 300, opacity: 1, textWrap: 'pretty' }}>
                  {isHire ? (
                    <>
                      <span className="hero-body-desktop">
                        <span className="hero-body-row hero-body-light" style={{ fontWeight: 400 }}>I scope the problem, design the experience, and ship a working product —<br />then iterate with the people who use it. <span className="hero-body-finish"><strong className="hero-body-bold">Everything below is live,</strong> <span className="hero-body-light">not a mockup.</span></span></span>
                      </span>
                      <span className="hero-body-mobile">
                        <span className="hero-body-mobile-text hero-body-light">I scope the problem, design the experience, and ship a working product — then iterate with the people who use it.</span>{' '}
                        <span className="hero-body-finish"><strong className="hero-body-bold">Everything below is live,</strong>{' '}<span className="hero-body-light">not a mockup.</span></span>
                      </span>
                    </>
                  ) : isWebsites ? (
                    <>
                      <span className="hero-body-desktop">
                        <span className="hero-body-row hero-body-light" style={{ fontWeight: 400 }}><span className="hero-body-lead">Need your first website, or stuck with one that undersells you?</span><br /><strong className="hero-body-bold">I build what fixes it, so you don&rsquo;t have to.</strong></span>
                      </span>
                      <span className="hero-body-mobile">
                        <span className="hero-body-mobile-text hero-body-light">
                          <span className="hero-body-mobile-row hero-body-lead">Need your first website, or stuck with one that undersells you?</span>
                          <strong className="hero-body-bold">I build what fixes it, so you don’t have to.</strong>
                        </span>
                      </span>
                    </>
                  ) : isTools ? (
                    <>
                      <span className="hero-body-desktop">
                        <span className="hero-body-row hero-body-light" style={{ fontWeight: 400 }}>Got a report, a form, or a follow-up that eats your week? I build the tool that does it the same way every time, so you don’t have to.</span>
                      </span>
                      <span className="hero-body-mobile">
                        <span className="hero-body-mobile-text hero-body-light">Got a report, a form, or a follow-up that eats your week? I build the tool that does it the same way every time, so you don’t have to.</span>
                      </span>
                    </>
                  ) : isProductDesigner ? (
                    <>
                      <span className="hero-body-desktop">
                        <span className="hero-body-row hero-body-light" style={{ fontWeight: 400 }}>
                          <span className="hero-body-lead">Research, design and build for teams creating products for the AI era.<br />From messy problem to solution — through live builds and design in code.</span>
                        </span>
                      </span>
                      <span className="hero-body-mobile">
                        <span className="hero-body-mobile-text hero-body-light">
                          <span className="hero-body-mobile-row hero-body-lead">Research, design and build for teams creating products for the AI era. From messy problem to solution — through live builds and design in code.</span>
                        </span>
                      </span>
                    </>
                  ) : isFreelance ? (
                    <>
                      <span className="hero-body-desktop">
                        <span className="hero-body-row hero-body-light" style={{ fontWeight: 400 }}>
                          <span className="hero-body-lead">For owners whose hands are full running the business. I take your problem, design and build a solution for it end-to-end.</span>
                        </span>
                      </span>
                      <span className="hero-body-mobile">
                        <span className="hero-body-mobile-text hero-body-light">
                          <span className="hero-body-mobile-row hero-body-lead">For owners whose hands are full running the business. I take your problem, design and build a solution for it end-to-end.</span>
                        </span>
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="hero-body-desktop">
                        <span className="hero-body-row hero-body-light" style={{ fontWeight: 400 }}>Got a dated site that undersells you, a task that eats your week, a process held together by spreadsheets? <span className="hero-body-finish"><strong className="hero-body-bold">I build what fixes it,</strong> <span className="hero-body-light">so you don&rsquo;t have to.</span></span></span>
                      </span>
                      <span className="hero-body-mobile">
                        <span className="hero-body-mobile-text hero-body-light">Got a dated site that undersells you, a task that eats your week, a process held together by spreadsheets?</span>{' '}
                        <span className="hero-body-finish"><strong className="hero-body-bold">I build what fixes it,</strong>{' '}<span className="hero-body-light">so you don’t have to.</span></span>
                      </span>
                    </>
                  )}
                </p>
              </div>

              {/* CTAs: left-aligned with headline */}
              <div
                className="hero-ctas hero-ctas-outside hero-ctas-anim"
                style={{ 
                  width: '100%', 
                  maxWidth: '100%',
                  display: 'flex', 
                  justifyContent: 'flex-start', 
                  alignItems: 'center', 
                  gap: '1.5rem', 
                  marginTop: '3.51rem'
                }}
              >
                {(isFreelance || isProductDesigner) ? (
                  <div className="hero-primary-cta-stack">
                    <a
                      href="#contact"
                      onClick={(e) => { e.preventDefault(); openContact(); }}
                      className="btn prefooter-btn-primary face-cta"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}
                    >
                      <span className="hero-cta-label">{isProductDesigner ? 'Send me a message' : 'Tell me what you need built'}</span>
                      {isProductDesigner ? (
                        <svg className="hero-cta-arrow" aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'inherit', flexShrink: 0 }}>
                          <line x1="6" y1="18" x2="18" y2="6"></line>
                          <polyline points="8 6 18 6 18 16"></polyline>
                        </svg>
                      ) : (
                        <svg className="hero-cta-arrow" aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'translateY(-0.5px)' }}>
                          <line x1="7" y1="17" x2="17" y2="7"></line>
                          <polyline points="7 7 17 7 17 17"></polyline>
                        </svg>
                      )}
                    </a>
                  </div>
                ) : (
                  <a
                    href="#contact"
                    onClick={(e) => { e.preventDefault(); openContact(); }}
                    className="btn prefooter-btn-primary face-cta"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', ...(isHire ? { minWidth: '272px' } : {}) }}
                  >
                    <span className="hero-cta-label">{isHire ? 'GET IN TOUCH' : isWebsites ? 'TELL ME ABOUT YOUR WEBSITE' : isTools ? 'TELL ME ABOUT YOUR ROUTINE' : 'SEND YOUR PROBLEM MY WAY'}</span>
                    <svg className="hero-cta-arrow" aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'translateY(-0.5px)' }}>
                      <line x1="7" y1="17" x2="17" y2="7"></line>
                      <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                  </a>
                )}
                <a href={isProductDesigner ? '#selected-work' : isTools ? '#two-tools-one-app' : isFreelance ? '#how-it-works' : '#cases'} className="btn btn-secondary btn-secondary-stacked" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                  <span className="hero-cta-label">{isProductDesigner ? 'See my work' : isWebsites ? 'SEE RECENT PROJECTS' : isFreelance ? 'See how I work' : 'SEE WHAT I’VE BUILT'}</span>{isProductDesigner ? null : (
                    <>
                      {' '}
                      <span className="arrow hero-cta-arrow" aria-hidden="true" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>↓</span>
                    </>
                  )}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right side (now visually Right): Image with Concentric Geometric Rings & Hugging Labels */}
        <div className="hero-image-wrapper">
          <div className="hero-image-container" style={{ position: 'relative', zIndex: 2 }}>
            {isTools ? (
              <div className="hero-image hero-tools-image-space" aria-hidden="true" />
            ) : (
              <img src={heroVisualSrc} alt={heroVisualAlt} className="hero-image" style={{ position: 'relative', zIndex: 2 }} />
            )}
            {(isFreelance || isProductDesigner) ? (
              <svg className="hero-portrait-arc" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
                <path d="M 12.08 18.18 A 49.5 49.5 0 1 1 23.04 91.51" fill="none" stroke="rgba(201, 206, 214, 0.18)" strokeWidth="1" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
              </svg>
            ) : null}
            {(isFreelance || isProductDesigner) ? (
              /* Decorative watermark words (WCAG 2.2 AA, chart row 38):
                 pure decoration at 12% opacity — hidden from assistive
                 tech so they don't read as stray words. */
              <div className="hero-watermark-words" ref={wmRef} aria-hidden="true">
                <span className="hero-wm hero-wm-strategy">strategy</span>
                <span className="hero-wm hero-wm-design">design</span>
                <span className="hero-wm hero-wm-build">build</span>
              </div>
            ) : null}
          </div>

          <span className="hero-hover-surface" aria-hidden="true"></span>
        </div>
        {isWebsites ? (
          <div className="hero-static-quote-card" aria-label="I’m now receiving calls every day from potential clients.">
            <p>“I’m now receiving calls every day from potential clients.”</p>
            <small>Isabelle Guertin, Insurance Claims Expert</small>
          </div>
        ) : null}
      </div>
      {isProductDesigner ? (
        <>
          <div className="pd-hero-media">
            <video ref={heroVideoRef} muted loop playsInline preload="metadata" poster="/assets/hero-typing-sdr-white-v3-poster.jpg" aria-label="Illustrated Iryna typing at her laptop">
              <source src="/assets/hero-typing-sdr-white-v3.webm" type="video/webm" />
              <source src="/assets/hero-typing-sdr-white-v3.mp4" type="video/mp4" />
            </video>
            <div className="pd-hero-white-overlay" aria-hidden="true"></div>
            <div className="pd-hero-fade-left" aria-hidden="true"></div>
            <div className="pd-hero-fade-bottom" aria-hidden="true"></div>
          </div>
          {/* Sea arch window (Iryna 2026-12-28, markers
              pd-sea-arch-1228, pd-sea-arch-video-1228): quiet
              arched sea view behind the desk scene. Generated
              video, regenerated from scratch in the same pale
              style: only the sheer curtain blows naturally, out
              past the arch's left edge toward her head; the sea
              is pixel-still (moving water can make users sick).
              Styling and tokens live in the product-designer
              page layer. */}
          <div className="pd-sea-arch" aria-hidden="true">
            <video ref={archVideoRef} className="pd-sea-arch-video" muted loop playsInline preload="metadata" poster="/assets/pd-sea-arch-curtain-natural-2s-slow-1228-poster.jpg">
              <source src="/assets/pd-sea-arch-curtain-natural-2s-slow-1228.mp4" type="video/mp4" />
            </video>
          </div>
        </>
      ) : null}
      <div className="hero-bottom-hairline-line"></div>
    </section>
  );
}

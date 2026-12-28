'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import './Header.css';

export default function Header() {
  const pathname = usePathname();
  /* Fix #16 (Iryna, 2026-12-09 18:48): the under-name line no
     longer carries her title — it reads "Montreal · remote",
     the two words separated by a middle dot. The Product
     Designer page keeps its lowercase slash styling; every
     other page keeps the title-case slash styling. */
  const brandTitle = pathname === '/product-designer'
    ? '/ Montreal · remote /'
    : '/ Montreal · Remote /';
  const isPd = pathname === '/product-designer';
  const casesHref = isPd ? '#selected-work' : '/#selected-work';
  const contactHref = pathname === '/' || isPd ? '#contact-form' : '/#contact-form';
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isCasesActive, setIsCasesActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Transition when user scrolls down (e.g. past top hero area, ~80px)
      if (window.scrollY > 80) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (pathname !== '/') {
      setIsCasesActive(false);
      return;
    }

    const casesSection = document.getElementById('selected-work');
    if (!casesSection || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsCasesActive(entry.isIntersecting),
      { rootMargin: '-20% 0px -55% 0px', threshold: 0 },
    );
    observer.observe(casesSection);

    return () => observer.disconnect();
  }, [pathname]);

  return (
    <header className={`premium-header ${isScrolled ? 'header-scrolled' : ''}`}>
      <style>{`
        .premium-header,
        .v2-theme .premium-header {
          background: var(--ds-ink) !important;
          background-color: var(--ds-ink) !important;
          border-bottom: 1px solid rgba(209, 213, 219, 0.2) !important;
          box-shadow: none !important;
          backdrop-filter: none !important;
          -webkit-backdrop-filter: none !important;
          transition: background 0.25s ease, backdrop-filter 0.25s ease, -webkit-backdrop-filter 0.25s ease, box-shadow 0.25s ease, border-bottom 0.25s ease !important;
        }
        .premium-header.header-scrolled,
        .v2-theme .premium-header.header-scrolled {
          background: rgba(18, 19, 22, 0.80) !important;
          background-color: rgba(18, 19, 22, 0.80) !important;
          border-bottom: 1px solid rgba(209, 213, 219, 0.25) !important;
          box-shadow: 0 4px 24px rgba(0, 0, 0, 0.25) !important;
          backdrop-filter: blur(20px) saturate(180%) !important;
          -webkit-backdrop-filter: blur(20px) saturate(180%) !important;
        }
        .v2-theme .premium-header .mobile-brand-title {
          color: rgba(201, 206, 214, 0.77) !important;
          -webkit-text-fill-color: rgba(201, 206, 214, 0.77) !important;
        }
        .v2-theme .header-spacer-desktop a span:first-child {
          color: var(--ds-header-line) !important;
          -webkit-text-fill-color: var(--ds-header-line) !important;
        }
        .v2-theme .header-spacer-desktop a span:last-child {
          color: rgba(201, 206, 214, 0.77) !important;
          -webkit-text-fill-color: rgba(201, 206, 214, 0.77) !important;
        }
        .mobile-brand-title {
          color: rgba(201, 206, 214, 0.77) !important;
          -webkit-text-fill-color: rgba(201, 206, 214, 0.77) !important;
        }
        .v2-theme .header-nav-desktop,
        .header-nav-desktop {
          gap: 1.75rem !important; /* Less generous spacing between links */
        }
        .nav-link.active::after,
        .drawer-link.active::after {
          transform: scaleX(1);
        }
        @media (max-width: 900px) {
          .premium-header {
            padding-left: 1rem !important;
            padding-right: 1rem !important;
            padding-top: 0.85rem !important;
            padding-bottom: 0.85rem !important;
            height: 4rem !important;
            min-height: 4rem !important;
            display: flex !important;
            align-items: center !important;
            justify-content: space-between !important;
          }
          .mobile-header-right {
            order: -1 !important;
            position: absolute !important;
            left: 1.25rem !important;
            top: 50% !important;
            transform: translateY(-50%) !important;
            margin: 0 !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            z-index: 10 !important;
          }
          .mobile-header-right .hamburger-btn {
            transform: scale(1.2) !important;
            transform-origin: center center !important;
            padding: 0.35rem !important;
            margin: 0 !important;
          }
          .mobile-header-left {
            position: absolute !important;
            right: 1.25rem !important;
            left: auto !important;
            top: 50% !important;
            transform: translateY(-50%) !important;
          }
        }
        @media (max-width: 900px) {
          @keyframes mobileHeaderReveal {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }
          @keyframes mobileHeaderLineReveal {
            from {
              border-bottom-color: rgba(209, 213, 219, 0);
            }
            to {
              border-bottom-color: rgba(209, 213, 219, 0.2);
            }
          }
          .premium-header {
            opacity: 1 !important;
            transform: none !important;
            animation: mobileHeaderLineReveal 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.02s both !important;
          }
          .mobile-header-right .hamburger-btn {
            animation: mobileHeaderReveal 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.02s both !important;
          }
          .mobile-header-left .mobile-brand-link {
            animation: mobileHeaderReveal 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.06s both !important;
          }
        }
        @media (max-width: 900px) and (prefers-reduced-motion: reduce) {
          .premium-header,
          .mobile-header-right .hamburger-btn,
          .mobile-header-left .mobile-brand-link {
            animation: none !important;
            opacity: 1 !important;
            filter: none !important;
          }
        }
        .header-center-empty { display: flex; align-items: center; justify-content: center; }
        /* Header width follows Header.css, which is built to match the hero
           container exactly. Iryna asked for a narrower boutique header on
           2026-12-01 and then for hero alignment on 2026-12-02 — the
           alignment request wins, so the boutique override is gone.
           One correction at ≥1700px: the page scales up there and the hero
           counter-scales, so the header box must stay at the 1267.2px step
           (its rendered width then equals the hero container's rendered
           width); the Header.css ≥1700 step to 1393.92px double-applies
           the scale and pushes the header wider than the hero. */
        @media (min-width: 1700px) {
          .v2-theme .header-inner-wrapper {
            /* 1267.2px matched the hero exactly; widened on large screens
               (Iryna, 2026-12-02, mockup) to match the widened hero —
               solved from measured rendered edges at 1920px. */
            max-width: 1536px !important;
            padding: 0 1.76rem !important;
          }
        }
        `}</style>
      <div className="header-inner-wrapper">
        {/* Left side (Desktop): Name and Title */}
        <div className="header-spacer-desktop">
          <a href="/" aria-label="Home" style={{ textDecoration: 'none', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ 
              fontFamily: 'var(--font-heading), -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif', 
              fontSize: '13.8px', 
              fontWeight: 500, 
              color: 'var(--header-brand-color, #e2e4e9)',
              letterSpacing: '0.04em', 
              lineHeight: '1.2'
            }}>
              IRYNA SHEREMETA
            </span>
            <span className="header-brand-title" style={{ 
              fontFamily: 'var(--font-heading), -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif', 
              fontSize: '13.65px', 
              fontWeight: 400, 
              color: 'var(--header-title-color, rgba(201, 206, 214, 0.77))',
              lineHeight: '1.2', 
              letterSpacing: '0.03em' 
            }}>
              {brandTitle}
            </span>
          </a>
        </div>

        {/* Center (Desktop): Empty */}
        <div className="header-center-empty"></div>

        {/* Right side (Desktop): Nav links */}
        <nav className="header-nav header-nav-desktop" style={{ marginLeft: 'auto', marginRight: '0', justifyContent: 'flex-end', alignItems: 'center' }}>
          <a href={casesHref} className={`nav-link${isCasesActive ? ' active' : ''}`}>CASES</a>
          <a href="/#packages" className="nav-link">SERVICES</a>
          <a href="/about" className={`nav-link${pathname === '/about' ? ' active' : ''}`}>ABOUT</a>
          <a href={contactHref} className="nav-link">CONTACT</a>
        </nav>
      </div>

      {/* Mobile Header Elements: Name and Title on Left, Menu on Right */}
      <div className="mobile-header-left">
        <a href="/" aria-label="Home" className="mobile-brand-link">
          <span className="mobile-brand-name">IRYNA SHEREMETA</span>
          <span className="mobile-brand-title">{brandTitle}</span>
        </a>
      </div>

      <div className="mobile-header-right">
        <button
          className={`hamburger-btn ${isMenuOpen ? 'open' : ''}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Menu"
          aria-expanded={isMenuOpen}
        >
          <span className="hamburger-bar"></span>
          <span className="hamburger-bar"></span>
          <span className="hamburger-bar"></span>
        </button>
      </div>

      {/* Drawer Overlay Menu */}
      {isMenuOpen && (
        <div className="header-drawer-overlay" onClick={() => setIsMenuOpen(false)}>
          <div className="header-drawer-content" onClick={(e) => e.stopPropagation()}>
            <button className="drawer-close-btn" onClick={() => setIsMenuOpen(false)} aria-label="Close menu">&times;</button>
            <div className="drawer-nav-links">
              <a href={casesHref} onClick={() => setIsMenuOpen(false)} className="drawer-link">CASES</a>
              <a href="/#packages" onClick={() => setIsMenuOpen(false)} className="drawer-link">SERVICES</a>
              <a href="/about" onClick={() => setIsMenuOpen(false)} className={`drawer-link${pathname === '/about' ? ' active' : ''}`}>ABOUT</a>
              <a href={contactHref} onClick={() => setIsMenuOpen(false)} className="drawer-link">CONTACT</a>
            </div>
          </div>
        </div>
      )}

      <div className="header-bottom-hairline"></div>
    </header>
  );
}

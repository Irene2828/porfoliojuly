import type { Metadata } from 'next';
import './portfolio-home.css';
import Header from './components/Header';
import HeroV2 from './v2/components/HeroV2';
import ArcCarousel from './v2/components/ArcCarousel';
import Testimonial from './v2/components/Testimonial';
import AutomationDemo from './v2/components/AutomationDemo';
import Pricing from './v2/components/Pricing';
import HowIWork from './v2/components/HowIWork';
import Faq from './v2/components/Faq';
import AboutMe from './v2/components/AboutMe';
import ClosingFooter from './v2/components/ClosingFooter';
import ScrollReveal from './v2/components/ScrollReveal';
import ClientWrapper from './components/ClientWrapper';

export const metadata: Metadata = {
  title: 'Iryna Sheremeta — Custom Websites & AI Solutions',
  description: 'Custom websites and AI solutions, built around one business: yours. Strategy, design and build — from problem to solution.',
  alternates: { canonical: 'https://www.irynasheremeta.com/' },
  openGraph: {
    title: 'Iryna Sheremeta — Custom Websites & AI Solutions',
    description: 'Websites that turn visitors into inquiries, and AI solutions that take the admin off your plate.',
    url: 'https://www.irynasheremeta.com/',
    type: 'website',
  },
};

export default function HomePage() {

  return (
    <ClientWrapper>
      <div className="v2-theme portfolio-home">
        <ScrollReveal />
        {/* Skip link (WCAG 2.2 AA, chart row 38): first focusable element,
            visually hidden until keyboard focus; styles in index.css. */}
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <style>{`
          html body .portfolio-home:not(.pd-page) #home#home .hero-statement,
          html body .portfolio-home:not(.pd-page) #home#home .hero-statement *,
          html body .portfolio-home:not(.pd-page) .pk-h,
          html body .portfolio-home:not(.pd-page) .av-h,
          html body .portfolio-home:not(.pd-page) .hw-h,
          html body .portfolio-home:not(.pd-page) .fq-h,
          html body .portfolio-home:not(.pd-page) .tm-quote,
          html body .portfolio-home:not(.pd-page) .am-h,
          html body .portfolio-home:not(.pd-page) footer#contact .cf-h,
          html body .portfolio-home:not(.pd-page) footer#contact .cf-h * {
            font-family: 'Newsreader', 'Source Serif 4', Georgia, serif !important;
            font-weight: 400 !important;
            letter-spacing: 0 !important;
            -webkit-text-stroke-width: 0 !important;
          }
          html body .portfolio-home:not(.pd-page) #home#home .hero-statement,
          html body .portfolio-home:not(.pd-page) #home#home .hero-statement * { line-height: 1 !important; }
          @media (max-width: 820px) {
            html body .portfolio-home:not(.pd-page) #home#home .hero-statement,
            html body .portfolio-home:not(.pd-page) #home#home .hero-statement * { line-height: 0.95 !important; }
          }
          html body .portfolio-home:not(.pd-page) .hw-h,
          html body .portfolio-home:not(.pd-page) .fq-h,
          html body .portfolio-home:not(.pd-page) .am-h,
          html body .portfolio-home:not(.pd-page) footer#contact .cf-h { line-height: 1 !important; }

          html { scroll-behavior: smooth; }
          @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
          /* Mobile hero (Iryna 2026-12-10): portrait and primary
             button align to the headline's left edge; header and
             secondary link position stay as they are. */
          @media (max-width: 760px) {
            html body .portfolio-home:not(.pd-page) #home#home .hero-image-wrapper {
              justify-content: flex-start !important;
              width: 100% !important;
            }
            html body .portfolio-home:not(.pd-page) #home#home .hero-image-container {
              margin-left: 0 !important;
              margin-right: auto !important;
              transform-origin: left center !important;
            }
            html body .portfolio-home:not(.pd-page) #home .hero-ctas-outside {
              align-self: flex-start !important;
              align-items: flex-start !important;
              width: 100% !important;
            }
            html body .portfolio-home:not(.pd-page) #home .hero-primary-cta-stack {
              align-self: flex-start !important;
              align-items: flex-start !important;
            }
            html body .portfolio-home:not(.pd-page) #home .btn-secondary-stacked {
              align-self: flex-start !important;
              margin-left: 0 !important;
              padding-left: 0 !important;
              justify-content: flex-start !important;
              align-items: flex-start !important;
              justify-items: start !important;
              text-align: left !important;
              grid-template-columns: auto auto !important;
            }
            html body .portfolio-home:not(.pd-page) #home .btn-secondary-stacked .hero-cta-label {
              margin-left: 0 !important;
              padding-left: 0 !important;
            }
            /* Iryna 2026-12-20: swap hero gaps — header-to-image
               becomes the old image-to-headline gap (96px) and
               image-to-headline the old header gap (55px), a
               41px shift; CTA2 text aligns with CTA1 text. */
            html body .portfolio-home:not(.pd-page) #home#home .hero-image-wrapper { margin-top: 41px !important; }
            html body .portfolio-home:not(.pd-page) #home#home .hero-statement { margin-top: -41px !important; }
            html body .portfolio-home:not(.pd-page) #home .btn-secondary-stacked { padding-left: 55px !important; }
          }
        `}</style>
        <Header />
        <main id="main-content">
          <HeroV2 variant="freelance" />

          <ArcCarousel />

          <Testimonial />

          <AutomationDemo />

          <div id="packages" style={{ scrollMarginTop: '88px' }}>
            <Pricing />
          </div>

          <HowIWork />

          <Faq />

          <AboutMe />
        </main>

        <ClosingFooter pdLink />
      </div>
    </ClientWrapper>
  );
}

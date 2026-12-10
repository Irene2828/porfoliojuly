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
          .portfolio-home:not(.pd-page) .hero-statement,
          .portfolio-home:not(.pd-page) .hero-statement *,
          .portfolio-home:not(.pd-page) .hw-h,
          .portfolio-home:not(.pd-page) .fq-h,
          .portfolio-home:not(.pd-page) .tm-quote,
          .portfolio-home:not(.pd-page) .am-h,
          .portfolio-home:not(.pd-page) .cf-h,
          .portfolio-home:not(.pd-page) .cf-h * {
            font-family: 'Newsreader', 'Source Serif 4', Georgia, serif !important;
            font-weight: 400 !important;
            letter-spacing: 0 !important;
            -webkit-text-stroke-width: 0 !important;
          }
          .portfolio-home:not(.pd-page) .hero-statement,
          .portfolio-home:not(.pd-page) .hero-statement * { line-height: 1 !important; }
          @media (max-width: 820px) {
            .portfolio-home:not(.pd-page) .hero-statement,
            .portfolio-home:not(.pd-page) .hero-statement * { line-height: 0.95 !important; }
          }
          .portfolio-home:not(.pd-page) .hw-h,
          .portfolio-home:not(.pd-page) .fq-h,
          .portfolio-home:not(.pd-page) .am-h,
          .portfolio-home:not(.pd-page) .cf-h { line-height: 1 !important; }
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

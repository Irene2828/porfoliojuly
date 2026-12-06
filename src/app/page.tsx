import type { Metadata } from 'next';
import './portfolio-home.css';
import Header from './components/Header';
import HeroV2 from './v2/components/HeroV2';
import ArcCarousel from './v2/components/ArcCarousel';
import ProofStrip from './v2/components/ProofStrip';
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
        <Header />
        <main id="main-content">
          <HeroV2 variant="freelance" />

          <ArcCarousel />

          <ProofStrip />

          <Testimonial />

          <AutomationDemo />

          <div id="packages" style={{ scrollMarginTop: '88px' }}>
            <Pricing />
          </div>

          <HowIWork />

          <Faq />

          <AboutMe />
        </main>

        <ClosingFooter />
      </div>
    </ClientWrapper>
  );
}

import type { Metadata } from 'next';
import './portfolio-home.css';
import Header from './components/Header';
import HeroV2 from './v2/components/HeroV2';
import WhoStrip from './v2/components/WhoStrip';
import ArcCarousel from './v2/components/ArcCarousel';
import ProofStrip from './v2/components/ProofStrip';
import Testimonial from './v2/components/Testimonial';
import Pricing from './v2/components/Pricing';
import HowIWork from './v2/components/HowIWork';
import Faq from './v2/components/Faq';
import ClosingFooter from './v2/components/ClosingFooter';
import ClientWrapper from './components/ClientWrapper';

export const metadata: Metadata = {
  title: 'Iryna Sheremeta — Custom Websites & AI Workflows',
  description: 'Custom websites and AI workflows, built around one business: yours. Strategy, design and build — from problem to solution.',
  alternates: { canonical: 'https://www.irynasheremeta.com/' },
  openGraph: {
    title: 'Iryna Sheremeta — Custom Websites & AI Workflows',
    description: 'Websites that turn visitors into inquiries, and AI workflows that take the admin off your plate.',
    url: 'https://www.irynasheremeta.com/',
    type: 'website',
  },
};

export default function HomePage() {

  return (
    <ClientWrapper>
      <div className="v2-theme portfolio-home">
        <Header />
        <HeroV2 variant="freelance" />

        <WhoStrip />

        <ArcCarousel />

        <ProofStrip />

        <Testimonial />

        <div id="packages" style={{ scrollMarginTop: '88px' }}>
          <Pricing />
        </div>

        <HowIWork />

        <Faq />

        <ClosingFooter />
      </div>
    </ClientWrapper>
  );
}

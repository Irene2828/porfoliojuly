import type { Metadata } from 'next';
import './portfolio-home.css';
import Header from './components/Header';
import HeroV2 from './v2/components/HeroV2';
import ProjectsV2 from './v2/components/ProjectsV2';
import ServicesV2 from './v2/components/ServicesV2';
import HowItWorks from './v2/components/HowItWorks';
import ProcessSection from './v2/components/ProcessSection';
import PackagesSection from './v2/components/PackagesSection';
import FaqSection from './v2/components/FaqSection';
import Footer from './components/Footer';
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

        <ServicesV2 />

        {/* Cases Section */}
        <section id="cases-section" className="cases-section-wrapper" style={{ padding: '5.1rem 0 0 0', backgroundColor: '#ffffff' }}>
           {/* Frame starting under subline with dot matrix pattern */}
          <div className="cases-section-frame"
            style={{
              backgroundColor: '#ffffff',
              width: '100%',
              padding: '2.55rem 0',
              marginBottom: '2.55rem'
            }}
          >
            <div style={{ width: '100%', margin: '0', padding: '0' }}>
              <ProjectsV2 excludeProjectIds={['v2-4']} />
            </div>
          </div>
        </section>

        {/* How It Works (3 simple steps process) */}
        <HowItWorks />

        {/* Process Section */}
        <ProcessSection />

        <div id="packages" style={{ scrollMarginTop: '88px' }}>
          <style>{`#packages > section + section { padding-top: 5.1rem !important; }`}</style>
          <PackagesSection mode="website" />
          <PackagesSection mode="ai" />
        </div>

        <FaqSection />

        {/* Minimal subtle footer */}
        <Footer />
      </div>
    </ClientWrapper>
  );
}

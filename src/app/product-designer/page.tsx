import type { Metadata } from 'next';
import '../portfolio-home.css';
import Header from '../components/Header';
import HeroV2 from '../v2/components/HeroV2';
import PdCases from '../v2/components/PdCases';
import Testimonial from '../v2/components/Testimonial';
import HowIWork from '../v2/components/HowIWork';
import Faq from '../v2/components/Faq';
import AboutMe from '../v2/components/AboutMe';
import ClosingFooter from '../v2/components/ClosingFooter';
import ScrollReveal from '../v2/components/ScrollReveal';
import ClientWrapper from '../components/ClientWrapper';

/* Product Designer & Builder page (chart row 45, 2026-12-09): the
   homepage copied as the base — same sections and design system —
   with the row's changes only: the hero carries the Product Designer
   headline and subline, the pricing section is not rendered, the
   cases are the three full case studies with Read-case-study links,
   and How I work runs her real product process. All other copy is
   the homepage's, unchanged; she revises copy herself later. */

export const metadata: Metadata = {
  title: 'Iryna Sheremeta — Product Designer & Builder',
  description: 'Product Designer & Builder for AI-native teams. From problem to solution - end-to-end.',
  alternates: { canonical: 'https://www.irynasheremeta.com/product-designer' },
  openGraph: {
    title: 'Iryna Sheremeta — Product Designer & Builder',
    description: 'I take a messy problem and turn it into a live solution - end-to-end.',
    url: 'https://www.irynasheremeta.com/product-designer',
    type: 'website',
  },
};

/* Her real process (chart row 45, added by Iryna 2026-12-09): her
   content verbatim; only step 4's grammar was polished, as the row
   allows ("once the product is live"). */
const PD_STEPS = [
  { num: '01', text: 'Research the problem, competitors, pain points, talk to users of the product' },
  { num: '02', text: 'Prototype fast in code' },
  { num: '03', text: 'Design based on feedback until it feels ready to ship' },
  { num: '04', text: 'Ship to production and see what needs changes once the product is live' },
];

export default function ProductDesignerPage() {
  return (
    <ClientWrapper>
      <div className="v2-theme portfolio-home pd-page">
        <ScrollReveal />
        {/* Skip link (WCAG 2.2 AA, chart row 38): styles in index.css. */}
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <Header />
        <main id="main-content">
          <HeroV2 variant="productDesigner" />

          <PdCases />

          <Testimonial />

          {/* Automation section removed from this page only
              (Iryna, 2026-12-09): the homepage keeps AutomationDemo;
              here Testimonial flows straight into How I work. */}

          <HowIWork steps={PD_STEPS} />

          <Faq />

          <AboutMe />
        </main>

        <ClosingFooter />
      </div>
    </ClientWrapper>
  );
}

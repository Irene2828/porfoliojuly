import React from 'react';
import Header from '../../components/Header';
import ClientWrapper from '../../components/ClientWrapper';
import BuyUkrainianCase from './BuyUkrainianCase';
import '../isabelle-guertin/page.css';

export const metadata = {
  title: 'BuyUkrainian.ca — Case Study · Iryna Sheremeta',
  description:
    'Case study: BuyUkrainian.ca — an interactive map of stores selling products made in Ukraine, and the flows that keep it alive.',
  alternates: { canonical: 'https://www.irynasheremeta.com/cases/buyukrainian' },
};

export default function BuyUkrainianCasePage() {
  return (
    <ClientWrapper>
      <div className="v2-theme case-page-wrapper">
        {/* Skip link (WCAG 2.2 AA, chart row 38): styles in index.css. */}
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <Header />

        <main id="main-content">
          <div className="ic-wrap ic-back-wrap">
            <a className="ic-back" href="/product-designer">&larr; Back to product design</a>
          </div>
          <BuyUkrainianCase />
        </main>
      </div>
    </ClientWrapper>
  );
}

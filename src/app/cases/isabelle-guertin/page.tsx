import React from 'react';
import Header from '../../components/Header';
import ClientWrapper from '../../components/ClientWrapper';
import IsabelleCase from './IsabelleCase';
import './page.css';

export const metadata = {
  title: 'Isabelle Guertin — Case Study · Iryna Sheremeta',
  description:
    'Case study: the website rebuild for R. Guertin & Associés, an insurance claims practice — a new platform on the legacy domain.',
  alternates: { canonical: 'https://www.irynasheremeta.com/cases/isabelle-guertin' },
};

export default function IsabelleCasePage() {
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
          <IsabelleCase />
        </main>
      </div>
    </ClientWrapper>
  );
}

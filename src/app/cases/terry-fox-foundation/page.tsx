import React from 'react';
import Header from '../../components/Header';
import ClientWrapper from '../../components/ClientWrapper';
import TerryFoxCase from './TerryFoxCase';
import '../isabelle-guertin/page.css';

export const metadata = {
  title: 'Terry Fox Foundation — Case Study · Iryna Sheremeta',
  description:
    'Case study: the poster generator for the Terry Fox Foundation — the design locked into a system volunteers run themselves.',
  alternates: { canonical: 'https://www.irynasheremeta.com/cases/terry-fox-foundation' },
};

export default function TerryFoxCasePage() {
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
          <TerryFoxCase />
        </main>
      </div>
    </ClientWrapper>
  );
}

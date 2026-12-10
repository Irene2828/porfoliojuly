import React from 'react';
import Header from '../../components/Header';
import ClientWrapper from '../../components/ClientWrapper';
import NetflixCase from './NetflixCase';
import '../isabelle-guertin/page.css';

export const metadata = {
  title: 'Netflix Discovery — Concept Case Study · Iryna Sheremeta',
  description:
    'Concept case study: intent-driven AI discovery for streaming — start from tonight’s mood, not the catalogue. Independent concept, not affiliated with Netflix.',
  alternates: { canonical: 'https://www.irynasheremeta.com/cases/netflix-discovery' },
};

export default function NetflixCasePage() {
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
          <NetflixCase />
        </main>
      </div>
    </ClientWrapper>
  );
}

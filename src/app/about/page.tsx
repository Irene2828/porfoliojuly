import React from 'react';
import Header from '../components/Header';
import ClientWrapper from '../components/ClientWrapper';
import AboutStories from './AboutStories';
import ClosingFooter from '../v2/components/ClosingFooter';
import './page.css';

export const metadata = {
  title: 'My Story — Iryna Sheremeta',
  description: 'The story of how I became a product designer and builder.',
};

export default function AboutPage() {
  return (
    <ClientWrapper>
      <div className="v2-theme about-page-wrapper">
        {/* Skip link (WCAG 2.2 AA, chart row 38): styles in index.css. */}
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <Header />

        <main id="main-content">
          <AboutStories />
        </main>

        <div className="about-footer-divider" aria-hidden="true" />

        <ClosingFooter />
      </div>
    </ClientWrapper>
  );
}

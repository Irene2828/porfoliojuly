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
        <Header />

        <main>
          <AboutStories />
        </main>

        <div className="about-footer-divider" aria-hidden="true" />

        <ClosingFooter />
      </div>
    </ClientWrapper>
  );
}

import React from 'react';
import Header from '../components/Header';
import ClientWrapper from '../components/ClientWrapper';
import ClosingFooter from '../v2/components/ClosingFooter';
import './page.css';

export const metadata = {
  title: 'Build Lab — Iryna Sheremeta',
  description:
    'Concepts, prototypes and small tools I build to test an idea before it becomes a product.',
};

type LabConcept = {
  name: string;
  idea: string;
  built: string;
  detail: string;
  image: string;
  imageAlt: string;
  link?: string;
};

/* Copy and assets are reused from the portfolio's own AI showcase
   (src/app/v2/components/BridalAiHomepageShowcase.tsx). Nothing here is
   client work — every item is labelled Concept. */
const CONCEPTS: LabConcept[] = [
  {
    name: 'Atelier Camille',
    idea: 'A website for a custom bridal atelier — the test case from my homepage: what AI generates on its own, and what changes when someone directs it.',
    built: 'A complete atelier homepage, designed and built end to end. On the homepage it runs as a silent scroll recording, beside the generic AI-generated version of the same brief.',
    detail: 'The decision: same brief, two outcomes, side by side — so the difference is visible, not claimed.',
    image: '/bridal-homepage/atelier-camille-homepage-poster.jpg',
    imageAlt: 'Atelier Camille custom bridal atelier website homepage',
  },
  {
    name: 'Petit Sourire',
    idea: 'A children\u2019s dental clinic that makes parents feel calm before the first visit.',
    built: 'A working concept site for the clinic, live and clickable — a real build, not a mockup.',
    detail: 'Built around one decision: every screen answers a parent\u2019s worry before it asks for a booking — calm first, conversion second.',
    image: '/bridal-homepage/petit-sourire-concept-hero.png',
    imageAlt: 'Petit Sourire children\u2019s dental clinic concept homepage',
    link: 'https://petit-sourire.vercel.app',
  },
  {
    name: 'SlowBurn Smokehouse',
    idea: 'A Kingston smokehouse that sells the ritual of low & slow, not just a menu.',
    built: 'A working concept site for the smokehouse, live and clickable — a real build, not a mockup.',
    detail: 'The decision: lead with the ritual — fire, time, patience — and let the menu come second.',
    image: '/bridal-homepage/slowburn-smokehouse-concept-hero.png',
    imageAlt: 'SlowBurn Smokehouse BBQ concept homepage',
    link: 'https://slowburn-smokehouse.vercel.app',
  },
];

export default function LabPage() {
  return (
    <ClientWrapper>
      <div className="v2-theme lab-page-wrapper">
        <Header />

        <main>
          <div className="lab-hero">
            <div className="lab-hero-intro">
              <h1 className="lab-hero-title">Build Lab</h1>
              <p className="lab-hero-desc">
                Concepts, prototypes and small tools I build to test an idea before it becomes a product.
              </p>
            </div>
          </div>

          <section className="lab-list" aria-label="Concepts and prototypes">
            {CONCEPTS.map((concept) => (
              <article className="lab-card" key={concept.name}>
                <div className="lab-card-media">
                  {concept.link ? (
                    <a href={concept.link} target="_blank" rel="noreferrer">
                      <img src={concept.image} alt={concept.imageAlt} loading="lazy" />
                    </a>
                  ) : (
                    <img src={concept.image} alt={concept.imageAlt} loading="lazy" />
                  )}
                </div>
                <div className="lab-card-body">
                  <span className="lab-card-label">Concept</span>
                  <h2 className="lab-card-title">{concept.name}</h2>
                  <p className="lab-card-idea">{concept.idea}</p>
                  <p className="lab-card-built">{concept.built}</p>
                  <div className="lab-card-rule" aria-hidden="true" />
                  <p className="lab-card-detail">{concept.detail}</p>
                  {concept.link ? (
                    <a className="lab-card-link" href={concept.link} target="_blank" rel="noreferrer">
                      View the concept <span aria-hidden="true">&#8599;</span>
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </section>
        </main>

        <ClosingFooter />
      </div>
    </ClientWrapper>
  );
}

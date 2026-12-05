import React from 'react';
import Header from '../components/Header';
import ClientWrapper from '../components/ClientWrapper';
import ClosingFooter from '../v2/components/ClosingFooter';
import LabVideo from './LabVideo';
import './page.css';

export const metadata = {
  title: 'Build Lab — Iryna Sheremeta',
  description:
    "Concepts, prototypes and apps I build outside of work - whether it's out of own curiosity or to support a community.",
};

type LabConcept = {
  name: string;
  label: string;
  meta?: string;
  idea: string;
  built: string;
  detail: string;
  builtWith: string;
  image: string;
  imageAlt: string;
  video?: string;
  mediaAspect?: string;
  mediaPosition?: string;
  videoStartAt?: number;
  link?: string;
  linkLabel?: string;
};

/* The three AI cases are adapted from Iryna's AI-Portfolio project
   (Irene2828/AI-Portfolio — the PROJECTS array in LandingPage.tsx and
   the three case-study modals): her questions, her built lines, her
   decision details. They are labelled Concept / Prototype — not client
   work, and no metrics are claimed. BuyUkrainian copy comes from the
   homepage case and the full case on /hire; it is the one shipped
   product here, labelled "Live product · Community". */
const CONCEPTS: LabConcept[] = [
  {
    name: 'Reducing decision fatigue',
    label: 'Concept / Prototype',
    meta: 'Agentic UI/UX · Intent-led UX · Streaming discovery',
    idea: 'Can streaming start with intent instead of endless browsing?',
    built: 'An intent-first streaming prototype: no search bar — an intake field and mood chips suggest titles based on how the evening feels, while the catalog stays visible underneath.',
    detail: 'A perception prototype, not a live AI system: the 80/20 split is a deliberate architectural choice — mood chips answer instantly, no LLM — so the interaction has to feel right before any AI is added.',
    builtWith: 'Designed & built in Antigravity · React · Motion · OKLCH colour system',
    image: '/lab/decision-fatigue-poster.jpg',
    imageAlt: 'Intent-first streaming prototype — a “What’s the feeling?” intake with mood chips over a familiar title backdrop',
    video: '/lab/decision-fatigue.mp4',
    mediaAspect: '1280 / 700',
  },
  {
    name: 'The conversational storefront',
    label: 'Concept / Prototype',
    meta: 'AI Shopping Concierge · AI Commerce · AI-assisted checkout',
    idea: 'Can conversational intent guide the store without replacing the catalog?',
    built: 'A storefront prototype with an embedded style advisor: the assistant suggests products, asks for a missing size inline, updates the cart, and keeps the visual catalog on screen the whole time.',
    detail: '“The model gets flexibility. The cart gets rules.” A missing size becomes an inline choice — no modal, no lost intent.',
    builtWith: 'Designed & built in Antigravity · React · Motion · OpenAI API structured actions',
    image: '/lab/conversational-storefront-poster.png',
    imageAlt: 'Conversational storefront prototype — a sneaker catalog with an embedded style advisor panel',
    video: '/lab/conversational-storefront.mp4',
    videoStartAt: 5,
    mediaAspect: '1120 / 562',
  },
  {
    name: 'Monetizing travel intent',
    label: 'Concept / Prototype',
    meta: 'Affiliate UI/UX · Affiliate UX · Conversion trust',
    idea: 'Can affiliate UI earn redirect trust inside the reading flow?',
    built: 'A mobile-first travel widget that appears mid-article: map pins reveal the matching hotel card, dates and booking stay inside the widget, and the redirect is the last step, not the first.',
    detail: 'The hotel visual appears before the reader taps, searches, or commits — image, map context, and price cues build desire first, so booking feels like a natural next step instead of a cold form.',
    builtWith: 'Designed & built in Antigravity · React · Motion · Stay22-inspired in-article widget',
    image: '/lab/travel-intent-poster.jpg',
    imageAlt: 'Travel widget prototype — a Bali map with price pins and hotel cards inside an article',
    video: '/lab/travel-intent.mp4',
    mediaPosition: '50% 45%',
    videoStartAt: 8,
    mediaAspect: '648 / 1150',
  },
  {
    name: 'BuyUkrainian.ca',
    label: 'Live product · Community',
    idea: 'Ukrainian-made products are sold in stores all across Canada, but there was no one place to find them.',
    built: 'An interactive map of stores selling products made in Ukraine — 34 stores live across Canada, and anyone can add a missing one.',
    detail: 'A directory like this dies without fresh data — so the real product is not the map. It is the flows that keep the map alive.',
    builtWith: 'Designed & built with Codex · Antigravity · Figma · React · Supabase',
    image: '/assets/buyukrainian-desktop.jpg',
    imageAlt: 'BuyUkrainian.ca — interactive map of stores selling products made in Ukraine',
    mediaAspect: '1440 / 900',
    link: 'https://buyukrainian.ca',
    linkLabel: 'View the live product',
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
                Concepts, prototypes and apps I build outside of work - whether it's out of own curiosity or to support a community.
              </p>
            </div>
          </div>

          <section className="lab-list" aria-label="Concepts, prototypes and one live product">
            {CONCEPTS.map((concept) => (
              <article className="lab-card" key={concept.name}>
                <div className="lab-card-media" style={{ aspectRatio: concept.mediaAspect ?? '4 / 3' }}>
                  {concept.video ? (
                    <LabVideo
                      src={concept.video}
                      poster={concept.image}
                      label={concept.imageAlt}
                      position={concept.mediaPosition}
                      startAt={concept.videoStartAt}
                    />
                  ) : concept.link ? (
                    <a href={concept.link} target="_blank" rel="noreferrer">
                      <img src={concept.image} alt={concept.imageAlt} loading="lazy" />
                    </a>
                  ) : (
                    <img src={concept.image} alt={concept.imageAlt} loading="lazy" />
                  )}
                </div>
                <div className="lab-card-body">
                  <span className="lab-card-label">{concept.label}</span>
                  <h2 className="lab-card-title">{concept.name}</h2>
                  {concept.meta ? <p className="lab-card-meta">{concept.meta}</p> : null}
                  <p className="lab-card-idea">{concept.idea}</p>
                  <p className="lab-card-built">{concept.built}</p>
                  <div className="lab-card-rule" aria-hidden="true" />
                  <p className="lab-card-detail">{concept.detail}</p>
                  <p className="lab-card-builtwith">{concept.builtWith}</p>
                  {concept.link ? (
                    <a className="lab-card-link" href={concept.link} target="_blank" rel="noreferrer">
                      {concept.linkLabel ?? 'View the concept'} <span aria-hidden="true">&#8599;</span>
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

"use client";

import React, { useState, useRef, useEffect } from 'react';

type StoryPara = { text: string; chain?: boolean };
type Story = {
  chipLabel: string;
  lead: string;
  text: string;
  /* Optional continuation paragraphs rendered under the lead paragraph
     inside the same popover card (the card body scrolls). Used by the
     Clothing brand story, which carries Iryna's full story (row 29). */
  paras?: StoryPara[];
};

const stories: Story[] = [
  {
    chipLabel: "The chandelier",
    lead: "At fourteen,",
    text: "my parents bought a chandelier with a thousand parts. The only instructions: a photo on the box. While everyone searched for the lost manual, I sat down and built it from the photo. A couple of hours. Because it was interesting. Because my brain lights up when there’s a problem to solve.",
  },
  {
    chipLabel: "NATO competition",
    lead: "At fifteen,",
    text: "my history teacher said: there’s an international competition — go, you can do it. I knew zero about NATO. In two weeks I read everything I could find. I got inside it. And I won — the prize was a trip to the headquarters in Brussels. More wins followed over the years, team and solo. Not for the winning, though winning is nice. For the joy of getting inside something new. I’m not afraid of the new, of problems, of responsibility. I’m afraid of running out of time to become what I could.",
  },
  {
    chipLabel: "Clothing brand",
    lead: "When I was 23,",
    text: "I launched my own clothing brand in Ukraine. What started as a dream to make feminine clothing locally became my first business school, right after my MA in Political Sciences.",
    paras: [
      { text: "I wore every hat — from solo designer to team manager for tailors, photographers and models, to customer and vendor relationships. Just like now with AI, I had to direct people and processes to turn a vision into reality: a brand and a product in a store." },
      { text: "Now I use the same pattern in design and build. I direct intelligent technology to get the result a product or a business needs. And just like with a physical brand, human touch and judgement matter on top of everything." },
      { text: "Notice → decide → direct → verify → ship", chain: true },
      { text: "The interesting part? I paused my project for several reasons. One was that my own business needed a tech solution to scale, and when I hired someone to build it, the result was not how I had envisioned it. Back then, I wished I knew what I know now — and that the tech we have now existed." },
      { text: "I had seen a Coca-Cola website where customers could have fun generating digital sweaters for Christmas. I needed to scale my custom-made winter sweaters, and I wanted a generator clients could use themselves without losing the unique designs they wanted. Back then, the generator did not turn out the way I saw it." },
      { text: "But it led me here: I can envision your product and make it happen. One creative person who can direct AI is the personal builder your business needs to scale." },
      { text: "I'm glad you landed on my page. Let's build something." },
    ],
  },
  {
    chipLabel: "The wall",
    lead: "In 2016,",
    text: "the project was growing — until it hit a problem only technology could solve. I looked for someone to build it. It didn’t turn out the way I’d hoped. But the idea — that technology can make business better — outlived everything that came after: motherhood, a new continent, Covid, a war back home.",
  },
  {
    chipLabel: "The same muscle",
    lead: "Learning tech,",
    text: "I started on my own. Frontend first — but I quickly saw I cared more about logic and design than writing code. UX certification. Freelance. Then deeper into AI, end to end — and it drives me. It’s the same muscle as the fashion years: there’s a problem, there’s a vision, there are tools. You go until it’s real. Art direction, strategy, delegation, control. Everything that can be automated pulls me in; everything new that can be created pulls me forward.",
  },
  {
    chipLabel: "The spider web",
    lead: "This Halloween,",
    text: "we pulled last Halloween’s spider web out of storage: one giant knot. We were ready to buy a new one. Then my kid said: \"Mom, please fix it.\" Logic. Patience. Knot by knot — done. From \"let’s just buy a new one\" to \"what if I try?\" That’s the whole story, really.",
  },
  ];

export default function AboutStories() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpenIndex(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  /* Deep link (chart row 31): the homepage "Read my story →" link points to
     /about?story=clothing-brand — open that story on arrival and bring it
     into view, so the reader lands on the full story without hunting chips. */
  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get('story');
    const fromHash = window.location.hash.replace('#story-', '');
    const slug = param || fromHash;
    if (slug !== 'clothing-brand') return;
    const idx = stories.findIndex((s) => s.chipLabel === 'Clothing brand');
    if (idx < 0) return;
    setOpenIndex(idx);
    const t = setTimeout(() => {
      document
        .querySelector(`.story-item-${idx}`)
        ?.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }, 350);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="about-hero-interactive" ref={containerRef}>
      <div className="about-hero-intro">
        <h1 className="about-hero-title">How I got here: <span className="about-hero-title-accent">my story</span></h1>
        <p className="about-hero-desc">
          Everything I’ve studied (social sciences) or done professionally — fashion design and brand management, web design, building products with AI — reflects how I approach the problems I solve for businesses and professionals: from identifying the problem and shaping the vision for solving it, to choosing the tools and executing it beautifully — until it feels right for the business, and leaves it better.
        </p>
        <p className="about-hero-cta-note">
          <strong>Tap any chip on the page to read a short life story</strong> that made me - <em>me</em>.
        </p>
      </div>

      <div className="scattered-chips-container">
        {stories.map((story, i) => (
          <div
            key={i}
            className={`story-item story-item-${i} ${openIndex === i ? 'is-active' : ''}`}
          >
            <button
              type="button"
              className={`story-chip ${openIndex === i ? 'active' : ''}`}
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              aria-expanded={openIndex === i}
            >
              {story.chipLabel}
            </button>

            {openIndex === i && (
              <div className="story-popover-card">
                <button
                  type="button"
                  className="story-popover-close"
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenIndex(null);
                  }}
                  aria-label="Close story"
                >
                  ✕
                </button>
                <div className="story-popover-body">
                  <p>
                    <strong>{story.lead}</strong> {story.text}
                  </p>
                  {story.paras?.map((para, j) => (
                    <p key={j} className={para.chain ? "story-popover-chain" : undefined}>
                      {para.text}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

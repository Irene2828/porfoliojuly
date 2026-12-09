"use client";

import React, { useState, useRef, useEffect } from 'react';

type StoryPara = { text: string; chain?: boolean; tail?: string };
type Story = {
  chipLabel: string;
  lead: string;
  text: string;
  /* Optional continuation paragraphs rendered under the lead paragraph.
     Used by the Clothing brand story, which carries Iryna's full story
     (row 29). */
  paras?: StoryPara[];
  /* Long stories open as a full in-flow panel under the chips instead of
     the small popover card — the popover's 240px scroll trap clipped the
     full Clothing brand story (Iryna flagged it 2026-12-05). */
  panel?: boolean;
};

const stories: Story[] = [
  {
    chipLabel: "The chandelier",
    lead: "At fourteen,",
    text: "my parents bought a chandelier with a thousand parts. The only instructions: a photo on the box. While everyone searched for the lost manual, I sat down and built it from the photo. A couple of hours. Because it was interesting. Because my brain lights up when there’s a problem to solve.",
  },
  {
    chipLabel: "Student competition",
    lead: "At fifteen,",
    text: "my history teacher said: there’s an international competition — go, you can do it. I knew zero about NATO. In two weeks I read everything I could find. I got inside it. And I won — the prize was a trip to the headquarters in Brussels. More wins followed over the years, team and solo. Not for the winning, though winning is nice. For the joy of getting inside something new. I’m not afraid of the new, of problems, of responsibility. I’m afraid of running out of time to become what I could.",
  },
  {
    chipLabel: "Clothing brand",
    panel: true,
    lead: "When I was 23,",
    text: "I launched my own clothing brand in Ukraine. What started as a dream to make feminine clothing locally became my first business school, right after my MA in Political Sciences.",
    paras: [
      { text: "I wore every hat — from solo designer to team manager for tailors, photographers and models, to customer and vendor relationships. Just like now with AI, I had to direct people and processes to turn a vision into reality: a brand and a product in a store." },
      { text: "Now I use the same pattern in design and build. I direct intelligent technology to get the result a product or a business needs. And just like with a physical brand, human touch and judgement matter on top of everything." },
      { text: "Notice → decide → direct → verify → ship", chain: true },
      { text: "The interesting part? I paused my project for several reasons. One was that my own business needed a tech solution to scale, and when I hired someone to build it, the result was not how I had envisioned it. Back then, I wished I knew what I know now — and that the tech we have now existed." },
      { text: "I had seen a Coca-Cola website where customers could have fun generating digital sweaters for Christmas. I needed to scale my custom-made winter sweaters, and I wanted a generator clients could use themselves without losing the unique designs they wanted. Back then, the generator did not turn out the way I saw it." },
      { text: "But it led me here: I can envision your product and make it happen. One creative person who can direct AI is the personal builder your business needs to scale." },
      { text: "I'm glad you landed on my page.", tail: "Let's build something." },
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
  const [panelIndex, setPanelIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const chipsWrapRef = useRef<HTMLDivElement>(null);
  const swapPausedRef = useRef(false);
  const remeasureRef = useRef<() => void>(() => {});

  const scrollPanelIntoView = () => {
    setTimeout(() => {
      panelRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }, 80);
  };

  const closePanel = () => {
    setPanelIndex(null);
    if (window.location.search || window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  const handleChipClick = (story: Story, i: number) => {
    if (story.panel) {
      if (panelIndex === i) {
        closePanel();
      } else {
        setOpenIndex(null);
        setPanelIndex(i);
        scrollPanelIntoView();
      }
      return;
    }
    setOpenIndex(openIndex === i ? null : i);
  };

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

  /* Chip swapping (Iryna, 2026-12-06): the chips trade places exactly
     the way the hero watermark words do — JS measures each chip's home
     anchor (offsetLeft/offsetTop, which ignore transforms), then a CSS
     transform transition glides every chip to the next chip's anchor:
     first swap ~2.5s after load, then one every ~6.5s. The old CSS
     cycle faded chips out and teleported them — a chip could be all
     but invisible when a visitor reached for it. Now opacity never
     leaves 1 and no chip ever leaves the screen; the glide is the only
     motion. Swapping pauses while any popover is open and resumes on
     close. prefers-reduced-motion: no swapping, chips rest at home. */
  useEffect(() => {
    swapPausedRef.current = openIndex !== null || panelIndex !== null;
  }, [openIndex, panelIndex]);

  useEffect(() => {
    const wrap = chipsWrapRef.current;
    if (!wrap) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const items = Array.from(wrap.querySelectorAll<HTMLElement>('.story-item'));
    if (items.length < 2) return;
    let homes: Array<{ x: number; y: number }> = [];
    let cycle = 0;
    let startTimer = 0;
    let swapInterval = 0;
    let resizeTimer = 0;
    const apply = () => {
      items.forEach((item, i) => {
        const target = homes[(i + cycle) % items.length];
        const home = homes[i];
        if (!target || !home) return;
        item.style.transform = `translate(${target.x - home.x}px, ${target.y - home.y}px)`;
      });
    };
    const measure = () => {
      homes = items.map((item) => ({ x: item.offsetLeft, y: item.offsetTop }));
      apply();
    };
    remeasureRef.current = measure;
    measure();
    startTimer = window.setTimeout(() => {
      if (!swapPausedRef.current) {
        cycle = 1;
        measure();
      }
      swapInterval = window.setInterval(() => {
        if (swapPausedRef.current) return;
        cycle = (cycle + 1) % items.length;
        measure();
      }, 6500);
    }, 2500);
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(measure, 200);
    };
    window.addEventListener('resize', onResize);
    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(resizeTimer);
      if (swapInterval) window.clearInterval(swapInterval);
      window.removeEventListener('resize', onResize);
      remeasureRef.current = () => {};
    };
  }, []);

  /* Mobile popovers render in flow, so closing one restores the rows
     below it to their un-open heights — re-measure the anchors then
     (never while one is open: swapping is paused and transforms hold). */
  useEffect(() => {
    if (openIndex !== null || panelIndex !== null) return;
    const id = window.setTimeout(() => remeasureRef.current(), 60);
    return () => window.clearTimeout(id);
  }, [openIndex, panelIndex]);

  /* The full Clothing brand story now IS the page intro (Iryna, 2026-12-05):
     it renders as plain text under the headline, so the homepage deep link
     /about?story=clothing-brand simply lands on this page with the story
     already visible — no panel auto-open. The text is pulled from the story
     data below, word for word. The story has NO chip (removed 2026-12-06 —
     it duplicated the intro), so its panel can no longer be opened; the
     story data stays because the intro renders from it. "The wall" lost
     its chip the same day at her word — its data likewise stays in the
     array so every remaining chip keeps its original index, and with it
     its exact positional slot in page.css. Four chips remain: The
     chandelier, Student competition, The same muscle, The spider web. */
  const introStory = stories.find((s) => s.chipLabel === 'Clothing brand');
  const chipless = (story: Story) => story === introStory || story.chipLabel === 'The wall';

  /* The intro story renders as two framed columns on desktop (Iryna,
     2026-12-08): the blocks split right after the chain line, so
     column 1 ends with "Notice → decide → direct → verify → ship"
     and column 2 with the closing lines. On mobile the column
     wrappers are display:contents and the text flows as one column,
     word for word the same. */
  const introBlocks: React.ReactNode[] = introStory
    ? [
        <p key="lead" className="about-hero-desc">
          {introStory.lead} {introStory.text}
        </p>,
        ...(introStory.paras ?? []).map((para, j) => (
          <p
            key={j}
            className={
              (para.chain ? 'about-hero-desc about-hero-story-chain' : 'about-hero-desc') +
              (para.tail ? ' about-hero-story-closing' : '')
            }
          >
            {para.text}
            {para.tail && (
              <>
                {' '}
                <span className="about-hero-story-white">{para.tail}</span>
              </>
            )}
          </p>
        )),
      ]
    : [];
  const introChainAt = introStory?.paras?.findIndex((p) => p.chain) ?? -1;
  const introSplit = introChainAt >= 0 ? introChainAt + 2 : Math.ceil(introBlocks.length / 2);

  return (
    <div className="about-hero-interactive" ref={containerRef}>
      <div className="about-hero-intro">
        <h1 className="about-hero-title">My story</h1>
        {introStory && (
          <div className="about-hero-story">
            <div className="about-hero-story-col">{introBlocks.slice(0, introSplit)}</div>
            <div className="about-hero-story-col">{introBlocks.slice(introSplit)}</div>
          </div>
        )}
        <div className="about-story-cta-wrap">
          <a href="#contact-form" className="about-story-cta">
            <span>Tell me what you need built</span>
            <svg aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'translateY(-0.5px)' }}>
              <line x1="7" y1="17" x2="17" y2="7"></line>
              <polyline points="7 7 17 7 17 17"></polyline>
            </svg>
          </a>
        </div>
        <div className="about-story-divider" aria-hidden="true" />
        {/* Third column of the desktop row (Iryna, 2026-12-08): the
            tagline and the floating chips live here on wide screens;
            on smaller screens this wrapper is a plain block and the
            flow reads exactly as before — CTA, divider, tagline,
            chips. */}
        <div className="about-side-col">
          <p className="about-hero-cta-note">
            Tap any chip below to read more short stories that made me - me.
          </p>
          <div className="scattered-chips-container" ref={chipsWrapRef}>
        {stories.map((story, i) => chipless(story) ? null : (
          <div
            key={i}
            className={`story-item story-item-${i} ${openIndex === i || panelIndex === i ? 'is-active' : ''}`}
          >
            <button
              type="button"
              className={`story-chip ${openIndex === i || panelIndex === i ? 'active' : ''}`}
              onClick={() => handleChipClick(story, i)}
              aria-expanded={openIndex === i || panelIndex === i}
            >
              {story.chipLabel}
            </button>

            {openIndex === i && !story.panel && (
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
                      {para.tail ? ` ${para.tail}` : ''}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
          </div>
        </div>
      </div>

      {panelIndex !== null && stories[panelIndex] && (
        <div className="story-panel" ref={panelRef}>
          <div className="story-panel-card">
            <button
              type="button"
              className="story-popover-close"
              onClick={closePanel}
              aria-label="Close story"
            >
              ✕
            </button>
            <h2 className="story-panel-title">{stories[panelIndex].chipLabel}</h2>
            <div className="story-panel-body">
              <p>
                <strong>{stories[panelIndex].lead}</strong> {stories[panelIndex].text}
              </p>
              {stories[panelIndex].paras?.map((para, j) => (
                <p key={j} className={para.chain ? "story-panel-chain" : undefined}>
                  {para.text}
                  {para.tail ? ` ${para.tail}` : ''}
                </p>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

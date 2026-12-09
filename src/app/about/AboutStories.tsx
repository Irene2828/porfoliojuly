"use client";

import React, { useState, useRef, useEffect } from 'react';
import { stories, type Story } from './storiesData';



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

  /* The intro story renders as two columns on desktop (Iryna,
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
        <div className="about-story-divider" aria-hidden="true" />
        {/* Third column of the desktop row (Iryna, 2026-12-08): the
            tagline and the floating chips live here on wide screens;
            on smaller screens this wrapper is a plain block and the
            flow reads exactly as before — divider, tagline,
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

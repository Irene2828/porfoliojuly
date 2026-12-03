// Pricing strip background (Iryna, 2026-12-02): a quiet constellation —
// dots and schema lines on the hero's dark, with fading decision words
// and question marks. It replaces the cursor-stardust canvas: one effect,
// not two. Motion is deliberately slow and low-contrast (nodes pulse on
// a ~4s cycle, hub halos breathe on ~7s, the whole field drifts a few
// pixels over half a minute) so the audit bar on top stays the focus.
// Fully static under prefers-reduced-motion. Decorative only.




/* Floating decision words (Iryna, 2026-12-02): the vocabulary a client
   has to navigate — UX, SEO, site map — drifting in and out between the
   words, so the strip itself says "this is a lot to choose between".
   Each word fades in, rises a few pixels and fades out on its own cycle;
   staggered delays mean they swap places instead of sitting still. */
const WORDS: { text: string; left: string; top: string; size: number; peak: number; dur: number; delay: number; opt?: boolean }[] = [
  { text: 'AI', left: '46%', top: '42%', size: 22, peak: 0.5, dur: 11, delay: 0 },
  { text: 'UX', left: '24%', top: '56%', size: 19, peak: 0.42, dur: 12, delay: -6 },
  { text: 'SEO', left: '70%', top: '58%', size: 15, peak: 0.32, dur: 9, delay: -3 },
  { text: 'Site map', left: '58%', top: '90%', size: 12.5, peak: 0.3, dur: 13, delay: -8 },
  { text: 'CMS', left: '20%', top: '92%', size: 13, peak: 0.26, dur: 10, delay: -5 },
  { text: 'UI', left: '93%', top: '84%', size: 14, peak: 0.3, dur: 8, delay: -2 },
  { text: 'API', left: '4%', top: '14%', size: 14, peak: 0.28, dur: 9, delay: -4, opt: true },
  { text: 'Hosting', left: '90%', top: '12%', size: 12, peak: 0.26, dur: 12, delay: -7, opt: true },
  { text: 'Analytics', left: '68%', top: '44%', size: 12.5, peak: 0.3, dur: 10, delay: -1, opt: true },
  { text: 'Checkout', left: '8%', top: '50%', size: 12.5, peak: 0.28, dur: 11, delay: -9, opt: true },
  { text: 'Wireframe', left: '88%', top: '52%', size: 12.5, peak: 0.26, dur: 13, delay: -5, opt: true },
  { text: 'Prototype', left: '30%', top: '38%', size: 12.5, peak: 0.3, dur: 9, delay: -2, opt: true },
  { text: 'Content', left: '52%', top: '58%', size: 12, peak: 0.26, dur: 12, delay: -10, opt: true },
  { text: 'Brand', left: '74%', top: '92%', size: 13, peak: 0.28, dur: 10, delay: -6, opt: true },
];

/* Question marks (Iryna, 2026-12-02): the strip is for people who
   question AI — every tool and term raises a "?", and she is the one
   deep in it who answers. Marks fade in and out beside the words
   on their own cycles. */
const MARKS: { left: string; top: string; size: number; peak: number; dur: number; delay: number; peach?: boolean; opt?: boolean }[] = [
  { left: '21%', top: '21%', size: 17, peak: 0.55, dur: 9, delay: -2 },
  { left: '54%', top: '35%', size: 15, peak: 0.45, dur: 11, delay: -5, peach: true },
  { left: '77%', top: '19%', size: 19, peak: 0.5, dur: 10, delay: -7 },
  { left: '27%', top: '67%', size: 14, peak: 0.42, dur: 8, delay: -1 },
  { left: '70%', top: '86%', size: 16, peak: 0.48, dur: 12, delay: -4, peach: true },
  { left: '95%', top: '62%', size: 14, peak: 0.4, dur: 9, delay: -6, opt: true },
  { left: '36%', top: '48%', size: 13, peak: 0.38, dur: 13, delay: -9, opt: true },
  { left: '6%', top: '58%', size: 15, peak: 0.42, dur: 10, delay: -3, opt: true },
];
export default function DustStrip() {
  return (
    <>
      <style>{`
        .ds-field { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
        .ds-node { fill: #e9e7e2; }
        .ds-node-peach { fill: #f2908f; }
        .ds-node-dim { fill: #8f8e8c; }
        .ds-link { stroke: rgba(233, 231, 226, 0.13); stroke-width: 1; }
        .ds-pulse { transform-origin: center; transform-box: fill-box; animation: ds-pulse 4.2s ease-in-out infinite; }
        .ds-pulse-1 { animation-delay: -1.3s; }
        .ds-pulse-2 { animation-delay: -2.6s; }
        .ds-pulse-3 { animation-delay: -3.4s; }
        @keyframes ds-pulse { 0%, 100% { opacity: 0.35; transform: scale(1); } 50% { opacity: 1; transform: scale(1.55); } }
        .ds-breathe { transform-origin: center; transform-box: fill-box; animation: ds-breathe 7s ease-in-out infinite; }
        @keyframes ds-breathe { 0%, 100% { transform: scale(1); opacity: 0.55; } 50% { transform: scale(1.22); opacity: 1; } }
        .ds-drift { animation: ds-drift 24s ease-in-out infinite alternate; }
        .ds-links { animation: ds-link 6s ease-in-out infinite alternate; }
        @keyframes ds-link { from { opacity: 0.45; } to { opacity: 1; } }
        @keyframes ds-drift { from { transform: translate(0, 0); } to { transform: translate(-18px, -10px); } }
        .ds-word {
          position: absolute; transform: translate(-50%, -50%);
          font-weight: 300; letter-spacing: 0.22em; text-transform: uppercase;
          color: #ffffff; white-space: nowrap; pointer-events: none; opacity: 0;
          animation: ds-word var(--dd, 10s) ease-in-out infinite; animation-delay: var(--dl, 0s);
        }
        @keyframes ds-word {
          0%, 100% { opacity: 0; transform: translate(-50%, -44%); }
          10% { opacity: var(--o, 0.3); }
          34% { opacity: var(--o, 0.3); transform: translate(-50%, -56%); }
          46%, 88% { opacity: 0; }
        }
        

// Pricing strip background (Iryna, 2026-12-02): a quiet constellation —
// dots and schema lines on the hero's dark, with chips naming the tools
// she builds with. It replaces the cursor-stardust canvas: one effect,
// not two. Motion is deliberately slow and low-contrast (nodes pulse on
// a ~4s cycle, hub halos breathe on ~7s, the whole field drifts a few
// pixels over half a minute) so the audit bar on top stays the focus.
// Fully static under prefers-reduced-motion. Decorative only.

const CHIPS: { name: string; left: string; top: string; peach?: boolean; opt?: boolean; dx: number; dy: number; fx: number; fy: number; ax: number; ay: number; dur: number; delay: number }[] = [
  { name: 'Claude Code', left: '8%', top: '30%', peach: true, dx: 10, dy: 6, fx: -150, fy: -30, ax: 95, ay: 28, dur: 19, delay: 0 },
  { name: 'Codex', left: '30%', top: '62%', opt: true, dx: -8, dy: 8, fx: 0, fy: 130, ax: -75, ay: -32, dur: 21, delay: -8 },
  { name: 'Antigravity', left: '63%', top: '26%', peach: true, dx: 12, dy: -4, fx: 160, fy: -40, ax: -85, ay: 36, dur: 18, delay: -4 },
  { name: 'Figma', left: '84%', top: '34%', opt: true, dx: -10, dy: 6, fx: 170, fy: 10, ax: -100, ay: 22, dur: 22, delay: -13 },
  { name: 'Muse', left: '12%', top: '74%', dx: 8, dy: -6, fx: -140, fy: 40, ax: 85, ay: -26, dur: 20, delay: -6 },
  { name: 'Vercel', left: '38%', top: '84%', peach: true, dx: -6, dy: -8, fx: 60, fy: 120, ax: 100, ay: -20, dur: 17, delay: -11 },
  { name: 'Firebase', left: '60%', top: '76%', opt: true, dx: 10, dy: 4, fx: 40, fy: 130, ax: -90, ay: -28, dur: 23, delay: -15 },
  { name: 'Supabase', left: '80%', top: '72%', peach: true, dx: -12, dy: -4, fx: 160, fy: 50, ax: -105, ay: -22, dur: 19, delay: -9 },
  { name: 'Cloudflare', left: '47%', top: '33%', opt: true, dx: 6, dy: 8, fx: -40, fy: -120, ax: 75, ay: 32, dur: 21, delay: -17 },
];


/* Floating decision words (Iryna, 2026-12-02): the vocabulary a client
   has to navigate — UX, SEO, site map — drifting in and out between the
   chips, so the strip itself says "this is a lot to choose between".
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
   deep in it who answers. Marks fade in and out beside chips and words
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
        @keyframes ds-chip-move {
          0% { opacity: 0; transform: translate(0, 0); }
          5% { opacity: 1; }
          38% { opacity: 1; transform: translate(var(--dx), var(--dy)); }
          47% { opacity: 0; transform: translate(var(--fx), var(--fy)); }
          51% { opacity: 0; transform: translate(var(--ax), var(--ay)); }
          60% { opacity: 1; transform: translate(var(--ax), var(--ay)); }
          88% { opacity: 1; transform: translate(calc(var(--ax) * 0.92), calc(var(--ay) * 0.92)); }
          97%, 100% { opacity: 0; transform: translate(0, 0); }
        }
        .ds-qm {
          position: absolute; transform: translate(-50%, -50%);
          font-weight: 300; color: #ffffff; pointer-events: none; opacity: 0;
          animation: ds-word var(--dd, 10s) ease-in-out infinite; animation-delay: var(--dl, 0s);
        }
        .ds-qm-peach { color: #f2908f; }
        .ds-chip {
          animation: ds-chip-move var(--cd, 20s) ease-in-out infinite; animation-delay: var(--cl, 0s);
          position: absolute; display: flex; align-items: center; gap: 7px;
          padding: 6px 12px 7px; border-radius: 999px; pointer-events: none;
          background: rgba(255, 255, 255, 0.055); border: 1px solid rgba(255, 255, 255, 0.14);
          color: #e8e6e1; font-size: 12.5px; font-weight: 500; letter-spacing: 0.01em; white-space: nowrap;
        }
        .ds-chip i { width: 5px; height: 5px; border-radius: 50%; background: #9d9b96; display: block; }
        .ds-chip-peach i { background: #f2908f; }
        @media (max-width: 900px) {
          .ds-chip-opt { display: none; }
                    .ds-word-opt { display: none; }
          .ds-qm-opt { display: none; }
          /* On mobile the top chips drop to mid-strip — UX and SEO move
             clear of them. */
          .ds-word-ux { left: 31% !important; top: 64% !important; }
          .ds-word-seo { left: 76% !important; top: 40% !important; }
          /* The audit bar wraps to three lines on mobile and reaches
             ~40% of the strip height — the top chips move below it. */
          .ds-chip-claude-code { top: 46% !important; }
          .ds-chip-antigravity { top: 48% !important; }
        }
        @media (prefers-reduced-motion: reduce) {
          .ds-pulse, .ds-breathe, .ds-drift, .ds-links, .ds-chip { animation: none; }
          .ds-word { animation: none; opacity: 0.18; }
          .ds-qm { animation: none; opacity: 0.3; }
        }
      `}</style>
      <svg className="ds-field" viewBox="0 0 1440 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="ds-halo-w">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.20" />
            <stop offset="55%" stopColor="#ffffff" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="ds-halo-p">
            <stop offset="0%" stopColor="#f2908f" stopOpacity="0.26" />
            <stop offset="55%" stopColor="#f2908f" stopOpacity="0.07" />
            <stop offset="100%" stopColor="#f2908f" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g className="ds-drift">
          <g className="ds-links">
            <line className="ds-link" x1="120" y1="70" x2="300" y2="130" /><line className="ds-link" x1="300" y1="130" x2="470" y2="60" />
            <line className="ds-link" x1="300" y1="130" x2="430" y2="215" /><line className="ds-link" x1="470" y1="60" x2="660" y2="120" />
            <line className="ds-link" x1="430" y1="215" x2="660" y2="120" /><line className="ds-link" x1="430" y1="215" x2="610" y2="265" />
            <line className="ds-link" x1="660" y1="120" x2="880" y2="80" /><line className="ds-link" x1="660" y1="120" x2="845" y2="215" />
            <line className="ds-link" x1="610" y1="265" x2="845" y2="215" /><line className="ds-link" x1="880" y1="80" x2="1090" y2="140" />
            <line className="ds-link" x1="845" y1="215" x2="1090" y2="140" /><line className="ds-link" x1="845" y1="215" x2="1060" y2="275" />
            <line className="ds-link" x1="1090" y1="140" x2="1290" y2="70" /><line className="ds-link" x1="1090" y1="140" x2="1330" y2="215" />
            <line className="ds-link" x1="1060" y1="275" x2="1330" y2="215" /><line className="ds-link" x1="120" y1="70" x2="90" y2="230" />
            <line className="ds-link" x1="90" y1="230" x2="300" y2="130" /><line className="ds-link" x1="90" y1="230" x2="250" y2="300" />
            <line className="ds-link" x1="250" y1="300" x2="430" y2="215" /><line className="ds-link" x1="1290" y1="70" x2="1400" y2="150" />
            <line className="ds-link" x1="470" y1="60" x2="560" y2="180" /><line className="ds-link" x1="560" y1="180" x2="660" y2="120" />
            <line className="ds-link" x1="560" y1="180" x2="430" y2="215" /><line className="ds-link" x1="980" y1="255" x2="845" y2="215" />
            <line className="ds-link" x1="980" y1="255" x2="1090" y2="140" /><line className="ds-link" x1="980" y1="255" x2="1060" y2="275" />
          </g>
          <circle className="ds-breathe" cx="660" cy="120" r="86" fill="url(#ds-halo-w)" />
          <circle className="ds-breathe" cx="1090" cy="140" r="98" fill="url(#ds-halo-p)" />
          <circle cx="300" cy="130" r="56" fill="url(#ds-halo-w)" />
          <g>
            <circle className="ds-node-dim" cx="120" cy="70" r="2.4" /><circle className="ds-node ds-pulse" cx="300" cy="130" r="3.4" />
            <circle className="ds-node" cx="470" cy="60" r="2.2" /><circle className="ds-node-dim ds-pulse ds-pulse-1" cx="430" cy="215" r="2.8" />
            <circle className="ds-node" cx="560" cy="180" r="2" /><circle className="ds-node ds-pulse ds-pulse-2" cx="610" cy="265" r="2.6" />
            <circle className="ds-node" cx="660" cy="120" r="5.2" /><circle className="ds-node-dim" cx="880" cy="80" r="2.3" />
            <circle className="ds-node ds-pulse ds-pulse-3" cx="845" cy="215" r="3" /><circle className="ds-node-peach" cx="1090" cy="140" r="5.6" />
            <circle className="ds-node-dim" cx="1290" cy="70" r="2.4" /><circle className="ds-node ds-pulse ds-pulse-1" cx="1330" cy="215" r="2.7" />
            <circle className="ds-node" cx="1060" cy="275" r="2.2" /><circle className="ds-node-dim ds-pulse ds-pulse-2" cx="90" cy="230" r="2.5" />
            <circle className="ds-node" cx="250" cy="300" r="2" /><circle className="ds-node-dim" cx="1400" cy="150" r="2.2" />
            <circle className="ds-node-peach ds-pulse" cx="980" cy="255" r="2.6" />
            <circle className="ds-node-dim" cx="180" cy="160" r="1.7" /><circle className="ds-node-dim" cx="760" cy="290" r="1.7" />
            <circle className="ds-node-dim" cx="1180" cy="300" r="1.7" /><circle className="ds-node-dim" cx="540" cy="40" r="1.6" />
            <circle className="ds-node-dim" cx="960" cy="45" r="1.6" /><circle className="ds-node-dim" cx="720" cy="200" r="1.6" />
          </g>
        </g>
      </svg>
      {CHIPS.map((c) => (
        <span
          key={c.name}
          className={`ds-chip ds-chip-${c.name.toLowerCase().replace(/\s+/g, '-')}${c.peach ? ' ds-chip-peach' : ''}${c.opt ? ' ds-chip-opt' : ''}`}
          style={{ left: c.left, top: c.top, ['--dx' as string]: `${c.dx}px`, ['--dy' as string]: `${c.dy}px`, ['--fx' as string]: `${c.fx}px`, ['--fy' as string]: `${c.fy}px`, ['--ax' as string]: `${c.ax}px`, ['--ay' as string]: `${c.ay}px`, ['--cd' as string]: `${c.dur}s`, ['--cl' as string]: `${c.delay}s` } as React.CSSProperties}
          aria-hidden="true"
        >
          <i />
          {c.name}
        </span>
      ))}
      {WORDS.map((w) => (
        <span
          key={w.text}
          className={`ds-word ds-word-${w.text.toLowerCase().replace(/\s+/g, '-')}${w.opt ? ' ds-word-opt' : ''}`}
          style={{ left: w.left, top: w.top, fontSize: w.size, ['--o' as string]: w.peak, ['--dd' as string]: `${w.dur}s`, ['--dl' as string]: `${w.delay}s` } as React.CSSProperties}
          aria-hidden="true"
        >
          {w.text}
        </span>
      ))}
      {MARKS.map((m, i) => (
        <span
          key={i}
          className={`ds-qm${m.peach ? ' ds-qm-peach' : ''}${m.opt ? ' ds-qm-opt' : ''}`}
          style={{ left: m.left, top: m.top, fontSize: m.size, ['--o' as string]: m.peak, ['--dd' as string]: `${m.dur}s`, ['--dl' as string]: `${m.delay}s` } as React.CSSProperties}
          aria-hidden="true"
        >
          ?
        </span>
      ))}
    </>
  );
}

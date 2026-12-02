const R = 2400;
const STAGE_W = 1440;
const STAGE_H = 545;
const TOP_Y = 96;
const CARD_W = 180;
const CARD_H = 252;
const ANGLES = [-22, -14.7, -7.3, 0, 7.3, 14.7, 22];

function cardStyle(deg: number) {
  const th = (deg * Math.PI) / 180;
  const x = STAGE_W / 2 + R * Math.sin(th);
  const y = TOP_Y + R * (1 - Math.cos(th));
  return {
    left: `${((x - CARD_W / 2) / STAGE_W) * 100}%`,
    top: `${(y / STAGE_H) * 100}%`,
    transform: `rotate(${deg}deg)`,
  } as const;
}

export default function ArcCarousel() {
  return (
    <section className="ac-section" aria-label="Selected work">
      <style>{`
        .ac-section {
          background: #ffffff;
          overflow: hidden;
          font-family: var(--font-body), 'Plus Jakarta Sans', sans-serif;
        }
        .ac-stage {
          position: relative;
          width: min(1440px, 100%);
          margin: 0 auto;
          aspect-ratio: 1440 / 545;
        }
        .ac-track {
          position: absolute;
          inset: 0;
          animation: acDrift 11s ease-in-out infinite alternate;
        }
        .ac-card {
          position: absolute;
          width: 12.5%;
          aspect-ratio: 180 / 252;
          border-radius: 18px;
          background: #d8d8db;
        }
        .ac-card-alt { background: #cdced2; }
        @keyframes acDrift {
          from { transform: translateX(0); }
          to { transform: translateX(-12px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .ac-track { animation: none; }
        }
      `}</style>
      <div className="ac-stage">
        <div className="ac-track">
          {ANGLES.map((deg, i) => (
            <div
              key={deg}
              className={i % 2 ? 'ac-card ac-card-alt' : 'ac-card'}
              style={cardStyle(deg)}
              aria-hidden="true"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';

import { useEffect, useRef } from 'react';

/* Silent card recording — same playback pattern as the homepage case
   videos (ArcCarousel TrioVideo): muted, looping, and it never plays
   for visitors who prefer reduced motion. */
export default function LabVideo({
  src,
  poster,
  label,
  position,
  startAt,
}: {
  src: string;
  poster: string;
  label: string;
  position?: string;
  startAt?: number;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (startAt) {
      const seek = () => {
        try {
          v.currentTime = startAt;
        } catch {
          /* metadata not ready yet */
        }
      };
      if (v.readyState >= 1) seek();
      else v.addEventListener('loadedmetadata', seek, { once: true });
    }
    v.play().catch(() => {});
  }, [startAt]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}

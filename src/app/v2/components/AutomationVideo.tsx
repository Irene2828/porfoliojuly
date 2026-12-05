'use client';

import { useEffect, useRef } from 'react';

/* Homepage automation demo recording — same playback discipline as the
   lab card recordings: muted and looping, and it never plays for
   visitors who prefer reduced motion (they get the poster frame). */
export default function AutomationVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      v.pause();
      return;
    }
    v.play().catch(() => {});
  }, []);

  return (
    <video
      ref={ref}
      src="/workflow-setup-demo.mp4"
      poster="/automation-demo-poster.jpg"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-label="Automation demo: an agent workflow set up end to end — from a client's form to an approved reply."
    />
  );
}

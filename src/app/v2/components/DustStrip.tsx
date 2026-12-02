'use client';

import { useEffect, useRef } from 'react';

// Band-local version of the hero's "magic dust" (see CursorTrail.tsx):
// the same peach stardust particles — same colour, size, drift and fade —
// spawned by mouse movement, but drawn on a canvas inside this band
// instead of the full-viewport overlay. Static (no canvas animation)
// on touch devices and under prefers-reduced-motion.

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
}

export default function DustStrip() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Accessibility / touch check: do not animate in those cases.
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouchDevice = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    if (prefersReducedMotion || isTouchDevice) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const band = canvas.parentElement;
    if (!band) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: Particle[] = [];
    let animationFrameId: number;

    const resizeCanvas = () => {
      const rect = band.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(rect.width));
      canvas.height = Math.max(1, Math.round(rect.height));
    };
    resizeCanvas();
    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(band);

    const spawnDust = (x: number, y: number, target: EventTarget | null) => {
      const targetElement = target instanceof HTMLElement ? target : null;
      const isInteractive = targetElement?.closest('a, button, [role="button"]');
      const numParticles = isInteractive ? (Math.random() > 0.4 ? 2 : 1) : (Math.random() > 0.55 ? 1 : 0);
      for (let i = 0; i < numParticles; i++) {
        particles.push({
          x: x + (Math.random() - 0.5) * 4,
          y: y + (Math.random() - 0.5) * 4,
          vx: (Math.random() - 0.5) * 0.9,
          vy: (Math.random() - 0.5) * 0.9 - 0.15, // Subtle gentle drift
          life: 1,
          maxLife: Math.random() * 25 + 18,
          size: Math.random() > 0.5 ? 1.5 : 1.2, // Delicate 1.2px - 1.5px fine dust
        });
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = band.getBoundingClientRect();
      spawnDust(e.clientX - rect.left, e.clientY - rect.top, e.target);
    };
    band.addEventListener('mousemove', handleMouseMove);

    // Animation loop — same render math as CursorTrail.
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Brand peach color (#f2908f)
      const baseColor = '242, 144, 143';

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.x += p.vx;
        p.y += p.vy;
        p.life -= 1 / p.maxLife;

        if (p.life > 0) {
          const alpha = Math.min(0.72, Math.max(0, p.life * 0.72));
          ctx.fillStyle = `rgba(${baseColor}, ${alpha})`;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      particles = particles.filter((p) => p.life > 0);
      animationFrameId = requestAnimationFrame(render);
    };
    render();

    return () => {
      band.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pk-dust"
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
    />
  );
}

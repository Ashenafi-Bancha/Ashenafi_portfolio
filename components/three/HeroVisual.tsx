'use client';

import dynamic from 'next/dynamic';
import { useTheme } from 'next-themes';
import { useEffect, useRef, useState } from 'react';
import { GLOBE_RADIUS } from './heroState';

const ParticleGlobe = dynamic(() => import('./ParticleGlobe'), { ssr: false });

/** Deterministic SVG globe: server-rendered poster, and the fallback on phones / reduced motion. */
function GlobePoster() {
  const points: { x: number; y: number; z: number }[] = [];
  const count = 520;
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const t = golden * i;
    // Tilt toward the viewer like the 3D version.
    const x = Math.cos(t) * r;
    const z0 = Math.sin(t) * r;
    const yT = y * Math.cos(0.35) - z0 * Math.sin(0.35);
    const zT = y * Math.sin(0.35) + z0 * Math.cos(0.35);
    points.push({ x, y: yT, z: zT });
  }
  const scale = 100 / GLOBE_RADIUS;
  return (
    <svg viewBox="-110 -110 220 220" className="h-full w-full text-fg" aria-hidden>
      {points.map((p, i) => (
        <circle
          key={i}
          cx={(p.x * GLOBE_RADIUS * scale * 0.95).toFixed(2)}
          cy={(-p.y * GLOBE_RADIUS * scale * 0.95).toFixed(2)}
          r={(0.55 + (p.z + 1) * 0.35).toFixed(2)}
          fill="currentColor"
          opacity={(0.08 + ((p.z + 1) / 2) * 0.5).toFixed(2)}
        />
      ))}
      <circle cx="38" cy="-4" r="2.4" className="fill-accent" />
    </svg>
  );
}

/**
 * Hero 3D: loads the WebGL globe after first paint on capable devices (fine pointer, ≥768px,
 * no reduced motion, not save-data). Rendering pauses while the hero is off-screen.
 */
export function HeroVisual({ className = '' }: { className?: string }) {
  const { resolvedTheme } = useTheme();
  const container = useRef<HTMLDivElement>(null);
  const [enable3D, setEnable3D] = useState(false);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const capable =
      window.matchMedia('(min-width: 768px) and (hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
      !connection?.saveData;
    if (!capable) return;

    // Wait until the browser is idle so 3D never competes with first paint.
    const start = () => setEnable3D(true);
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 600));
    const id = idle(start);
    return () => (window.cancelIdleCallback ? window.cancelIdleCallback(id as number) : window.clearTimeout(id as number));
  }, []);

  useEffect(() => {
    if (!container.current) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: '100px' });
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={container} className={className}>
      <div className={`absolute inset-0 transition-opacity duration-1000 ${enable3D ? 'opacity-0' : 'opacity-100'}`}>
        <div className="mx-auto aspect-square h-full max-h-full">
          <GlobePoster />
        </div>
      </div>
      {enable3D && (
        <div className="absolute inset-0 animate-[fadeIn_1.2s_ease-out_both]">
          <ParticleGlobe dark={resolvedTheme !== 'light'} active={inView} />
        </div>
      )}
    </div>
  );
}

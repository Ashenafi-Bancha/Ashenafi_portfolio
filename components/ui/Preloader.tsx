'use client';

import { useRef } from 'react';
import { profile } from '@/content/profile';
import { useIsoLayoutEffect } from '@/hooks/useIsoLayoutEffect';
import { gsap, motion } from '@/lib/animations/gsap';

/**
 * First-visit-per-session intro: a 0→100 counter and the monogram, then a curtain lifts into the hero.
 * Skipped instantly (via an inline script setting html[data-preloaded]) on repeat visits and reduced motion.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const html = document.documentElement;
    if (html.hasAttribute('data-preloaded') || !root.current) return;

    const done = () => {
      try {
        sessionStorage.setItem('preloaded', '1');
      } catch {
        // ignore
      }
      html.setAttribute('data-preloaded', '');
    };

    const state = { n: 0 };
    const ctx = gsap.context(() => {
      gsap
        .timeline({ onComplete: done })
        .to(state, {
          n: 100,
          duration: 1.1,
          ease: 'power2.inOut',
          onUpdate: () => {
            if (count.current) count.current.textContent = String(Math.round(state.n)).padStart(3, '0');
          },
        })
        .to(bar.current, { scaleX: 1, duration: 1.1, ease: 'power2.inOut' }, 0)
        .to('[data-preloader-fade]', { opacity: 0, y: -20, duration: 0.4, ease: motion.ease.quart })
        // Start the hero reveal as the curtain begins to lift, so the two overlap.
        .call(() => window.dispatchEvent(new Event('preloader:done')))
        .to(root.current, { yPercent: -100, duration: 0.9, ease: motion.ease.cinematic }, '<');
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={root}
      className="preloader fixed inset-0 z-[150] flex flex-col justify-between bg-[#0a0a0b] p-[clamp(1rem,4vw,3rem)] text-[#f4f4f5]"
      aria-hidden
    >
      <div data-preloader-fade className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em] text-white/50">
        <span>{profile.fullName}</span>
        <span>{profile.location}</span>
      </div>
      <div data-preloader-fade className="flex items-end justify-between gap-6">
        <span className="text-[clamp(4rem,14vw,12rem)] font-medium leading-none tracking-[-0.06em]">{profile.initials}</span>
        <span ref={count} className="font-mono text-[clamp(2rem,6vw,5rem)] tabular-nums leading-none text-white/80">
          000
        </span>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/10">
        <div ref={bar} className="h-full origin-left scale-x-0 bg-[#3b82f6]" />
      </div>
    </div>
  );
}

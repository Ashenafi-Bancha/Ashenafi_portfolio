'use client';

import { type RefObject } from 'react';
import { gsap } from '@/lib/animations/gsap';
import { useIsoLayoutEffect } from './useIsoLayoutEffect';

/** Scroll-linked vertical drift. Positive `speed` moves slower than the page, negative faster. */
export const useParallax = (ref: RefObject<HTMLElement | null>, speed = 0.2) => {
  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { yPercent: speed * 50 },
        {
          yPercent: speed * -50,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
        }
      );
    }, el);
    return () => ctx.revert();
  }, [speed]);
};

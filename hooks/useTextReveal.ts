'use client';

import { type RefObject } from 'react';
import { gsap, motion, ScrollTrigger, SplitText } from '@/lib/animations/gsap';
import { useIsoLayoutEffect } from './useIsoLayoutEffect';

interface Options {
  /** What to animate: lines for paragraphs, words or chars for headlines. */
  by?: 'lines' | 'words' | 'chars';
  delay?: number;
  /** 'scroll' reveals when the element enters the viewport; 'load' waits for the preloader. */
  trigger?: 'scroll' | 'load';
  stagger?: number;
}

/**
 * Masked line/word/char reveal using GSAP SplitText. Scroll reveals are split lazily, just before
 * the element reaches the viewport, so page load doesn't pay for every heading at once.
 * Reverts cleanly on unmount and re-splits on resize.
 */
export const useTextReveal = (ref: RefObject<HTMLElement | null>, options: Options = {}) => {
  const { by = 'lines', delay = 0, trigger = 'scroll', stagger } = options;

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let split: SplitText | undefined;
    const run = () => {
      split = SplitText.create(el, {
        type: by === 'chars' ? 'lines,words,chars' : by === 'words' ? 'lines,words' : 'lines',
        mask: 'lines',
        autoSplit: true,
        // Headings may carry an aria-label; on spans/paragraphs it's not allowed, and line/word splits stay readable.
        aria: /^H[1-6]$/.test(el.tagName) ? 'auto' : 'none',
        onSplit(self) {
          const targets = by === 'chars' ? self.chars : by === 'words' ? self.words : self.lines;
          return gsap.from(targets, {
            yPercent: 115,
            duration: motion.duration.long,
            ease: motion.ease.expo,
            stagger: stagger ?? (by === 'chars' ? motion.stagger.tight : motion.stagger.base),
            delay,
          });
        },
      });
    };

    let lazy: ScrollTrigger | undefined;
    if (trigger === 'load') {
      if (document.documentElement.hasAttribute('data-preloaded')) run();
      else window.addEventListener('preloader:done', run, { once: true });
    } else {
      // Split ~25% of a screen before the element appears, so the reveal starts as it enters.
      lazy = ScrollTrigger.create({ trigger: el, start: 'top 112%', once: true, onEnter: run });
    }

    return () => {
      window.removeEventListener('preloader:done', run);
      lazy?.kill();
      split?.revert();
    };
  }, [by, delay, trigger, stagger]);
};

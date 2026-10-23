'use client';

import Lenis from 'lenis';
import { usePathname } from 'next/navigation';
import { createContext, useCallback, useContext, useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/animations/gsap';

interface ScrollContextValue {
  getLenis: () => Lenis | null;
  scrollTo: (target: string | number | HTMLElement, options?: { immediate?: boolean }) => void;
}

const ScrollContext = createContext<ScrollContextValue>({ getLenis: () => null, scrollTo: () => {} });

export const useSmoothScroll = () => useContext(ScrollContext);

const NAV_OFFSET = -24;

/** Lenis smooth scroll driven by GSAP's ticker so ScrollTrigger stays in sync. Disabled for reduced motion. */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const instance = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), autoRaf: false });
    lenisRef.current = instance;

    instance.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback<ScrollContextValue['scrollTo']>((target, options) => {
    const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
    if (el === null) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: NAV_OFFSET, immediate: options?.immediate, duration: 1.4 });
    } else if (typeof el === 'number') {
      window.scrollTo({ top: el });
    } else {
      el.scrollIntoView({ behavior: options?.immediate ? 'auto' : 'smooth' });
    }
  }, []);

  // In-page anchors (#about) scroll smoothly instead of jumping.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href*="#"]');
      if (!anchor || event.metaKey || event.ctrlKey) return;
      const url = new URL(anchor.href);
      if (url.pathname !== window.location.pathname || !url.hash) return;
      const target = document.querySelector<HTMLElement>(url.hash);
      if (!target) return;
      event.preventDefault();
      scrollTo(target);
      history.replaceState(null, '', url.hash);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [scrollTo]);

  // New route: start at the top (or at the hash), then let ScrollTrigger re-measure.
  useEffect(() => {
    const hash = window.location.hash;
    const target = hash ? document.querySelector<HTMLElement>(hash) : null;
    if (target) {
      const id = window.setTimeout(() => {
        ScrollTrigger.refresh();
        scrollTo(target, { immediate: true });
      }, 250);
      return () => window.clearTimeout(id);
    } else {
      lenisRef.current?.scrollTo(0, { immediate: true });
    }
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 100);
    return () => window.clearTimeout(id);
  }, [pathname, scrollTo]);

  const getLenis = useCallback(() => lenisRef.current, []);

  return <ScrollContext.Provider value={{ getLenis, scrollTo }}>{children}</ScrollContext.Provider>;
}

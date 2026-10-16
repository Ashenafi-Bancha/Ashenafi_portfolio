'use client';

import { useRef } from 'react';
import { useIsoLayoutEffect } from '@/hooks/useIsoLayoutEffect';
import { useTextReveal } from '@/hooks/useTextReveal';
import { gsap, motion } from '@/lib/animations/gsap';

export function CaseTitle({ children }: { children: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useTextReveal(ref, { by: 'words' });
  return (
    <h1 ref={ref} className="mt-6 text-[length:var(--text-h1)] font-medium">
      {children}
    </h1>
  );
}

export function CaseReveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useIsoLayoutEffect(() => {
    if (!ref.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from(ref.current, { y: 50, opacity: 0, duration: motion.duration.reveal, ease: motion.ease.expo, scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true } });
    });
    return () => ctx.revert();
  }, []);
  return <section ref={ref}>{children}</section>;
}

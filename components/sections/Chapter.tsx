'use client';

import { useRef } from 'react';
import { useIsoLayoutEffect } from '@/hooks/useIsoLayoutEffect';
import { useTextReveal } from '@/hooks/useTextReveal';
import { gsap } from '@/lib/animations/gsap';

/**
 * Large divider that opens a chapter of the site, so the software and translation halves
 * read as two clearly separate bodies of work.
 */
export function Chapter({
  part,
  title,
  accent,
  description,
  contents,
  id,
}: {
  part: string;
  title: string;
  accent: string;
  description: string;
  contents: string[];
  id: string;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const rule = useRef<HTMLDivElement>(null);
  useTextReveal(heading, { by: 'words' });

  useIsoLayoutEffect(() => {
    if (!rule.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(rule.current, { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: rule.current, start: 'top 90%', once: true } });
    });
    return () => ctx.revert();
  }, []);

  return (
    <header id={id} className="shell pt-[clamp(5rem,12vw,10rem)]">
      <div ref={rule} className="h-px origin-left bg-accent" />
      <div className="mt-8 grid gap-8 lg:grid-cols-[auto_1fr_auto] lg:items-end lg:gap-16">
        <p className="font-mono text-sm uppercase tracking-[0.25em] text-accent-ink">{part}</p>
        <div>
          <h2 ref={heading} className="text-[clamp(2.75rem,8vw,7rem)] font-medium leading-[0.9] tracking-[-0.06em]">
            {title} <span className="serif-accent text-accent-ink">{accent}</span>
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{description}</p>
        </div>
        <ul className="flex flex-wrap gap-2 lg:max-w-xs lg:justify-end">
          {contents.map((item) => (
            <li key={item} className="chip">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

'use client';

import { useRef } from 'react';
import { timeline, type TimelineItem } from '@/content/experience';
import { SectionHeading } from '@/components/ui/primitives';
import { useIsoLayoutEffect } from '@/hooks/useIsoLayoutEffect';
import { gsap, motion } from '@/lib/animations/gsap';

function Column({ title, items }: { title: string; items: TimelineItem[] }) {
  const list = useRef<HTMLOListElement>(null);
  const line = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    if (!list.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(line.current, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: list.current, start: 'top 75%', end: 'bottom 60%', scrub: true } });
      gsap.utils.toArray<HTMLElement>('[data-entry]').forEach((entry) => {
        gsap.from(entry, { y: 40, opacity: 0, duration: motion.duration.reveal, ease: motion.ease.expo, scrollTrigger: { trigger: entry, start: 'top 85%', once: true } });
      });
    }, list);
    return () => ctx.revert();
  }, []);

  return (
    <div>
      <p className="eyebrow mb-8">{title}</p>
      <div className="relative">
        <div aria-hidden className="absolute bottom-0 left-0 top-2 w-px bg-line">
          <div ref={line} className="h-full w-full origin-top bg-accent" />
        </div>
      <ol ref={list} className="space-y-12 pl-8">
        {items.map((item) => (
          <li key={`${item.org}-${item.title}`} data-entry className="relative">
            <span aria-hidden className={`absolute -left-8 top-2 h-[9px] w-[9px] -translate-x-1 rounded-full border-2 border-bg ${item.current ? 'bg-accent' : 'bg-subtle'}`} />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-2xl font-medium tracking-tight">{item.title}</h3>
              <span className="font-mono text-xs text-subtle">{item.period}</span>
            </div>
            <p className="mt-1 text-accent-ink">
              {item.org}
              {item.current && <span className="ml-2 rounded-full bg-accent-soft px-2 py-0.5 text-[11px] font-medium">Now</span>}
            </p>
            <p className="mt-3 text-muted">{item.summary}</p>
            {item.highlights.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="chip">
                    {highlight}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
      </div>
    </div>
  );
}

export function Experience() {
  return (
    <section id="experience" className="py-[clamp(4rem,10vw,8rem)]">
      <div className="shell grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
        <SectionHeading
          index="01"
          eyebrow="Experience"
          title={
            <>
              Where I&apos;ve <span className="serif-accent text-accent-ink">shipped</span>.
            </>
          }
          description="Roles, internships and freelance work, most recent first."
        />
        <Column title="Work" items={timeline.filter((item) => item.kind === 'work')} />
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section id="education" className="border-t border-line py-[clamp(4rem,10vw,8rem)]">
      <div className="shell grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
        <SectionHeading
          index="02"
          eyebrow="Education"
          title={
            <>
              Where I <span className="serif-accent text-accent-ink">learned</span>.
            </>
          }
          description="Computer science at Addis Ababa University, and the school that started it."
        />
        <Column title="Schools" items={timeline.filter((item) => item.kind === 'education')} />
      </div>
    </section>
  );
}

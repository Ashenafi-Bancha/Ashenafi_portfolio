'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useRef, useState } from 'react';
import { processSteps } from '@/content/services';
import { SectionHeading } from '@/components/ui/primitives';
import { useIsoLayoutEffect } from '@/hooks/useIsoLayoutEffect';
import { gsap, ScrollTrigger } from '@/lib/animations/gsap';

/**
 * Scroll storytelling: the section is tall and its content sticks; scroll position picks the
 * active step and draws the progress line. Phones / reduced motion get a simple list.
 */
export function Process() {
  const section = useRef<HTMLElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useIsoLayoutEffect(() => {
    const el = section.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const trigger = ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          setActive(Math.min(processSteps.length - 1, Math.floor(self.progress * processSteps.length)));
          if (bar.current) bar.current.style.transform = `scaleY(${self.progress})`;
        },
      });
      return () => trigger.kill();
    });
    return () => mm.revert();
  }, []);

  const step = processSteps[active];

  return (
    <section ref={section} id="process" className="relative lg:h-[420vh]">
      <div className="shell py-[clamp(6rem,14vw,10rem)] lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:py-0">
        <SectionHeading
          index="05"
          eyebrow="Process"
          title={
            <>
              How we go from idea to <span className="serif-accent text-accent-ink">launch</span>.
            </>
          }
        />

        {/* Desktop: one step at a time */}
        <div className="mt-16 hidden grid-cols-[auto_1fr_1.2fr] items-start gap-12 lg:grid">
          <div className="relative h-64 w-px bg-line">
            <div ref={bar} className="absolute inset-0 origin-top scale-y-0 bg-accent" />
          </div>
          <ol className="space-y-3">
            {processSteps.map((item, i) => (
              <li
                key={item.title}
                className={`flex items-baseline gap-4 text-[clamp(1.75rem,3vw,2.75rem)] font-medium leading-none tracking-[-0.04em] transition-colors duration-500 ${
                  i === active ? 'text-fg' : 'text-subtle'
                }`}
              >
                <span className="font-mono text-xs tracking-normal">0{i + 1}</span>
                {item.title}
              </li>
            ))}
          </ol>
          <div className="relative min-h-48">
            <AnimatePresence mode="wait">
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -20, filter: 'blur(6px)' }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="font-mono text-[clamp(4rem,8vw,7rem)] leading-none text-accent">0{active + 1}</p>
                <p className="mt-6 max-w-md text-xl leading-relaxed text-muted">{step.text}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile / reduced motion */}
        <ol className="mt-12 space-y-8 lg:hidden">
          {processSteps.map((item, i) => (
            <li key={item.title} className="border-t border-line pt-6">
              <p className="font-mono text-xs text-accent-ink">0{i + 1}</p>
              <h3 className="mt-2 text-3xl font-medium">{item.title}</h3>
              <p className="mt-3 text-muted">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

'use client';

import { ArrowDownRight, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useRef } from 'react';
import { profile } from '@/content/profile';
import { marqueeWords } from '@/content/services';
import { HeroVisual } from '@/components/three/HeroVisual';
import { heroState } from '@/components/three/heroState';
import { CvButtons } from '@/components/ui/CvViewer';
import { Magnetic, VelocityMarquee } from '@/components/ui/primitives';
import { useIsoLayoutEffect } from '@/hooks/useIsoLayoutEffect';
import { useTextReveal } from '@/hooks/useTextReveal';
import { gsap, motion } from '@/lib/animations/gsap';

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const first = useRef<HTMLSpanElement>(null);
  const last = useRef<HTMLSpanElement>(null);
  const content = useRef<HTMLDivElement>(null);

  useTextReveal(first, { by: 'chars', trigger: 'load', stagger: 0.035 });
  useTextReveal(last, { by: 'chars', trigger: 'load', stagger: 0.035, delay: 0.15 });

  useIsoLayoutEffect(() => {
    const el = section.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const onPointer = (event: PointerEvent) => {
      heroState.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      heroState.mouse.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    const ctx = gsap.context(() => {
      // Scroll drives the globe → grid morph and lifts the copy away.
      gsap.to(heroState, {
        progress: 1,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
      });
      if (!reduced) {
        gsap.to(content.current, {
          yPercent: -18,
          opacity: 0.2,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
        });
        const reveal = () =>
          gsap.from('[data-hero-fade]', { y: 24, opacity: 0, duration: motion.duration.reveal, ease: motion.ease.expo, stagger: 0.08, delay: 0.5 });
        if (document.documentElement.hasAttribute('data-preloaded')) reveal();
        else window.addEventListener('preloader:done', reveal, { once: true });
      }
    }, el);

    return () => {
      window.removeEventListener('pointermove', onPointer);
      ctx.revert();
      heroState.progress = 0;
    };
  }, []);

  return (
    <section ref={section} id="home" className="relative isolate min-h-[100svh] overflow-hidden">
      <div aria-hidden className="grid-lines pointer-events-none absolute inset-0 -z-20 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/3 -z-20 h-[60vmin] w-[60vmin] -translate-x-1/2 rounded-full bg-[var(--glow)] blur-[120px]" />
      <HeroVisual className="pointer-events-none absolute inset-x-0 top-[8vh] -z-10 h-[46vh] opacity-35 md:left-[18%] md:top-[6vh] md:h-[78vh] md:opacity-100 lg:left-[30%]" />

      <div ref={content} className="shell relative flex min-h-[100svh] flex-col justify-end pb-[clamp(2rem,6vh,4rem)] pt-32">
        <div data-hero-fade className="mb-8 flex flex-wrap items-center gap-3">
          <span className="chip !text-fg">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {profile.availability}
          </span>
          <span className="chip">{profile.title}</span>
        </div>

        <h1 className="text-[length:var(--text-display)] font-medium leading-[0.82] tracking-[-0.065em]">
          <span className="sr-only">{profile.fullName}, Full-Stack Software Engineer and Wolaita Language Translator in Addis Ababa, Ethiopia</span>
          <span ref={first} aria-hidden className="block">
            {profile.firstName}
          </span>
          <span ref={last} aria-hidden className="serif-accent block pl-[0.06em] text-muted">
            {profile.lastName}
          </span>
        </h1>

        <div className="mt-10 grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-end">
          <p className="max-w-xl text-[clamp(1.1rem,1.6vw,1.5rem)] leading-snug">
            {profile.mission} <span className="text-muted">{profile.heroSummary}</span>
          </p>
          <div data-hero-fade className="flex flex-col gap-3 md:items-end">
            <div className="flex flex-wrap items-center gap-3 md:justify-end">
            <Magnetic>
              <Link href="#contact" className="btn btn-primary group" data-cursor="Hire">
                Start a project <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </Magnetic>
            <Magnetic>
              <Link href="#work" className="btn btn-ghost">
                View work <ArrowDownRight size={16} />
              </Link>
            </Magnetic>
            </div>
            <CvButtons size="sm" className="md:justify-end" />
          </div>
        </div>

        <div data-hero-fade className="mt-12 flex items-center justify-between border-t border-line pt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">
          <span>{profile.location}</span>
          <span className="hidden sm:inline">Scroll to digitalize ↓</span>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </div>
    </section>
  );
}

export function MarqueeBand() {
  return (
    <section aria-label="What I build" className="border-y border-line py-6">
      <VelocityMarquee items={marqueeWords} className="text-[clamp(2.5rem,7vw,6rem)] font-medium leading-none tracking-[-0.05em]" />
    </section>
  );
}

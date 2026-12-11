'use client';

import { ArrowUpRight } from 'lucide-react';
import { useRef } from 'react';
import { featuredProjects, type Project } from '@/content/projects';
import { TransitionLink } from '@/components/providers/Transitions';
import { ProjectCover, SectionHeading, TiltCard } from '@/components/ui/primitives';
import { useIsoLayoutEffect } from '@/hooks/useIsoLayoutEffect';
import { gsap } from '@/lib/animations/gsap';

function WorkCard({ project, index }: { project: Project; index: number }) {
  return (
    <TiltCard className="h-full">
      <TransitionLink
        href={`/work/${project.slug}`}
        sharedName={`work-${project.slug}`}
        data-cursor="View"
        className="group flex h-full flex-col"
      >
        <ProjectCover project={project} vtSource sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[16/10] w-full rounded-[var(--radius-card)] border border-line" />
        <div className="mt-5 flex items-start justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">
              {String(index + 1).padStart(2, '0')} · {project.industry}
            </p>
            <h3 className="mt-2 text-[length:var(--text-h3)] font-medium">{project.title}</h3>
            <p className="mt-2 max-w-md text-sm text-muted">{project.tagline}</p>
          </div>
          <span className="mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line-strong transition-colors group-hover:bg-accent group-hover:text-white">
            <ArrowUpRight size={18} />
          </span>
        </div>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((tag) => (
            <li key={tag} className="chip !py-0.5 font-mono !text-[11px]">
              {tag}
            </li>
          ))}
        </ul>
      </TransitionLink>
    </TiltCard>
  );
}

/**
 * Desktop: the section pins and the cards travel horizontally with vertical scroll.
 * Phones and tablets: a simple vertical list, one project per row.
 */
export function SelectedWork() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const el = section.current;
    const row = track.current;
    if (!el || !row) return;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const distance = () => row.scrollWidth - window.innerWidth;
      gsap.to(row, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={section} id="work" className="relative overflow-hidden py-[clamp(6rem,12vw,8rem)] lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-0">
      <div className="shell lg:hidden">
        <SectionHeading index="03" eyebrow="Selected work" title={<>Work that runs <span className="serif-accent text-accent-ink">real</span> businesses.</>} />
      </div>

      <div
        ref={track}
        className="mt-12 flex flex-col gap-14 px-[clamp(1rem,4vw,3rem)] sm:gap-16 lg:mt-0 lg:flex-row lg:gap-10 lg:overflow-visible"
      >
        <div className="hidden w-[38vw] shrink-0 flex-col justify-center pr-8 lg:flex">
          <SectionHeading
            index="03"
            eyebrow="Selected work"
            title={
              <>
                Work that runs <span className="serif-accent text-accent-ink">real</span> businesses.
              </>
            }
            description="Featured projects, from a US limousine company to Ethiopian hospitality and heritage. Keep scrolling."
          />
        </div>
        {featuredProjects.map((project, i) => (
          <div key={project.slug} className="w-full lg:w-[46vw] lg:shrink-0">
            <WorkCard project={project} index={i} />
          </div>
        ))}
        <div aria-hidden className="hidden w-px shrink-0 lg:block" />
      </div>
    </section>
  );
}

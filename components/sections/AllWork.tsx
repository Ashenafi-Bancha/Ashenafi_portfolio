'use client';

import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { projects, type ProjectKind } from '@/content/projects';
import { TransitionLink } from '@/components/providers/Transitions';
import { ProjectCover, SectionHeading } from '@/components/ui/primitives';

type Filter = 'All' | ProjectKind;
const allFilters: Filter[] = ['All', 'Web', 'Mobile', 'SaaS', 'Systems'];
// Only show categories that actually have projects.
const filters = allFilters.filter((item) => item === 'All' || projects.some((project) => project.kinds.includes(item)));

const statusDot: Record<string, string> = {
  Live: 'bg-emerald-500',
  Delivered: 'bg-accent',
  'Launching soon': 'bg-amber-500',
  Prototype: 'bg-subtle',
};

export function AllWork() {
  const [filter, setFilter] = useState<Filter>('All');
  const visible = filter === 'All' ? projects : projects.filter((project) => project.kinds.includes(filter));

  return (
    <section id="projects" className="py-[clamp(6rem,14vw,12rem)]">
      <div className="shell">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="04"
            eyebrow="All projects"
            title={
              <>
                {projects.length} projects, <span className="serif-accent text-accent-ink">one standard</span>.
              </>
            }
          />
          <LayoutGroup>
            <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-2">
              {filters.map((item) => {
                const active = filter === item;
                const count = item === 'All' ? projects.length : projects.filter((project) => project.kinds.includes(item)).length;
                return (
                  <button
                    key={item}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setFilter(item)}
                    className={`relative isolate inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors ${
                      active ? 'border-transparent text-white' : 'border-line text-muted hover:text-fg'
                    }`}
                  >
                    {active && (
                      <motion.span layoutId="work-filter" className="absolute inset-0 -z-10 rounded-full bg-btn" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                    )}
                    {item}
                    <span className={`font-mono text-[10px] ${active ? 'text-white/70' : 'text-subtle'}`}>{count}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </div>

        <motion.ul layout className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <motion.li
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <TransitionLink
                  href={`/work/${project.slug}`}
                  sharedName={`work-${project.slug}`}
                  data-cursor="Open"
                  className="group block"
                >
                  <ProjectCover project={project} vtSource sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw" className="aspect-[4/3] rounded-3xl border border-line" />
                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="truncate text-lg font-medium tracking-tight">{project.title}</h3>
                      <p className="mt-1 flex items-center gap-2 text-sm text-muted">
                        <span className={`h-1.5 w-1.5 rounded-full ${statusDot[project.status]}`} aria-hidden />
                        {project.status} · {project.industry}
                      </p>
                    </div>
                    <ArrowUpRight size={18} className="mt-1 shrink-0 text-subtle transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
                  </div>
                </TransitionLink>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}

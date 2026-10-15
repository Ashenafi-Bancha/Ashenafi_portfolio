import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, ChevronDown, Lock, MapPin } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { projects, type Project, type ProjectCategory } from '../data/projects';
import { githubUsername, socialLinks } from '../data/profile';
import { Accent, Reveal, Section } from './ui';

type Filter = 'All' | ProjectCategory;

const hostOf = (url?: string) => (url ? new URL(url).hostname.replace(/^www\./, '') : undefined);

const statusStyles: Record<Project['status'], string> = {
  Live: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300',
  Delivered: 'bg-accent/15 text-accent',
  'Launching soon': 'bg-amber-500/15 text-amber-600 dark:text-amber-300',
  Prototype: 'bg-fg/10 text-muted',
};

const StatusBadge: React.FC<{ status: Project['status']; className?: string }> = ({ status, className = '' }) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold backdrop-blur ${statusStyles[status]} ${className}`}
  >
    {status === 'Live' && (
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-60" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-current" />
      </span>
    )}
    {status}
  </span>
);

/** A screenshot framed as a browser window, with the real domain in the address bar. */
const BrowserShot: React.FC<{ project: Project; large?: boolean }> = ({ project, large }) => (
  <div className={`relative overflow-hidden bg-gradient-to-br ${project.gradient} ${large ? 'aspect-[16/10]' : 'aspect-[16/10]'}`}>
    <div
      aria-hidden
      className="absolute inset-0 opacity-20"
      style={{
        backgroundImage:
          'linear-gradient(rgb(255 255 255 / 0.25) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.25) 1px, transparent 1px)',
        backgroundSize: '28px 28px',
      }}
    />
    <div className="absolute inset-x-5 bottom-0 top-7 overflow-hidden rounded-t-xl border border-white/20 bg-neutral-950 shadow-2xl transition-transform duration-700 ease-out group-hover:-translate-y-1 sm:inset-x-8 sm:top-9">
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-neutral-900 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
        <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
        <span className="h-2 w-2 rounded-full bg-[#28c840]" />
        <span className="mx-auto flex max-w-[60%] items-center gap-1.5 truncate rounded-md bg-white/10 px-3 py-0.5 font-mono text-[10px] text-white/60">
          <Lock size={9} className="shrink-0" />
          {hostOf(project.liveUrl)}
        </span>
      </div>
      <img
        src={project.image}
        alt={`${project.title} website screenshot`}
        loading="lazy"
        decoding="async"
        width={1280}
        height={800}
        className="w-full object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]"
      />
    </div>
  </div>
);

/** Phone mockup for mobile-first projects without a screenshot. */
const PhoneCover: React.FC<{ project: Project }> = ({ project }) => (
  <div className={`relative grid aspect-[16/10] place-items-center overflow-hidden bg-gradient-to-br ${project.gradient}`}>
    <project.icon aria-hidden strokeWidth={1} className="absolute -bottom-8 -left-6 h-44 w-44 text-white/15" />
    <div className="relative h-[86%] w-[34%] translate-y-6 rounded-[1.6rem] border-[5px] border-neutral-950 bg-neutral-900 p-2 shadow-2xl transition-transform duration-500 group-hover:translate-y-3">
      <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-neutral-700" />
      <div className="space-y-1.5">
        <div className="h-14 rounded-lg bg-gradient-to-br from-amber-400/80 to-amber-600/60" />
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-1.5 rounded-md bg-white/10 p-1.5">
            <span className="h-4 w-4 rounded bg-white/25" />
            <span className="h-1.5 flex-1 rounded-full bg-white/25" />
          </div>
        ))}
      </div>
    </div>
  </div>
);

/** Generated cover for projects without a public screenshot. */
const ArtCover: React.FC<{ project: Project }> = ({ project }) => (
  <div className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${project.gradient}`}>
    <div
      aria-hidden
      className="absolute inset-0 opacity-25"
      style={{
        backgroundImage:
          'linear-gradient(rgb(255 255 255 / 0.25) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.25) 1px, transparent 1px)',
        backgroundSize: '28px 28px',
      }}
    />
    <project.icon
      aria-hidden
      strokeWidth={1}
      className="absolute -bottom-10 -right-6 h-48 w-48 text-white/20 transition-transform duration-700 group-hover:-rotate-6 group-hover:scale-110"
    />
    <div className="absolute inset-x-6 bottom-0 top-9 translate-y-3 rounded-t-xl border border-white/25 bg-white/15 shadow-2xl backdrop-blur-md transition-transform duration-500 group-hover:translate-y-0 sm:inset-x-8">
      <div className="flex items-center gap-1.5 border-b border-white/20 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-white/60" />
        <span className="h-2 w-2 rounded-full bg-white/40" />
        <span className="h-2 w-2 rounded-full bg-white/30" />
      </div>
      <div className="grid grid-cols-[1fr_2fr] gap-3 p-3">
        <div className="space-y-2">
          <div className="h-2.5 w-3/4 rounded-full bg-white/50" />
          <div className="h-2 w-full rounded-full bg-white/25" />
          <div className="h-2 w-5/6 rounded-full bg-white/25" />
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="aspect-square rounded-lg bg-white/20" />
          ))}
        </div>
      </div>
    </div>
  </div>
);

const Cover: React.FC<{ project: Project; large?: boolean }> = ({ project, large }) => {
  const cover = project.image ? (
    <BrowserShot project={project} large={large} />
  ) : project.platform === 'Mobile App' ? (
    <PhoneCover project={project} />
  ) : (
    <ArtCover project={project} />
  );

  return (
    <div className="relative">
      {cover}
      <div className="pointer-events-none absolute inset-x-3 top-3 flex items-start justify-between">
        <span className="rounded-full bg-black/40 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-white backdrop-blur">
          {project.platform}
        </span>
        <StatusBadge status={project.status} className="!bg-black/40 !text-white" />
      </div>
    </div>
  );
};

const ProjectLinks: React.FC<{ project: Project }> = ({ project }) => (
  <div className="flex shrink-0 items-center gap-2">
    {project.githubUrl && (
      <a
        href={project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.title} source code on GitHub`}
        title="Source code"
        className="grid h-9 w-9 place-items-center rounded-full border text-muted transition-colors hover:bg-elevated hover:text-fg"
      >
        <FaGithub size={16} />
      </a>
    )}
    {project.liveUrl && (
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit ${project.title} live site`}
        className="btn-primary !px-3.5 !py-2 text-xs"
      >
        Visit <ArrowUpRight size={13} />
      </a>
    )}
  </div>
);

const ProjectCard: React.FC<{ project: Project; large?: boolean }> = ({ project, large }) => (
  <article className="card card-hover group flex h-full flex-col overflow-hidden">
    <Cover project={project} large={large} />
    <div className="flex flex-1 flex-col p-6 sm:p-7">
      {project.client && (
        <p className="mb-2 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-subtle">
          Client work
          {project.location && (
            <>
              <span aria-hidden>·</span>
              <MapPin size={11} /> {project.location}
            </>
          )}
        </p>
      )}
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className={`font-semibold leading-tight ${large ? 'text-2xl' : 'text-lg'}`}>{project.title}</h3>
          <p className="mt-1.5 text-sm text-muted">{project.tagline}</p>
        </div>
        <ProjectLinks project={project} />
      </div>

      {large ? (
        <>
          <p className="mt-4 text-sm leading-relaxed text-muted">{project.description}</p>
          <ul className="mt-5 grid gap-2 sm:grid-cols-3">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-2 text-xs text-muted">
                <Check size={14} className="mt-px shrink-0 text-accent3" />
                {highlight}
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{project.description}</p>
      )}

      <ul className="mt-auto flex flex-wrap gap-1.5 pt-6">
        {project.tags.map((tag) => (
          <li key={tag} className="chip !px-2.5 !py-0.5 font-mono !text-[11px]">
            {tag}
          </li>
        ))}
      </ul>
    </div>
  </article>
);

const categories = Array.from(new Set(projects.map((project) => project.category)));
const filters: Filter[] = ['All', ...categories];
const INITIAL_COUNT = 6;

const Projects: React.FC = () => {
  const [filter, setFilter] = useState<Filter>('All');
  const [expanded, setExpanded] = useState(false);
  const github = socialLinks.find((link) => link.key === 'github');

  const liveCount = projects.filter((project) => project.status === 'Live').length;
  const clientCount = new Set(projects.map((project) => project.client).filter(Boolean)).size;

  const { featured, rest } = useMemo(() => {
    if (filter === 'All') {
      return {
        featured: projects.filter((project) => project.featured),
        rest: projects.filter((project) => !project.featured),
      };
    }
    return { featured: [], rest: projects.filter((project) => project.category === filter) };
  }, [filter]);

  const visibleRest = filter === 'All' && !expanded ? rest.slice(0, INITIAL_COUNT) : rest;
  const hiddenCount = rest.length - visibleRest.length;

  return (
    <Section
      id="projects"
      index="04"
      eyebrow="Selected work"
      title={
        <>
          Products I&apos;ve <Accent>designed &amp; shipped</Accent>.
        </>
      }
      description={`${projects.length} projects, ${clientCount} clients and ${liveCount} live sites, across mobility, hospitality, heritage tourism, fintech and education. Built for clients in Ethiopia and the USA.`}
      action={
        github && (
          <a href={github.url} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            <FaGithub size={15} /> All repositories <ArrowUpRight size={14} />
          </a>
        )
      }
    >
      <Reveal className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
        {filters.map((item) => {
          const active = filter === item;
          const count = item === 'All' ? projects.length : projects.filter((project) => project.category === item).length;
          return (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setFilter(item);
                setExpanded(false);
              }}
              className={`relative isolate inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                active ? 'border-transparent text-btnfg' : 'text-muted hover:text-fg'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="project-filter"
                  className="absolute inset-0 -z-10 rounded-full bg-btn"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              {item}
              <span className={`font-mono text-[10px] ${active ? 'text-btnfg/70' : 'text-subtle'}`}>{count}</span>
            </button>
          );
        })}
      </Reveal>

      {featured.length > 0 && (
        <div className="mb-4 grid gap-4 lg:grid-cols-2">
          {featured.map((project, i) => (
            <Reveal key={project.title} delay={(i % 2) * 0.08}>
              <ProjectCard project={project} large />
            </Reveal>
          ))}
        </div>
      )}

      <motion.ul layout className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visibleRest.map((project) => (
            <motion.li
              key={project.title}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.35 }}
            >
              <ProjectCard project={project} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {hiddenCount > 0 && (
        <div className="mt-10 flex justify-center">
          <button type="button" onClick={() => setExpanded(true)} className="btn-ghost !px-6 !py-3">
            Show {hiddenCount} more projects <ChevronDown size={16} />
          </button>
        </div>
      )}

      <Reveal className="mt-14">
        <div className="card p-6 sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="eyebrow mb-2">Open source activity</p>
              <h3 className="text-xl font-semibold">GitHub contributions</h3>
            </div>
            <a
              href={`https://github.com/${githubUsername}`}
              target="_blank"
              rel="noopener noreferrer"
              className="chip transition-colors hover:text-fg"
            >
              <FaGithub size={13} /> @{githubUsername}
            </a>
          </div>
          <div className="overflow-x-auto">
            <img
              src={`https://ghchart.rshah.org/6366f1/${githubUsername}`}
              alt={`GitHub contribution chart for ${githubUsername}`}
              loading="lazy"
              className="w-full min-w-[720px] opacity-90"
            />
          </div>
        </div>
      </Reveal>
    </Section>
  );
};

export default Projects;

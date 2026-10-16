import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FaGithub } from 'react-icons/fa';
import { getProject, projects } from '@/content/projects';
import { jsonLdString, projectJsonLd } from '@/lib/seo';
import { TransitionLink } from '@/components/providers/Transitions';
import { ProjectCoverBySlug } from '@/components/ui/primitives';
import { CaseTitle, CaseReveal } from './CaseMotion';

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const description = `${project.tagline} ${project.description}`;
  return {
    title: `${project.title} · Case study`,
    description,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { title: `${project.title} · Case study`, description, url: `/work/${project.slug}`, type: 'article' },
  };
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  const meta = [
    { label: 'Client', value: project.client ?? 'Own product' },
    { label: 'Industry', value: project.industry },
    { label: 'Platform', value: project.platform },
    { label: 'Role', value: project.role },
    ...(project.location ? [{ label: 'Location', value: project.location }] : []),
    { label: 'Status', value: project.status },
  ];

  return (
    <article className="pb-24 pt-32 sm:pt-40">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(projectJsonLd(project)) }} />

      <div className="shell">
        <Link href="/#work" className="group flex w-fit items-center gap-2 text-sm text-muted transition-colors hover:text-fg">
          <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" /> All work
        </Link>

        <p className="eyebrow mt-10 flex">
          <span className="text-accent-ink">Case study</span>
          <span className="h-px w-10 bg-current opacity-40" />
          {project.industry}
        </p>
        <CaseTitle>{project.title}</CaseTitle>
        <p className="mt-6 max-w-3xl text-[clamp(1.15rem,2vw,1.6rem)] leading-snug text-muted">{project.tagline}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Visit live site <ArrowUpRight size={16} />
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <FaGithub size={16} /> Source code
            </a>
          )}
        </div>
      </div>

      <div className="shell mt-14">
        <ProjectCoverBySlug
          slug={project.slug}
          priority
          sizes="(min-width: 1440px) 1360px, 100vw"
          className="aspect-[16/9] w-full rounded-[2rem] border border-line"
          style={{ viewTransitionName: `work-${project.slug}` }}
        />
      </div>

      <div className="shell mt-20 grid gap-16 lg:grid-cols-[1fr_2fr]">
        <aside>
          <dl className="divide-y divide-line border-y border-line lg:sticky lg:top-28">
            {meta.map((item) => (
              <div key={item.label} className="flex justify-between gap-6 py-4 text-sm">
                <dt className="text-subtle">{item.label}</dt>
                <dd className="text-right font-medium">{item.value}</dd>
              </div>
            ))}
            <div className="py-4">
              <dt className="mb-3 text-sm text-subtle">Stack</dt>
              <dd className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span key={tech} className="chip font-mono !text-[11px]">
                    {tech}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </aside>

        <div className="space-y-16">
          <CaseReveal>
            <h2 className="eyebrow mb-5">The challenge</h2>
            <p className="text-[clamp(1.25rem,2.2vw,1.9rem)] leading-snug tracking-tight">{project.challenge}</p>
          </CaseReveal>
          <CaseReveal>
            <h2 className="eyebrow mb-5">The solution</h2>
            <p className="text-lg leading-relaxed text-muted">{project.solution}</p>
          </CaseReveal>
          <CaseReveal>
            <h2 className="eyebrow mb-5">Key features</h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {project.features.map((feature) => (
                <li key={feature} className="card flex items-start gap-3 p-5">
                  <Check size={18} className="mt-0.5 shrink-0 text-accent" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </CaseReveal>
          <CaseReveal>
            <h2 className="eyebrow mb-5">Outcome</h2>
            <p className="text-lg leading-relaxed">{project.outcome}</p>
          </CaseReveal>
        </div>
      </div>

      <div className="shell mt-28">
        <TransitionLink href={`/work/${next.slug}`} sharedName={`work-${next.slug}`} className="group block border-t border-line pt-10" data-cursor="Next">
          <p className="eyebrow">Next project</p>
          <div className="mt-6 grid items-center gap-8 md:grid-cols-[1fr_0.8fr]">
            <p className="text-[length:var(--text-h1)] font-medium leading-[0.9] tracking-[-0.06em] transition-transform duration-500 group-hover:translate-x-3">
              {next.title}
            </p>
            <ProjectCoverBySlug slug={next.slug} vtSource sizes="40vw" className="aspect-[16/10] rounded-3xl border border-line" />
          </div>
        </TransitionLink>
      </div>
    </article>
  );
}

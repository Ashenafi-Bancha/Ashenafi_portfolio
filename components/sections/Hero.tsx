import { ArrowDownRight, ArrowRight, Briefcase, GraduationCap, Layers, MapPin } from 'lucide-react';
import Link from 'next/link';
import { SiNextdotjs, SiNodedotjs, SiPostgresql, SiReact, SiTailwindcss, SiTypescript } from 'react-icons/si';
import { profile, socialLinks } from '@/content/profile';
import { clients, projects } from '@/content/projects';
import { marqueeWords } from '@/content/services';
import { CvButtons } from '@/components/ui/CvViewer';
import { SocialIcon, VelocityMarquee } from '@/components/ui/primitives';

const coreStack = [
  { name: 'React', icon: SiReact, color: '#61DAFB' },
  { name: 'Next.js', icon: SiNextdotjs, color: 'currentColor' },
  { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
  { name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E' },
  { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
];

const facts = [
  { icon: Briefcase, label: 'Currently', value: `${profile.currentRole.title} · RedFox ICT` },
  { icon: GraduationCap, label: 'Education', value: 'BSc Computer Science · AAU' },
  { icon: Layers, label: 'Delivered', value: `${projects.length} projects · ${clients.length} clients` },
  { icon: MapPin, label: 'Based in', value: `Addis Ababa · ${profile.timezoneLabel}` },
];

/** Static, content-first hero: name, role, summary and calls to action, with a facts card. */
export function Hero() {
  return (
    <section id="home" className="relative flex min-h-[92svh] items-center pb-16 pt-32 sm:pt-36">
      <div className="shell grid items-center gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
        <div>
          <p className="chip !text-fg">
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden />
            {profile.availability}
          </p>

          <p className="mt-8 font-mono text-sm text-muted">Hello, I&apos;m</p>
          <h1 className="mt-3 text-[clamp(3rem,8.5vw,7rem)] font-medium leading-[0.95] tracking-[-0.05em]">
            {profile.firstName} <span className="text-muted">{profile.lastName}</span>
            <span className="sr-only">, Full-Stack Software Engineer in Addis Ababa, Ethiopia</span>
          </h1>
          <p className="mt-5 text-[clamp(1.4rem,2.6vw,2.1rem)] font-medium tracking-[-0.03em] text-accent-ink">{profile.title}</p>

          <p className="mt-6 max-w-2xl text-[clamp(1.05rem,1.4vw,1.25rem)] leading-relaxed text-muted">
            <span className="text-fg">{profile.mission}</span> {profile.heroSummary}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="#contact" className="btn btn-primary group">
              Start a project <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link href="#work" className="btn btn-ghost">
              View work <ArrowDownRight size={16} />
            </Link>
          </div>
          <CvButtons size="sm" className="mt-3" />

          <ul className="mt-9 flex items-center gap-2" aria-label="Social links">
            {socialLinks.map((link) => (
              <li key={link.key}>
                <a
                  href={link.url}
                  target={link.key === 'email' ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition-colors hover:bg-elevated hover:text-fg"
                >
                  <SocialIcon name={link.key} size={16} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* At a glance */}
        <aside aria-label="At a glance" className="card p-6 sm:p-8">
          <p className="eyebrow">At a glance</p>
          <dl className="mt-5 divide-y divide-line border-y border-line">
            {facts.map((fact) => (
              <div key={fact.label} className="flex items-center gap-3 py-3.5 text-sm">
                <fact.icon size={16} className="shrink-0 text-accent-ink" aria-hidden />
                <dt className="w-24 shrink-0 text-subtle">{fact.label}</dt>
                <dd className="min-w-0 font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <p className="eyebrow mt-7">Core stack</p>
          <ul className="mt-4 grid grid-cols-3 gap-2">
            {coreStack.map((tech) => (
              <li key={tech.name} className="flex flex-col items-center gap-2 rounded-2xl border border-line bg-elevated/40 px-2 py-3 text-center">
                <tech.icon size={22} style={{ color: tech.color }} aria-hidden />
                <span className="text-xs text-muted">{tech.name}</span>
              </li>
            ))}
          </ul>
        </aside>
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

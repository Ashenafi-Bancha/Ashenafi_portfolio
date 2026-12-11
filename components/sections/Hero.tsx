import { ArrowDownRight, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { profile, socialLinks } from '@/content/profile';
import { marqueeWords } from '@/content/services';
import { CvButtons } from '@/components/ui/CvViewer';
import { SocialIcon, VelocityMarquee } from '@/components/ui/primitives';

/** Static, content-first hero: name, role, summary and calls to action. */
export function Hero() {
  return (
    <section id="home" className="relative flex min-h-[92svh] items-center pb-16 pt-32 sm:pt-36">
      <div className="shell">
        <div className="max-w-4xl">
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

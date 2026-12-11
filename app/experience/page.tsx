import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';
import { profile } from '@/content/profile';
import { TransitionLink } from '@/components/providers/Transitions';
import { Certifications } from '@/components/sections/Certifications';
import { Contact } from '@/components/sections/Contact';
import { Education, Experience } from '@/components/sections/Experience';
import { CvButtons } from '@/components/ui/CvViewer';

const description = `Work experience, education and certifications of ${profile.fullName}, ${profile.title.toLowerCase()} in Addis Ababa, Ethiopia.`;

export const metadata: Metadata = {
  title: 'Experience, education & certifications',
  description,
  alternates: { canonical: '/experience' },
  openGraph: { title: 'Experience, education & certifications', description, url: '/experience' },
};

const jump = [
  { href: '#experience', label: 'Experience' },
  { href: '#education', label: 'Education' },
  { href: '#certifications', label: 'Certifications' },
];

export default function ExperiencePage() {
  return (
    <>
      <header className="pb-8 pt-32 sm:pt-40">
        <div className="shell">
          <div>
            <TransitionLink href="/" className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg">
              <ArrowLeft size={15} /> Back home
            </TransitionLink>
          </div>
          <p className="eyebrow mt-10 flex">Background</p>
          <h1 className="mt-4 max-w-4xl text-[clamp(2.75rem,7vw,6rem)] font-medium leading-[0.95] tracking-[-0.05em]">
            Experience, education <span className="serif-accent text-accent-ink">&amp;</span> certifications.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted">
            Where I&apos;ve worked, what I studied, and the certificates behind the craft.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <CvButtons />
          </div>
          <nav aria-label="On this page" className="mt-10 flex flex-wrap gap-2">
            {jump.map((item) => (
              <a key={item.href} href={item.href} className="chip transition-colors hover:text-fg">
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <Experience />
      <Education />
      <Certifications />
      <Contact />
    </>
  );
}

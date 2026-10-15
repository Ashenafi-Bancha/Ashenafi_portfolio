import React from 'react';
import { Download, ExternalLink, FileText } from 'lucide-react';
import { profile } from '../data/profile';
import { education, experience, techGroups } from '../data/content';
import { Accent, Reveal, Section } from './ui';

const quickFacts = [
  { label: 'Current', value: `${profile.currentRole.title} · RedFox ICT` },
  { label: 'Education', value: 'BSc Computer Science · AAU' },
  { label: 'Focus', value: 'Full-stack web · AI-assisted engineering' },
  { label: 'Languages', value: 'English · Amharic · Wolaytta' },
];

/** A miniature, always-up-to-date rendering of the CV. */
const PaperPreview: React.FC = () => (
  <div className="relative mx-auto w-full max-w-md">
    <div aria-hidden className="absolute inset-x-6 -bottom-3 top-6 rotate-3 rounded-2xl bg-elevated" />
    <div aria-hidden className="absolute inset-x-3 -bottom-1.5 top-3 -rotate-2 rounded-2xl bg-elevated/80" />
    <div className="relative rounded-2xl bg-white p-7 text-zinc-900 shadow-2xl transition-transform duration-500 hover:-translate-y-1 hover:rotate-[-0.5deg]">
      <div className="flex items-start justify-between border-b border-zinc-200 pb-4">
        <div>
          <p className="text-lg font-bold tracking-tight">{profile.fullName}</p>
          <p className="text-xs text-zinc-500">{profile.role} · {profile.location}</p>
        </div>
        <span className="grid h-9 w-9 place-items-center rounded-full bg-zinc-900 font-mono text-[10px] font-semibold text-white">
          {profile.initials}
        </span>
      </div>

      <p className="mt-4 text-[10px] font-bold uppercase tracking-widest text-indigo-600">Experience</p>
      <ul className="mt-2 space-y-2">
        {experience.slice(0, 3).map((item) => (
          <li key={item.company}>
            <div className="flex justify-between gap-2 text-[11px]">
              <span className="font-semibold">{item.role}</span>
              <span className="shrink-0 text-zinc-400">{item.period}</span>
            </div>
            <p className="text-[10px] text-zinc-500">{item.company}</p>
          </li>
        ))}
      </ul>

      <p className="mt-4 text-[10px] font-bold uppercase tracking-widest text-indigo-600">Education</p>
      <ul className="mt-2 space-y-1.5">
        {education.map((item) => (
          <li key={item.institution} className="flex justify-between gap-2 text-[11px]">
            <span className="font-semibold">{item.institution}</span>
            <span className="shrink-0 text-zinc-400">{item.status}</span>
          </li>
        ))}
      </ul>

      <p className="mt-4 text-[10px] font-bold uppercase tracking-widest text-indigo-600">Skills</p>
      <div className="mt-2 flex flex-wrap gap-1">
        {techGroups
          .flatMap((group) => group.items)
          .slice(0, 10)
          .map((tech) => (
            <span key={tech.name} className="rounded bg-zinc-100 px-1.5 py-0.5 text-[9px] font-medium text-zinc-600">
              {tech.name}
            </span>
          ))}
      </div>

      <div className="mt-5 space-y-1.5" aria-hidden>
        <div className="h-1.5 w-full rounded bg-zinc-100" />
        <div className="h-1.5 w-5/6 rounded bg-zinc-100" />
      </div>
    </div>
  </div>
);

const Resume: React.FC = () => (
  <Section id="resume" index="09" eyebrow="Curriculum vitae" title={<>Everything on <Accent>one page</Accent>.</>}>
    <Reveal>
      <div className="card noise relative overflow-hidden p-7 sm:p-10 lg:p-14">
        <div aria-hidden className="absolute -right-24 -top-24 h-80 w-80 rounded-full orb blur-3xl" />
        <div aria-hidden className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full orb blur-3xl" />

        <div className="relative grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="grid h-12 w-12 place-items-center rounded-2xl border hairline bg-elevated text-accent">
              <FileText size={22} />
            </span>
            <h3 className="mt-6 text-3xl font-semibold sm:text-4xl">Grab my CV for the full picture.</h3>
            <p className="mt-3 max-w-md text-muted">
              Experience, education, projects and skills in a recruiter-friendly PDF — updated for {new Date().getFullYear()}.
            </p>

            <dl className="mt-8 divide-y hairline border-y hairline">
              {quickFacts.map((fact) => (
                <div key={fact.label} className="flex justify-between gap-6 py-3 text-sm hairline">
                  <dt className="text-subtle">{fact.label}</dt>
                  <dd className="text-right font-medium">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href={profile.resumeUrl} download={profile.resumeFileName} className="btn-primary !px-6 !py-3">
                <Download size={16} /> Download PDF
              </a>
              <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-6 !py-3">
                <ExternalLink size={16} /> Open in new tab
              </a>
            </div>
          </div>

          <PaperPreview />
        </div>
      </div>
    </Reveal>
  </Section>
);

export default Resume;

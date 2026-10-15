import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { experience } from '../data/content';
import { Accent, Reveal, Section } from './ui';

const Experience: React.FC = () => (
  <Section
    id="experience"
    index="06"
    eyebrow="Experience"
    title={
      <>
        Where I&apos;ve <Accent>shipped</Accent> and grown.
      </>
    }
    description="From internships and a national security programme to building production ERP systems."
  >
    <ol className="relative">
      {/* Rail */}
      <span aria-hidden className="absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-accent via-accent/30 to-transparent md:left-[calc(12rem+7px)]" />

      {experience.map((item, i) => (
        <li key={`${item.company}-${item.role}`} className="relative pb-6 pl-10 last:pb-0 md:grid md:grid-cols-[12rem_1fr] md:gap-0 md:pl-0">
          <Reveal delay={0.04 * i} className="mb-3 md:mb-0 md:pr-10 md:pt-7 md:text-right">
            <p className="font-mono text-xs text-fg">{item.period}</p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-subtle">{item.type}</p>
          </Reveal>

          {/* Node */}
          <span
            aria-hidden
            className="absolute left-0 top-1 grid h-[15px] w-[15px] place-items-center rounded-full border hairline bg-bg md:left-[12rem] md:top-8"
          >
            <span className={`h-[7px] w-[7px] rounded-full ${item.current ? 'bg-accent3' : 'bg-subtle'}`} />
            {item.current && <span className="absolute inset-0 animate-ping rounded-full bg-accent3/40" />}
          </span>

          <Reveal delay={0.04 * i + 0.05} className="md:pl-10">
            <article className="card card-hover p-6 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl font-semibold">{item.role}</h3>
                  <p className="mt-1 text-sm font-medium text-accent">{item.company}</p>
                </div>
                {item.current && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent3/15 px-2.5 py-1 text-[11px] font-semibold text-accent3">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent3" /> Current role
                  </span>
                )}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted">{item.summary}</p>
              <ul className="mt-4 space-y-2">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2.5 text-sm text-muted">
                    <ArrowUpRight size={14} className="mt-[3px] shrink-0 text-accent2" />
                    {highlight}
                  </li>
                ))}
              </ul>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <li key={tag} className="chip !px-2.5 !py-0.5 font-mono !text-[11px]">
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </li>
      ))}
    </ol>
  </Section>
);

export default Experience;

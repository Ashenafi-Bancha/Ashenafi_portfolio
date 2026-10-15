import React from 'react';
import { CalendarDays, GraduationCap, MapPin, School } from 'lucide-react';
import { education } from '../data/content';
import { Accent, Reveal, Section } from './ui';

const monogram = (name: string) =>
  name
    .split(' ')
    .filter((word) => /^[A-Z]/.test(word))
    .map((word) => word[0])
    .join('');

const Education: React.FC = () => (
  <Section
    id="education"
    index="07"
    eyebrow="Education"
    title={
      <>
        The <Accent>foundation</Accent> behind the work.
      </>
    }
  >
    <div className="grid gap-4 lg:grid-cols-[1.35fr_1fr]">
      {education.map((item, i) => {
        const isUniversity = i === 0;
        const Icon = isUniversity ? GraduationCap : School;

        return (
          <Reveal key={item.institution} delay={i * 0.08}>
            <article className="card card-hover group relative h-full overflow-hidden p-7 sm:p-9">
              <span
                aria-hidden
                className="pointer-events-none absolute -right-4 -top-10 select-none font-serif text-[10rem] italic leading-none text-fg/[0.04] transition-transform duration-700 group-hover:-translate-x-2"
              >
                {monogram(item.institution)}
              </span>
              {isUniversity && (
                <div aria-hidden className="absolute -left-20 -top-20 h-56 w-56 rounded-full orb blur-3xl" />
              )}

              <div className="relative">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`grid h-12 w-12 place-items-center rounded-2xl ${
                      isUniversity ? 'bg-accent text-white' : 'border hairline bg-elevated text-accent2'
                    }`}
                  >
                    <Icon size={22} />
                  </span>
                  <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-accent3/15 px-2.5 py-1 text-[11px] font-semibold text-accent3">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent3" /> {item.status}
                  </span>
                </div>

                <p className="mt-8 font-mono text-xs uppercase tracking-wider text-subtle">
                  {item.credential}
                  {item.field && <> · {item.field}</>}
                </p>
                <h3 className={`mt-2 font-semibold ${isUniversity ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'}`}>
                  {item.institution}
                </h3>

                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays size={14} /> {item.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={14} /> {item.location}
                  </span>
                </div>

                <p className="mt-5 text-pretty text-sm leading-relaxed text-muted sm:text-base">{item.description}</p>

                <p className="eyebrow mb-3 mt-7">{isUniversity ? 'Core coursework' : 'Focus subjects'}</p>
                <ul className="flex flex-wrap gap-1.5">
                  {item.focus.map((subject) => (
                    <li key={subject} className="chip">
                      {subject}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  </Section>
);

export default Education;

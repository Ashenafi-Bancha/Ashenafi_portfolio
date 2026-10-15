import React from 'react';
import { techGroups } from '../data/content';
import { Accent, Reveal, Section } from './ui';

const allTech = techGroups.flatMap((group) => group.items);

const Marquee: React.FC = () => (
  <div className="mask-x relative mb-10 overflow-hidden py-2" aria-hidden>
    <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
      {[...allTech, ...allTech].map((tech, i) => (
        <span key={`${tech.name}-${i}`} className="flex items-center gap-2.5 text-fg">
          <tech.icon size={22} style={{ color: tech.color }} />
          <span className="text-sm font-medium text-muted">{tech.name}</span>
        </span>
      ))}
    </div>
  </div>
);

const Skills: React.FC = () => (
  <Section
    id="stack"
    index="02"
    eyebrow="Tech stack"
    title={
      <>
        The tools I use to <Accent>ship</Accent> end to end.
      </>
    }
    description="A modern TypeScript-first stack — chosen for speed of delivery, type safety and long-term maintainability."
  >
    <Marquee />

    <div className="grid gap-4 md:grid-cols-2">
      {techGroups.map((group, gi) => (
        <Reveal key={group.title} delay={gi * 0.06} className="card p-6 sm:p-7">
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold">{group.title}</h3>
              <p className="mt-1 text-sm text-muted">{group.description}</p>
            </div>
            <span className="font-mono text-xs text-subtle">{String(group.items.length).padStart(2, '0')}</span>
          </div>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {group.items.map((tech) => (
              <li
                key={tech.name}
                className="group flex items-center gap-3 rounded-2xl border hairline bg-elevated/40 px-3.5 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:bg-elevated"
              >
                <tech.icon size={20} aria-hidden className="shrink-0" style={{ color: tech.color }} />
                <span className="truncate text-sm font-medium">{tech.name}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  </Section>
);

export default Skills;

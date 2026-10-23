'use client';

import { Sparkles } from 'lucide-react';
import { aiLearning, aiTools, techGroups, type Tech, type TechGroup } from '@/content/skills';
import { SectionHeading } from '@/components/ui/primitives';

function TechChip({ tech }: { tech: Tech }) {
  return (
    <li className="flex items-center gap-2.5 rounded-xl border border-line bg-bg/40 px-3 py-2.5 text-sm">
      <tech.icon size={18} aria-hidden style={{ color: tech.color }} className="shrink-0" />
      <span className="truncate">{tech.name}</span>
    </li>
  );
}

function GroupTile({ group, className = '' }: { group: TechGroup; className?: string }) {
  return (
    <div className={`card flex flex-col p-6 sm:p-7 ${className}`}>
      <div className="mb-5 flex items-baseline justify-between">
        <h3 className="text-xl font-medium tracking-tight">{group.title}</h3>
        <span className="font-mono text-xs text-subtle">{String(group.items.length).padStart(2, '0')}</span>
      </div>
      <p className="mb-5 text-sm text-muted">{group.description}</p>
      <ul className="mt-auto grid grid-cols-2 gap-2">
        {group.items.map((tech) => (
          <TechChip key={tech.name} tech={tech} />
        ))}
      </ul>
    </div>
  );
}

/** Frontend tile: the logos orbit slowly around the label. */
function OrbitTile({ group }: { group: TechGroup }) {
  const items = group.items;
  return (
    <div className="card relative flex min-h-[26rem] flex-col overflow-hidden p-6 sm:p-7 md:col-span-2 md:row-span-2">
      <div className="relative z-10 flex items-baseline justify-between">
        <h3 className="text-xl font-medium tracking-tight">{group.title}</h3>
        <span className="font-mono text-xs text-subtle">{String(items.length).padStart(2, '0')}</span>
      </div>
      <p className="relative z-10 mt-2 max-w-xs text-sm text-muted">{group.description}</p>

      <div aria-hidden className="absolute inset-0 top-16 grid place-items-center">
        <div className="relative aspect-square w-[min(90%,26rem)]">
          <div className="absolute inset-[12%] rounded-full border border-dashed border-line-strong" />
          <div className="absolute inset-[30%] rounded-full border border-line" />
          <div className="absolute inset-0 animate-[spin_40s_linear_infinite] motion-reduce:animate-none">
            {items.map((tech, i) => {
              const angle = (i / items.length) * Math.PI * 2;
              const r = 38;
              return (
                <span
                  key={tech.name}
                  className="absolute grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl border border-line bg-surface shadow-sm"
                  style={{ left: `${50 + Math.cos(angle) * r}%`, top: `${50 + Math.sin(angle) * r}%` }}
                >
                  <span className="animate-[spin_40s_linear_infinite_reverse] motion-reduce:animate-none">
                    <tech.icon size={22} style={{ color: tech.color }} />
                  </span>
                </span>
              );
            })}
          </div>
          <div className="absolute inset-0 grid place-items-center">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-subtle">Frontend</span>
          </div>
        </div>
      </div>

      {/* Accessible list of the same technologies */}
      <ul className="sr-only">
        {items.map((tech) => (
          <li key={tech.name}>{tech.name}</li>
        ))}
      </ul>
    </div>
  );
}

export function TechStack() {
  const [frontend, ...rest] = techGroups;

  return (
    <section id="stack" className="py-[clamp(6rem,14vw,12rem)]">
      <div className="shell">
        <SectionHeading
          index="06"
          eyebrow="Tech stack"
          title={
            <>
              The tools behind <span className="serif-accent text-accent-ink">every</span> build.
            </>
          }
          description="A TypeScript-first stack across web, mobile, data and cloud, with security habits from INSA and AI-assisted workflows that let me ship faster."
        />

        <div className="mt-16 grid auto-rows-auto gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <OrbitTile group={frontend} />
          {rest.map((group) => (
            <GroupTile key={group.id} group={group} />
          ))}

          <div className="card p-6 sm:p-7 md:col-span-2 lg:col-span-3 xl:col-span-2">
            <div className="mb-5 flex items-baseline justify-between">
              <h3 className="text-xl font-medium tracking-tight">AI-assisted engineering</h3>
              <span className="font-mono text-xs text-subtle">{String(aiTools.length).padStart(2, '0')}</span>
            </div>
            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {aiTools.map((tool) => (
                <li key={tool.name} className="flex flex-col gap-2 rounded-xl border border-line bg-bg/40 p-3">
                  <tool.icon size={20} style={{ color: tool.color }} aria-hidden />
                  <span className="text-sm font-medium leading-tight">{tool.name}</span>
                  <span className="text-[11px] text-subtle">{tool.level}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card relative overflow-hidden p-6 sm:p-7 md:col-span-2 lg:col-span-3 xl:col-span-2">
            <div aria-hidden className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[var(--glow)] blur-3xl" />
            <p className="relative inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent-soft px-3 py-1 text-xs font-medium text-accent-ink">
              <Sparkles size={12} /> Now learning
            </p>
            <h3 className="relative mt-4 text-2xl font-medium tracking-tight">{aiLearning.title}</h3>
            <p className="relative mt-2 max-w-md text-sm text-muted">{aiLearning.summary}</p>
            <ul className="relative mt-5 flex flex-wrap gap-2">
              {aiLearning.topics.map((topic) => (
                <li key={topic} className="chip">
                  {topic}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

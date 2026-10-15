import React, { useRef } from 'react';
import { BadgeCheck, BookOpen, GraduationCap } from 'lucide-react';
import { aiLearning, aiPrinciples, aiTools, type AITool } from '../data/content';
import { Accent, Reveal, Section } from './ui';

/** Card with a soft light that follows the cursor. */
const SpotlightCard: React.FC<{ tool: AITool; index: number }> = ({ tool, index }) => {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--x', `${event.clientX - rect.left}px`);
    el.style.setProperty('--y', `${event.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      style={{ '--brand': tool.color } as React.CSSProperties}
      className="card card-hover group h-full overflow-hidden p-7"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: 'radial-gradient(420px circle at var(--x) var(--y), rgb(var(--accent) / 0.12), transparent 60%)',
        }}
      />
      <div className="relative flex items-start justify-between">
        <span className="grid h-14 w-14 place-items-center rounded-2xl border hairline bg-elevated text-[color:var(--brand)]">
          <tool.icon size={26} />
        </span>
        <span className="font-mono text-xs text-subtle">0{index + 1}</span>
      </div>
      <div className="relative mt-8">
        <div className="flex items-center gap-2">
          <h3 className="text-2xl font-semibold">{tool.name}</h3>
          <span className="inline-flex items-center gap-1 rounded-full bg-accent3/15 px-2 py-0.5 text-[11px] font-semibold text-accent3">
            <BadgeCheck size={12} /> {tool.level}
          </span>
        </div>
        <p className="mt-1 font-mono text-xs text-subtle">by {tool.maker}</p>
        <p className="mt-4 text-sm leading-relaxed text-muted">{tool.usage}</p>
      </div>
    </div>
  );
};

const AISkills: React.FC = () => {
  const featured = aiTools.filter((tool) => tool.level === 'Expert');
  const rest = aiTools.filter((tool) => tool.level !== 'Expert');

  return (
    <Section
      id="ai"
      index="03"
      eyebrow="AI toolkit"
      title={
        <>
          AI-native engineer, <Accent>human</Accent> judgement.
        </>
      }
      description="I'm an expert user of today's agentic coding tools, and I'm now learning AI engineering to build AI-powered products myself. The tools multiply my output; I stay accountable for design, correctness and security."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {featured.map((tool, i) => (
          <Reveal key={tool.name} delay={i * 0.08}>
            <SpotlightCard tool={tool} index={i} />
          </Reveal>
        ))}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <Reveal className="card p-6 sm:p-7">
          <p className="eyebrow mb-5">Also in my daily toolkit</p>
          <ul className="grid gap-2 sm:grid-cols-2">
            {rest.map((tool) => (
              <li
                key={tool.name}
                style={{ '--brand': tool.color } as React.CSSProperties}
                className="flex gap-3 rounded-2xl border hairline bg-elevated/40 p-4"
              >
                <tool.icon size={20} className="mt-0.5 shrink-0 text-[color:var(--brand)]" aria-hidden />
                <div>
                  <p className="text-sm font-semibold">
                    {tool.name} <span className="font-normal text-subtle">· {tool.level}</span>
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">{tool.usage}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.08} className="card relative overflow-hidden p-6 sm:p-7">
          <div aria-hidden className="absolute -right-16 -top-16 h-48 w-48 rounded-full orb blur-3xl" />
          <p className="eyebrow mb-5">How I work with AI</p>
          <ol className="relative space-y-5">
            {aiPrinciples.map((principle, i) => (
              <li key={principle.title} className="flex gap-4">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-fg font-mono text-[11px] font-semibold text-bg">
                  {i + 1}
                </span>
                <div>
                  <p className="font-semibold">{principle.title}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-muted">{principle.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>

      <Reveal className="mt-4">
        <div className="card noise relative overflow-hidden p-7 sm:p-9">
          <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full orb blur-3xl" />
          <div aria-hidden className="absolute -bottom-24 left-1/3 h-64 w-64 rounded-full orb blur-3xl" />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-12">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-accent2/40 bg-accent2/10 px-3 py-1 text-xs font-semibold text-accent2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent2 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent2" />
                </span>
                Currently learning
              </span>
              <h3 className="mt-5 text-3xl font-semibold sm:text-4xl">
                <GraduationCap className="mb-1 mr-2 inline text-accent2" size={30} aria-hidden />
                {aiLearning.title}
              </h3>
              <p className="mt-3 max-w-md text-pretty leading-relaxed text-muted">{aiLearning.summary}</p>
            </div>
            <ol className="grid gap-2 sm:grid-cols-2">
              {aiLearning.topics.map((topic, i) => (
                <li key={topic.name} className="flex gap-3 rounded-2xl border bg-elevated/50 p-4 backdrop-blur-sm">
                  <span className="font-mono text-[11px] text-accent2">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <p className="flex items-center gap-1.5 text-sm font-semibold">
                      <BookOpen size={13} className="text-subtle" aria-hidden /> {topic.name}
                    </p>
                    <p className="mt-0.5 text-xs text-muted">{topic.note}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Reveal>
    </Section>
  );
};

export default AISkills;

'use client';

import { ArrowRight, ArrowUpRight, Award, MapPin } from 'lucide-react';
import { useRef } from 'react';
import { languageBackground, translationProfile, translationProjects, translationStrengths, whyMe, wolaitaMission } from '@/content/translation';
import { SectionHeading, TiltCard } from '@/components/ui/primitives';
import dynamic from 'next/dynamic';

// Decorative and below the fold: loaded after hydration so it never weighs on first load.
const TranslationStage = dynamic(() => import('./TranslationStage').then((m) => m.TranslationStage), {
  ssr: false,
  loading: () => <div className="card h-[45rem] sm:h-[41.5rem] md:h-[26.25rem]" aria-hidden />,
});
import { useIsoLayoutEffect } from '@/hooks/useIsoLayoutEffect';
import { gsap, motion } from '@/lib/animations/gsap';

/** Large "source → Wolaita" language-pair visual. */
function LanguagePairs() {
  return (
    <div className="card relative overflow-hidden p-7 sm:p-9">
      <div aria-hidden className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[var(--glow)] blur-3xl" />
      <p className="eyebrow relative">Language pairs</p>
      <div className="relative mt-6 space-y-4">
        {[
          { from: 'English', native: 'English' },
          { from: 'Amharic', native: 'አማርኛ' },
        ].map((pair) => (
          <div key={pair.from} className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[clamp(1.75rem,3.6vw,3rem)] font-medium leading-none tracking-[-0.04em]">
            <span lang={pair.from === 'Amharic' ? 'am' : 'en'}>{pair.native}</span>
            <ArrowRight className="h-[0.7em] w-[0.7em] text-accent" strokeWidth={1.5} aria-label="to" />
            <span className="serif-accent text-accent-ink">Wolaita</span>
          </div>
        ))}
      </div>
      <p className="relative mt-8 max-w-md text-muted">{translationProfile.summary}</p>
      <p className="eyebrow relative mt-8">Written content I translate</p>
      <ul className="relative mt-3 flex flex-wrap gap-1.5">
        {translationProfile.scope.map((item) => (
          <li key={item} className="chip">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Translation() {
  const grid = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    if (!grid.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-translation-card]', {
        y: 60,
        opacity: 0,
        duration: motion.duration.reveal,
        ease: motion.ease.expo,
        stagger: 0.1,
        scrollTrigger: { trigger: grid.current, start: 'top 82%', once: true },
      });
    }, grid);
    return () => ctx.revert();
  }, []);

  return (
    <section id="translation" className="py-[clamp(6rem,14vw,12rem)]">
      <div className="shell">
        <SectionHeading
          index="08"
          eyebrow="Translation services"
          title={
            <>
              English–Wolaita translation that keeps the <span className="serif-accent text-accent-ink">meaning,</span> not just the words.
            </>
          }
          description="Accurate, culturally sensitive translation of written content into Wolaita. Proven on a national mobile-money app, a film series and a full heritage website, from translator to reviewer."
        />

        <div className="mt-16">
          <TranslationStage />
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1.1fr_1fr]">
          <LanguagePairs />
          <ul className="grid gap-4 sm:grid-cols-2">
            {translationStrengths.map((strength) => (
              <li key={strength.title} className="card p-6">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent-soft text-accent-ink">
                  <strength.icon size={20} />
                </span>
                <h3 className="mt-5 text-lg font-medium tracking-tight">{strength.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{strength.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1.1fr_1fr]">
          <div className="card p-7 sm:p-9">
            <p className="eyebrow flex">
              <MapPin size={13} /> Wolaita · Wolaita Liqa School
            </p>
            <h3 className="mt-5 text-[clamp(1.5rem,2.6vw,2.25rem)] font-medium leading-tight tracking-[-0.03em]">{languageBackground.title}</h3>
            <p className="mt-4 leading-relaxed text-muted">{languageBackground.text}</p>
          </div>
          <div className="card p-7 sm:p-9">
            <p className="eyebrow">Why I am the right fit</p>
            <ol className="mt-5 space-y-5">
              {whyMe.map((item, i) => (
                <li key={item.title} className="flex gap-4">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-btn font-mono text-xs font-semibold text-white">{i + 1}</span>
                  <div>
                    <p className="font-medium">{item.title}</p>
                    <p className="mt-1 text-sm text-muted">{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <h3 className="eyebrow mb-6 mt-20 flex">Translation projects</h3>
        <div ref={grid} className="grid gap-4 md:grid-cols-2">
          {translationProjects.map((project, i) => (
            <TiltCard key={project.title} className="h-full" max={4}>
              <article data-translation-card className="card flex h-full flex-col overflow-hidden">
                <div className="relative overflow-hidden border-b border-line bg-gradient-to-br from-elevated to-surface p-7">
                  <div aria-hidden className="grid-lines absolute inset-0 opacity-50" />
                  <project.icon aria-hidden strokeWidth={1} className="absolute -bottom-6 -right-4 h-32 w-32 text-accent/15" />
                  <div className="relative flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">
                      {String(i + 1).padStart(2, '0')} · {project.productNote}
                    </p>
                    {project.status && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-2.5 py-1 text-[11px] font-semibold text-amber-600 dark:text-amber-300">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-60" />
                          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-current" />
                        </span>
                        {project.status}
                      </span>
                    )}
                  </div>
                  <h3 className="relative mt-4 text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-none tracking-[-0.04em]">{project.title}</h3>
                  <p className="relative mt-3 text-sm text-muted">
                    with <span className="font-medium text-fg">{project.partner}</span>
                  </p>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <div className="flex flex-wrap gap-1.5">
                    <span className="chip !border-accent/40 !bg-accent-soft !text-accent-ink">{project.role}</span>
                    {project.pairs.map((pair) => (
                      <span key={pair} className="chip font-mono !text-[11px]">
                        {pair}
                      </span>
                    ))}
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-muted">{project.description}</p>
                  <div className="mt-auto flex flex-wrap items-start justify-between gap-3 border-t border-line pt-5 text-sm font-medium">
                    <p className="flex items-start gap-2.5">
                      <Award size={17} className="mt-0.5 shrink-0 text-accent" aria-hidden />
                      {project.outcome}
                    </p>
                    {project.link && (
                      <a href={project.link.href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1 text-accent-ink">
                        <span className="link-underline">{project.link.label}</span>
                        <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </TiltCard>
          ))}
        </div>

        {/* The bigger idea: localizing technology, digitalizing Wolaita */}
        <div className="card relative mt-4 overflow-hidden p-7 sm:p-10">
          <div aria-hidden className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[var(--glow)] blur-3xl" />
          <div className="relative grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
            <div>
              <p className="eyebrow">Localizing technology</p>
              <h3 className="mt-5 text-[clamp(1.9rem,3.6vw,3rem)] font-medium leading-[1.02] tracking-[-0.04em]">
                Digitalizing the <span className="serif-accent text-accent-ink">Wolaita</span> language.
              </h3>
              <p className="mt-5 max-w-xl leading-relaxed text-muted">{wolaitaMission.text}</p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {wolaitaMission.areas.map((area) => (
                <li key={area.label} className="rounded-2xl border border-line bg-bg/40 p-5">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent-ink">
                    <area.icon size={18} />
                  </span>
                  <p className="mt-4 font-medium">{area.label}</p>
                  <p className="mt-1 text-sm text-muted">{area.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

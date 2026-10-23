'use client';

import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Check, Clapperboard, Languages } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const ease = [0.16, 1, 0.3, 1] as const;

/** Cycles 0..n-1 while `active`, every `ms`. */
const useCycle = (n: number, ms: number, active: boolean) => {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % n), ms);
    return () => window.clearInterval(id);
  }, [n, ms, active]);
  return i;
};

const sourceRows = [0.9, 0.7, 0.85, 0.55, 0.75];

/** Laptop running a side-by-side translation editor: source on the left, Wolaita filling in on the right. */
function Laptop({ step, animate }: { step: number; animate: boolean }) {
  return (
    <div className="relative w-full">
      <div className="rounded-t-2xl border border-line-strong bg-surface p-2 shadow-2xl">
        <div className="overflow-hidden rounded-lg border border-line bg-bg">
          <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
            <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
            <span className="h-2 w-2 rounded-full bg-[#28c840]" />
            <span className="ml-3 font-mono text-[9px] uppercase tracking-widest text-subtle">translation.editor</span>
          </div>
          <div className="grid grid-cols-2 divide-x divide-line">
            {[
              { label: 'Source · EN', fill: false },
              { label: 'Wolaita · WAL', fill: true },
            ].map((pane) => (
              <div key={pane.label} className="space-y-2.5 p-3">
                <p className={`font-mono text-[9px] uppercase tracking-widest ${pane.fill ? 'text-accent-ink' : 'text-subtle'}`}>{pane.label}</p>
                {sourceRows.map((w, r) => {
                  const done = !pane.fill || !animate || r < step;
                  const typing = pane.fill && animate && r === step;
                  return (
                    <div key={r} className="relative h-2 overflow-hidden rounded-full bg-line">
                      <motion.div
                        className={`absolute inset-y-0 left-0 rounded-full ${pane.fill ? 'bg-accent' : 'bg-subtle/60'}`}
                        initial={false}
                        animate={{ width: done ? `${w * 100}%` : typing ? `${w * 100}%` : '0%' }}
                        transition={{ duration: typing ? 0.9 : 0.3, ease }}
                      />
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between border-t border-line px-3 py-1.5 font-mono text-[9px] text-subtle">
            <span>{Math.min(step, sourceRows.length)}/{sourceRows.length} segments</span>
            <span className={step >= sourceRows.length ? 'text-emerald-500' : ''}>{step >= sourceRows.length ? '✓ reviewed' : 'translating…'}</span>
          </div>
        </div>
      </div>
      <div className="mx-auto h-3 w-[110%] -translate-x-[4.5%] rounded-b-xl border border-t-0 border-line-strong bg-elevated" />
    </div>
  );
}

/** Phone app whose language switches EN → AM → WAL; the screen content swaps with it. */
function Phone({ lang }: { lang: number }) {
  const langs = ['EN', 'AM', 'WAL'];
  return (
    <div className="w-[11.5rem] rounded-[1.8rem] border-[5px] border-fg/80 bg-bg p-2.5 shadow-2xl sm:w-[13rem]">
      <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-line-strong" />
      <div className="flex items-center justify-between">
        <span className="h-2 w-10 rounded-full bg-line-strong" />
        <div className="relative flex rounded-full border border-line p-0.5 font-mono text-[8px]">
          {langs.map((code, i) => (
            <span key={code} className={`relative z-10 px-1.5 py-0.5 ${lang === i ? 'text-white' : 'text-subtle'}`}>
              {lang === i && <motion.span layoutId="phone-lang" className="absolute inset-0 -z-10 rounded-full bg-accent" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
              {code}
            </span>
          ))}
        </div>
      </div>
      <motion.div key={lang} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }} className="mt-3 space-y-2">
        <div className="h-14 rounded-xl bg-gradient-to-br from-accent/70 to-accent/30" />
        {[0.8, 0.6, 0.7].map((w, i) => (
          <div key={i} className="flex items-center gap-2 rounded-lg border border-line p-1.5">
            <span className="h-4 w-4 shrink-0 rounded-md bg-accent-soft" />
            <span className="h-1.5 rounded-full bg-line-strong" style={{ width: `${w * (lang === 2 ? 100 : 85)}%` }} />
          </div>
        ))}
        <div className="h-6 rounded-lg bg-accent" />
      </motion.div>
    </div>
  );
}

/** Film frame with subtitles appearing line by line. */
function FilmFrame({ step }: { step: number }) {
  return (
    <div className="card w-[15rem] overflow-hidden !rounded-2xl p-0 shadow-2xl">
      <div className="relative aspect-video bg-gradient-to-br from-[#1e293b] via-[#0f172a] to-black">
        <Clapperboard aria-hidden className="absolute left-3 top-3 h-4 w-4 text-white/50" />
        <span className="absolute right-3 top-3 font-mono text-[8px] uppercase tracking-widest text-white/50">Subtitles · WAL</span>
        <div className="absolute inset-x-6 bottom-3 flex flex-col items-center gap-1">
          {[0.75, 0.5].map((w, i) => (
            <motion.span
              key={`${step}-${i}`}
              className="h-1.5 rounded-full bg-white/90"
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: `${w * 100}%`, opacity: 1 }}
              transition={{ delay: 0.15 + i * 0.35, duration: 0.6, ease }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

const checks = ['Meaning', 'Tone', 'Culture', 'Spelling'];

function Checks({ check, reduced }: { check: number; reduced: boolean }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {checks.map((label, i) => {
        const on = reduced || i < check;
        return (
          <motion.span
            key={label}
            initial={false}
            animate={{ opacity: on ? 1 : 0.35, scale: on ? 1 : 0.94 }}
            transition={{ duration: 0.3, ease }}
            className={`chip ${on ? '!border-emerald-500/40 !text-fg' : ''}`}
          >
            <Check size={11} className={on ? 'text-emerald-500' : 'text-subtle'} /> {label}
          </motion.span>
        );
      })}
    </div>
  );
}

/**
 * Micro-animation for the translation section: digital tools (laptop editor, phone app, film subtitles)
 * showing written content moving into Wolaita, with quality checks ticking off. Pauses off-screen;
 * static for reduced motion.
 */
export function TranslationStage() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '-10% 0px' });
  const reduced = useReducedMotion() ?? false;
  const active = inView && !reduced;

  const rows = useCycle(sourceRows.length + 2, 1100, active); // editor rows, then a short "reviewed" pause
  const lang = useCycle(3, 1800, active);
  const scene = useCycle(4, 2600, active);
  const check = useCycle(checks.length + 2, 900, active);

  return (
    <div ref={ref} className="card relative overflow-hidden p-6 sm:p-10" aria-hidden>
      <div className="grid-lines absolute inset-0 opacity-40" />
      <div className="absolute left-1/3 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-[var(--glow)] blur-3xl" />

      <div className="relative flex items-center justify-between gap-4">
        <p className="eyebrow flex">
          <Languages size={13} /> Live localization
        </p>
        <div className="hidden sm:block">
          <Checks check={check} reduced={reduced} />
        </div>
      </div>

      <div className="relative mt-8 grid items-center gap-8 md:grid-cols-[1.55fr_1fr] md:gap-6">
        <motion.div animate={active ? { y: [0, -6, 0] } : undefined} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
          <Laptop step={reduced ? sourceRows.length : rows} animate={!reduced} />
        </motion.div>

        <div className="relative flex justify-center md:justify-end md:pr-6">
          <motion.div
            animate={active ? { y: [0, -10, 0], rotate: [-2, 1, -2] } : undefined}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Phone lang={reduced ? 2 : lang} />
          </motion.div>
          {/* Film subtitles layered over the phone's lower-left corner (larger screens). */}
          <motion.div
            className="absolute -left-10 bottom-4 hidden lg:block"
            animate={active ? { y: [0, 8, 0] } : undefined}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          >
            <FilmFrame step={scene} />
          </motion.div>
        </div>
      </div>

      <div className="relative mt-8 sm:hidden">
        <Checks check={check} reduced={reduced} />
      </div>
    </div>
  );
}

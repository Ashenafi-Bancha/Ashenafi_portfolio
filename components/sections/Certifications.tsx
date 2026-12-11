'use client';

import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { ArrowUpRight, BadgeCheck } from 'lucide-react';
import { useState } from 'react';
import { FaLinkedinIn } from 'react-icons/fa';
import { achievements, certifications, certificationsProfileUrl, type CertCategory } from '@/content/certifications';
import { SectionHeading } from '@/components/ui/primitives';

type Filter = 'All' | CertCategory;
const filters: Filter[] = ['All', 'AI', 'Frontend', 'Security', 'Developer tools'];
const ease = [0.16, 1, 0.3, 1] as const;

export function Certifications() {
  const [filter, setFilter] = useState<Filter>('All');
  const visible = filter === 'All' ? certifications : certifications.filter((cert) => cert.category === filter);

  return (
    <section id="certifications" className="border-t border-line py-[clamp(4rem,10vw,8rem)]">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="03"
            eyebrow="Achievements & certifications"
            title={
              <>
                Proof of the <span className="serif-accent text-accent-ink">craft</span>.
              </>
            }
            description="Milestones from my career and verified certificates from Anthropic, Vercel, Meta, Scrimba and INSA."
          />
          <a href={certificationsProfileUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost self-start lg:self-auto">
            <FaLinkedinIn size={15} /> All on LinkedIn <ArrowUpRight size={14} />
          </a>
        </div>

        {/* Achievements */}
        <ul className="mt-14 grid grid-cols-2 gap-3 lg:grid-cols-5">
          {achievements.map((item) => (
            <li key={item.title} className="card flex flex-col p-4 last:col-span-2 sm:p-6 lg:last:col-span-1">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent-ink">
                <item.icon size={18} />
              </span>
              <p className="mt-5 text-[clamp(1.75rem,3vw,2.25rem)] font-medium leading-none tracking-[-0.04em]">{item.value}</p>
              <p className="mt-3 font-medium leading-snug">{item.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.text}</p>
            </li>
          ))}
        </ul>

        {/* Certifications */}
        <div className="mt-16 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="eyebrow flex">
            <BadgeCheck size={13} /> {certifications.length} certifications
          </h3>
          <LayoutGroup>
            <div role="tablist" aria-label="Filter certifications" className="swipe-row -mx-[clamp(1rem,4vw,3rem)] flex gap-2 overflow-x-auto px-[clamp(1rem,4vw,3rem)] pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
              {filters.map((item) => {
                const active = filter === item;
                const count = item === 'All' ? certifications.length : certifications.filter((cert) => cert.category === item).length;
                return (
                  <button
                    key={item}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setFilter(item)}
                    className={`relative isolate inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors ${
                      active ? 'border-transparent text-white' : 'border-line text-muted hover:text-fg'
                    }`}
                  >
                    {active && <motion.span layoutId="cert-filter" className="absolute inset-0 -z-10 rounded-full bg-btn" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                    {item}
                    <span className={`font-mono text-[10px] ${active ? 'text-white/70' : 'text-subtle'}`}>{count}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </div>

        <motion.ul layout className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((cert) => (
              <motion.li
                key={cert.title}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.4, ease }}
                className="card flex flex-col p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-line bg-elevated/60">
                    <cert.issuerIcon size={22} style={{ color: cert.issuerColor }} aria-hidden />
                  </span>
                  <span className="font-mono text-[11px] text-subtle">{cert.date}</span>
                </div>
                <h4 className="mt-5 text-lg font-medium leading-snug tracking-tight">{cert.title}</h4>
                <p className="mt-1 text-sm text-muted">{cert.issuer}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {cert.skills.map((skill) => (
                    <li key={skill} className="chip !py-0.5 !text-[11px]">
                      {skill}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4 text-xs">
                  <span className="truncate font-mono text-subtle">{cert.credentialId ? `ID ${cert.credentialId}` : cert.category}</span>
                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Verify ${cert.title} credential`}
                      className="group inline-flex shrink-0 items-center gap-1 font-medium text-accent-ink"
                    >
                      <span className="link-underline">Verify</span>
                      <ArrowUpRight size={13} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  ) : (
                    <span className="shrink-0 text-subtle">Certificate issued</span>
                  )}
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}

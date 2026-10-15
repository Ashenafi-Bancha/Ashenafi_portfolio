import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Award, Clock3 } from 'lucide-react';
import { certificates, type Certificate } from '../data/content';
import { Accent, Reveal, Section } from './ui';

type Filter = 'All' | Certificate['category'];

const filters: Filter[] = ['All', ...Array.from(new Set(certificates.map((cert) => cert.category)))];

const Certifications: React.FC = () => {
  const [filter, setFilter] = useState<Filter>('All');
  const visible = filter === 'All' ? certificates : certificates.filter((cert) => cert.category === filter);
  const completed = certificates.filter((cert) => cert.status === 'Completed').length;

  return (
    <Section
      id="certificates"
      index="08"
      eyebrow="Certificates"
      title={
        <>
          Always <Accent>learning</Accent>, always shipping.
        </>
      }
      description={`${completed} completed credentials and counting — across frontend, backend, data, DevOps and applied AI.`}
    >
      <Reveal className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter certificates by category">
        {filters.map((item) => {
          const active = filter === item;
          return (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(item)}
              className={`relative isolate rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                active ? 'border-transparent text-btnfg' : 'hairline text-muted hover:text-fg'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="cert-filter"
                  className="absolute inset-0 -z-10 rounded-full bg-btn"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{item}</span>
            </button>
          );
        })}
      </Reveal>

      <motion.ul layout className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {visible.map((cert) => {
            const done = cert.status === 'Completed';
            return (
              <motion.li
                key={cert.title}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="card group flex flex-col p-5"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`grid h-10 w-10 place-items-center rounded-xl ${
                      done ? 'bg-accent/15 text-accent' : 'border hairline bg-elevated text-subtle'
                    }`}
                  >
                    {done ? <Award size={18} /> : <Clock3 size={18} />}
                  </span>
                  <span className="font-mono text-[11px] text-subtle">{cert.date}</span>
                </div>
                <h3 className="mt-5 text-[15px] font-semibold leading-snug">{cert.title}</h3>
                <p className="mt-1 text-xs text-muted">{cert.issuer}</p>
                <div className="mt-auto flex items-center justify-between pt-5">
                  <span className={`text-[11px] font-semibold ${done ? 'text-accent3' : 'text-subtle'}`}>
                    {done ? '● Completed' : '○ In progress'}
                  </span>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-muted transition-colors hover:text-fg"
                    >
                      Verify <ArrowUpRight size={12} />
                    </a>
                  )}
                </div>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>
    </Section>
  );
};

export default Certifications;

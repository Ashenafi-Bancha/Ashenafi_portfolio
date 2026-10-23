'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Plus } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { getProject } from '@/content/projects';
import { services } from '@/content/services';
import { TransitionLink } from '@/components/providers/Transitions';
import { SectionHeading } from '@/components/ui/primitives';
import { gsap } from '@/lib/animations/gsap';

const ease = [0.16, 1, 0.3, 1] as const;

export function Services() {
  const [open, setOpen] = useState<string | null>(services[0].id);
  const [hovered, setHovered] = useState<string | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);

  // Floating preview follows the pointer over the list (fine pointers only).
  useEffect(() => {
    const el = preview.current;
    const area = list.current;
    if (!el || !area || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.7, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.7, ease: 'power3.out' });
    const onMove = (event: PointerEvent) => {
      xTo(event.clientX + 32);
      yTo(event.clientY - 120);
    };
    area.addEventListener('pointermove', onMove);
    return () => area.removeEventListener('pointermove', onMove);
  }, []);

  const hoveredService = services.find((service) => service.id === hovered);

  return (
    <section id="services" className="py-[clamp(6rem,14vw,12rem)]">
      <div className="shell">
        <SectionHeading
          index="02"
          eyebrow="Services"
          title={
            <>
              Everything a business needs to go <span className="serif-accent text-accent-ink">digital</span>.
            </>
          }
          description="From the first website to the systems that run the back office: one developer, end to end."
        />

        <ul ref={list} className="mt-16 border-t border-line" onPointerLeave={() => setHovered(null)}>
          {services.map((service, i) => {
            const isOpen = open === service.id;
            return (
              <li key={service.id} className="border-b border-line" onPointerEnter={() => setHovered(service.id)}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : service.id)}
                  aria-expanded={isOpen}
                  aria-controls={`service-${service.id}`}
                  className="group flex w-full items-center gap-6 py-7 text-left sm:py-9"
                >
                  <span className="font-mono text-xs text-subtle">0{i + 1}</span>
                  <span className="flex-1 text-[clamp(1.75rem,4.5vw,4rem)] font-medium leading-none tracking-[-0.05em] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3">
                    {service.title}
                  </span>
                  <span
                    className={`grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line-strong transition-all duration-500 ${
                      isOpen ? 'rotate-45 bg-accent text-white' : 'group-hover:bg-elevated'
                    }`}
                  >
                    <Plus size={18} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`service-${service.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.6, ease }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-8 pb-10 pl-0 sm:pl-12 md:grid-cols-[1.2fr_1fr]">
                        <p className="max-w-xl text-lg leading-relaxed text-muted">{service.summary}</p>
                        <div className="space-y-5">
                          <ul className="flex flex-wrap gap-2">
                            {service.deliverables.map((item) => (
                              <li key={item} className="chip">
                                {item}
                              </li>
                            ))}
                          </ul>
                          <ul className="space-y-1.5 text-sm">
                            {service.examples.map((slug) => {
                              const project = getProject(slug);
                              if (!project) return null;
                              return (
                                <li key={slug}>
                                  <TransitionLink href={`/work/${slug}`} className="group inline-flex items-center gap-1.5 text-fg">
                                    <span className="link-underline">{project.title}</span>
                                    <ArrowUpRight size={14} className="text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                  </TransitionLink>
                                </li>
                              );
                            })}
                            {service.sectionLink && (
                              <li>
                                <a href={service.sectionLink.href} className="group inline-flex items-center gap-1.5 text-fg">
                                  <span className="link-underline">{service.sectionLink.label}</span>
                                  <ArrowUpRight size={14} className="text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                </a>
                              </li>
                            )}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>

      <div ref={preview} aria-hidden className="pointer-events-none fixed left-0 top-0 z-50 hidden md:block">
        <AnimatePresence>
          {hoveredService?.preview && (
            <motion.div
              key={hoveredService.id}
              initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.45, ease }}
              className="relative h-[200px] w-[320px] overflow-hidden rounded-2xl border border-line shadow-2xl"
            >
              <Image src={hoveredService.preview} alt="" fill sizes="320px" className="object-cover object-top" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

'use client';

import { motion } from 'framer-motion';
import { MessageSquareQuote, Quote, Star } from 'lucide-react';
import { useRef } from 'react';
import { profile } from '@/content/profile';
import { clients, testimonials } from '@/content/projects';
import { translationPartners } from '@/content/translation';
import { SectionHeading } from '@/components/ui/primitives';

function ClientMarquee() {
  const names = clients.map((client) => client.name);
  const row = [...names, ...names];
  return (
    <div className="mask-fade-x overflow-hidden py-4">
      <p className="sr-only">Software clients: {names.join(', ')}</p>
      <div className="flex w-max animate-marquee gap-12 hover:[animation-play-state:paused]" aria-hidden>
        {row.map((name, i) => (
          <span key={`${name}-${i}`} className="serif-accent whitespace-nowrap text-[clamp(1.75rem,3.5vw,3rem)] text-muted">
            {name}
            <span className="ml-12 not-italic text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Slider() {
  const constraints = useRef<HTMLDivElement>(null);
  return (
    <div ref={constraints} className="overflow-hidden" data-cursor="Drag">
      <motion.ul drag="x" dragConstraints={constraints} className="flex w-max cursor-grab gap-4 active:cursor-grabbing">
        {testimonials.map((item) => (
          <li key={`${item.name}-${item.project}`} className="card w-[min(80vw,28rem)] shrink-0 p-8">
            <Quote size={28} className="text-accent" aria-hidden />
            {item.rating && (
              <div className="mt-4 flex gap-0.5" aria-label={`${item.rating} out of 5 stars`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} aria-hidden className={i < item.rating! ? 'fill-amber-400 text-amber-400' : 'text-subtle'} />
                ))}
              </div>
            )}
            <blockquote className="mt-4 text-lg leading-relaxed">“{item.quote}”</blockquote>
            <p className="mt-6 text-sm font-medium">{item.name}</p>
            <p className="text-sm text-muted">
              {item.role} · {item.project}
            </p>
          </li>
        ))}
      </motion.ul>
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="py-[clamp(6rem,14vw,12rem)]">
      <div className="shell">
        <SectionHeading
          index="10"
          eyebrow="Clients & reviews"
          title={
            <>
              Trusted in <span className="serif-accent text-accent-ink">Ethiopia</span> and the USA.
            </>
          }
        />
      </div>
      <div className="mt-12">
        <p className="shell eyebrow mb-2">Software clients</p>
        <ClientMarquee />
      </div>
      <div className="theme-translation shell mt-8">
        <p className="eyebrow mb-4">Translation partners</p>
        <ul className="flex flex-wrap gap-2">
          {[...translationPartners, 'Bushaashe Garuwa'].map((name) => (
            <li key={name} className="chip !border-accent/40 !bg-accent-soft !px-4 !py-2 !text-sm !text-accent-ink">
              {name}
            </li>
          ))}
        </ul>
      </div>
      <div className="shell mt-12">
        {testimonials.length > 0 ? (
          <Slider />
        ) : (
          <div className="card flex flex-col items-start gap-6 p-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent-ink">
                <MessageSquareQuote size={22} />
              </span>
              <div>
                {/* Placeholder: replace by adding real quotes to `testimonials` in content/projects.ts */}
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">Reviews coming soon</p>
                <h3 className="mt-1 text-xl font-medium">Worked with me? I&apos;d love your review.</h3>
              </div>
            </div>
            <a href={`mailto:${profile.email}?subject=${encodeURIComponent('Review for Ashenafi')}`} className="btn btn-primary">
              Leave a review
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

import React from 'react';
import { MapPin, MessageSquareQuote, Quote, Star } from 'lucide-react';
import { clients, testimonials, type Testimonial } from '../data/projects';
import { profile } from '../data/profile';
import { Accent, Reveal, Section } from './ui';

const initials = (name: string) =>
  name
    .replace(/[^A-Za-z\s]/g, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();

const ClientMarquee: React.FC = () => (
  <div className="mask-x relative mb-10 overflow-hidden py-2" aria-hidden>
    <div className="flex w-max animate-marquee items-center gap-12 hover:[animation-play-state:paused]">
      {[...clients, ...clients].map((client, i) => (
        <span key={`${client.name}-${i}`} className="whitespace-nowrap font-serif text-2xl italic text-subtle sm:text-3xl">
          {client.name}
          <span className="ml-12 not-italic text-accent/50">✦</span>
        </span>
      ))}
    </div>
  </div>
);

const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => (
  <figure className="card flex h-full flex-col p-7">
    <Quote size={28} className="text-accent/60" aria-hidden />
    {testimonial.rating && (
      <div className="mt-4 flex gap-0.5" aria-label={`${testimonial.rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={14}
            className={i < testimonial.rating! ? 'fill-amber-400 text-amber-400' : 'text-subtle'}
            aria-hidden
          />
        ))}
      </div>
    )}
    <blockquote className="mt-4 flex-1 text-pretty text-base leading-relaxed">“{testimonial.quote}”</blockquote>
    <figcaption className="mt-6 flex items-center gap-3 border-t pt-5">
      {testimonial.photo ? (
        <img src={testimonial.photo} alt="" className="h-10 w-10 rounded-full object-cover" loading="lazy" />
      ) : (
        <span className="grid h-10 w-10 place-items-center rounded-full bg-elevated font-mono text-xs font-semibold">
          {initials(testimonial.name)}
        </span>
      )}
      <span>
        <span className="block text-sm font-semibold">{testimonial.name}</span>
        <span className="block text-xs text-muted">
          {testimonial.role} · {testimonial.project}
        </span>
      </span>
    </figcaption>
  </figure>
);

const Clients: React.FC = () => (
  <Section
    id="clients"
    index="05"
    eyebrow="Clients & reviews"
    title={
      <>
        Trusted by businesses in <Accent>Ethiopia</Accent> &amp; the USA.
      </>
    }
    description="Restaurants, chauffeur companies, heritage destinations, institutes and founders who trusted me with their digital presence."
  >
    <ClientMarquee />

    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {clients.map((client, i) => (
        <Reveal key={client.name} delay={(i % 3) * 0.05} className="h-full">
          <div className="card card-hover flex h-full flex-col p-5">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border bg-elevated font-mono text-xs font-semibold">
                {initials(client.name)}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold" title={client.name}>
                  {client.name}
                </p>
                {client.location && (
                  <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-muted">
                    <MapPin size={11} className="shrink-0" /> {client.location}
                  </p>
                )}
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              <span className="chip !px-2 !py-0.5 !text-[10px]">{client.category}</span>
              {client.projects.length > 1 && (
                <span className="chip !px-2 !py-0.5 !text-[10px]">{client.projects.length} projects</span>
              )}
            </div>
          </div>
        </Reveal>
      ))}
    </div>

    {testimonials.length > 0 ? (
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((testimonial, i) => (
          <Reveal key={`${testimonial.name}-${i}`} delay={(i % 3) * 0.06}>
            <TestimonialCard testimonial={testimonial} />
          </Reveal>
        ))}
      </div>
    ) : (
      <Reveal className="mt-10">
        <div className="card relative flex flex-col items-start gap-5 overflow-hidden p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
          <div aria-hidden className="absolute -left-16 -top-16 h-48 w-48 rounded-full orb blur-3xl" />
          <div className="relative flex items-start gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border bg-elevated text-accent">
              <MessageSquareQuote size={22} />
            </span>
            <div>
              <h3 className="text-xl font-semibold">Worked with me? I&apos;d love your review.</h3>
              <p className="mt-1 max-w-xl text-sm text-muted">
                Client reviews are being collected and will appear here. Share a few words about our project together.
              </p>
            </div>
          </div>
          <a
            href={`mailto:${profile.email}?subject=${encodeURIComponent('Review for Ashenafi')}`}
            className="btn-primary relative shrink-0 !px-6 !py-3"
          >
            Leave a review
          </a>
        </div>
      </Reveal>
    )}
  </Section>
);

export default Clients;

'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { profile, stats } from '@/content/profile';
import { Counter, ImageReveal, SectionHeading } from '@/components/ui/primitives';
import { useTextReveal } from '@/hooks/useTextReveal';

/** Full portrait in its native 2:3 ratio, so nothing is cropped; the caption sits below the photo. */
function Portrait() {
  return (
    <figure className="w-full">
      <ImageReveal className="card aspect-[2/3] w-full !rounded-[2rem]">
        <div className="relative h-full w-full">
          {profile.photo ? (
            <Image
              src={profile.photo}
              alt={`Portrait of ${profile.fullName}`}
              fill
              sizes="(min-width: 1024px) 35vw, 90vw"
              className="object-cover object-center"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-elevated via-surface to-elevated">
              <div aria-hidden className="grid-lines absolute inset-0 opacity-70" />
              <div className="absolute inset-0 grid place-items-center">
                <span className="text-[clamp(6rem,14vw,11rem)] font-medium leading-none tracking-[-0.08em]">{profile.initials}</span>
              </div>
            </div>
          )}
        </div>
      </ImageReveal>
      <figcaption className="mt-4 flex items-center justify-between gap-4 rounded-2xl border border-line px-4 py-3 text-sm">
        <span className="font-medium">{profile.fullName}</span>
        <span className="font-mono text-[11px] uppercase tracking-wider text-muted">{profile.location}</span>
      </figcaption>
    </figure>
  );
}

function RevealParagraph({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useTextReveal(ref, { by: 'lines' });
  return (
    <p ref={ref} className={className}>
      {children}
    </p>
  );
}

export function About() {

  return (
    <section id="about" className="py-[clamp(6rem,14vw,12rem)]">
      <div className="shell">
        <SectionHeading
          index="01"
          eyebrow="About"
          title={
            <>
              Localizing technology. <span className="serif-accent text-accent-ink">Digitalizing</span> businesses.
            </>
          }
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Portrait />

          <div className="flex flex-col">
            <div className="space-y-6 text-[clamp(1.15rem,1.5vw,1.4rem)] leading-relaxed">
              <RevealParagraph>
                I&apos;m Ashenafi, a full-stack software engineer, a Wolaita language translator and the founder of{' '}
                <strong className="font-medium">Marota Tech</strong>. I
                studied Computer Science at Addis Ababa University, sharpened my secure-coding habits at INSA, and today I build ERP
                systems at RedFox ICT while delivering client projects through Marota Tech.
              </RevealParagraph>
              <RevealParagraph className="text-muted">
                My mission is simple: localize technology and digitalize businesses. That means software in the languages people
                actually speak, designed around how local businesses really work, and built to the standard of anything abroad. From
                a limousine company in Denver to a cultural restaurant in Ethiopia, I build the websites, apps and systems they run on
                every day.
              </RevealParagraph>
              <RevealParagraph className="text-muted">
                The same mission drives my translation work. I translate English and Amharic into Wolaita for products like
                Telebirr and films like The Chosen, keeping the cultural context and writing Wolaita spelling correctly, which is
                where many translators struggle.
              </RevealParagraph>
            </div>

            <dl className="mt-auto grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line pt-0 lg:mt-16">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col bg-bg p-6 sm:p-8">
                  <dt className="order-2 mt-2 text-sm text-muted">{stat.label}</dt>
                  <dd className="order-1 text-[clamp(2.75rem,5vw,4.5rem)] font-medium leading-none tracking-[-0.05em]">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

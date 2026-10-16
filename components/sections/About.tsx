'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { profile, stats } from '@/content/profile';
import { Counter, ImageReveal, SectionHeading } from '@/components/ui/primitives';
import { useParallax } from '@/hooks/useParallax';
import { useTextReveal } from '@/hooks/useTextReveal';

function Portrait() {
  const ref = useRef<HTMLDivElement>(null);
  useParallax(ref, 0.15);

  return (
    <ImageReveal className="card aspect-[4/5] w-full !rounded-[2rem]">
      <div ref={ref} className="group relative h-[115%] w-full -translate-y-[7%]">
        {profile.photo ? (
          <Image
            src={profile.photo}
            alt={`Portrait of ${profile.fullName}`}
            fill
            sizes="(min-width: 1024px) 35vw, 90vw"
            className="object-cover grayscale transition-[filter,transform] duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-elevated via-surface to-elevated">
            <div aria-hidden className="grid-lines absolute inset-0 opacity-70" />
            <div aria-hidden className="absolute left-1/2 top-1/2 h-2/3 w-2/3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--glow)] blur-3xl" />
            <div className="absolute inset-0 grid place-items-center">
              <span className="text-[clamp(6rem,14vw,11rem)] font-medium leading-none tracking-[-0.08em] transition-transform duration-700 group-hover:scale-105">
                {profile.initials}
              </span>
            </div>
          </div>
        )}
      </div>
      <div className="absolute inset-x-5 bottom-5 flex items-center justify-between rounded-2xl glass px-4 py-3 text-sm">
        <span className="font-medium">{profile.fullName}</span>
        <span className="font-mono text-[11px] uppercase tracking-wider text-muted">{profile.location}</span>
      </div>
    </ImageReveal>
  );
}

export function About() {
  const story = useRef<HTMLDivElement>(null);
  useTextReveal(story, { by: 'lines' });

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
            <div ref={story} className="space-y-6 text-[clamp(1.15rem,1.5vw,1.4rem)] leading-relaxed">
              <p>
                I&apos;m Ashenafi, a full-stack web developer and the founder of <strong className="font-medium">Marota Tech</strong>. I
                studied Computer Science at Addis Ababa University, sharpened my secure-coding habits at INSA, and today I build ERP
                systems at RedFox ICT while delivering client projects through Marota Tech.
              </p>
              <p className="text-muted">
                My mission is simple: localize technology and digitalize businesses. That means software in the languages people
                actually speak, designed around how local businesses really work, and built to the standard of anything abroad. From
                a limousine company in Denver to a cultural restaurant in Ethiopia, I build the websites, apps and systems they run on
                every day.
              </p>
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

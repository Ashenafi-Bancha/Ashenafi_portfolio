import React from 'react';
import { Layers, Puzzle, ShieldCheck } from 'lucide-react';
import { profile } from '../data/profile';
import { Accent, Reveal, Section } from './ui';

const pillars = [
  {
    icon: Layers,
    title: 'Full-stack product engineering',
    text: 'From data model to pixel — APIs, databases and interfaces designed together so the whole product holds up.',
  },
  {
    icon: Puzzle,
    title: 'Problem solving',
    text: 'I break complex business needs like bookings, dispatch, reservations and payments into simple, dependable systems.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality by default',
    text: 'Accessibility, performance and secure-by-design habits sharpened at INSA and in production ERP work.',
  },
];

/** A tiny syntax-highlighted "profile" rendered as code. */
const CodeCard: React.FC = () => {
  const k = 'text-accent';
  const s = 'text-accent3';
  const p = 'text-accent2';
  const c = 'text-subtle';

  return (
    <div className="card flex h-full flex-col overflow-hidden !bg-elevated/60">
      <div className="flex items-center gap-2 border-b hairline px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 font-mono text-[11px] text-subtle">ashenafi.ts</span>
      </div>
      <pre className="flex-1 overflow-x-auto p-5 font-mono text-[12.5px] leading-6">
        <code>
          <span className={c}>// hello, world 👋</span>
          {'\n'}
          <span className={k}>const</span> <span className={p}>engineer</span> = {'{'}
          {'\n  '}name: <span className={s}>'{profile.firstName} {profile.lastName}'</span>,
          {'\n  '}role: <span className={s}>'Full-Stack Engineer'</span>,
          {'\n  '}degree: <span className={s}>'BSc CS @ AAU'</span>,
          {'\n  '}based: <span className={s}>'Addis Ababa 🇪🇹'</span>,
          {'\n  '}stack: [<span className={s}>'React'</span>, <span className={s}>'Next.js'</span>,
          {'\n          '}<span className={s}>'Node'</span>, <span className={s}>'Postgres'</span>],
          {'\n  '}copilots: [<span className={s}>'Claude Code'</span>,
          {'\n             '}<span className={s}>'Cursor'</span>, <span className={s}>'Antigravity'</span>],
          {'\n  '}openToWork: <span className={k}>true</span>,
          {'\n'}
          {'};'}
        </code>
      </pre>
    </div>
  );
};

const About: React.FC = () => (
  <Section
    id="about"
    index="01"
    eyebrow="About me"
    title={
      <>
        Engineer by training, <Accent>builder</Accent> by nature.
      </>
    }
  >
    <div className="grid gap-4 lg:grid-cols-6">
      <Reveal className="card p-7 sm:p-9 lg:col-span-4">
        <p className="text-pretty text-xl font-medium leading-relaxed sm:text-2xl">
          I&apos;m a full-stack software engineer and{' '}
          <span className="text-gradient font-semibold">Computer Science graduate from Addis Ababa University</span>, who
          loves solving real problems with clean, reliable software.
        </p>
        <div className="mt-6 space-y-4 text-pretty leading-relaxed text-muted">
          <p>
            Today I&apos;m a {profile.currentRole.title} at <span className="text-fg">{profile.currentRole.company}</span>,
            modernizing enterprise ERP systems. Before that I built an LMS for a film &amp; software college, trained in
            secure development at INSA, and shipped products for clients across education, real estate and fintech.
          </p>
          <p>
            I love the hard part: understanding the real problem, designing a clean architecture and shipping something
            that holds up in production. I also use modern AI tools to move faster, while owning every review and every result.
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.1} className="lg:col-span-2">
        <CodeCard />
      </Reveal>

      {pillars.map((pillar, i) => (
        <Reveal key={pillar.title} delay={0.05 * i} className="lg:col-span-2">
          <div className="card card-hover h-full p-7">
            <span className="mb-6 grid h-11 w-11 place-items-center rounded-2xl border hairline bg-elevated text-accent">
              <pillar.icon size={20} />
            </span>
            <h3 className="text-lg font-semibold">{pillar.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{pillar.text}</p>
          </div>
        </Reveal>
      ))}

    </div>
  </Section>
);

export default About;

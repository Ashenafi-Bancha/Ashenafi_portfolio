import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, Briefcase, Download, GraduationCap, Globe2, MapPin } from 'lucide-react';
import { SiNextdotjs, SiNodedotjs, SiPostgresql, SiReact, SiTailwindcss, SiTypescript } from 'react-icons/si';
import { profile, socialLinks } from '../data/profile';
import { clients, projects } from '../data/projects';
import { SocialIcon } from './ui';

const ease = [0.22, 1, 0.36, 1] as const;

/** Types and deletes each phrase in turn, like a terminal prompt. */
const useTypewriter = (phrases: string[], disabled: boolean) => {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(disabled ? phrases[0] : '');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (disabled) return;
    const phrase = phrases[index % phrases.length];
    const done = !deleting && text === phrase;
    const cleared = deleting && text === '';

    const timeout = window.setTimeout(
      () => {
        if (done) return setDeleting(true);
        if (cleared) {
          setDeleting(false);
          setIndex((value) => value + 1);
          return;
        }
        setText(phrase.slice(0, text.length + (deleting ? -1 : 1)));
      },
      done ? 1800 : cleared ? 250 : deleting ? 28 : 55
    );
    return () => window.clearTimeout(timeout);
  }, [text, deleting, index, phrases, disabled]);

  return text;
};

const liveSites = projects.filter((project) => project.status === 'Live').length;

const stats = [
  { value: `${projects.length}+`, label: 'Products shipped' },
  { value: `${clients.length}+`, label: 'Clients in Ethiopia & USA' },
  { value: `${liveSites}`, label: 'Live sites in production' },
  { value: '2026', label: 'BSc CS graduate · AAU' },
];

const coreStack = [
  { name: 'React', icon: SiReact, color: '#61DAFB' },
  { name: 'Next.js', icon: SiNextdotjs, color: 'currentColor' },
  { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
  { name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E' },
  { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
];

const recentWork = projects.filter((project) => project.featured && project.image).slice(0, 3);

/** Premium "identity" card shown beside the headline. Swaps in a portrait when profile.photo is set. */
const ProfileCard: React.FC = () => {
  const facts = [
    { icon: Briefcase, label: 'Currently', value: `${profile.currentRole.title} · RedFox ICT` },
    { icon: GraduationCap, label: 'Education', value: 'BSc Computer Science · AAU' },
    { icon: Globe2, label: 'Clients', value: 'Ethiopia & the USA' },
    { icon: MapPin, label: 'Based in', value: `${profile.location.split(',')[0]} · ${profile.timezone}` },
  ];

  return (
    <div className="card relative overflow-hidden !rounded-[2rem] p-6 sm:p-8">
      <div aria-hidden className="orb absolute -right-20 -top-20 h-56 w-56 rounded-full blur-3xl" />

      <div className="relative flex items-center gap-4">
        {profile.photo ? (
          <img src={profile.photo} alt={profile.fullName} className="h-14 w-14 rounded-2xl object-cover" />
        ) : (
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-fg font-mono text-base font-semibold text-bg">
            {profile.initials}
          </span>
        )}
        <div className="min-w-0 flex-1">
          <p className="truncate text-lg font-semibold">{profile.fullName}</p>
          <p className="truncate text-sm text-muted">{profile.role}</p>
        </div>
      </div>

      <dl className="relative mt-6 divide-y border-y">
        {facts.map((fact) => (
          <div key={fact.label} className="flex items-center gap-3 py-3 text-sm">
            <fact.icon size={15} className="shrink-0 text-accent" aria-hidden />
            <dt className="w-20 shrink-0 text-subtle">{fact.label}</dt>
            <dd className="truncate font-medium">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <p className="eyebrow relative mb-3 mt-6">Recent client work</p>
      <div className="relative grid grid-cols-3 gap-2">
        {recentWork.map((project) => (
          <a
            key={project.title}
            href={project.liveUrl ?? '#projects'}
            target={project.liveUrl ? '_blank' : undefined}
            rel="noopener noreferrer"
            title={project.title}
            className="group overflow-hidden rounded-xl border"
          >
            <img
              src={project.image}
              alt={project.title}
              width={320}
              height={200}
              className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
          </a>
        ))}
      </div>

      <p className="eyebrow relative mb-3 mt-6">Core stack</p>
      <ul className="relative flex flex-wrap gap-2">
        {coreStack.map((tech) => (
          <li key={tech.name} title={tech.name} className="grid h-10 w-10 place-items-center rounded-xl border bg-elevated/60">
            <tech.icon size={19} style={{ color: tech.color }} aria-label={tech.name} />
          </li>
        ))}
      </ul>
    </div>
  );
};

const Hero: React.FC = () => {
  const reduceMotion = useReducedMotion() ?? false;
  const role = useTypewriter(profile.roles, reduceMotion);

  const item = (delay: number) => ({
    initial: { opacity: 0, y: 24, filter: 'blur(8px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
    transition: { duration: 0.9, delay, ease },
  });

  return (
    <section id="home" className="noise relative isolate overflow-hidden pb-16 pt-32 sm:pt-40">
      {/* Backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid mask-radial absolute inset-0" />
        <div className="orb absolute -top-48 left-1/2 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full blur-[120px]" />
      </div>

      <div className="shell">
        <div className="grid items-center gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
          {/* Copy */}
          <div>
            <motion.div {...item(0.05)} className="mb-8 flex flex-wrap items-center gap-2">
              <span className="chip !text-fg">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent3 opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent3" />
                </span>
                Available for work
              </span>
              <span className="chip">
                <MapPin size={12} /> {profile.location}
              </span>
            </motion.div>

            <motion.p {...item(0.12)} className="mb-4 font-mono text-sm text-muted">
              Hello, I&apos;m {profile.fullName}
            </motion.p>

            <motion.h1
              {...item(0.2)}
              className="text-balance text-[2.75rem] font-semibold leading-[0.98] sm:text-6xl lg:text-7xl xl:text-[5.25rem]"
            >
              Full-stack engineer
              <br />
              &amp; <span className="font-serif font-normal italic tracking-normal text-gradient">problem solver.</span>
            </motion.h1>

            <motion.div
              {...item(0.3)}
              className="mt-7 flex h-7 items-center font-mono text-sm text-fg sm:text-base"
              aria-label={profile.roles.join(', ')}
            >
              <span className="mr-2 text-accent">❯</span>
              <span aria-hidden>{role}</span>
              <span aria-hidden className="ml-0.5 inline-block h-5 w-[2px] animate-pulse bg-accent" />
            </motion.div>

            <motion.p {...item(0.38)} className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
              {profile.heroSummary}
            </motion.p>

            <motion.div {...item(0.46)} className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn-primary group !px-6 !py-3">
                View my work
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
              </a>
              <a href={profile.resumeUrl} download={profile.resumeFileName} className="btn-ghost !px-6 !py-3">
                <Download size={16} />
                Download CV
              </a>
              <div className="ml-1 flex items-center gap-1">
                {socialLinks
                  .filter((link) => link.key !== 'whatsapp')
                  .map((link) => (
                    <a
                      key={link.key}
                      href={link.url}
                      target={link.key === 'email' ? undefined : '_blank'}
                      rel="noopener noreferrer"
                      aria-label={link.label}
                      title={link.label}
                      className="grid h-10 w-10 place-items-center rounded-full text-muted transition-colors hover:bg-elevated hover:text-fg"
                    >
                      <SocialIcon name={link.key} size={17} />
                    </a>
                  ))}
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.3, ease }}
            className="mx-auto w-full max-w-md lg:max-w-none"
          >
            <ProfileCard />
          </motion.div>
        </div>

        {/* Stats */}
        <motion.dl
          {...item(0.6)}
          className="card mt-20 grid grid-cols-2 gap-px overflow-hidden !bg-[rgb(var(--line)/var(--line-alpha))] sm:grid-cols-4"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col bg-surface px-6 py-6 sm:py-7">
              <dt className="order-2 mt-1 text-xs text-muted sm:text-sm">{stat.label}</dt>
              <dd className="order-1 text-3xl font-semibold tracking-tight sm:text-4xl">{stat.value}</dd>
            </div>
          ))}
        </motion.dl>

        <a
          href="#about"
          className="mx-auto mt-10 flex w-fit items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-subtle transition-colors hover:text-fg"
        >
          <ArrowDown size={13} className="animate-bounce" />
          Scroll to explore
        </a>
      </div>
    </section>
  );
};

export default Hero;

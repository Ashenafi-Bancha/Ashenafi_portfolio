'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import type { IconType } from 'react-icons';
import { FaGithub, FaLinkedinIn, FaTelegramPlane, FaWhatsapp } from 'react-icons/fa';
import { Mail } from 'lucide-react';
import type { SocialKey } from '@/content/profile';
import { getProject, type Project } from '@/content/projects';
import { useMagnetic } from '@/hooks/useMagnetic';
import { useTextReveal } from '@/hooks/useTextReveal';
import { useIsoLayoutEffect } from '@/hooks/useIsoLayoutEffect';
import { gsap, motion, ScrollTrigger } from '@/lib/animations/gsap';

/* Magnetic: wraps any element so it drifts toward the pointer. */
export function Magnetic({ children, strength = 0.35, className = '' }: { children: React.ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useMagnetic(ref, strength);
  return (
    <div ref={ref} className={`inline-block will-change-transform ${className}`}>
      {children}
    </div>
  );
}

/* RollText: the label flips upward on hover (styles in globals.css .roll). */
export function RollText({ children }: { children: string }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden>{children}</span>
    </span>
  );
}

/* SocialIcon */
const socialIcons: Record<SocialKey, IconType> = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  telegram: FaTelegramPlane,
  whatsapp: FaWhatsapp,
  email: Mail as unknown as IconType,
};

export function SocialIcon({ name, size = 18 }: { name: SocialKey; size?: number }) {
  const Icon = socialIcons[name];
  return <Icon size={size} aria-hidden />;
}

/* SectionHeading: index + eyebrow, word-reveal title, line-reveal description. */
export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  className = '',
}: {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  className?: string;
}) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  useTextReveal(titleRef, { by: 'words' });
  useTextReveal(descRef, { by: 'lines', delay: 0.15 });

  return (
    <div className={`max-w-4xl ${className}`}>
      <p className="eyebrow mb-6">
        <span className="text-accent-ink">{index}</span>
        <span className="h-px w-10 bg-current opacity-40" />
        {eyebrow}
      </p>
      <h2 ref={titleRef} className="text-[length:var(--text-h2)] font-medium">
        {title}
      </h2>
      {description && (
        <p ref={descRef} className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          {description}
        </p>
      )}
    </div>
  );
}

/* Counter: counts up when scrolled into view. */
export function Counter({ value, suffix = '', className = '' }: { value: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const state = { n: 0 };
    el.textContent = `0${suffix}`;
    const tween = gsap.to(state, {
      n: value,
      duration: 1.6,
      ease: motion.ease.quart,
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      onUpdate: () => {
        el.textContent = `${Math.round(state.n)}${suffix}`;
      },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [value, suffix]);

  return (
    <span ref={ref} className={className}>
      {value}
      {suffix}
    </span>
  );
}

/* ImageReveal: clip-path wipe with a slight zoom-out of the inner content. */
export function ImageReveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    if (!outer.current || !inner.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: outer.current, start: 'top 85%', once: true } });
      tl.fromTo(outer.current, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: motion.ease.cinematic })
        .fromTo(inner.current, { scale: 1.25 }, { scale: 1, duration: 1.6, ease: motion.ease.expo }, 0);
    });
    return () => ctx.revert();
  }, []);

  return (
    <div ref={outer} className={`overflow-hidden ${className}`}>
      <div ref={inner} className="h-full w-full will-change-transform">
        {children}
      </div>
    </div>
  );
}

/* TiltCard: rotates toward the pointer in 3D. */
export function TiltCard({ children, className = '', max = 6 }: { children: React.ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rx = gsap.quickTo(el, 'rotationX', { duration: 0.6, ease: 'power3.out' });
    const ry = gsap.quickTo(el, 'rotationY', { duration: 0.6, ease: 'power3.out' });
    gsap.set(el, { transformPerspective: 1000 });

    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      ry(((event.clientX - rect.left) / rect.width - 0.5) * max * 2);
      rx(-((event.clientY - rect.top) / rect.height - 0.5) * max * 2);
    };
    const onLeave = () => {
      rx(0);
      ry(0);
    };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      gsap.killTweensOf(el);
    };
  }, [max]);

  return (
    <div ref={ref} className={`will-change-transform [transform-style:preserve-3d] ${className}`}>
      {children}
    </div>
  );
}

/* ProjectCover: real screenshot when available, otherwise generated cover art. */
export function ProjectCover({
  project,
  sizes = '(min-width: 1024px) 50vw, 100vw',
  priority = false,
  className = '',
  vtSource = false,
  style,
}: {
  project: Project;
  sizes?: string;
  priority?: boolean;
  className?: string;
  vtSource?: boolean;
  style?: React.CSSProperties;
}) {
  const [from, to] = project.gradient;
  return (
    <div
      {...(vtSource ? { 'data-vt-source': '' } : {})}
      className={`relative overflow-hidden ${className}`}
      style={{ background: `linear-gradient(135deg, ${from}, ${to})`, ...style }}
    >
      {project.image ? (
        <Image
          src={project.image}
          alt={`${project.title} website`}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover object-top transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
        />
      ) : (
        <>
          <div
            aria-hidden
            className="absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                'linear-gradient(rgb(255 255 255 / 0.25) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.25) 1px, transparent 1px)',
              backgroundSize: '32px 32px',
            }}
          />
          <project.icon
            aria-hidden
            strokeWidth={0.8}
            className="absolute -bottom-[10%] -right-[5%] h-[75%] w-auto text-white/25 transition-transform duration-700 group-hover:-rotate-6 group-hover:scale-105"
          />
          <div className="absolute left-[8%] top-[14%] max-w-[60%] text-white">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/70">{project.platform}</p>
            <p className="mt-2 text-2xl font-medium leading-tight tracking-tight sm:text-3xl">{project.title}</p>
          </div>
        </>
      )}
    </div>
  );
}

/** For server components: pass a slug (icons can't cross the server/client boundary). */
export function ProjectCoverBySlug({ slug, ...rest }: { slug: string } & Omit<Parameters<typeof ProjectCover>[0], 'project'>) {
  const project = getProject(slug);
  return project ? <ProjectCover project={project} {...rest} /> : null;
}

/* VelocityMarquee: drifts constantly and speeds up / reverses with scroll velocity. */
export function VelocityMarquee({ items, className = '' }: { items: string[]; className?: string }) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let x = 0;
    let velocity = 0;
    let direction = -1;
    const trigger = ScrollTrigger.create({
      onUpdate: (self) => {
        velocity = self.getVelocity();
        direction = self.direction === 1 ? -1 : 1;
      },
    });
    const tick = (_time: number, delta: number) => {
      const half = el.scrollWidth / 2;
      const speed = 0.04 + Math.min(Math.abs(velocity) / 3000, 1.2);
      x += direction * speed * delta;
      if (x <= -half) x += half;
      if (x > 0) x -= half;
      el.style.transform = `translate3d(${x}px, 0, 0)`;
      velocity *= 0.92;
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      trigger.kill();
    };
  }, []);

  const row = [...items, ...items];
  return (
    <div className={`overflow-hidden ${className}`}>
      <p className="sr-only">{items.join(', ')}</p>
      <div ref={track} className="flex w-max will-change-transform" aria-hidden>
        {[...row, ...row].map((word, i) => (
          <span key={`${word}-${i}`} className="flex items-center whitespace-nowrap">
            <span className={i % 2 ? 'serif-accent text-muted' : ''}>{word}</span>
            <span className="mx-[0.4em] text-accent">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}

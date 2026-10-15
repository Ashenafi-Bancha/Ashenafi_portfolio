import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import type { IconType } from 'react-icons';
import { FaGithub, FaLinkedinIn, FaTelegramPlane, FaWhatsapp } from 'react-icons/fa';
import { Mail } from 'lucide-react';
import type { SocialKey } from '../data/profile';

const ease = [0.22, 1, 0.36, 1] as const;

interface RevealProps extends HTMLMotionProps<'div'> {
  delay?: number;
  y?: number;
}

/** Fades and lifts its children into view once, when scrolled into the viewport. */
export const Reveal: React.FC<RevealProps> = ({ delay = 0, y = 24, children, ...rest }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.7, delay, ease }}
    {...rest}
  >
    {children}
  </motion.div>
);

interface SectionProps {
  id: string;
  eyebrow: string;
  index: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export const Section: React.FC<SectionProps> = ({
  id,
  eyebrow,
  index,
  title,
  description,
  action,
  children,
  className = '',
}) => (
  <section id={id} className={`relative py-24 sm:py-32 ${className}`}>
    <div className="shell">
      <Reveal className="mb-12 flex flex-col gap-6 sm:mb-16 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow mb-5">
            <span className="text-accent">{index}</span>
            <span className="h-px w-8 bg-current opacity-40" />
            {eyebrow}
          </p>
          <h2 className="text-balance text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-[3.5rem]">{title}</h2>
          {description && <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted">{description}</p>}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </Reveal>
      {children}
    </div>
  </section>
);

/** Serif italic accent used inside headings. */
export const Accent: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="font-serif font-normal italic tracking-normal text-gradient">{children}</span>
);

const socialIcons: Record<SocialKey, IconType> = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  telegram: FaTelegramPlane,
  whatsapp: FaWhatsapp,
  email: Mail as unknown as IconType,
};

export const SocialIcon: React.FC<{ name: SocialKey; size?: number; className?: string }> = ({
  name,
  size = 18,
  className,
}) => {
  const Icon = socialIcons[name];
  return <Icon size={size} className={className} aria-hidden />;
};

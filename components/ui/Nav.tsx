'use client';

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion';
import { Command, Download, Eye } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { navHref, navigation, profile, socialLinks } from '@/content/profile';
import { featuredProjects } from '@/content/projects';
import { SoundToggle } from '@/components/providers/Feedback';
import { TransitionLink } from '@/components/providers/Transitions';
import { Magnetic, ProjectCover, RollText, SocialIcon } from './primitives';
import { ThemeToggle } from './ThemeToggle';
import { openCv } from './CvViewer';

const ease = [0.76, 0, 0.24, 1] as const;

export const openCommandPalette = () => window.dispatchEvent(new Event('palette:open'));

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return <motion.div aria-hidden style={{ scaleX }} className="fixed inset-x-0 top-0 z-[110] h-[2px] origin-left bg-accent" />;
}

function FullscreenMenu({ onClose }: { onClose: () => void }) {
  const [preview, setPreview] = useState(0);
  const pathname = usePathname();

  return (
    <motion.div
      id="site-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      initial={{ clipPath: 'inset(0 0 100% 0)' }}
      animate={{ clipPath: 'inset(0 0 0% 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.8, ease }}
      className="fixed inset-0 z-[95] overflow-y-auto bg-bg"
      data-lenis-prevent
    >
      <div className="shell grid min-h-full gap-12 pb-12 pt-28 lg:grid-cols-[1.4fr_1fr]">
        <nav aria-label="Menu">
          <ol>
            {navigation.map((item, i) => (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 + i * 0.05, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="border-b border-line"
                onMouseEnter={() => setPreview(i % featuredProjects.length)}
              >
                <Link
                  href={navHref(item, pathname)}
                  onClick={onClose}
                  className="group flex items-baseline gap-5 py-3 text-[clamp(2.25rem,6vw,5rem)] font-medium leading-none tracking-[-0.05em]"
                >
                  <span className="font-mono text-xs tracking-normal text-subtle">0{i + 1}</span>
                  <RollText>{item.label}</RollText>
                </Link>
              </motion.li>
            ))}
          </ol>
        </nav>

        <motion.aside
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="flex flex-col gap-8"
        >
          <div className="hidden lg:block">
            <p className="eyebrow mb-4">Selected work</p>
            <div className="card relative aspect-[16/10] overflow-hidden">
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={preview}
                  initial={{ clipPath: 'inset(100% 0 0 0)' }}
                  animate={{ clipPath: 'inset(0% 0 0 0)' }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease }}
                  className="absolute inset-0"
                >
                  <ProjectCover project={featuredProjects[preview]} sizes="40vw" className="h-full w-full" />
                </motion.div>
              </AnimatePresence>
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {featuredProjects.map((project, i) => (
                <li key={project.slug}>
                  <TransitionLink
                    href={`/work/${project.slug}`}
                    onClick={onClose}
                    onMouseEnter={() => setPreview(i)}
                    className="link-underline text-muted hover:text-fg"
                  >
                    {project.title}
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-auto space-y-4">
            <a href={`mailto:${profile.email}`} className="link-underline block break-all text-lg">
              {profile.email}
            </a>
            <div className="flex flex-wrap gap-2">
              {socialLinks.map((link) => (
                <a
                  key={link.key}
                  href={link.url}
                  target={link.key === 'email' ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-line text-muted transition-colors hover:text-fg"
                >
                  <SocialIcon name={link.key} />
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  openCv();
                }}
                className="btn btn-ghost !py-3 text-sm"
              >
                <Eye size={15} /> View CV
              </button>
              <a href={profile.resumeUrl} download={profile.resumeFileName} className="btn btn-ghost !py-3 text-sm">
                <Download size={15} /> Download CV
              </a>
            </div>
          </div>
        </motion.aside>
      </div>
    </motion.div>
  );
}

export function Nav() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const base = pathname === '/' ? '' : '/';

  useMotionValueEvent(scrollY, 'change', (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > 160 && y > previous && !open);
  });

  useEffect(() => {
    const root = document.documentElement;
    root.style.overflow = open ? 'hidden' : '';
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      root.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <ScrollProgress />
      <motion.header
        animate={{ y: hidden ? '-120%' : '0%' }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-[100] pt-3"
      >
        <div
          className={`shell flex items-center justify-between gap-4 transition-[padding] duration-500 ${scrolled && !open ? 'py-0' : 'py-2'}`}
        >
          <div
            className={`flex w-full items-center justify-between gap-4 rounded-full px-2 py-2 transition-all duration-500 ${
              scrolled && !open ? 'glass shadow-[0_10px_40px_-20px_rgb(0_0_0/0.5)]' : 'border border-transparent'
            }`}
          >
            <Link href="/" className="group flex items-center gap-3 pl-1" onClick={() => setOpen(false)}>
              <span className="sr-only">{profile.fullName}, home</span>
              <span aria-hidden className="grid h-10 w-10 place-items-center rounded-full bg-fg font-mono text-xs font-semibold text-bg">
                {profile.initials}
              </span>
              <span aria-hidden className="hidden text-sm font-medium sm:block">
                <RollText>{profile.firstName}</RollText>
              </span>
            </Link>

            <nav aria-label="Primary" className="hidden xl:block">
              <ul className="flex items-center gap-1">
                {navigation.map((item) => (
                  <li key={item.id}>
                    <Link href={navHref(item, pathname)} className={`group rounded-full px-3 py-2 text-sm transition-colors hover:text-fg ${item.href && pathname === item.href ? 'text-fg' : 'text-muted'}`}>
                      <RollText>{item.label}</RollText>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={openCommandPalette}
                aria-label="Open command palette (Ctrl+K)"
                className="hidden h-10 items-center gap-1.5 rounded-full border border-line px-3 font-mono text-xs text-muted transition-colors hover:text-fg md:inline-flex"
              >
                <Command size={13} /> K
              </button>
              <SoundToggle className="hidden md:grid" />
              <ThemeToggle />
              <Magnetic className="hidden sm:inline-block">
                <Link href={`${base}#contact`} className="btn btn-primary whitespace-nowrap !px-5 !py-3 text-sm">
                  Start a project
                </Link>
              </Magnetic>
              <button
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-expanded={open}
                aria-controls="site-menu"
                className="group flex h-10 shrink-0 items-center gap-2 rounded-full border border-line px-4 text-sm font-medium"
              >
                <span className="relative block h-3 w-4" aria-hidden>
                  <span className={`absolute left-0 top-0.5 h-px w-4 bg-current transition-transform duration-300 ${open ? 'translate-y-1 rotate-45' : ''}`} />
                  <span className={`absolute bottom-0.5 left-0 h-px w-4 bg-current transition-transform duration-300 ${open ? '-translate-y-1 -rotate-45' : ''}`} />
                </span>
                {open ? 'Close' : 'Menu'}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>{open && <FullscreenMenu onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  );
}

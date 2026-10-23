'use client';

import { ArrowUp, ArrowUpRight, Download, Eye } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { navigation, profile, socialLinks } from '@/content/profile';
import { localizationNote } from '@/content/experience';
import { useSmoothScroll } from '@/components/providers/SmoothScroll';
import { openCv } from '@/components/ui/CvViewer';
import { Magnetic, RollText, SocialIcon } from '@/components/ui/primitives';
import { useIsoLayoutEffect } from '@/hooks/useIsoLayoutEffect';
import { gsap } from '@/lib/animations/gsap';

function AddisClock() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat('en-GB', { timeZone: profile.timezone, hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(new Date());
    const tick = () => setTime(format());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <span className="tabular-nums" suppressHydrationWarning>
      {time ?? '--:--:--'}
    </span>
  );
}

export function Footer() {
  const big = useRef<HTMLDivElement>(null);
  const { scrollTo } = useSmoothScroll();
  const pathname = usePathname();
  const base = pathname === '/' ? '' : '/';

  // The giant wordmark grows into place as the footer scrolls in.
  useIsoLayoutEffect(() => {
    if (!big.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(big.current, { yPercent: 40, scale: 0.92 }, { yPercent: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: big.current, start: 'top bottom', end: 'bottom bottom', scrub: true } });
    });
    return () => ctx.revert();
  }, []);

  return (
    <footer className="relative overflow-hidden border-t border-line pt-24">
      <div className="shell">
        <Link href={`${base}#contact`} className="group block" data-cursor="Let's go">
          <p className="eyebrow mb-6">Have a project in mind?</p>
          <p className="flex items-center gap-6 text-[clamp(3rem,10vw,9rem)] font-medium leading-[0.9] tracking-[-0.06em]">
            Let&apos;s <span className="serif-accent text-accent-ink transition-transform duration-500 group-hover:translate-x-3">build</span>
            <ArrowUpRight className="h-[0.6em] w-[0.6em] text-accent transition-transform duration-500 group-hover:-translate-y-2 group-hover:translate-x-2" strokeWidth={1.5} />
          </p>
        </Link>

        <div className="mt-20 grid gap-12 border-t border-line pt-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="text-lg font-medium">{profile.fullName}</p>
            <p className="mt-2 max-w-sm text-sm text-muted">{profile.title}. Computer Science graduate, Addis Ababa University.</p>
            <p className="mt-3 max-w-sm text-sm text-subtle">{localizationNote}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {socialLinks.map((link) => (
                <Magnetic key={link.key} strength={0.5}>
                  <a
                    href={link.url}
                    target={link.key === 'email' ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className="grid h-11 w-11 place-items-center rounded-full border border-line text-muted transition-colors hover:bg-elevated hover:text-fg"
                  >
                    <SocialIcon name={link.key} size={17} />
                  </a>
                </Magnetic>
              ))}
            </div>
          </div>

          <nav aria-label="Footer">
            <p className="eyebrow mb-4">Navigate</p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {navigation.map((item) => (
                <li key={item.id}>
                  <Link href={`${base}#${item.id}`} className="group text-muted transition-colors hover:text-fg">
                    <RollText>{item.label}</RollText>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-3 text-sm">
            <p className="eyebrow mb-4">Addis Ababa</p>
            <p className="font-mono text-2xl">
              <AddisClock />
            </p>
            <p className="text-muted">{profile.timezoneLabel} · {profile.availability}</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              <button type="button" onClick={openCv} className="inline-flex items-center gap-2 font-medium link-underline">
                <Eye size={14} /> View CV
              </button>
              <a href={profile.resumeUrl} download={profile.resumeFileName} className="inline-flex items-center gap-2 font-medium link-underline">
                <Download size={14} /> Download CV
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse items-start justify-between gap-4 border-t border-line py-6 text-xs text-subtle sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {profile.fullName}
          </p>
          <button
            type="button"
            onClick={() => (pathname === '/' ? scrollTo('#home') : window.scrollTo({ top: 0, behavior: 'smooth' }))}
            className="group inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-fg transition-colors hover:bg-elevated"
          >
            Back to top <ArrowUp size={14} className="transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>

      <div
        ref={big}
        aria-hidden
        data-word={profile.firstName}
        className="wordmark pointer-events-none origin-bottom select-none whitespace-nowrap text-center text-[23vw] font-medium leading-[0.75] tracking-[-0.07em] text-fg/[0.05]"
      />
    </footer>
  );
}

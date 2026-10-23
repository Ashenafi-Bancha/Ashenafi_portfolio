'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Download, ExternalLink, Eye, FileText, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { profile } from '@/content/profile';

const OPEN_EVENT = 'cv:open';

/**
 * Opens the CV. Desktop: an in-page viewer. Phones and tablets: most mobile browsers can't render a PDF
 * inside a page, so the PDF opens in the device's own viewer instead.
 */
export const openCv = () => {
  const smallOrTouch = window.matchMedia('(max-width: 767px), (pointer: coarse)').matches;
  if (smallOrTouch) {
    window.open(profile.resumeUrl, '_blank', 'noopener');
    return;
  }
  window.dispatchEvent(new Event(OPEN_EVENT));
};

/** The two CV calls to action, kept separate: one views, the other downloads. */
export function CvButtons({ className = '', size = 'md' }: { className?: string; size?: 'sm' | 'md' }) {
  const pad = size === 'sm' ? '!px-4 !py-2.5 text-sm' : '';
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <button type="button" onClick={openCv} className={`btn btn-ghost ${pad}`} aria-haspopup="dialog">
        <Eye size={16} /> View CV
      </button>
      <a href={profile.resumeUrl} download={profile.resumeFileName} className={`btn btn-ghost ${pad}`}>
        <Download size={16} /> Download CV
      </a>
    </div>
  );
}

/** Full-screen CV viewer (desktop). Mounted once; opened with openCv(). */
export function CvViewer() {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const closeButton = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onOpen = () => {
      restoreFocus.current = document.activeElement as HTMLElement;
      setLoaded(false);
      setOpen(true);
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = 'hidden';
    requestAnimationFrame(() => closeButton.current?.focus());
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      root.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      restoreFocus.current?.focus();
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[170] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => event.target === event.currentTarget && setOpen(false)}
          data-lenis-prevent
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cv-title"
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex h-full max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-line-strong bg-surface shadow-2xl"
          >
            <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent-ink">
                  <FileText size={18} />
                </span>
                <div>
                  <h2 id="cv-title" className="text-base font-medium tracking-tight">
                    {profile.fullName} · CV
                  </h2>
                  <p className="text-xs text-muted">{profile.title}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !px-4 !py-2.5 text-sm">
                  <ExternalLink size={15} /> <span className="hidden sm:inline">Open in new tab</span>
                </a>
                <a href={profile.resumeUrl} download={profile.resumeFileName} className="btn btn-primary !px-4 !py-2.5 text-sm">
                  <Download size={15} /> Download
                </a>
                <button
                  ref={closeButton}
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close CV viewer"
                  className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition-colors hover:text-fg"
                >
                  <X size={18} />
                </button>
              </div>
            </header>

            <div className="relative flex-1 bg-elevated">
              {!loaded && (
                <div className="absolute inset-0 grid place-items-center text-sm text-muted">
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-accent border-t-transparent" /> Loading CV…
                  </span>
                </div>
              )}
              <iframe
                src={`${profile.resumeUrl}#view=FitH`}
                title={`${profile.fullName} CV`}
                onLoad={() => setLoaded(true)}
                className={`h-full w-full transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

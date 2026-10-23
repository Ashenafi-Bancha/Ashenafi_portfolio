'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Briefcase, CornerDownLeft, Download, Eye, Hash, Languages, Mail, MessageCircle, Moon, Search, Volume2 } from 'lucide-react';
import { useTheme } from 'next-themes';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { navigation, profile } from '@/content/profile';
import { projects } from '@/content/projects';
import { translationProjects } from '@/content/translation';
import { useCopyEmail, useSound } from '@/components/providers/Feedback';
import { useSmoothScroll } from '@/components/providers/SmoothScroll';
import { useTransitionRouter } from '@/components/providers/Transitions';
import { openCv } from './CvViewer';

interface Item {
  id: string;
  group: 'Navigate' | 'Software projects' | 'Translation projects' | 'Actions';
  label: string;
  hint?: string;
  icon: React.ComponentType<{ size?: number }>;
  run: () => void;
}

/** ⌘K / Ctrl+K palette: jump to sections and projects, switch theme, copy email, download CV. */
export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const restoreFocus = useRef<HTMLElement | null>(null);
  const pathname = usePathname();
  const navigate = useTransitionRouter();
  const { scrollTo } = useSmoothScroll();
  const { resolvedTheme, setTheme } = useTheme();
  const copyEmail = useCopyEmail(profile.email);
  const { enabled: soundOn, toggle: toggleSound } = useSound();

  const close = useCallback(() => {
    setOpen(false);
    setQuery('');
    setActive(0);
    restoreFocus.current?.focus();
  }, []);

  const goToSection = useCallback(
    (id: string) => {
      if (pathname === '/') scrollTo(`#${id}`);
      else navigate(`/#${id}`);
    },
    [pathname, scrollTo, navigate]
  );

  const items = useMemo<Item[]>(
    () => [
      ...navigation.map((item) => ({
        id: `nav-${item.id}`,
        group: 'Navigate' as const,
        label: item.label,
        hint: 'Section',
        icon: Hash,
        run: () => goToSection(item.id),
      })),
      ...projects.map((project) => ({
        id: `project-${project.slug}`,
        group: 'Software projects' as const,
        label: project.title,
        hint: project.industry,
        icon: Briefcase,
        run: () => navigate(`/work/${project.slug}`),
      })),
      ...translationProjects.map((project) => ({
        id: `translation-${project.title}`,
        group: 'Translation projects' as const,
        label: project.title,
        hint: project.partner,
        icon: Languages,
        run: () => goToSection('translation'),
      })),
      {
        id: 'theme',
        group: 'Actions',
        label: `Switch to ${resolvedTheme === 'light' ? 'dark' : 'light'} theme`,
        icon: Moon,
        run: () => setTheme(resolvedTheme === 'light' ? 'dark' : 'light'),
      },
      { id: 'copy', group: 'Actions', label: 'Copy email address', hint: profile.email, icon: Mail, run: copyEmail },
      { id: 'cv-view', group: 'Actions', label: 'View CV', hint: 'PDF', icon: Eye, run: openCv },
      {
        id: 'cv',
        group: 'Actions',
        label: 'Download CV',
        hint: 'PDF',
        icon: Download,
        run: () => {
          const a = document.createElement('a');
          a.href = profile.resumeUrl;
          a.download = profile.resumeFileName;
          a.click();
        },
      },
      { id: 'call', group: 'Actions', label: 'Book a call', hint: 'WhatsApp', icon: MessageCircle, run: () => window.open(profile.bookCallUrl, '_blank', 'noopener') },
      { id: 'sound', group: 'Actions', label: soundOn ? 'Turn sound off' : 'Turn sound on', icon: Volume2, run: toggleSound },
    ],
    [goToSection, navigate, resolvedTheme, setTheme, copyEmail, soundOn, toggleSound]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => `${item.label} ${item.hint ?? ''} ${item.group}`.toLowerCase().includes(q));
  }, [items, query]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        restoreFocus.current = document.activeElement as HTMLElement;
        setOpen((value) => !value);
      }
    };
    const onOpen = () => {
      restoreFocus.current = document.activeElement as HTMLElement;
      setOpen(true);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('palette:open', onOpen);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('palette:open', onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) requestAnimationFrame(() => input.current?.focus());
  }, [open]);

  const runItem = (item: Item) => {
    close();
    // Let the dialog unmount before scrolling or navigating.
    window.setTimeout(item.run, 60);
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive((i) => Math.min(i + 1, filtered.length - 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (event.key === 'Enter' && filtered[active]) {
      event.preventDefault();
      runItem(filtered[active]);
    } else if (event.key === 'Escape') {
      close();
    }
  };

  let lastGroup = '';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[160] flex items-start justify-center bg-black/50 px-4 pt-[12vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => event.target === event.currentTarget && close()}
          data-lenis-prevent
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-xl overflow-hidden rounded-3xl border border-line-strong bg-surface shadow-2xl"
            onKeyDown={onKeyDown}
          >
            <div className="flex items-center gap-3 border-b border-line px-5">
              <Search size={18} className="text-subtle" aria-hidden />
              <input
                ref={input}
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActive(0);
                }}
                placeholder="Search sections, projects, actions…"
                className="h-14 w-full bg-transparent text-base outline-none placeholder:text-subtle"
                role="combobox"
                aria-expanded="true"
                aria-controls="palette-list"
                aria-activedescendant={filtered[active] ? `palette-${filtered[active].id}` : undefined}
              />
              <kbd className="rounded-md border border-line px-1.5 py-0.5 font-mono text-[10px] text-subtle">ESC</kbd>
            </div>
            <ul id="palette-list" role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
              {filtered.length === 0 && <li className="px-4 py-8 text-center text-sm text-muted">No results for “{query}”.</li>}
              {filtered.map((item, i) => {
                const header = item.group !== lastGroup ? item.group : null;
                lastGroup = item.group;
                return (
                  <li key={item.id} role="none">
                    {header && <p className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">{header}</p>}
                    <button
                      id={`palette-${item.id}`}
                      role="option"
                      aria-selected={i === active}
                      onMouseMove={() => setActive(i)}
                      onClick={() => runItem(item)}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                        i === active ? 'bg-elevated text-fg' : 'text-muted'
                      }`}
                    >
                      <item.icon size={16} />
                      <span className="flex-1 truncate">{item.label}</span>
                      {item.hint && <span className="hidden truncate text-xs text-subtle sm:block">{item.hint}</span>}
                      {i === active ? <CornerDownLeft size={14} /> : <ArrowRight size={14} className="opacity-0" />}
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

'use client';

import { motion } from 'framer-motion';
import { useTheme } from 'next-themes';
import { useSyncExternalStore } from 'react';
import { flushSync } from 'react-dom';

const useMounted = () =>
  useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

/**
 * Sun/moon morphing icon. Switching themes reveals the new theme in a circle
 * expanding from the click point (View Transitions API), with a plain swap as fallback.
 */
export function ThemeToggle({ className = '' }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();
  const isDark = !mounted || resolvedTheme !== 'light';

  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const next = isDark ? 'light' : 'dark';
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!document.startViewTransition || reduced) {
      setTheme(next);
      return;
    }

    const x = event.clientX || window.innerWidth - 40;
    const y = event.clientY || 40;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const root = document.documentElement;
    root.dataset.vt = 'theme';

    const transition = document.startViewTransition(() => {
      flushSync(() => setTheme(next));
      root.classList.remove('light', 'dark');
      root.classList.add(next);
      root.style.colorScheme = next;
    });

    transition.ready
      .then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 750, easing: 'cubic-bezier(0.76, 0, 0.24, 1)', pseudoElement: '::view-transition-new(root)' }
      );
      })
      // A skipped transition (e.g. tab hidden) rejects `ready`; the theme has still switched.
      .catch(() => {});
    transition.finished.finally(() => delete root.dataset.vt);
  };

  const spring = { type: 'spring', stiffness: 260, damping: 22 } as const;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
      title={`Switch to ${isDark ? 'light' : 'dark'} theme`}
      className={`grid h-10 w-10 place-items-center rounded-full border border-line text-fg transition-colors hover:bg-elevated ${className}`}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
        <mask id="theme-toggle-mask">
          <rect width="24" height="24" fill="white" />
          <motion.circle initial={false} cx={isDark ? 17 : 30} cy={isDark ? 7 : 0} animate={{ cx: isDark ? 17 : 30, cy: isDark ? 7 : 0 }} transition={spring} r="8" fill="black" />
        </mask>
        <motion.circle initial={false} cx="12" cy="12" r={isDark ? 9 : 5} animate={{ r: isDark ? 9 : 5 }} transition={spring} fill="currentColor" mask="url(#theme-toggle-mask)" />
        <motion.g
          initial={false}
          animate={{ opacity: isDark ? 0 : 1, rotate: isDark ? -45 : 0, scale: isDark ? 0.5 : 1 }}
          transition={spring}
          style={{ transformOrigin: '12px 12px' }}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <line key={angle} x1="12" y1="1.5" x2="12" y2="3.5" transform={`rotate(${angle} 12 12)`} />
          ))}
        </motion.g>
      </svg>
    </button>
  );
}

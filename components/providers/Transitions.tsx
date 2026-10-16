'use client';

import Link, { type LinkProps } from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { createContext, useCallback, useContext, useEffect, useRef } from 'react';

type Navigate = (href: string, sharedElement?: HTMLElement | null, name?: string) => void;

const TransitionContext = createContext<Navigate>(() => {});
export const useTransitionRouter = () => useContext(TransitionContext);

/**
 * Route changes run inside the View Transitions API: the page curtain-reveals and an optional
 * shared element (a project cover) morphs into its counterpart on the next page.
 * Browsers without the API (or reduced motion) navigate normally.
 */
export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const pending = useRef<(() => void) | null>(null);

  useEffect(() => {
    pending.current?.();
    pending.current = null;
  }, [pathname]);

  const navigate = useCallback<Navigate>(
    (href, sharedElement, name) => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!document.startViewTransition || reduced) {
        router.push(href);
        return;
      }
      if (sharedElement && name) sharedElement.style.viewTransitionName = name;

      const transition = document.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            pending.current = resolve;
            router.push(href);
            // Safety net in case the route never changes (same URL).
            window.setTimeout(resolve, 1500);
          })
      );
      // A skipped transition rejects `ready`; navigation still happens, so this is safe to ignore.
      transition.ready.catch(() => {});
      transition.finished.finally(() => {
        if (sharedElement) sharedElement.style.viewTransitionName = '';
      });
    },
    [router]
  );

  return <TransitionContext.Provider value={navigate}>{children}</TransitionContext.Provider>;
}

interface TransitionLinkProps extends Omit<LinkProps, 'href'>, Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> {
  href: string;
  /** Name shared with the destination element for a morph transition, e.g. `work-${slug}`. */
  sharedName?: string;
}

/** A Link that animates the route change. The element marked [data-vt-source] inside it morphs. */
export function TransitionLink({ href, sharedName, onClick, children, ...rest }: TransitionLinkProps) {
  const navigate = useTransitionRouter();
  return (
    <Link
      href={href}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
        event.preventDefault();
        const source = event.currentTarget.querySelector<HTMLElement>('[data-vt-source]');
        navigate(href, source, sharedName);
      }}
      {...rest}
    >
      {children}
    </Link>
  );
}

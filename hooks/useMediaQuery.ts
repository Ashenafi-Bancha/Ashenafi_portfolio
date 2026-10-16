'use client';

import { useSyncExternalStore } from 'react';

const subscribe = (query: string) => (callback: () => void) => {
  const media = window.matchMedia(query);
  media.addEventListener('change', callback);
  return () => media.removeEventListener('change', callback);
};

/** SSR-safe media query. `serverValue` is used during server render and hydration. */
export const useMediaQuery = (query: string, serverValue = false) =>
  useSyncExternalStore(
    subscribe(query),
    () => window.matchMedia(query).matches,
    () => serverValue
  );

export const useReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)');
export const useFinePointer = () => useMediaQuery('(hover: hover) and (pointer: fine)');

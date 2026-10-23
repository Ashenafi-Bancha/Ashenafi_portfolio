'use client';

import dynamic from 'next/dynamic';

// Not needed for first paint: loaded after hydration to keep the initial bundle small.
const CommandPalette = dynamic(() => import('./CommandPalette').then((m) => m.CommandPalette), { ssr: false });
const Cursor = dynamic(() => import('./Cursor').then((m) => m.Cursor), { ssr: false });
const CvViewer = dynamic(() => import('./CvViewer').then((m) => m.CvViewer), { ssr: false });

export function DeferredUI() {
  return (
    <>
      <CommandPalette />
      <Cursor />
      <CvViewer />
    </>
  );
}

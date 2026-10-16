'use client';

import { useEffect, useRef, useState } from 'react';
import { useFinePointer, useReducedMotion } from '@/hooks/useMediaQuery';
import { gsap } from '@/lib/animations/gsap';

/**
 * A follower ring that grows over links and shows a label over elements marked
 * with data-cursor="View" (see hooks/useCursor). Fine pointers only; the native cursor stays.
 */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const enabled = fine && !reduced;
  const [label, setLabel] = useState('');
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!enabled || !ring.current) return;
    const xTo = gsap.quickTo(ring.current, 'x', { duration: 0.45, ease: 'power3.out' });
    const yTo = gsap.quickTo(ring.current, 'y', { duration: 0.45, ease: 'power3.out' });

    const onMove = (event: PointerEvent) => {
      xTo(event.clientX);
      yTo(event.clientY);
      setVisible(true);
    };
    const onOver = (event: PointerEvent) => {
      const target = event.target as HTMLElement;
      const labelled = target.closest<HTMLElement>('[data-cursor]');
      setLabel(labelled?.dataset.cursor ?? '');
      setHovering(Boolean(target.closest('a, button, [role="button"], input, textarea, select')));
    };
    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove);
    document.addEventListener('pointerover', onOver);
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const size = label ? 92 : hovering ? 56 : 28;

  return (
    <div
      ref={ring}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[200]"
      style={{ opacity: visible ? 1 : 0, transition: 'opacity 200ms' }}
    >
      <div
        className={`grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full font-mono text-[11px] font-medium uppercase tracking-widest transition-[width,height,background-color,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          label ? 'bg-accent text-white' : 'border border-white bg-white/0 mix-blend-difference'
        }`}
        style={{ width: size, height: size }}
      >
        {label}
      </div>
    </div>
  );
}

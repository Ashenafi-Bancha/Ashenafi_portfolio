import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { HeroVisual } from '@/components/three/HeroVisual';

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-20 pt-32">
      <HeroVisual className="pointer-events-none absolute inset-0 -z-10 opacity-60" />
      <div className="shell">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-6 text-[length:var(--text-display)] font-medium leading-[0.8] tracking-[-0.07em]">404</h1>
        <p className="mt-6 max-w-xl text-[clamp(1.25rem,2.4vw,2rem)] leading-snug">
          This page hasn&apos;t been <span className="serif-accent text-accent-ink">localized</span> yet.
        </p>
        <p className="mt-3 max-w-md text-muted">The link may be broken, or the page moved. Let&apos;s get you back to the work.</p>
        <Link href="/" className="btn btn-primary mt-10">
          <ArrowLeft size={16} /> Back home
        </Link>
      </div>
    </section>
  );
}

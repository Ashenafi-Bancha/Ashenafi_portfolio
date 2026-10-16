import { Analytics } from '@vercel/analytics/next';
import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google';
import { profile, siteUrl } from '@/content/profile';
import { keywords, jsonLdString, personJsonLd, siteDescription, siteTitle } from '@/lib/seo';
import { Providers } from '@/components/providers/Providers';
import { DeferredUI } from '@/components/ui/DeferredUI';
import { Nav } from '@/components/ui/Nav';
import { Preloader } from '@/components/ui/Preloader';
import { Footer } from '@/components/sections/Footer';
import './globals.css';

const geist = Geist({ subsets: ['latin'], variable: '--font-geist', display: 'swap' });
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono', display: 'swap' });
const instrument = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-instrument', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteTitle, template: `%s | ${profile.fullName}` },
  description: siteDescription,
  keywords,
  authors: [{ name: profile.fullName, url: siteUrl }],
  creator: profile.fullName,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: profile.fullName,
    title: siteTitle,
    description: siteDescription,
    url: '/',
    locale: 'en_US',
  },
  twitter: { card: 'summary_large_image', title: siteTitle, description: siteDescription },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-ashenafi.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0b' },
    { media: '(prefers-color-scheme: light)', color: '#f7f5f0' },
  ],
  width: 'device-width',
  initialScale: 1,
};

// Runs before paint: skip the preloader on repeat visits, phones/touch devices and for reduced motion.
const preloaderScript = `try{if(sessionStorage.getItem('preloaded')||matchMedia('(prefers-reduced-motion: reduce), (max-width: 767px), (pointer: coarse)').matches)document.documentElement.setAttribute('data-preloaded','')}catch(e){document.documentElement.setAttribute('data-preloaded','')}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${instrument.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preloaderScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(personJsonLd) }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-full focus:bg-btn focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>
        <noscript>
          <style>{`.preloader{display:none!important}[data-hero-fade]{opacity:1!important}`}</style>
        </noscript>
        <Providers>
          <Preloader />
          <Nav />
          <main id="main">{children}</main>
          <Footer />
          <DeferredUI />
        </Providers>
        <div aria-hidden className="grain" />
        {/* Vercel Analytics only exists on Vercel deployments. */}
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  );
}

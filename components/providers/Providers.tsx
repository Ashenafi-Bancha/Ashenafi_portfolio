'use client';

import { ThemeProvider } from 'next-themes';
import { MotionConfig } from 'framer-motion';
import { SmoothScrollProvider } from './SmoothScroll';
import { SoundProvider, ToastProvider } from './Feedback';
import { TransitionProvider } from './Transitions';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
      <MotionConfig reducedMotion="user">
        <SmoothScrollProvider>
          <TransitionProvider>
            <SoundProvider>
              <ToastProvider>{children}</ToastProvider>
            </SoundProvider>
          </TransitionProvider>
        </SmoothScrollProvider>
      </MotionConfig>
    </ThemeProvider>
  );
}

'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Check, Volume2, VolumeX } from 'lucide-react';
import { createContext, useCallback, useContext, useEffect, useRef, useState, useSyncExternalStore } from 'react';

/* ------------------------------------------------------------------ */
/* Sound: tiny synthesized UI clicks (WebAudio, no audio files). Off by default. */
/* ------------------------------------------------------------------ */

interface SoundContextValue {
  enabled: boolean;
  toggle: () => void;
  play: (kind?: 'tap' | 'soft') => void;
}

const SoundContext = createContext<SoundContextValue>({ enabled: false, toggle: () => {}, play: () => {} });
export const useSound = () => useContext(SoundContext);

// The preference lives in localStorage; components subscribe to it as an external store.
const SOUND_EVENT = 'sound-preference';
const readSound = () => {
  try {
    return localStorage.getItem('sound') === 'on';
  } catch {
    return false;
  }
};
const subscribeSound = (callback: () => void) => {
  window.addEventListener(SOUND_EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(SOUND_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
};

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const enabled = useSyncExternalStore(subscribeSound, readSound, () => false);
  const audio = useRef<AudioContext | null>(null);

  const play = useCallback<SoundContextValue['play']>(
    (kind = 'tap') => {
      if (!enabled) return;
      audio.current ??= new AudioContext();
      const ctx = audio.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(kind === 'tap' ? 880 : 520, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(kind === 'tap' ? 440 : 380, ctx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.12);
      osc.connect(gain).connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.13);
    },
    [enabled]
  );

  const toggle = useCallback(() => {
    try {
      localStorage.setItem('sound', readSound() ? 'off' : 'on');
    } catch {
      // storage unavailable
    }
    window.dispatchEvent(new Event(SOUND_EVENT));
  }, []);

  // One delegated listener: every link and button clicks softly when sound is on.
  useEffect(() => {
    if (!enabled) return;
    const onClick = (event: MouseEvent) => {
      if ((event.target as HTMLElement).closest('a, button')) play('tap');
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [enabled, play]);

  return <SoundContext.Provider value={{ enabled, toggle, play }}>{children}</SoundContext.Provider>;
}

export function SoundToggle({ className = '' }: { className?: string }) {
  const { enabled, toggle } = useSound();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={enabled ? 'Turn sound off' : 'Turn sound on'}
      title={enabled ? 'Sound on' : 'Sound off'}
      className={`grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition-colors hover:text-fg ${className}`}
    >
      {enabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Toasts                                                              */
/* ------------------------------------------------------------------ */

interface ToastContextValue {
  toast: (message: string) => void;
}

const ToastContext = createContext<ToastContextValue>({ toast: () => {} });
export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [message, setMessage] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  const toast = useCallback((text: string) => {
    setMessage(text);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMessage(null), 2400);
  }, []);

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[120] flex justify-center px-4">
        <AnimatePresence>
          {message && (
            <motion.div
              key={message}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="glass flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium shadow-lg"
            >
              <span className="grid h-5 w-5 place-items-center rounded-full bg-accent text-on-accent">
                <Check size={12} />
              </span>
              {message}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

/** Copies the email and confirms with a toast. */
export const useCopyEmail = (email: string) => {
  const { toast } = useToast();
  return useCallback(async () => {
    try {
      await navigator.clipboard.writeText(email);
      toast('Email copied to clipboard');
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }, [email, toast]);
};

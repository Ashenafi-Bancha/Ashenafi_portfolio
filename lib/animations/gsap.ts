'use client';

import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);
  CustomEase.create('cinematic', '0.76, 0, 0.24, 1');
}

export { gsap, ScrollTrigger, SplitText };

/** Motion tokens: mirror the CSS --ease-* variables in app/globals.css. */
export const motion = {
  ease: { expo: 'expo.out', quart: 'power4.out', cinematic: 'cinematic' },
  duration: { micro: 0.25, reveal: 1, long: 1.2 },
  stagger: { tight: 0.03, base: 0.08 },
} as const;

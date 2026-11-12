import type { IconType } from 'react-icons';
import { SiAnthropic, SiMeta, SiScrimba, SiVercel } from 'react-icons/si';
import { Award, BadgeCheck, Briefcase, GraduationCap, ShieldCheck, type LucideIcon } from 'lucide-react';

export type CertCategory = 'AI' | 'Frontend' | 'Security' | 'Developer tools';

export interface Certification {
  title: string;
  issuer: string;
  issuerIcon: IconType | LucideIcon;
  issuerColor: string; // brand colour; 'currentColor' follows the theme
  date: string; // as shown on LinkedIn
  credentialId?: string;
  credentialUrl?: string;
  category: CertCategory;
  skills: string[];
}

// Source: linkedin.com/in/ashenafi-bancha/details/certifications (most recent first).
export const certifications: Certification[] = [
  {
    title: 'Claude Code 101',
    issuer: 'Anthropic',
    issuerIcon: SiAnthropic,
    issuerColor: 'currentColor',
    date: 'Aug 2026',
    credentialId: '8jbc96b3n5q8',
    credentialUrl: 'https://verify.skilljar.com/c/8jbc96b3n5q8',
    category: 'AI',
    skills: ['Claude Code', 'AI-assisted engineering'],
  },
  {
    title: 'Claude 101',
    issuer: 'Anthropic',
    issuerIcon: SiAnthropic,
    issuerColor: 'currentColor',
    date: 'Jul 2026',
    credentialId: 'a7b9yg5wcbp7',
    credentialUrl: 'https://verify.skilljar.com/c/a7b9yg5wcbp7',
    category: 'AI',
    skills: ['Claude', 'Prompting'],
  },
  {
    title: 'React Foundations for Next.js',
    issuer: 'Vercel',
    issuerIcon: SiVercel,
    issuerColor: 'currentColor',
    date: 'Feb 2026',
    credentialId: 'react-foundations',
    category: 'Frontend',
    skills: ['React', 'Next.js'],
  },
  {
    title: 'Software Development and Cyber Security Talent Summer Camp Program',
    issuer: 'Information Network Security Administration (INSA)',
    issuerIcon: ShieldCheck,
    issuerColor: '#22C55E',
    date: 'Oct 2025',
    category: 'Security',
    skills: ['Cybersecurity', 'Secure SDLC'],
  },
  {
    title: 'Tailwind CSS Specialization',
    issuer: 'Scrimba',
    issuerIcon: SiScrimba,
    issuerColor: 'currentColor',
    date: 'Aug 2025',
    credentialId: 'YJJAFM580AYQ',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/specialization/YJJAFM580AYQ',
    category: 'Frontend',
    skills: ['Tailwind CSS'],
  },
  {
    title: 'Tailwind CSS Practice Projects',
    issuer: 'Scrimba',
    issuerIcon: SiScrimba,
    issuerColor: 'currentColor',
    date: 'Aug 2025',
    credentialId: 'HZC7J42O4P8V',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/HZC7J42O4P8V',
    category: 'Frontend',
    skills: ['Tailwind CSS'],
  },
  {
    title: 'React Basics',
    issuer: 'Meta',
    issuerIcon: SiMeta,
    issuerColor: '#0467DF',
    date: 'Aug 2025',
    credentialId: '1MG7M1KAQP12',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/1MG7M1KAQP12',
    category: 'Frontend',
    skills: ['React.js'],
  },
  {
    title: 'Learn Tailwind CSS',
    issuer: 'Scrimba',
    issuerIcon: SiScrimba,
    issuerColor: 'currentColor',
    date: 'Jul 2025',
    credentialId: 'YVXLH0H8IPZW',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/YVXLH0H8IPZW',
    category: 'Frontend',
    skills: ['Tailwind CSS'],
  },
  {
    title: 'HTML and CSS in Depth',
    issuer: 'Meta',
    issuerIcon: SiMeta,
    issuerColor: '#0467DF',
    date: 'May 2025',
    credentialId: 'TPYS69VCRUBY',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/TPYS69VCRUBY',
    category: 'Frontend',
    skills: ['HTML', 'CSS'],
  },
  {
    title: 'Version Control',
    issuer: 'Meta',
    issuerIcon: SiMeta,
    issuerColor: '#0467DF',
    date: 'May 2025',
    credentialId: 'T3H83NZW6PY8',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/T3H83NZW6PY8',
    category: 'Developer tools',
    skills: ['Git', 'GitHub', 'Linux'],
  },
];

export const certificationsProfileUrl = 'https://www.linkedin.com/in/ashenafi-bancha/details/certifications/';

export interface Achievement {
  icon: LucideIcon;
  value: string;
  title: string;
  text: string;
}

/** Highlights drawn from the rest of the portfolio. */
export const achievements: Achievement[] = [
  {
    icon: GraduationCap,
    value: '2026',
    title: 'BSc in Computer Science',
    text: 'Graduated from Addis Ababa University.',
  },
  {
    icon: ShieldCheck,
    value: 'INSA',
    title: 'Selected for the INSA talent camp',
    text: 'Software Development and Cyber Security Talent Summer Camp, 2025.',
  },
  {
    icon: BadgeCheck,
    value: 'Reviewer',
    title: 'Promoted to translation reviewer',
    text: 'The Chosen with Sozo Consultancy, for the quality of my Wolaita translation.',
  },
  {
    icon: Briefcase,
    value: '14',
    title: 'Software projects shipped',
    text: 'For clients in Ethiopia and the USA, including a US limousine company.',
  },
  {
    icon: Award,
    value: `${certifications.length}`,
    title: 'Professional certificates',
    text: 'From Anthropic, Vercel, Meta, Scrimba and INSA.',
  },
];

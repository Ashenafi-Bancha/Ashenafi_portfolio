export const profile = {
  initials: 'AB',
  firstName: 'Ashenafi',
  lastName: 'Bancha',
  fullName: 'Ashenafi Bancha Bassa',
  role: 'Full-Stack Software Engineer',
  company: 'Marota Tech',
  title: 'Full-Stack Software Engineer & Wolaita Language Translator',
  mission: 'I localize technology and digitalize businesses, in Ethiopia and abroad.',
  heroSummary:
    'I build websites, web apps, SaaS platforms, mobile apps and business systems, and I translate English and Amharic into Wolaita with the culture and spelling exactly right.',
  location: 'Addis Ababa, Ethiopia',
  timezone: 'Africa/Addis_Ababa',
  timezoneLabel: 'GMT+3',
  email: 'ashenafibanchabassa01@gmail.com',
  phoneDisplay: '+251 93 810 3340',
  phoneRaw: '+251938103340',
  whatsapp: 'https://wa.me/251938103340',
  bookCallUrl: `https://wa.me/251938103340?text=${encodeURIComponent("Hi Ashenafi, I'd like to book a call about a project.")}`,
  resumeUrl: '/assets/docs/Ashenafi_Bancha_Resume.pdf',
  resumeFileName: 'Ashenafi_Bancha_Resume.pdf',
  availability: 'Available for projects',
  currentRole: { title: 'Full-Stack Developer', company: 'RedFox ICT Solution Plc' },
  // Set to an image path (e.g. '/assets/images/me.jpg') to show your portrait in About.
  photo: '/assets/images/ashenafi-portrait.webp',
};

export const stats = [
  { value: 16, suffix: '+', label: 'Web projects delivered' },
  { value: 3, suffix: '', label: 'Translation projects' },
  { value: 9, suffix: '+', label: 'Clients in Ethiopia & USA' },
  { value: 3, suffix: '', label: 'Languages · English, Amharic, Wolaita' },
];

export type SocialKey = 'github' | 'linkedin' | 'telegram' | 'whatsapp' | 'email';

export interface SocialLink {
  key: SocialKey;
  label: string;
  handle: string;
  url: string;
}

export const socialLinks: SocialLink[] = [
  { key: 'github', label: 'GitHub', handle: '@Ashenafi-Bancha', url: 'https://github.com/Ashenafi-Bancha' },
  { key: 'linkedin', label: 'LinkedIn', handle: 'in/ashenafi-bancha', url: 'https://www.linkedin.com/in/ashenafi-bancha/' },
  { key: 'telegram', label: 'Telegram', handle: '@ashancha', url: 'https://t.me/ashancha' },
  { key: 'whatsapp', label: 'WhatsApp', handle: profile.phoneDisplay, url: profile.whatsapp },
  { key: 'email', label: 'Email', handle: profile.email, url: `mailto:${profile.email}` },
];

export const githubUsername = 'Ashenafi-Bancha';

export const navigation = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Work' },
  { id: 'translation', label: 'Translation' },
  { id: 'process', label: 'Process' },
  { id: 'experience', label: 'Experience' },
  { id: 'stack', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
];

/** Canonical site URL: set NEXT_PUBLIC_SITE_URL in Vercel once you have a custom domain. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000');

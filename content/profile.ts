export const profile = {
  initials: 'AB',
  firstName: 'Ashenafi',
  lastName: 'Bancha',
  fullName: 'Ashenafi Bancha Bassa',
  role: 'Full-Stack Software Engineer',
  title: 'Full-Stack Software Engineer',
  mission: 'I localize technology and digitalize businesses, in Ethiopia and abroad.',
  heroSummary:
    'I build websites, web apps, SaaS platforms, mobile apps and business systems that companies in Ethiopia and the USA run on every day.',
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
  { value: 10, suffix: '', label: 'Software projects' },
  { value: 9, suffix: '', label: 'Clients in Ethiopia & USA' },
  { value: 3, suffix: '+', label: 'Years building' },
  { value: 2, suffix: '', label: 'Countries · Ethiopia & USA' },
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

export type NavItem = { id: string; label: string; /** Set for items that live on their own page. */ href?: string };

export const navigation: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Projects' },
  { id: 'stack', label: 'Stack' },
  { id: 'experience', label: 'Experience', href: '/experience' },
  { id: 'certifications', label: 'Certificates', href: '/experience#certifications' },
  { id: 'contact', label: 'Contact' },
];

/** Link for a nav item: its own page, or a homepage section (`#id` on the homepage, `/#id` elsewhere). */
export const navHref = (item: NavItem, pathname: string) => item.href ?? `${pathname === '/' ? '' : '/'}#${item.id}`;

/** Canonical site URL: set NEXT_PUBLIC_SITE_URL in Vercel once you have a custom domain. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000');

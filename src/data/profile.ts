export interface NavigationItem {
  id: string;
  label: string;
}

export const navigationItems: NavigationItem[] = [
  { id: 'about', label: 'About' },
  { id: 'stack', label: 'Stack' },
  { id: 'ai', label: 'AI' },
  { id: 'projects', label: 'Projects' },
  { id: 'clients', label: 'Clients' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'resume', label: 'CV' },
  { id: 'contact', label: 'Contact' },
];

export const profile = {
  initials: 'AB',
  firstName: 'Ashenafi',
  lastName: 'Bancha',
  fullName: 'Ashenafi Bancha Bassa',
  role: 'Full-Stack Software Engineer',
  roles: ['Full-Stack Software Engineer', 'Problem Solver', 'Product Builder', 'CS Graduate · Addis Ababa University'],
  heroSummary:
    'I design, build and ship complete products, from intuitive interfaces to secure APIs and well-modelled databases. I turn messy business problems into simple, reliable software that companies in Ethiopia and the USA run on every day.',
  location: 'Addis Ababa, Ethiopia',
  timezone: 'GMT+3',
  email: 'ashenafibanchabassa01@gmail.com',
  phoneDisplay: '+251 93 810 3340',
  phoneRaw: '+251938103340',
  resumeUrl: '/assets/docs/Ashenafi_Bancha_Resume.pdf',
  resumeFileName: 'Ashenafi_Bancha_Resume.pdf',
  availability: 'Open to full-time roles, remote work & freelance projects',
  currentRole: { title: 'Full-Stack Developer', company: 'RedFox ICT Solution Plc' },
  // Set to an image path (e.g. '/assets/images/me.jpg') to show a portrait in the hero card.
  photo: '',
};

export type SocialKey = 'github' | 'linkedin' | 'telegram' | 'whatsapp' | 'email';

export interface SocialLink {
  key: SocialKey;
  label: string;
  handle: string;
  url: string;
}

// Add more networks here (X, Instagram, LeetCode…) and give them an icon in components/SocialIcon.tsx.
export const socialLinks: SocialLink[] = [
  { key: 'github', label: 'GitHub', handle: '@Ashenafi-Bancha', url: 'https://github.com/Ashenafi-Bancha' },
  { key: 'linkedin', label: 'LinkedIn', handle: 'in/ashenafi-bancha', url: 'https://www.linkedin.com/in/ashenafi-bancha/' },
  { key: 'telegram', label: 'Telegram', handle: '@ashancha', url: 'https://t.me/ashancha' },
  { key: 'whatsapp', label: 'WhatsApp', handle: profile.phoneDisplay, url: 'https://wa.me/251938103340' },
  { key: 'email', label: 'Email', handle: profile.email, url: `mailto:${profile.email}` },
];

export const githubUsername = 'Ashenafi-Bancha';

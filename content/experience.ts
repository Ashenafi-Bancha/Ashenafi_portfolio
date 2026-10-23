export interface TimelineItem {
  kind: 'work' | 'education';
  title: string;
  org: string;
  type: string;
  period: string;
  location?: string;
  current?: boolean;
  summary: string;
  highlights: string[];
}

export const timeline: TimelineItem[] = [
  {
    kind: 'work',
    title: 'Founder & Full-Stack Software Engineer',
    org: 'Marota Tech',
    type: 'Founder',
    period: 'Present',
    current: true,
    summary: 'Localizing technology and digitalizing businesses: websites, web apps, SaaS, mobile apps and business systems for clients in Ethiopia and abroad.',
    highlights: [
      'Denver Black Limo LLC (USA): booking platform, admin console and driver app',
      'Lidya Cultural Food Zone: website and restaurant management system',
      'Bushaashe Garuwa, Addis Limo, Dallas Café, Da Mario’s Institute and more',
    ],
  },
  {
    kind: 'work',
    title: 'Wolaita Language Translator & Reviewer',
    org: 'Qine Films · Sozo Consultancy',
    type: 'Freelance',
    period: 'Freelance',
    summary: 'Translating and localizing English and Amharic into Wolaita for a national mobile-money app and a film series, with the cultural context and spelling kept intact.',
    highlights: ['Telebirr Phase 1 & 2 with Qine Films', 'The Chosen with Sozo Consultancy: promoted to reviewer'],
  },
  {
    kind: 'work',
    title: 'Full-Stack Developer',
    org: 'RedFox ICT Solution Plc',
    type: 'Full-time',
    period: 'Mar 2026 — Present',
    current: true,
    summary: 'Building a modern ERP system and modernizing legacy ERP platforms with current stacks and better user experience.',
    highlights: [
      'ERP architecture modernization across frontend and backend',
      'Upgrading legacy modules to modern frameworks, APIs and maintainable patterns',
      'Redesigning core workflows around the people who use them',
    ],
  },
  {
    kind: 'work',
    title: 'Cybersecurity Intern',
    org: 'INSA Summer Camp',
    type: 'Internship',
    period: '2025',
    summary: 'Information Network Security Administration summer camp: building secure applications in the development department.',
    highlights: ['Security-first implementation and testing', 'Secure coding practices', 'Code review, branching and issue tracking in a team'],
  },
  {
    kind: 'work',
    title: 'Full-Stack Web Developer',
    org: 'Marota Film and Software College',
    type: 'Full-stack',
    period: '2024',
    summary: 'Built and optimized the college website and LMS workflows for enrolment, curriculum visibility and student engagement.',
    highlights: ['Responsive UI architecture for programme pages', 'Backend integration for dynamic content and enquiries', 'Smoother journey from landing page to registration'],
  },
  {
    kind: 'work',
    title: 'Freelance Full-Stack Developer',
    org: 'Independent',
    type: 'Freelance',
    period: '2023 — Present',
    summary: 'Designing, shipping and supporting products for clients across mobility, hospitality, heritage tourism, fintech and education.',
    highlights: ['End-to-end ownership: UX, data modelling, deployment and support'],
  },
  {
    kind: 'education',
    title: 'BSc in Computer Science',
    org: 'Addis Ababa University',
    type: 'Graduated',
    period: '2023 — 2026',
    location: 'Addis Ababa, Ethiopia',
    summary: 'Foundations of computing with an emphasis on software engineering and building real full-stack systems.',
    highlights: ['Data Structures & Algorithms', 'Software Engineering', 'Database Systems', 'Operating Systems', 'Computer Networks', 'Artificial Intelligence'],
  },
  {
    kind: 'education',
    title: 'High School Diploma · Natural Science',
    org: 'Wolaita Liqa School',
    type: 'Completed',
    period: 'Secondary & Preparatory',
    location: 'Wolaita Sodo, Ethiopia',
    summary: 'A competitive boarding school where I built a strong foundation in mathematics and science.',
    highlights: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English'],
  },
];

export interface Certificate {
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
}

// Hidden on the site until real certificates are added: set `showCertificates` to true when you fill this in.
export const showCertificates = false;
export const certificates: Certificate[] = [
  { title: 'INSA Summer Camp — Software Development', issuer: 'Information Network Security Administration', date: '2025' },
];

export const localizationNote =
  'Wolaita language translator: English and Amharic into Wolaita, for Telebirr (with Qine Films) and The Chosen (with Sozo Consultancy).';

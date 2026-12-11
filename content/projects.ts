import {
  Car,
  CarFront,
  Coffee,
  Laptop,
  School,
  Shirt,
  Store,
  TreePine,
  Trophy,
  Utensils,
  type LucideIcon,
} from 'lucide-react';

export type ProjectKind = 'Web' | 'Mobile' | 'SaaS' | 'Systems';

export interface Project {
  slug: string;
  title: string;
  client?: string; // set for client work; also feeds the Clients list
  location?: string;
  industry: string;
  kinds: ProjectKind[]; // used by the Work filter
  platform: 'Website' | 'Web App' | 'Mobile App' | 'Web & Mobile' | 'SaaS';
  tagline: string;
  description: string;
  challenge: string;
  solution: string;
  role: string;
  features: string[];
  stack: string[];
  outcome: string; // factual status only; add measured results here when you have them
  image?: string; // real screenshot in /public/assets/projects
  icon: LucideIcon;
  gradient: [string, string]; // cover-art colours when there is no screenshot
  githubUrl?: string;
  liveUrl?: string;
  status: 'Live' | 'Delivered' | 'Launching soon' | 'Prototype';
  featured?: boolean;
}

const gh = (repo: string) => `https://github.com/Ashenafi-Bancha/${repo}`;
const role = 'Design, full-stack development and deployment';

export const projects: Project[] = [
  {
    slug: 'brokersodo',
    title: 'BrokerSodo',
    client: 'BrokerSodo',
    location: 'Wolaita Sodo, Ethiopia',
    industry: 'Marketplace · Brokerage',
    kinds: ['Web', 'Systems'],
    platform: 'Web App',
    tagline: "Wolaita Sodo's broker-managed deal hub: buy, sell, rent, find jobs and tutors.",
    description:
      'A broker-managed listing platform: staff publish verified listings for houses, land, vehicles, phones, jobs and tutors, the public submits items and "Wanted" requests, and every contact goes through BrokerSodo so owners\' numbers stay private.',
    challenge:
      'In Wolaita Sodo, buying, selling and renting runs on word of mouth and informal brokers, with little trust and owners\' phone numbers exposed to everyone.',
    solution:
      'A bilingual (English / Amharic) platform where only BrokerSodo staff publish listings after checking them, each with a reference code. Buyers contact the brokerage, never the owner, and "Sell with us" submissions and "Wanted" requests land in an admin inbox.',
    role,
    features: ['Staff-managed, verified listings with reference codes', 'Owner contacts kept private', 'Sell-with-us submissions & Wanted requests inbox', 'Full-text search, maps and English / Amharic'],
    stack: ['Next.js 15', 'TypeScript', 'Prisma', 'PostgreSQL', 'Auth.js', 'next-intl'],
    outcome: 'Live at brokersodo.com.',
    image: '/assets/projects/brokersodo.webp',
    icon: Store,
    gradient: ['#dc2626', '#1e293b'],
    liveUrl: 'https://brokersodo.com',
    githubUrl: gh('brokersodo'),
    status: 'Live',
    featured: true,
  },
  {
    slug: 'denver-black-limo',
    title: 'Denver Black Limo LLC',
    client: 'Denver Black Limo LLC',
    location: 'Denver, Colorado · USA',
    industry: 'Luxury transportation',
    kinds: ['Web', 'Systems'],
    platform: 'Web App',
    tagline: 'Luxury chauffeured transportation: website, booking and operations platform.',
    description:
      'A full platform for a US limousine company: a premium marketing site with service areas and fleet pages, online booking, instant quotes and estimates, e-signed agreements, and an admin console for dispatch, drivers and affiliates.',
    challenge:
      'A premium US chauffeur company needed to win bookings online and run day-to-day operations (quotes, dispatch, drivers and partner affiliates) without juggling phone calls, spreadsheets and paper agreements.',
    solution:
      'A fast, luxury-styled marketing site connected to a booking and quoting flow, e-signed agreements and an admin console where the team dispatches rides and manages drivers and affiliates, all backed by one PostgreSQL database.',
    role,
    features: ['Online booking, instant quotes & price estimates', 'Dispatch, drivers & affiliates admin', 'E-signed agreements & transactional email', 'Service-area, fleet and pricing pages'],
    stack: ['React 19', 'TypeScript', 'Tailwind v4', 'Express 5', 'PostgreSQL', 'Docker'],
    outcome: 'Live in production, deployed on DigitalOcean.',
    image: '/assets/projects/denver-black-limo.webp',
    icon: CarFront,
    gradient: ['#3f3f46', '#b45309'],
    liveUrl: 'https://denver-blackl-imo-ec8wx.ondigitalocean.app',
    githubUrl: gh('denver-black-limo-llc'),
    status: 'Live',
    featured: true,
  },
  {
    slug: 'damarios-apparel-hub',
    title: "Damario's Apparel Hub",
    client: "Damario's Apparel Hub",
    location: 'Wolaita Sodo, Ethiopia',
    industry: 'Garment production · Training',
    kinds: ['Web', 'Systems'],
    platform: 'Web App',
    tagline: 'Website and business system for garment production, skill training and global placement.',
    description:
      'One system for a business with two divisions: garment and spice production for local and export markets, and a skill-training centre for fashion design, culinary arts and beautification.',
    challenge:
      'The business needed to win wholesale and export buyers and new students online, and to run production, training, staff and finance in one place instead of paper and spreadsheets.',
    solution:
      'A bilingual public website with a product catalogue, wholesale and export enquiries (quotes in ETB or USD) and online training applications, plus an admin system for orders, production lines, inventory, classes, fees, certificates, HR and payroll in the Ethiopian calendar.',
    role,
    features: ['Wholesale & export enquiries (ETB / USD)', 'Online training applications & printable certificates', 'Orders board, production lines & inventory', 'HR, attendance & payroll in the Ethiopian calendar'],
    stack: ['Next.js 15', 'React 19', 'Express', 'Prisma', 'PostgreSQL', 'three.js'],
    outcome: 'Live at damarios.vercel.app.',
    image: '/assets/projects/damarios-apparel-hub.webp',
    icon: Shirt,
    gradient: ['#1e3a8a', '#3b82f6'],
    liveUrl: 'https://damarios.vercel.app',
    githubUrl: gh('damarios'),
    status: 'Live',
    featured: true,
  },
  {
    slug: 'bushaashe-garuwa',
    title: 'Bushaashe Garuwa',
    client: 'Bushaashe Garuwa',
    location: 'Wolaita, Ethiopia',
    industry: 'Heritage & eco-tourism',
    kinds: ['Web', 'Systems'],
    platform: 'Web App',
    tagline: 'Where Wolaita heritage lives: an eco-tourism destination online.',
    description:
      'Website and API for a living Wolaita heritage and eco-tourism destination: heritage stories, visit planning and events in English, Amharic and Wolaytta, with a staff admin area to manage content.',
    challenge:
      'A heritage and eco-tourism destination needed to reach local and international visitors in their own language, and let staff keep stories, events and visit information up to date themselves.',
    solution:
      'A trilingual website (English, Amharic, Wolaytta) with heritage storytelling and visit planning, powered by an Express + PostgreSQL API and a staff admin area for content.',
    role,
    features: ['Trilingual: English · Amharic · Wolaytta', 'Staff admin & content API', 'Visit planning & events', 'Heritage storytelling pages'],
    stack: ['React 19', 'Vite', 'Tailwind v4', 'Express 5', 'PostgreSQL'],
    outcome: 'Live at bushaashegaruwa.com.',
    image: '/assets/projects/bushaashe-garuwa.webp',
    icon: TreePine,
    gradient: ['#047857', '#4d7c0f'],
    liveUrl: 'https://bushaashegaruwa.com',
    githubUrl: gh('bushashe-garuwa'),
    status: 'Live',
    featured: true,
  },
  {
    slug: 'lidya-cultural-food-zone',
    title: 'Lidya Cultural Food Zone',
    client: 'Lidya Cultural Food Zone & Catering',
    location: 'Ethiopia',
    industry: 'Hospitality',
    kinds: ['Web'],
    platform: 'Website',
    tagline: 'A bilingual restaurant website celebrating authentic Ethiopian cuisine.',
    description:
      'A rich, culturally inspired website for a multi-branch restaurant and catering business: filterable menu, gallery, branches, events and online reservations, in English and Amharic.',
    challenge:
      'A multi-branch cultural restaurant wanted its food, atmosphere and catering services to be discoverable online, in both English and Amharic, and to take reservations without phone tag.',
    solution:
      'A warm, culturally rich website with a filterable menu, gallery, branch pages, events and online reservations, fully bilingual in English and Amharic.',
    role,
    features: ['Interactive, filterable menu', 'Gallery with lightbox', 'Online reservations', 'English + Amharic'],
    stack: ['React', 'TypeScript', 'Tailwind v4', 'i18n (EN/AM)'],
    outcome: 'Live at lidyaculturalfood.com.',
    image: '/assets/projects/lidya-website.webp',
    icon: Utensils,
    gradient: ['#92400e', '#991b1b'],
    liveUrl: 'https://lidyaculturalfood.com',
    status: 'Live',
    featured: true,
  },
  {
    slug: 'addis-limo',
    title: 'Addis Limo',
    client: 'Addis Limo',
    location: 'Addis Ababa, Ethiopia',
    industry: 'Transportation',
    kinds: ['Web', 'Systems'],
    platform: 'Web App',
    tagline: 'Premium chauffeur service for the capital of Africa.',
    description:
      'A premium chauffeur and transportation platform for Addis Ababa: marketing site, a five-step booking flow and an operations console for dispatch and commissions.',
    challenge:
      'Travellers, executives and event organisers in Addis Ababa needed a trustworthy way to book premium transport, and the operator needed to manage dispatch and commissions.',
    solution:
      'A premium marketing site with a guided five-step booking flow and an operations console for dispatch and commissions, built as a typed pnpm workspace.',
    role,
    features: ['Five-step booking flow', 'Dispatch & commissions console', 'Airport & corporate services', 'Quote requests'],
    stack: ['React 19', 'Vite 8', 'Tailwind v4', 'pnpm monorepo'],
    outcome: 'Live at addislimo.vercel.app.',
    image: '/assets/projects/addis-limo.webp',
    icon: Car,
    gradient: ['#262626', '#475569'],
    liveUrl: 'https://addislimo.vercel.app',
    githubUrl: gh('addislimo'),
    status: 'Live',
    featured: true,
  },
  {
    slug: 'shiromeda-tibeb-fc',
    title: 'Shiromeda Tibeb FC',
    client: 'Shiromeda Tibeb FC',
    industry: 'Sports club',
    kinds: ['Web', 'Systems'],
    platform: 'Web App',
    tagline: 'Official club platform with fan membership, digital QR IDs and a role-based admin dashboard.',
    description:
      'A public club website for teams, players, matches, news, sponsorship and fundraising, plus fan membership with digital QR member IDs, a member portal and a role-based admin dashboard.',
    challenge:
      'A football club with several teams needed one home for fans, players and sponsors, and a way to run paid fan membership without paperwork.',
    solution:
      'A club site with a match centre, teams, players and news, and a membership flow: registration, payment receipt upload, staff verification, then a downloadable digital ID with a QR code that can be verified online. Staff manage everything from an admin dashboard with seven roles.',
    role,
    features: ['Fan membership with digital QR member IDs', 'Member portal & payment verification', 'Seven staff roles with granular permissions', 'Match centre, teams, players & news CMS'],
    stack: ['Next.js 15', 'TypeScript', 'Prisma', 'PostgreSQL', 'GSAP', 'Zod'],
    outcome: 'Built and launching soon at shiromedatibebfc.com.',
    icon: Trophy,
    gradient: ['#065f46', '#ca8a04'],
    githubUrl: gh('shiromedatibebfc'),
    status: 'Launching soon',
  },
  {
    slug: 'zamanatech',
    title: 'ZamanaTech',
    location: 'Wolaita Sodo, Ethiopia',
    industry: 'Software company',
    kinds: ['Web'],
    platform: 'Website',
    tagline: 'Company website for a software development agency in Wolaita Sodo.',
    description:
      "A fast, bilingual website presenting ZamanaTech's services (websites, Android & iOS apps, ERP and business systems, SaaS and AI), projects, team, approach and FAQ.",
    challenge: 'A software agency needed a credible online presence that wins local and international clients and can be found in search.',
    solution:
      'A lightweight static site with English and Amharic versions of every page, clean URLs, a sitemap and Search Console setup, and quick WhatsApp contact.',
    role,
    features: ['English + Amharic pages', 'Services, projects, team & approach', 'SEO: sitemap, clean URLs, Search Console', 'WhatsApp contact'],
    stack: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
    outcome: 'Live at zamanatech.com.',
    image: '/assets/projects/zamanatech.webp',
    icon: Laptop,
    gradient: ['#0f172a', '#2563eb'],
    liveUrl: 'https://www.zamanatech.com',
    githubUrl: gh('zamanatech'),
    status: 'Live',
  },
  {
    slug: 'dallas-cafe',
    title: 'Dallas Café & Booth',
    client: 'Dallas Café & Booth',
    location: 'Wolaita Sodo, Ethiopia',
    industry: 'Hospitality',
    kinds: ['Web'],
    platform: 'Website',
    tagline: 'Coffee, bites and a welcoming table in Wolaita Sodo.',
    description: 'A warm, photo-rich website for a café and garden: menu, story, kids area, gallery and visit info.',
    challenge: 'A popular local café and garden needed an online home that matches the warmth of the place and helps new guests find it.',
    solution: 'A photo-led, mobile-first website covering the menu, story, kids area, gallery and visit information.',
    role,
    features: ['Menu & gallery', 'Kids area & story', 'Visit info & directions', 'Mobile-first'],
    stack: ['React 19', 'Vite', 'Tailwind v4'],
    outcome: 'Live at dallas-cafe-and-booth.vercel.app.',
    image: '/assets/projects/dallas-cafe.webp',
    icon: Coffee,
    gradient: ['#44403c', '#166534'],
    liveUrl: 'https://dallas-cafe-and-booth.vercel.app',
    githubUrl: gh('dallas-cafe-and-booth'),
    status: 'Live',
  },
  {
    slug: 'marota-college-lms',
    title: 'Marota College Website & LMS',
    client: 'Marota Film and Software College',
    industry: 'Education',
    kinds: ['Web', 'Systems'],
    platform: 'Web App',
    tagline: 'A college website with an integrated learning management system.',
    description: 'Public website and LMS for a film & software college: course catalogues, content delivery and student enrolment workflows.',
    challenge: 'The college needed one place for prospective students to discover programmes and for enrolled students to learn.',
    solution: 'A public website integrated with an LMS for course catalogues, content delivery and student enrolment.',
    role,
    features: ['Courses & curriculum', 'Student enrolment', 'Content delivery', 'Responsive'],
    stack: ['React', 'Node.js', 'PostgreSQL', 'LMS'],
    outcome: 'Live at marota.tech.',
    image: '/assets/projects/marota-college.webp',
    icon: School,
    gradient: ['#6366f1', '#d946ef'],
    liveUrl: 'https://marota.tech',
    status: 'Live',
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);

export const featuredProjects = projects.filter((project) => project.featured);

export interface Client {
  name: string;
  location?: string;
  industry: string;
}

/** Unique clients derived from client projects. */
export const clients: Client[] = Array.from(
  new Map(
    projects
      .filter((project) => project.client)
      .map((project) => [project.client!, { name: project.client!, location: project.location, industry: project.industry }])
  ).values()
);

export interface Testimonial {
  quote: string;
  name: string;
  role: string; // e.g. "Owner, Denver Black Limo LLC"
  project: string;
  rating?: 1 | 2 | 3 | 4 | 5;
}

// Add real client reviews here (with the client's permission). The section switches to a slider automatically.
export const testimonials: Testimonial[] = [];

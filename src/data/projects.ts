import {
  BedDouble,
  Building2,
  Car,
  CarFront,
  ChefHat,
  Coffee,
  GraduationCap,
  HandCoins,
  Landmark,
  QrCode,
  School,
  Shirt,
  Smartphone,
  TreePine,
  Utensils,
  type LucideIcon,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export type ProjectCategory = 'Mobility' | 'Hospitality' | 'Heritage & Tourism' | 'SaaS & Fintech' | 'Education & Brands';

export interface Project {
  title: string;
  client?: string; // set for client work; also feeds the Clients section
  location?: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  platform: 'Website' | 'Web App' | 'Mobile App' | 'Web & Mobile' | 'SaaS';
  image?: string; // real screenshot in /public/assets/projects
  icon: LucideIcon;
  gradient: string; // tailwind gradient stops for generated cover art
  tags: string[];
  highlights: string[];
  githubUrl?: string;
  liveUrl?: string;
  status: 'Live' | 'Delivered' | 'Launching soon' | 'Prototype';
  featured?: boolean;
}

const gh = (repo: string) => `https://github.com/Ashenafi-Bancha/${repo}`;

export const projects: Project[] = [
  {
    title: 'Denver Black Limo LLC',
    client: 'Denver Black Limo LLC',
    location: 'Denver, Colorado · USA',
    tagline: 'Luxury chauffeured transportation: website, booking and operations platform.',
    description:
      'A full platform for a US limousine company: a premium marketing site with service areas and fleet pages, online booking, instant quotes and estimates, e-signed agreements, and an admin console for dispatch, drivers and affiliates.',
    category: 'Mobility',
    platform: 'Web App',
    image: '/assets/projects/denver-black-limo.webp',
    icon: CarFront,
    gradient: 'from-zinc-700 via-neutral-800 to-amber-700',
    tags: ['React 19', 'TypeScript', 'Tailwind v4', 'Express 5', 'PostgreSQL', 'Docker'],
    highlights: ['Booking, quotes & estimates', 'Dispatch, drivers & affiliates admin', 'E-sign agreements & email flows'],
    liveUrl: 'https://denver-blackl-imo-ec8wx.ondigitalocean.app',
    githubUrl: gh('denver-black-limo-llc'),
    status: 'Live',
    featured: true,
  },
  {
    title: 'Lidya Cultural Food Zone',
    client: 'Lidya Cultural Food Zone & Catering',
    location: 'Ethiopia',
    tagline: 'A bilingual restaurant website celebrating authentic Ethiopian cuisine.',
    description:
      'A rich, culturally inspired website for a multi-branch restaurant and catering business: filterable menu, gallery, branches, events and online reservations, in English and Amharic.',
    category: 'Hospitality',
    platform: 'Website',
    image: '/assets/projects/lidya-website.webp',
    icon: Utensils,
    gradient: 'from-amber-700 via-orange-700 to-red-800',
    tags: ['React', 'TypeScript', 'Tailwind v4', 'i18n (EN/AM)'],
    highlights: ['Interactive menu & gallery', 'Online reservations', 'English + Amharic'],
    liveUrl: 'https://lidyaculturalfood.com',
    status: 'Live',
    featured: true,
  },
  {
    title: 'Bushaashe Garuwa',
    client: 'Bushaashe Garuwa',
    location: 'Wolaita, Ethiopia',
    tagline: 'Where Wolaita heritage lives: an eco-tourism destination online.',
    description:
      'Website and API for a living Wolaita heritage and eco-tourism destination: heritage stories, visit planning and events in English, Amharic and Wolaytta, with a staff admin area to manage content.',
    category: 'Heritage & Tourism',
    platform: 'Web App',
    image: '/assets/projects/bushaashe-garuwa.webp',
    icon: TreePine,
    gradient: 'from-emerald-600 via-green-700 to-lime-700',
    tags: ['React 19', 'Vite', 'Tailwind v4', 'Express 5', 'PostgreSQL'],
    highlights: ['Trilingual: EN · AM · Wolaytta', 'Staff admin & content API', 'Visit planning & events'],
    liveUrl: 'https://bushaashegaruwa.com',
    githubUrl: gh('bushashe-garuwa'),
    status: 'Live',
    featured: true,
  },
  {
    title: 'Addis Limo',
    client: 'Addis Limo',
    location: 'Addis Ababa, Ethiopia',
    tagline: 'Premium chauffeur service for the capital of Africa.',
    description:
      'A premium chauffeur and transportation platform for Addis Ababa: marketing site, a five-step booking flow and an operations console for dispatch and commissions.',
    category: 'Mobility',
    platform: 'Web App',
    image: '/assets/projects/addis-limo.webp',
    icon: Car,
    gradient: 'from-neutral-800 via-zinc-800 to-slate-600',
    tags: ['React 19', 'Vite 8', 'Tailwind v4', 'pnpm monorepo'],
    highlights: ['5-step booking flow', 'Dispatch & commissions console', 'Airport & corporate services'],
    liveUrl: 'https://addislimo.vercel.app',
    githubUrl: gh('addislimo'),
    status: 'Live',
    featured: true,
  },
  {
    title: 'Denver Black Limo Driver App',
    client: 'Denver Black Limo LLC',
    location: 'Denver, Colorado · USA',
    tagline: 'The mobile companion for chauffeurs on the road.',
    description:
      'A driver mobile app connected to the Denver Black Limo dispatch platform, so chauffeurs can receive assigned trips, follow ride details and update trip status in real time.',
    category: 'Mobility',
    platform: 'Mobile App',
    icon: Smartphone,
    gradient: 'from-amber-500 via-yellow-600 to-neutral-800',
    tags: ['Mobile', 'Dispatch API', 'Trip status'],
    highlights: ['Assigned trips', 'Ride details', 'Live status updates'],
    status: 'Delivered',
  },
  {
    title: 'Lidya Restaurant Management System',
    client: 'Lidya Cultural Food Zone & Catering',
    location: 'Ethiopia',
    tagline: 'The back office that runs a multi-branch restaurant.',
    description:
      'The admin platform behind the Lidya website: reservations with branch-capacity checks, menu, events, gallery and branch management, payment review, printable QR table cards, analytics, and email + SMS notifications.',
    category: 'Hospitality',
    platform: 'Web App',
    icon: ChefHat,
    gradient: 'from-orange-600 via-amber-600 to-yellow-500',
    tags: ['React', 'TypeScript', 'Express 5', 'Prisma', 'PostgreSQL'],
    highlights: ['Capacity-aware reservations', 'Menu, events & branches', 'Email + SMS notifications'],
    status: 'Delivered',
  },
  {
    title: 'ZemenMenu',
    tagline: 'Beautiful QR digital menus for Ethiopian hospitality.',
    description:
      'A multi-tenant SaaS where restaurants, cafés, hotels and lounges each get their own branded digital menu on a subdomain, managed from a dashboard and opened by guests with a QR code. No app needed.',
    category: 'SaaS & Fintech',
    platform: 'SaaS',
    icon: QrCode,
    gradient: 'from-violet-600 via-indigo-600 to-sky-500',
    tags: ['Next.js 16', 'TypeScript', 'Prisma', 'PostgreSQL', 'Multi-tenant'],
    highlights: ['Tenant subdomains', 'Menu dashboard', 'QR access, no login'],
    status: 'Launching soon',
  },
  {
    title: 'Dallas Café & Booth',
    client: 'Dallas Café & Booth',
    location: 'Wolaita Sodo, Ethiopia',
    tagline: 'Coffee, bites and a welcoming table in Wolaita Sodo.',
    description: 'A warm, photo-rich website for a café and garden: menu, story, kids area, gallery and visit info.',
    category: 'Hospitality',
    platform: 'Website',
    image: '/assets/projects/dallas-cafe.webp',
    icon: Coffee,
    gradient: 'from-stone-700 via-amber-800 to-green-800',
    tags: ['React 19', 'Vite', 'Tailwind v4'],
    highlights: ['Menu & gallery', 'Visit info', 'Mobile-first'],
    liveUrl: 'https://dallas-cafe-and-booth.vercel.app',
    githubUrl: gh('dallas-cafe-and-booth'),
    status: 'Live',
  },
  {
    title: 'EthioFund',
    tagline: "Ethiopia's crowdfunding platform, on the web and on mobile.",
    description:
      'A full-stack crowdfunding platform with role-based flows for donors, organizers and admins, transparent campaigns and donations, plus a cross-platform Flutter app backed by Supabase.',
    category: 'SaaS & Fintech',
    platform: 'Web & Mobile',
    image: '/assets/projects/ethiofund.webp',
    icon: HandCoins,
    gradient: 'from-emerald-400 via-teal-500 to-cyan-500',
    tags: ['React', 'TypeScript', 'Express', 'PostgreSQL', 'Flutter', 'Supabase'],
    highlights: ['Campaigns & donations', 'Donor / organizer / admin roles', 'Flutter mobile app'],
    liveUrl: 'https://www.ethiofund.com',
    githubUrl: gh('EthioFund'),
    status: 'Live',
  },
  {
    title: "Da Mario's Fashion & Technology Institute",
    client: "Da Mario's Fashion and Technology Institute",
    location: 'Addis Ababa, Ethiopia',
    tagline: 'Education that ends in employment.',
    description:
      'A fast, data-light website for a fashion, beauty and technology institute: programmes, admissions and gallery, engineered for visitors on Android phones over mobile data.',
    category: 'Education & Brands',
    platform: 'Website',
    image: '/assets/projects/damarios.webp',
    icon: GraduationCap,
    gradient: 'from-blue-600 via-indigo-600 to-sky-500',
    tags: ['Next.js 15', 'TypeScript', 'Tailwind'],
    highlights: ['Programmes & admissions', 'Performance budget', 'SEO-ready'],
    liveUrl: 'https://damariosfti.vercel.app',
    githubUrl: gh('damariosfti'),
    status: 'Live',
  },
  {
    title: 'Dr. Senait Mario',
    client: 'Dr. Senait Mario',
    location: 'Rome · Addis Ababa',
    tagline: 'Personal site for a fashion designer and UN Peace Ambassador.',
    description:
      'An editorial personal website with work, story and press, trilingual in English, Amharic and Italian, with refined motion and a contact flow.',
    category: 'Education & Brands',
    platform: 'Website',
    image: '/assets/projects/senait-mario.webp',
    icon: Shirt,
    gradient: 'from-stone-400 via-stone-600 to-neutral-800',
    tags: ['Next.js 15', 'next-intl', 'Framer Motion', 'Resend'],
    highlights: ['EN · AM · IT', 'Editorial design', 'Contact via Resend'],
    liveUrl: 'https://senaitmario.vercel.app',
    githubUrl: gh('senaitmario'),
    status: 'Live',
  },
  {
    title: 'Dani Lodge',
    client: 'Dani Lodge',
    location: 'Wolaita Sodo, Ethiopia',
    tagline: "A lodge website with an owner's enquiry inbox.",
    description:
      'Public website plus an API that stores booking enquiries in an owner inbox, with a WhatsApp fallback so no enquiry is lost if the server is down.',
    category: 'Hospitality',
    platform: 'Web App',
    icon: BedDouble,
    gradient: 'from-teal-600 via-emerald-700 to-stone-700',
    tags: ['React', 'TypeScript', 'Tailwind', 'Express', 'SQLite'],
    highlights: ['Enquiry inbox at /admin', 'WhatsApp fallback', 'Responsive'],
    githubUrl: gh('dani-lodge'),
    status: 'Delivered',
  },
  {
    title: 'Dubai Black Limo',
    tagline: 'A luxury chauffeur platform for Dubai.',
    description: 'A premium chauffeur booking website built as a typed pnpm monorepo with shared client and domain packages.',
    category: 'Mobility',
    platform: 'Website',
    icon: Car,
    gradient: 'from-yellow-600 via-amber-700 to-neutral-900',
    tags: ['React 19', 'Vite 8', 'Tailwind v4', 'Monorepo'],
    highlights: ['Fleet & services', 'Booking flow', 'Shared packages'],
    githubUrl: gh('dubaiblacklimo'),
    status: 'Prototype',
  },
  {
    title: 'Wolaita Digital Museum',
    tagline: 'Preserving Wolaita culture through a digital museum.',
    description:
      'A museum-quality platform with 25+ pages on Wolaita history, culture and language: timeline, gallery and language tools, with dark and light modes.',
    category: 'Heritage & Tourism',
    platform: 'Website',
    icon: Landmark,
    gradient: 'from-amber-400 via-orange-500 to-rose-500',
    tags: ['React', 'Vite', 'Tailwind v4'],
    highlights: ['25+ pages', 'Timeline & gallery', 'Language tools'],
    githubUrl: gh('wolaita-digital-museum'),
    status: 'Prototype',
  },
  {
    title: 'Marata College Website & LMS',
    client: 'Marata Film and Software College',
    tagline: 'A college website with an integrated learning management system.',
    description:
      'Public website and LMS for a film & software college: course catalogues, content delivery and student enrolment workflows.',
    category: 'Education & Brands',
    platform: 'Web App',
    icon: School,
    gradient: 'from-indigo-500 via-violet-500 to-fuchsia-500',
    tags: ['React', 'Node.js', 'PostgreSQL', 'LMS'],
    highlights: ['Courses & curriculum', 'Student enrolment', 'Responsive'],
    status: 'Delivered',
  },
  {
    title: 'AddisRentHub',
    tagline: 'Rental management for Addis Ababa, simplified.',
    description: 'Property listings, tenant workflows and landlord operations brought together in one system.',
    category: 'SaaS & Fintech',
    platform: 'Web App',
    icon: Building2,
    gradient: 'from-sky-400 via-blue-500 to-indigo-500',
    tags: ['React', 'Node.js', 'PostgreSQL', 'REST API'],
    highlights: ['Listings & search', 'Tenant workflows', 'Landlord dashboard'],
    status: 'Prototype',
  },
];

export interface Client {
  name: string;
  location?: string;
  category: ProjectCategory;
  projects: string[];
}

/** Unique clients derived from client projects. */
export const clients: Client[] = Object.values(
  projects.reduce<Record<string, Client>>((acc, project) => {
    if (!project.client) return acc;
    const existing = acc[project.client];
    if (existing) {
      existing.projects.push(project.title);
    } else {
      acc[project.client] = {
        name: project.client,
        location: project.location,
        category: project.category,
        projects: [project.title],
      };
    }
    return acc;
  }, {})
);

/* ------------------------------------------------------------------ */
/* Client reviews                                                      */
/* ------------------------------------------------------------------ */

export interface Testimonial {
  quote: string;
  name: string;
  role: string; // e.g. "Owner, Denver Black Limo LLC"
  project: string;
  photo?: string; // optional, e.g. /assets/images/clients/name.jpg
  rating?: 1 | 2 | 3 | 4 | 5;
}

// Add real client reviews here (with the client's permission). The Clients section shows them automatically.
// { quote: '…', name: 'Full Name', role: 'Owner, Company', project: 'Company website', rating: 5 },
export const testimonials: Testimonial[] = [];

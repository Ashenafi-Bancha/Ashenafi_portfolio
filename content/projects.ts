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
      'A warm, culturally rich website with a filterable menu, gallery, branch pages, events and online reservations, fully bilingual and connected to the restaurant management system behind it.',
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
    slug: 'ethiofund',
    title: 'EthioFund',
    industry: 'Fintech · Crowdfunding',
    kinds: ['Web', 'Mobile', 'SaaS'],
    platform: 'Web & Mobile',
    tagline: "Ethiopia's crowdfunding platform, on the web and on mobile.",
    description:
      'A full-stack crowdfunding platform with role-based flows for donors, organizers and admins, transparent campaigns and donations, plus a cross-platform Flutter app.',
    challenge:
      'Ethiopian individuals, communities and causes lacked a local, trustworthy way to raise funds transparently online.',
    solution:
      'A crowdfunding platform with role-based flows for donors, organisers and admins, transparent campaign tracking and donations, plus a cross-platform Flutter mobile app.',
    role,
    features: ['Campaigns & donations', 'Donor / organiser / admin roles', 'Comments & campaign updates', 'Flutter mobile app'],
    stack: ['React', 'TypeScript', 'Express', 'PostgreSQL', 'Flutter', 'Supabase'],
    outcome: 'Live at ethiofund.com, with a companion Flutter app.',
    image: '/assets/projects/ethiofund.webp',
    icon: HandCoins,
    gradient: ['#10b981', '#06b6d4'],
    liveUrl: 'https://www.ethiofund.com',
    githubUrl: gh('EthioFund'),
    status: 'Live',
    featured: true,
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
    featured: true,
  },
  {
    slug: 'denver-black-limo-driver-app',
    title: 'Denver Black Limo Driver App',
    client: 'Denver Black Limo LLC',
    location: 'Denver, Colorado · USA',
    industry: 'Luxury transportation',
    kinds: ['Mobile', 'Systems'],
    platform: 'Mobile App',
    tagline: 'The mobile companion for chauffeurs on the road.',
    description:
      'A driver mobile app connected to the Denver Black Limo dispatch platform, so chauffeurs can receive assigned trips, follow ride details and update trip status in real time.',
    challenge: 'Chauffeurs on the road needed their assignments and ride details in their pocket, and dispatch needed to know trip status without calling.',
    solution: 'A driver app connected to the same dispatch platform: assigned trips, ride details and live status updates that flow straight back to the admin console.',
    role,
    features: ['Assigned trips', 'Ride details', 'Live trip status updates', 'Connected to dispatch'],
    stack: ['Mobile', 'Dispatch API', 'PostgreSQL'],
    outcome: 'Delivered to the client alongside the booking platform.',
    icon: Smartphone,
    gradient: ['#d97706', '#262626'],
    status: 'Delivered',
  },
  {
    slug: 'lidya-restaurant-management-system',
    title: 'Lidya Restaurant Management System',
    client: 'Lidya Cultural Food Zone & Catering',
    location: 'Ethiopia',
    industry: 'Hospitality',
    kinds: ['Systems', 'Web'],
    platform: 'Web App',
    tagline: 'The back office that runs a multi-branch restaurant.',
    description:
      'The admin platform behind the Lidya website: reservations with branch-capacity checks, menu, events, gallery and branch management, payment review, printable QR table cards, analytics, and email + SMS notifications.',
    challenge: 'Running reservations, menus, events and payments across several branches by hand meant double bookings and slow updates.',
    solution:
      'An admin platform with capacity-aware reservations per branch, menu/event/gallery management, payment review, printable QR table cards, analytics and automatic email + SMS notifications.',
    role,
    features: ['Capacity-aware reservations', 'Menu, events, gallery & branches', 'Payment review & QR table cards', 'Email + SMS notifications & analytics'],
    stack: ['React', 'TypeScript', 'Express 5', 'Prisma', 'PostgreSQL'],
    outcome: 'Delivered and running behind lidyaculturalfood.com.',
    icon: ChefHat,
    gradient: ['#ea580c', '#ca8a04'],
    status: 'Delivered',
  },
  {
    slug: 'zemenmenu',
    title: 'ZemenMenu',
    industry: 'Hospitality SaaS',
    kinds: ['SaaS', 'Web'],
    platform: 'SaaS',
    tagline: 'Beautiful QR digital menus for Ethiopian hospitality.',
    description:
      'A multi-tenant SaaS where restaurants, cafés, hotels and lounges each get their own branded digital menu on a subdomain, managed from a dashboard and opened by guests with a QR code. No app needed.',
    challenge: 'Printed menus are expensive to update, and most Ethiopian venues cannot afford a custom digital menu.',
    solution: 'One multi-tenant platform where every venue gets a branded menu on its own subdomain, edited from a simple dashboard and opened with a QR code.',
    role,
    features: ['Tenant subdomains & branding', 'Menu dashboard', 'QR access, no login', 'Fully isolated tenants'],
    stack: ['Next.js 16', 'TypeScript', 'Prisma', 'PostgreSQL', 'Multi-tenant'],
    outcome: 'Launching soon at zemenmenu.com.',
    icon: QrCode,
    gradient: ['#4f46e5', '#0ea5e9'],
    status: 'Launching soon',
  },
  {
    slug: 'da-marios-institute',
    title: "Da Mario's Fashion & Technology Institute",
    client: "Da Mario's Fashion and Technology Institute",
    location: 'Addis Ababa, Ethiopia',
    industry: 'Education',
    kinds: ['Web'],
    platform: 'Website',
    tagline: 'Education that ends in employment.',
    description:
      'A fast, data-light website for a fashion, beauty and technology institute: programmes, admissions and gallery, engineered for visitors on Android phones over mobile data.',
    challenge: 'Most prospective students browse on Android phones over metered mobile data, so a heavy site would lose them.',
    solution: 'A performance-budgeted Next.js site covering programmes, admissions and gallery, designed around low data usage.',
    role,
    features: ['Programmes & admissions', 'Strict performance budget', 'SEO-ready', 'Mobile-first'],
    stack: ['Next.js 15', 'TypeScript', 'Tailwind'],
    outcome: 'Live at damariosfti.vercel.app.',
    image: '/assets/projects/damarios.webp',
    icon: GraduationCap,
    gradient: ['#2563eb', '#0ea5e9'],
    liveUrl: 'https://damariosfti.vercel.app',
    githubUrl: gh('damariosfti'),
    status: 'Live',
  },
  {
    slug: 'senait-mario',
    title: 'Dr. Senait Mario',
    client: 'Dr. Senait Mario',
    location: 'Rome · Addis Ababa',
    industry: 'Personal brand',
    kinds: ['Web'],
    platform: 'Website',
    tagline: 'Personal site for a fashion designer and UN Peace Ambassador.',
    description: 'An editorial personal website with work, story and press, trilingual in English, Amharic and Italian, with refined motion and a contact flow.',
    challenge: 'An international designer and ambassador needed one elegant home for her work, story and press, in three languages.',
    solution: 'An editorial site with work, story and press sections, trilingual (EN · AM · IT), with refined motion and an email contact flow.',
    role,
    features: ['English · Amharic · Italian', 'Editorial design', 'Press & story sections', 'Contact via Resend'],
    stack: ['Next.js 15', 'next-intl', 'Framer Motion', 'Resend'],
    outcome: 'Live at senaitmario.vercel.app.',
    image: '/assets/projects/senait-mario.webp',
    icon: Shirt,
    gradient: ['#a8a29e', '#292524'],
    liveUrl: 'https://senaitmario.vercel.app',
    githubUrl: gh('senaitmario'),
    status: 'Live',
  },
  {
    slug: 'dani-lodge',
    title: 'Dani Lodge',
    client: 'Dani Lodge',
    location: 'Wolaita Sodo, Ethiopia',
    industry: 'Hospitality',
    kinds: ['Web', 'Systems'],
    platform: 'Web App',
    tagline: "A lodge website with an owner's enquiry inbox.",
    description: 'Public website plus an API that stores booking enquiries in an owner inbox, with a WhatsApp fallback so no enquiry is lost if the server is down.',
    challenge: 'A lodge owner was losing booking enquiries across scattered channels.',
    solution: 'A public website whose enquiries land in an owner inbox, with an automatic WhatsApp fallback so no enquiry is ever lost.',
    role,
    features: ['Enquiry inbox at /admin', 'WhatsApp fallback', 'Responsive', 'SQLite storage'],
    stack: ['React', 'TypeScript', 'Tailwind', 'Express', 'SQLite'],
    outcome: 'Delivered to the client.',
    icon: BedDouble,
    gradient: ['#0d9488', '#44403c'],
    githubUrl: gh('dani-lodge'),
    status: 'Delivered',
  },
  {
    slug: 'dubai-black-limo',
    title: 'Dubai Black Limo',
    industry: 'Luxury transportation',
    kinds: ['Web'],
    platform: 'Website',
    tagline: 'A luxury chauffeur platform for Dubai.',
    description: 'A premium chauffeur booking website built as a typed pnpm monorepo with shared client and domain packages.',
    challenge: 'Bring the premium chauffeur booking experience to the Dubai market with a reusable codebase.',
    solution: 'A typed pnpm monorepo with a shared domain package and a premium booking client.',
    role,
    features: ['Fleet & services', 'Booking flow', 'Shared domain packages'],
    stack: ['React 19', 'Vite 8', 'Tailwind v4', 'Monorepo'],
    outcome: 'Prototype.',
    icon: Car,
    gradient: ['#a16207', '#171717'],
    githubUrl: gh('dubaiblacklimo'),
    status: 'Prototype',
  },
  {
    slug: 'wolaita-digital-museum',
    title: 'Wolaita Digital Museum',
    industry: 'Culture & heritage',
    kinds: ['Web'],
    platform: 'Website',
    tagline: 'Preserving Wolaita culture through a digital museum.',
    description: 'A museum-quality platform with 25+ pages on Wolaita history, culture and language: timeline, gallery and language tools, with dark and light modes.',
    challenge: 'Wolaita history, culture and language deserve a lasting, accessible digital home.',
    solution: 'A 25+ page digital museum with a timeline, gallery and language tools, in dark and light modes.',
    role,
    features: ['25+ pages', 'Interactive timeline', 'Gallery & language tools', 'Dark / light modes'],
    stack: ['React', 'Vite', 'Tailwind v4'],
    outcome: 'Prototype.',
    icon: Landmark,
    gradient: ['#f59e0b', '#e11d48'],
    githubUrl: gh('wolaita-digital-museum'),
    status: 'Prototype',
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
    outcome: 'Delivered.',
    icon: School,
    gradient: ['#6366f1', '#d946ef'],
    status: 'Delivered',
  },
  {
    slug: 'addisrenthub',
    title: 'AddisRentHub',
    industry: 'Real estate',
    kinds: ['SaaS', 'Web'],
    platform: 'Web App',
    tagline: 'Rental management for Addis Ababa, simplified.',
    description: 'Property listings, tenant workflows and landlord operations brought together in one system.',
    challenge: 'Landlords and tenants in Addis Ababa manage listings and leases through scattered, informal channels.',
    solution: 'One system for property listings, tenant workflows and landlord operations.',
    role,
    features: ['Listings & search', 'Tenant workflows', 'Landlord dashboard'],
    stack: ['React', 'Node.js', 'PostgreSQL', 'REST API'],
    outcome: 'Prototype.',
    icon: Building2,
    gradient: ['#38bdf8', '#6366f1'],
    status: 'Prototype',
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

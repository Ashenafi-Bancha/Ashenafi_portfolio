export interface Service {
  id: string;
  title: string;
  summary: string;
  deliverables: string[];
  preview?: string; // screenshot shown when hovering the service row
  examples: string[]; // project slugs
  sectionLink?: { href: string; label: string };
}

export const services: Service[] = [
  {
    id: 'web',
    title: 'Web development',
    summary: 'Fast, SEO-ready websites that make a business look as good online as it is in person.',
    deliverables: ['Marketing sites', 'Multilingual sites', 'CMS & admin', 'SEO & performance'],
    preview: '/assets/projects/lidya-website.webp',
    examples: ['lidya-cultural-food-zone', 'dallas-cafe', 'da-marios-institute'],
  },
  {
    id: 'apps',
    title: 'Web apps & SaaS',
    summary: 'Multi-user, multi-tenant products with dashboards, roles, payments and clean data models.',
    deliverables: ['SaaS platforms', 'Dashboards', 'Auth & roles', 'APIs & integrations'],
    preview: '/assets/projects/ethiofund.webp',
    examples: ['ethiofund', 'zemenmenu', 'addisrenthub'],
  },
  {
    id: 'mobile',
    title: 'Mobile apps',
    summary: 'Cross-platform apps that put the business in the pockets of drivers, staff and customers.',
    deliverables: ['Flutter apps', 'Driver & staff apps', 'Real-time status', 'API integration'],
    preview: '/assets/projects/denver-black-limo.webp',
    examples: ['denver-black-limo-driver-app', 'ethiofund'],
  },
  {
    id: 'systems',
    title: 'Business systems',
    summary: 'Booking, dispatch, reservations, ERP: the back-office software that replaces spreadsheets and phone calls.',
    deliverables: ['Booking & dispatch', 'Reservations', 'ERP modules', 'Notifications'],
    preview: '/assets/projects/addis-limo.webp',
    examples: ['denver-black-limo', 'lidya-restaurant-management-system', 'addis-limo'],
  },
  {
    id: 'design',
    title: 'UI/UX design',
    summary: 'Interfaces designed around real users, in their language, before a single line of code.',
    deliverables: ['Product design', 'Design systems', 'Prototypes', 'Accessibility'],
    preview: '/assets/projects/bushaashe-garuwa.webp',
    examples: ['bushaashe-garuwa', 'senait-mario'],
  },
  {
    id: 'translation',
    title: 'Wolaita translation',
    summary: 'English and Amharic into Wolaita for apps, websites and film, with the cultural context kept and the spelling exactly right.',
    deliverables: ['English → Wolaita', 'Amharic → Wolaita', 'App & UI localization', 'Film translation', 'Review & QA'],
    examples: [],
    sectionLink: { href: '#translation', label: 'Telebirr · The Chosen' },
  },
];

export const processSteps = [
  { title: 'Discover', text: 'We start with your business, not the technology: goals, users, constraints and what success looks like.' },
  { title: 'Design', text: 'Flows, data model and interface designed together, so what we build fits how your team really works.' },
  { title: 'Build', text: 'Iterative development with working previews you can click every week. No black boxes.' },
  { title: 'Launch', text: 'Deployment, domains, analytics, SEO and training, so launch day is a non-event.' },
  { title: 'Support', text: 'Monitoring, fixes and new features as your business grows. I stay with the products I ship.' },
];

export const marqueeWords = ['Websites', 'Web Apps', 'SaaS', 'Mobile Apps', 'Business Systems', 'Wolaita Translation'];

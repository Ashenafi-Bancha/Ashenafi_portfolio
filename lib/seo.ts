import { profile, siteUrl, socialLinks } from '@/content/profile';
import type { Project } from '@/content/projects';
import { services } from '@/content/services';

export const siteTitle = `${profile.fullName} | Full-Stack Software Engineer & Wolaita Translator`;
export const siteDescription = `${profile.title} in Addis Ababa, Ethiopia. Websites, web apps, SaaS, mobile apps and business systems for clients in Ethiopia and the USA, plus English and Amharic to Wolaita translation for Telebirr and The Chosen.`;
export const keywords = [
  'full-stack developer Ethiopia',
  'web developer Addis Ababa',
  'software developer Ethiopia',
  'SaaS developer',
  'Next.js developer Ethiopia',
  'mobile app developer Ethiopia',
  'Wolaita translator',
  'English to Wolaita translation',
  'Amharic to Wolaita translation',
  'Wolaytta translation',
  'Marota Tech',
  profile.fullName,
];

const sameAs = socialLinks.filter((link) => link.url.startsWith('http')).map((link) => link.url);

export const personJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: profile.fullName,
      jobTitle: ['Full-Stack Software Engineer', 'Wolaita Language Translator'],
      knowsAbout: ['Full-stack web development', 'Next.js', 'React', 'Node.js', 'PostgreSQL', 'Wolaita translation', 'Localization'],
      url: siteUrl,
      email: `mailto:${profile.email}`,
      telephone: profile.phoneRaw,
      worksFor: { '@type': 'Organization', name: profile.company },
      alumniOf: [
        { '@type': 'CollegeOrUniversity', name: 'Addis Ababa University' },
        { '@type': 'HighSchool', name: 'Wolaita Liqa School' },
      ],
      address: { '@type': 'PostalAddress', addressLocality: 'Addis Ababa', addressCountry: 'ET' },
      knowsLanguage: ['English', 'Amharic', 'Wolaytta (Wolaita)'],
      sameAs,
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${siteUrl}/#service`,
      name: `${profile.company} · ${profile.fullName}`,
      url: siteUrl,
      founder: { '@id': `${siteUrl}/#person` },
      areaServed: ['Ethiopia', 'United States', 'Worldwide'],
      address: { '@type': 'PostalAddress', addressLocality: 'Addis Ababa', addressCountry: 'ET' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Services',
        itemListElement: services.map((service) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: service.title, description: service.summary } })),
      },
    },
  ],
};

export const projectJsonLd = (project: Project) => ({
  '@context': 'https://schema.org',
  '@type': 'CreativeWork',
  name: project.title,
  description: project.description,
  url: `${siteUrl}/work/${project.slug}`,
  creator: { '@type': 'Person', name: profile.fullName, url: siteUrl },
  ...(project.client ? { sourceOrganization: { '@type': 'Organization', name: project.client } } : {}),
  keywords: project.stack.join(', '),
  ...(project.image ? { image: `${siteUrl}${project.image}` } : {}),
  ...(project.liveUrl ? { sameAs: project.liveUrl } : {}),
});

/** Safe JSON for a <script type="application/ld+json"> tag. */
export const jsonLdString = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');

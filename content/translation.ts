import { BadgeCheck, BookOpenCheck, Clapperboard, Languages, ScrollText, Smartphone, SpellCheck2, type LucideIcon } from 'lucide-react';

export const translationProfile = {
  title: 'English–Wolaita Translator',
  pairs: ['English → Wolaita', 'Amharic → Wolaita'],
  summary:
    'Accurate, culturally sensitive translation of written content into Wolaita (Wolaytta), with the meaning, tone and clarity of the original preserved.',
  scope: ['Apps & user interfaces', 'Websites', 'Film scripts & dialogue', 'Marketing & commercial copy', 'Documents', 'Review & proofreading'],
};

export const languageBackground = {
  title: 'Strong command of the Wolaita language',
  text: 'I was raised in the Wolaita region and studied at Wolaita Liqa School, where I built a solid foundation in both Wolaita and English. I am especially strong in Wolaita spelling and orthography, an area where many translations fall short, and I pay close attention to correct writing, grammar and readability. I also understand Wolaita idioms, expressions and cultural references well, so the message reaches the audience the way it was intended.',
};

export const whyMe = [
  { title: 'Meaning, tone and clarity over literal translation', text: 'This is how I have worked on every project.' },
  { title: 'Cultural sensitivity', text: 'I localize content so it feels natural to Wolaita audiences.' },
  { title: 'Experience in similar contexts', text: 'Film, commercial and web translation, plus reviewer-level quality control.' },
  { title: 'Deadlines and collaboration', text: 'Multi-phase projects delivered on schedule with production teams and consultancies.' },
];

export interface TranslationStrength {
  icon: LucideIcon;
  title: string;
  text: string;
}

/** Mapped to what translation clients ask for: meaning over words, culture, nuance in both languages, correct writing. */
export const translationStrengths: TranslationStrength[] = [
  {
    icon: Languages,
    title: 'Meaning, tone and clarity',
    text: 'I translate what the text means, not only what it says: the intent, tone and clarity of the source are preserved, never word-for-word.',
  },
  {
    icon: BadgeCheck,
    title: 'Cultural sensitivity',
    text: 'Idioms, expressions, forms of respect and cultural references are adapted so the content feels natural and appropriate to Wolaita readers.',
  },
  {
    icon: BookOpenCheck,
    title: 'English and Wolaita nuance',
    text: 'A native understanding of Wolaita and a strong command of English: grammar, register and word choice handled with care in both languages.',
  },
  {
    icon: SpellCheck2,
    title: 'Correct Wolaita orthography',
    text: 'Accurate spelling (vowel length, doubled consonants and glottal sounds), consistent terminology and clean, readable text.',
  },
];

export interface TranslationProject {
  title: string;
  product: string;
  productNote: string;
  partner: string;
  role: string;
  pairs: string[];
  icon: LucideIcon;
  description: string;
  outcome: string;
}

export const translationProjects: TranslationProject[] = [
  {
    title: 'Telebirr · Phase 1',
    product: 'Telebirr',
    productNote: "Ethio telecom's mobile money app",
    partner: 'Qine Films',
    role: 'Translator',
    pairs: ['English → Wolaita', 'Amharic → Wolaita'],
    icon: Smartphone,
    description:
      'Localized the onboarding and core transaction experience into Wolaita, so Wolaita speakers can use mobile money in their own language with clear, natural wording.',
    outcome: 'Qine Films was very happy with the quality of the translation.',
  },
  {
    title: 'Telebirr · Phase 2',
    product: 'Telebirr',
    productNote: "Ethio telecom's mobile money app",
    partner: 'Qine Films',
    role: 'Translator',
    pairs: ['English → Wolaita', 'Amharic → Wolaita'],
    icon: ScrollText,
    description:
      'Extended the Wolaita localization to new features, keeping terminology consistent with Phase 1 and phrasing every string in context.',
    outcome: 'Delivered to Qine Films’ full satisfaction, building on the success of Phase 1.',
  },
  {
    title: 'The Chosen',
    product: 'The Chosen',
    productNote: 'Christian film series',
    partner: 'Sozo Consultancy',
    role: 'Translator → Reviewer',
    pairs: ['English → Wolaita'],
    icon: Clapperboard,
    description:
      'Translated dialogue for Wolaita audiences while preserving the emotional tone, cultural nuance and narrative intent of every scene.',
    outcome: 'Given the reviewer position because of the quality of my translation work.',
  },
];

/** Translation partners, shown alongside web clients. */
export const translationPartners = ['Qine Films', 'Sozo Consultancy'];

import { en, type Dictionary } from '@/content/i18n/en';

export type Locale = 'en';
export const locales: Locale[] = ['en'];
export const defaultLocale: Locale = 'en';

const dictionaries: Record<Locale, Dictionary> = { en };

/** Returns UI strings for a locale. English only for now; the structure is ready for Amharic ('am'). */
export const getDictionary = (locale: Locale = defaultLocale): Dictionary => dictionaries[locale];

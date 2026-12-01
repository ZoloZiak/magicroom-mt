/**
 * Single source of truth for the content pages.
 * SK pages live at the root (`/o-nas`), EN pages under `/en/` (`/en/about`).
 * `template` is the key into TEMPLATES in 06-pages/[...rest].astro.
 * Used by i18n slug mapping and by static path generation.
 */
export const CONTENT_PAGES = [
  { sk: 'o-nas', en: 'about', template: 'about' },
  { sk: 'sluzby', en: 'services', template: 'services' },
  { sk: 'svadobne-saty', en: 'dresses', template: 'dresses' },
  { sk: 'spolocenske-saty', en: 'formal-dresses', template: 'formalDresses' },
  { sk: 'galeria', en: 'galeria', template: 'gallery' },
  { sk: 'komisny-predaj', en: 'consignment', template: 'consignment' },
  { sk: 'prenajom-dekoracii', en: 'decorations', template: 'decorations' },
  { sk: 'partneri', en: 'partners', template: 'partners' },
  { sk: 'kontakt', en: 'contact', template: 'contact' },
  { sk: 'reklamacny-poriadok', en: 'complaint-policy', template: 'complaintPolicy' },
] as const;

export type PageTemplate = (typeof CONTENT_PAGES)[number]['template'] | 'home';

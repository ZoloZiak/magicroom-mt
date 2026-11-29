/** Homepage copy (stats, offer cards, trust reasons, process, founder story). */
import type { Language } from '@/05-lib/i18n';

export const HOME_STATS = [
  { value: 'Online', label: 'predaj spoločenských šiat s doručením' },
  { value: '15-150 €', label: 'spoločenské šaty v ponuke online' },
  { value: 'Martin', label: 'osobný výdaj inventára v budove Detský sen' },
] as const;

export const HOME_STATS_EN = [
  { value: 'Online', label: 'formal & evening dresses shipped directly to you' },
  { value: 'from 15 €', label: 'curated occasion wear available online' },
  { value: 'Martin', label: 'decor pickup at the Detský sen building' },
] as const;

export const HOME_OFFER_CARDS = [
  {
    title: 'Spoločenské šaty online',
    price: 'od 15 €',
    description: 'Prechádzame na online-only: objednajte si spoločenské šaty na ples, svadbu či večierok s doručením domov.',
    href: '/spolocenske-saty',
    cta: 'Kúpiť online',
    icon: 'Star',
  },
  {
    title: 'Online objednávka',
    price: 'Rýchle vybavenie',
    description: 'Objednajte si šaty alebo dopytujte dekorácie cez jednoduchý formulár s WhatsApp prepojením.',
    href: '/kontakt#booking',
    cta: 'Objednať šaty',
    icon: 'Shirt',
  },
  {
    title: 'Svadobné šaty',
    price: 'Archív modelov',
    description: 'Svadobné skúšky šiat už neposkytujeme. Pozrite si prehľad modelov pred ukončením ponuky.',
    href: '/svadobne-saty',
    cta: 'Prezrieť modely',
    icon: 'Shirt',
  },
  {
    title: 'Prenájom dekorácií',
    price: 'od 0,50 € / ks',
    description: 'Zrkadlá, zlaté príbory, vázy a kompletné kulisy. Všetko, čo potrebujete na zladenie vašej hostiny.',
    href: '/prenajom-dekoracii',
    cta: 'Katalóg dekorácií',
    icon: 'LayoutGrid',
  },
  {
    title: 'Custom doplnky',
    price: 'od 5 €',
    description: 'Personalizované poháre, tričká, župany a ďalšie handmade detaily.',
    href: '/sluzby',
    cta: 'Pozrieť doplnky',
    icon: 'Gift',
  },
  {
    title: 'Poradenstvo a organizácia',
    price: 'od 39 €',
    description: 'Od malej pomoci po kompletnú prípravu svadby, RSVP a grafiku.',
    href: '/sluzby',
    cta: 'Pozrieť balíky',
    icon: 'ClipboardList',
  },
] as const;

export const HOME_OFFER_CARDS_EN = [
  {
    title: 'Formal dresses online',
    price: 'from 15 €',
    description: 'Online-only boutique: order prom, gala, or party dresses directly to your doorstep.',
    href: '/en/formal-dresses',
    cta: 'Shop online',
    icon: 'Star',
  },
  {
    title: 'Online orders',
    price: 'Quick dispatch',
    description: 'Order your dress or inquire about decor via our online form connected to WhatsApp.',
    href: '/en/contact#booking',
    cta: 'Order online',
    icon: 'Shirt',
  },
  {
    title: 'Wedding dresses',
    price: 'Notice',
    description: 'In-person wedding dress fittings are no longer available. Transitioning to online-only.',
    href: '/en/dresses',
    cta: 'View dresses',
    icon: 'Shirt',
  },
  {
    title: 'Event decorations',
    price: 'from 0.50 €',
    description: 'Rent mirrors, vases, or let us handle the complete setup for your party.',
    href: '/en/decorations',
    cta: 'Decorations catalog',
    icon: 'LayoutGrid',
  },
  {
    title: 'Custom accessories',
    price: 'from 5 €',
    description: 'Personalized glasses, t-shirts, robes and other handmade details.',
    href: '/en/services',
    cta: 'View accessories',
    icon: 'Star',
  },
  {
    title: 'Wedding planning',
    price: 'from 39 €',
    description: 'From moodboard to RSVP — solutions that save time and stress.',
    href: '/en/services',
    cta: 'View services',
    icon: 'ClipboardList',
  },
] as const;

export const TRUST_REASONS = [
  { title: 'Rýchly online nákup', description: 'Vyberte si spoločenské šaty pohodlne online s rýchlym doručením k vám.' },
  { title: 'Transparentné ceny', description: 'Žiadne skryté poplatky. Ceny šiat a inventára vidíte vopred.' },
  { title: 'Osobná asistencia online', description: 'Pomôžeme vám vybrať správnu veľkosť a zodpovieme otázky cez WhatsApp.' },
  { title: 'Všetko na jednom mieste', description: 'Spoločenské šaty, výzdoba aj rady dodávateľov pod jednou strechou.' },
] as const;

export const TRUST_REASONS_EN = [
  { title: 'Fast online shopping', description: 'Order your formal dresses comfortably online with swift home delivery.' },
  { title: 'Transparent pricing', description: 'No hidden fees. All dress and rental prices are upfront.' },
  { title: 'Personal support online', description: 'We help you choose the right fit and answer questions via WhatsApp.' },
  { title: 'All in one place', description: 'Formal wear, decor rentals, and vendor advice under one roof.' },
] as const;

export const BOOKING_FEATURES = [
  'Prechod na online-only predaj',
  'Svadobné skúšky šiat už neposkytujeme',
  'Spoločenské šaty s doručením k vám domov',
  'Rýchle overenie veľkosti a odoslanie cez WhatsApp',
] as const;

export const PROCESS_STEPS = [
  'Vyberte si spoločenské šaty alebo dekorácie v našej online ponuke.',
  'Pošlite objednávku / dopyt cez formulár alebo priamo cez WhatsApp.',
  'Potvrdíme dostupnosť, dohodneme doručenie šiat alebo prevzatie dekorácií.',
] as const;

export const PROCESS_STEPS_EN = [
  'Select formal dresses or decorations in our online catalog.',
  'Send your order or inquiry via the form or WhatsApp.',
  'We confirm availability and ship the dress or arrange decor pickup.',
] as const;

export const FOUNDER_STORY = {
  quote: 'Každá žena si zaslúži moment, keď sa cíti výnimočne.',
  paragraphs: [
    'Ahoj, volám sa Natália. MagicRoom vznikol, keď som si pripravovala vlastnú svadbu a zistila, koľko času zhltne zháňanie šiat, výzdoby a detailov.',
    'Chcela som miesto, kde ženy nájdu všetko pokope — šaty, dekorácie aj férové ceny.',
  ],
} as const;

export const FOUNDER_STORY_EN = {
  quote: 'Every woman deserves a moment where she feels special.',
  paragraphs: [
    'Hi, my name is Natalia. MagicRoom was born when I was preparing my own wedding and realized how much time is consumed by searching for dresses and decorations.',
    'I wanted a place where women could find everything together — dresses, decorations, and fair prices.',
  ],
} as const;

export function getHomeStats(lang: Language) {
  return lang === 'sk' ? HOME_STATS : HOME_STATS_EN;
}

export function getHomeOfferCards(lang: Language) {
  return lang === 'sk' ? HOME_OFFER_CARDS : HOME_OFFER_CARDS_EN;
}

export function getTrustReasons(lang: Language) {
  return lang === 'sk' ? TRUST_REASONS : TRUST_REASONS_EN;
}

export function getProcessSteps(lang: Language) {
  return lang === 'sk' ? PROCESS_STEPS : PROCESS_STEPS_EN;
}

export function getFounderStory(lang: Language) {
  return lang === 'sk' ? FOUNDER_STORY : FOUNDER_STORY_EN;
}

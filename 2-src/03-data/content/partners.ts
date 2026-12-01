/** Partners from 1-content/02-json/partners.json. */
import type { Language } from '@/05-lib/i18n';
import partnersData from '../../../1-content/02-json/partners.json';

export function getPartners(lang: Language) {
  const data = lang === 'sk' ? partnersData.sk : partnersData.en;
  return data.partners;
}

export function getPartnerCategories(lang: Language) {
  return (partnersData as any).categories[lang];
}

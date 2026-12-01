/** Service packages and extras from 1-content/02-json/services.json. */
import type { Language } from '@/05-lib/i18n';
import servicesData from '../../../1-content/02-json/services.json';

export function getServicePackages(lang: Language) {
  const data = lang === 'sk' ? servicesData.sk : servicesData.en;
  return data.packages;
}

export function getExtraServices(lang: Language) {
  const data = lang === 'sk' ? servicesData.sk : servicesData.en;
  return data.extra;
}

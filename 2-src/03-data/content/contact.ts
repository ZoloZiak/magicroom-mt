/** Contact page actions and FAQs (1-content/02-json/faqs.json). */
import { EMAIL, EMAIL_HREF, PHONE_DISPLAY, PHONE_HREF, WHATSAPP_URL } from '@/03-data/site';
import type { Language } from '@/05-lib/i18n';
import faqsData from '../../../1-content/02-json/faqs.json';

const CONTACT_ACTIONS = [
  { icon: 'Phone', label: 'Zavolať Natálii', value: PHONE_DISPLAY, href: PHONE_HREF, primary: true },
  { icon: 'MessageCircle', label: 'Napísať cez WhatsApp', value: 'Rýchla odpoveď', href: WHATSAPP_URL, primary: false },
  { icon: 'Mail', label: 'Poslať email', value: EMAIL, href: EMAIL_HREF, primary: false },
];

const CONTACT_ACTIONS_EN = [
  { icon: 'Phone', label: 'Call Natalia', value: PHONE_DISPLAY, href: PHONE_HREF, primary: true },
  { icon: 'MessageCircle', label: 'WhatsApp Us', value: 'Quick response', href: WHATSAPP_URL, primary: false },
  { icon: 'Mail', label: 'Send an email', value: EMAIL, href: EMAIL_HREF, primary: false },
];

export function getContactFaqs(lang: Language) {
  const data = lang === 'sk' ? faqsData.sk : faqsData.en;
  return data;
}

export function getContactActions(lang: Language) {
  return lang === 'sk' ? CONTACT_ACTIONS : CONTACT_ACTIONS_EN;
}

/** Consignment (komisný predaj) conditions, steps and benefits. */
import type { Language } from '@/05-lib/i18n';

const CONSIGNMENT_CONDITIONS_SK = [
  'Šaty musia byť profesionálne vyčistené a bez poškodení.',
  'Prijímame modely nie staršie ako 3 roky.',
  'Provízia salónu sa pripočítava ku vašej zvolenej čiastke.',
];

const CONSIGNMENT_CONDITIONS_EN = [
  'Dresses must be professionally cleaned and without damage.',
  'We accept models not older than 3 years.',
  'The salon commission will be added to your selected amount',
];

export function getConsignmentConditions(lang: Language) {
  return lang === 'sk' ? CONSIGNMENT_CONDITIONS_SK : CONSIGNMENT_CONDITIONS_EN;
}

export const CONSIGNMENT_STEPS = [
  'Šaty nám zveríte čisté a vopred pošlete fotografie.',
  'Spoločne sa dohodne cena, ktorú chcete za šaty získať.',
  'MagicRoom šaty vystaví, propaguje a komunikuje so záujemkyňami.',
  'Po predaji vám vyplatíme dohodnutú sumu.',
] as const;

export const CONSIGNMENT_BENEFITS = [
  'Získate peniaze za šaty, ktoré už nenosíte.',
  'Pomáhate inej neveste ušetriť.',
  'Šaty získajú nový život.',
  'Bez starostí - my sa postaráme o predaj.',
] as const;

export function getConsignmentBenefits(lang: Language) {
  const en = [
    'You get money for dresses you no longer wear.',
    'You help another bride save.',
    'Dresses get a new life.',
    'No worries - we take care of the sale.',
  ];
  return lang === 'sk' ? CONSIGNMENT_BENEFITS : en;
}

export function getConsignmentSteps(lang: Language) {
  const en = [
    'You entrust us with clean dresses and send photos in advance.',
    'Together we agree on the price you want to get for the dress.',
    'MagicRoom displays, promotes, and communicates with interested parties.',
    'After the sale, we pay you the agreed amount.',
  ];
  return lang === 'sk' ? CONSIGNMENT_STEPS : en;
}

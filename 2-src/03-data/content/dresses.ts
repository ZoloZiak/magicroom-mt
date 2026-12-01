/** Wedding and formal dress catalog from 1-content/02-json/dresses.json. */
import type { Language } from '@/05-lib/i18n';
import dressesData from '../../../1-content/02-json/dresses.json';
import { WHITE_FALLBACK, dressImages, getDynamicImage } from './images';

export async function getDressCatalog(lang: Language) {
  return Promise.all(dressesData.dresses.map(async (dress) => {
    const extensions = ['.png', '.jpg', '.jpeg', '.JPG', '.JPEG', '.PNG'];
    const imageIds = dress.images || [dress.id];
    const images: ImageMetadata[] = [];
    
    for (const imgId of imageIds) {
      for (const ext of extensions) {
        const img = await getDynamicImage(dressImages as any, imgId + ext);
        if (img) {
          images.push(img);
          break;
        }
      }
    }
    
    return {
      ...dress,
      name: lang === 'sk' ? dress.name : ((dress as any).name_en || dress.name),
      description: lang === 'sk' ? dress.description : ((dress as any).description_en || dress.description),
      images: images,
      imageAsset: images[0] || null,
      fallbackImage: WHITE_FALLBACK,
    };
  }));
}

export async function getWeddingDresses(lang: Language) {
  const catalog = await getDressCatalog(lang);
  return catalog.filter(d => d.category === 'wedding');
}

export async function getFormalDresses(lang: Language) {
  const catalog = await getDressCatalog(lang);
  return catalog.filter(d => d.category === 'formal');
}

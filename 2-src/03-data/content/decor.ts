/** Decoration rental catalog from 1-content/02-json/decor.json. */
import type { Language } from '@/05-lib/i18n';
import decorData from '../../../1-content/02-json/decor.json';
import { WHITE_FALLBACK, decorImages, galleryImages, getDynamicImage } from './images';

export function getDecorFeatured(lang: Language) {
  const data = lang === 'sk' ? decorData.sk : decorData.en;
  return data.categories.flatMap(cat => cat.items).filter(item => item.starred);
}

export async function getDecorCategories(lang: Language) {
  const data = lang === 'sk' ? decorData.sk : decorData.en;
  
  return Promise.all(data.categories.map(async (cat) => ({
    ...cat,
    items: await Promise.all(cat.items.map(async (item) => {
      let imageAsset: ImageMetadata | null = null;
      if (item.image) {
        const extensions = ['.jpg', '.jpeg', '.png', '.webp', '.JPG', '.JPEG', '.PNG', '.WEBP'];
        for (const ext of extensions) {
          const img = await getDynamicImage(decorImages as any, item.image + ext) || 
                     await getDynamicImage(galleryImages as any, item.image + ext);
          if (img) {
            imageAsset = img;
            break;
          }
        }
      }
      return {
        ...item,
        imageAsset,
        fallbackImage: WHITE_FALLBACK,
      };
    }))
  })));
}

export function getDecorPolicies(lang: Language) {
  const data = lang === 'sk' ? decorData.sk : decorData.en;
  return data.policies;
}

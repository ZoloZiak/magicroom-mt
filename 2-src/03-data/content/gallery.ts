/** Gallery items from 1-content/02-json/gallery.json. */
import type { Language } from '@/05-lib/i18n';
import galleryData from '../../../1-content/02-json/gallery.json';
import { galleryImages, getDynamicImage } from './images';

export async function getGalleryItems(lang: Language) {
  const items = await Promise.all(galleryData.gallery
    .filter(item => !['hero.png', 'dresses.png', 'decor-main.jpg', 'decor-alt.jpg', 'decor-backdrop.jpg', 'decor-details.jpg', 'logo.png', 'logo.jpeg'].includes(item.filename))
    .map(async (item) => {
      let filename = item.filename;
      if (filename.includes('saly-ruzove')) {
         filename = filename.replace('saly-ruzove', 'saty-ruzove');
      }
      
      const img = await getDynamicImage(galleryImages as any, filename);
      
      if (!img) return null;

      return {
        src: img,
        alt: lang === 'sk' ? item.alt : item.altEn,
        title: lang === 'sk' ? item.title : item.titleEn,
      };
    }));
    
  return items.filter((item): item is NonNullable<typeof item> => item !== null);
}

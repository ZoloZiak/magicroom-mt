/** Static site images, dynamic image lookup in 1-content/01-images, and the white placeholder. */
import heroImage from '../../../1-content/01-images/systemassets/hero-sm.webp';
import dressesImage from '../../../1-content/01-images/systemassets/dresses.png';
import founderImage from '../../../1-content/01-images/systemassets/founder.png';
import decorMainImage from '../../../1-content/01-images/systemassets/decor-main.jpg';
import decorAltImage from '../../../1-content/01-images/systemassets/decor-alt.jpg';
import mapImage from '../../../1-content/01-images/systemassets/map.png';
import decorBackdrop from '../../../1-content/01-images/systemassets/decor-backdrop.jpg';
import decorDetails from '../../../1-content/01-images/systemassets/decor-details.jpg';
import graphicsImage from '../../../1-content/01-images/systemassets/graphics.png';
import glassesImage from '../../../1-content/01-images/systemassets/glasses.png';
import logoImage from '../../../1-content/01-images/systemassets/logo.png';
import founderAvatarImage from '../../../1-content/01-images/systemassets/founder-avatar.png';
import servicesImage from '../../../1-content/01-images/systemassets/3products.png';

export const WHITE_FALLBACK = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+ip1sAAAAASUVORK5CYII=";

export const IMAGE_ASSETS = {
  hero: heroImage,
  dresses: dressesImage,
  founder: founderImage,
  founderAvatar: founderAvatarImage,
  decorMain: decorMainImage,
  decorAlt: decorAltImage,
  decorBackdrop: decorBackdrop,
  decorDetails: decorDetails,
  graphics: graphicsImage,
  glasses: glassesImage,
  map: mapImage,
  logo: logoImage,
  services: servicesImage,
} as const;

export const IMAGE_URLS = {
  hero: heroImage.src,
  dresses: dressesImage.src,
  founder: founderImage.src,
  decorMain: decorMainImage.src,
  decorAlt: decorAltImage.src,
  map: mapImage.src,
  logo: logoImage.src,
} as const;

export const galleryImages = import.meta.glob<{ default: ImageMetadata }>('../../../1-content/01-images/gallery/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}');
export const dressImages = import.meta.glob<{ default: ImageMetadata }>('../../../1-content/01-images/dresses/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}');
export const decorImages = import.meta.glob<{ default: ImageMetadata }>('../../../1-content/01-images/decorations/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}');

export async function getDynamicImage(glob: Record<string, () => Promise<{ default: ImageMetadata }>>, filename: string): Promise<ImageMetadata | null> {
  const normalizedFilename = filename.toLowerCase();
  for (const path in glob) {
    if (path.toLowerCase().endsWith(normalizedFilename)) {
      const module = await glob[path]();
      return module.default;
    }
  }
  return null;
}

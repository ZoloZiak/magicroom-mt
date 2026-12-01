/**
 * Content loaders: read the JSON in 1-content/02-json and resolve images.
 * Each domain lives in its own file; import everything from '@/03-data/content'.
 */
export { WHITE_FALLBACK, IMAGE_ASSETS, IMAGE_URLS } from './images';
export * from './home';
export * from './services';
export * from './decor';
export * from './contact';
export * from './consignment';
export * from './gallery';
export * from './partners';
export * from './dresses';
export * from './blog';

import { getGalleryItems } from './gallery';
import { getServicePackages, getExtraServices } from './services';
import { getDecorCategories, getDecorPolicies } from './decor';
import { getContactFaqs } from './contact';
import { getDressCatalog, getWeddingDresses, getFormalDresses } from './dresses';
import { getBlogPosts } from './blog';
import { getPartners, getPartnerCategories } from './partners';

// Restore top-level constants for tests (pre-loaded with SK data)
export const GALLERY_ITEMS = await getGalleryItems('sk');
export const SERVICE_PACKAGES = getServicePackages('sk');
export const EXTRA_SERVICES = getExtraServices('sk');
export const DECOR_CATEGORIES = await getDecorCategories('sk');
export const DECOR_POLICIES = getDecorPolicies('sk');
export const CONTACT_FAQS = getContactFaqs('sk');
export const DRESS_CATALOG = await getDressCatalog('sk');
export const BLOG_POSTS = await getBlogPosts('sk');
export const WEDDING_DRESSES = await getWeddingDresses('sk');
export const FORMAL_DRESSES = await getFormalDresses('sk');
export const PARTNERS = getPartners('sk');
export const PARTNER_CATEGORIES = getPartnerCategories('sk');

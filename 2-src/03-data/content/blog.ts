/** Blog posts from 1-content/02-json/blog.json. */
import type { Language } from '@/05-lib/i18n';
import blogData from '../../../1-content/02-json/blog.json';
import { IMAGE_ASSETS, dressImages, getDynamicImage } from './images';

type RawPost = (typeof blogData.posts)[number];

/** Flatten a bilingual post into the fields of one language and resolve its image. */
async function toLocalizedPost(post: RawPost, lang: Language) {
  const p = lang === 'sk' ? post.sk : post.en;
  const img = post.image ? await getDynamicImage(dressImages as any, post.image) : null;
  return {
    ...post,
    slug: lang === 'sk' ? post.slug : post.enSlug,
    skSlug: post.slug,
    enSlug: post.enSlug,
    title: p.title,
    excerpt: p.excerpt,
    description: p.description,
    date: p.date,
    readTime: p.readTime,
    content: p.content,
    tags: p.tags,
    image: img || IMAGE_ASSETS.hero,
    sk: post.sk,
    en: post.en
  };
}

export async function getBlogPosts(lang: Language) {
  return Promise.all(blogData.posts.map((post) => toLocalizedPost(post, lang)));
}

export async function getBlogPost(slug: string, lang: Language) {
  const post = blogData.posts.find(p =>
    lang === 'sk' ? p.slug === slug : p.enSlug === slug
  );
  if (!post) return null;
  return toLocalizedPost(post, lang);
}

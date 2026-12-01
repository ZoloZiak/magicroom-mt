import type { APIRoute } from 'astro';
import { githubError, json, methodNotAllowed, tokenMissing } from '@/05-lib/api';
import { collectIndexed, field } from '@/05-lib/form';
import { isAdmin, unauthorized } from '@/05-lib/admin-auth';
import { getGithubToken, updateContentJson } from '@/05-lib/github-content';

export const POST: APIRoute = async ({ request, cookies }) => {
  if (!isAdmin(cookies)) return unauthorized();
  try {
    const token = getGithubToken();
    if (!token) return tokenMissing();

    const contentType = request.headers.get('content-type') || '';

    const res = await updateContentJson<any>('gallery.json', token, { gallery: [] }, async (gallery) => {
      if (contentType.includes('application/json')) {
        const body = await request.json();
        gallery.gallery = body.items || [];
      } else {
        const formData = await request.formData();
        gallery.gallery = collectIndexed(formData, (i) => `items[${i}][filename]`, (i) => ({
          filename: field(formData, `items[${i}][filename]`),
          title: field(formData, `items[${i}][title]`),
          titleEn: field(formData, `items[${i}][titleEn]`),
          alt: field(formData, `items[${i}][alt]`),
          altEn: field(formData, `items[${i}][altEn]`),
        }));
      }
      return gallery;
    }, 'Update gallery.json via Admin');
    if (!res.ok) return githubError(res);

    return json({ success: true, message: 'Uložené!' });
  } catch (error) {
    console.error('Save gallery error:', error);
    return json({ error: 'Chyba pri ukladaní' }, 500);
  }
};

export const GET: APIRoute = async () => methodNotAllowed();

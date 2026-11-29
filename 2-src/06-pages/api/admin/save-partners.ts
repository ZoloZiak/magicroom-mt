import type { APIRoute } from 'astro';
import { githubError, json, methodNotAllowed, tokenMissing } from '@/05-lib/api';
import { collectIndexed, field } from '@/05-lib/form';
import { isAdmin, unauthorized } from '@/05-lib/admin-auth';
import { getGithubToken, updateContentJson } from '@/05-lib/github-content';

function readPartners(formData: FormData, prefix: 'sk_partners' | 'en_partners') {
  return collectIndexed(formData, (i) => `${prefix}[${i}][name]`, (i) => ({
    name: field(formData, `${prefix}[${i}][name]`),
    category: field(formData, `${prefix}[${i}][category]`),
    description: field(formData, `${prefix}[${i}][description]`),
    link: field(formData, `${prefix}[${i}][link]`),
  }));
}

export const POST: APIRoute = async ({ request, cookies }) => {
  if (!isAdmin(cookies)) return unauthorized();
  try {
    const token = getGithubToken();
    if (!token) return tokenMissing();

    const formData = await request.formData();

    const res = await updateContentJson<any>('partners.json', token, { categories: { sk: [], en: [] } }, (current) => ({
      sk: { partners: readPartners(formData, 'sk_partners') },
      en: { partners: readPartners(formData, 'en_partners') },
      categories: current.categories || { sk: [], en: [] },
    }), 'Update partners.json via Admin');
    if (!res.ok) return githubError(res);

    return json({ success: true, message: 'Uložené!' });
  } catch (error) {
    console.error('Save partners error:', error);
    return json({ error: 'Chyba pri ukladaní' }, 500);
  }
};

export const GET: APIRoute = async () => methodNotAllowed();

import type { APIRoute } from 'astro';
import { githubError, json, jsonBare, methodNotAllowed, tokenMissing } from '@/05-lib/api';
import { collectIndexed, field } from '@/05-lib/form';
import { isAdmin, unauthorized } from '@/05-lib/admin-auth';
import { getGithubToken, updateContentJson } from '@/05-lib/github-content';

const SAFE_NAME = /^[a-z0-9-]+$/;

function readPackages(formData: FormData, prefix: 'sk_packages' | 'en_packages') {
  return collectIndexed(formData, (i) => `${prefix}[${i}][name]_edit`, (i) => ({
    name: field(formData, `${prefix}[${i}][name]_edit`),
    price: field(formData, `${prefix}[${i}][price]_edit`),
    description: field(formData, `${prefix}[${i}][description]_edit`),
    features: field(formData, `${prefix}[${i}][features]_edit`).split(',').map((f) => f.trim()),
  }));
}

function readExtras(formData: FormData, prefix: 'sk_extra' | 'en_extra') {
  return collectIndexed(formData, (i) => `${prefix}[${i}][title]_edit`, (i) => ({
    title: field(formData, `${prefix}[${i}][title]_edit`),
    price: field(formData, `${prefix}[${i}][price]_edit`),
    description: field(formData, `${prefix}[${i}][description]_edit`),
  }));
}

export const POST: APIRoute = async ({ request, cookies }) => {
  if (!isAdmin(cookies)) return unauthorized();
  try {
    const token = getGithubToken();
    if (!token) return tokenMissing();

    const formData = await request.formData();
    const fileName = field(formData, 'file');
    if (!fileName) {
      return jsonBare({ error: 'Missing file name' }, 400);
    }
    // Only plain names of files in 1-content/02-json (no ../ path tricks)
    if (!SAFE_NAME.test(fileName)) {
      return jsonBare({ error: 'Invalid file name' }, 400);
    }

    const res = await updateContentJson<any>(`${fileName}.json`, token, {}, (data) => {
      if (fileName !== 'services') return data;
      return {
        sk: { packages: readPackages(formData, 'sk_packages'), extra: readExtras(formData, 'sk_extra') },
        en: { packages: readPackages(formData, 'en_packages'), extra: readExtras(formData, 'en_extra') },
      };
    }, `Update ${fileName}.json via Admin`);
    if (!res.ok) return githubError(res);

    return json({ success: true, message: 'Uložené!' });
  } catch (error) {
    console.error('Save content error:', error);
    return json({ error: 'Chyba pri ukladaní' }, 500);
  }
};

export const GET: APIRoute = async () => methodNotAllowed();

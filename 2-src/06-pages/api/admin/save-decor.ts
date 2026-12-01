import type { APIRoute } from 'astro';
import { githubError, json, methodNotAllowed, tokenMissing } from '@/05-lib/api';
import { isAdmin, unauthorized } from '@/05-lib/admin-auth';
import { getGithubToken, updateContentJson } from '@/05-lib/github-content';

export const POST: APIRoute = async ({ request, cookies }) => {
  if (!isAdmin(cookies)) return unauthorized();
  try {
    const token = getGithubToken();
    if (!token) return tokenMissing();

    const body = await request.json();

    const res = await updateContentJson('decor.json', token, null, () => body, 'Update decor.json via Admin');
    if (!res.ok) return githubError(res);

    return json({ success: true, message: 'Uložené!' });
  } catch (error) {
    console.error('Save decor error:', error);
    return json({ error: 'Chyba pri ukladaní' }, 500);
  }
};

export const GET: APIRoute = async () => methodNotAllowed();

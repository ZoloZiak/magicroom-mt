import type { APIRoute } from 'astro';
import { githubError, json, jsonBare, methodNotAllowed, tokenMissing } from '@/05-lib/api';
import { isAdmin, unauthorized } from '@/05-lib/admin-auth';
import { getGithubToken, updateContentJson } from '@/05-lib/github-content';

type Faq = { question: string; answer: string };
type FaqFile = { sk: Faq[]; en: Faq[] };

export const POST: APIRoute = async ({ request, cookies }) => {
  if (!isAdmin(cookies)) return unauthorized();
  try {
    const formData = await request.formData();
    const questionSk = formData.get('questionSk') as string;
    const answerSk = formData.get('answerSk') as string;
    const questionEn = formData.get('questionEn') as string;
    const answerEn = formData.get('answerEn') as string;

    if (!questionSk || !answerSk || !questionEn || !answerEn) {
      return jsonBare({ error: 'Chýbajú povinné polia' }, 400);
    }

    const token = getGithubToken();
    if (!token) return tokenMissing();

    const res = await updateContentJson<FaqFile>('faqs.json', token, { sk: [], en: [] }, (faqs) => {
      faqs.sk.push({ question: questionSk, answer: answerSk });
      faqs.en.push({ question: questionEn, answer: answerEn });
      return faqs;
    }, 'Add FAQ via Admin');
    if (!res.ok) return githubError(res);

    return json({ success: true, message: 'FAQ pridaná!' });
  } catch (error) {
    console.error('Save FAQ error:', error);
    return json({ error: 'Chyba pri ukladaní' }, 500);
  }
};

export const GET: APIRoute = async () => methodNotAllowed();

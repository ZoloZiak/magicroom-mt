import type { APIRoute } from 'astro';
import { checkPassword, isAdmin, setSessionCookie } from '@/05-lib/admin-auth';

export const prerender = false;

export const GET: APIRoute = async ({ cookies, redirect }) => {
  return redirect(isAdmin(cookies) ? '/admin/dashboard' : '/admin/login');
};

export const POST: APIRoute = async ({ request, cookies, redirect }) => {
  try {
    const formData = await request.formData();
    const password = formData.get('password') as string;

    if (!password) {
      return redirect('/admin/login?error=Chýba heslo');
    }

    if (checkPassword(password)) {
      setSessionCookie(cookies);
      return redirect('/admin/dashboard');
    }

    return redirect('/admin/login?error=Nesprávne heslo');
  } catch (error) {
    console.error('Login error:', error);
    return redirect('/admin/login?error=Chyba pri prihlasovaní');
  }
};

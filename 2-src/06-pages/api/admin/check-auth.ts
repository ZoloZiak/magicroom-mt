import type { APIRoute } from 'astro';
import { isAdmin } from '@/05-lib/admin-auth';

export const prerender = false;

export const GET: APIRoute = async ({ cookies, redirect }) => {
  if (!isAdmin(cookies)) {
    return redirect('/admin/login');
  }
  return new Response(null, { status: 200 });
};

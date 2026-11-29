import { defineMiddleware } from 'astro:middleware';
import { isAdmin } from './05-lib/admin-auth';

export const onRequest = defineMiddleware(async (context, next) => {
  const { url, cookies, redirect } = context;
  const { pathname } = url;

  // 1. Protect all /admin routes except /admin/login
  if (pathname.startsWith('/admin') && !pathname.startsWith('/admin/login')) {
    if (!isAdmin(cookies)) {
      return redirect('/admin/login');
    }
  }

  // 2. Legacy /sk/* URLs -> SK pages live at the root (/o-nas), keep one canonical URL
  if (pathname.startsWith('/sk/')) {
     const newPath = pathname.replace('/sk/', '/');
     return redirect(`${newPath}${url.search}${url.hash}`);
  }
  if (pathname === '/sk') {
     return redirect(`/${url.search}${url.hash}`);
  }

  return next();
});

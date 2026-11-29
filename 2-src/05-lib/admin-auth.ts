/**
 * Admin session: the `admin-session` cookie holds `<expiresAt>.<hmac>`,
 * signed with ADMIN_SESSION_SECRET (or ADMIN_PASSWORD if not set).
 * Changing the password therefore logs out every existing session.
 */
import { createHmac, timingSafeEqual } from 'node:crypto';
import type { AstroCookies } from 'astro';

export const SESSION_COOKIE = 'admin-session';
export const SESSION_MAX_AGE = 60 * 60 * 24; // 24 hours, seconds

function env(name: string): string | undefined {
  return (import.meta.env as Record<string, string | undefined>)[name] || process.env[name];
}

function secret(): string | undefined {
  return env('ADMIN_SESSION_SECRET') || env('ADMIN_PASSWORD');
}

function sign(payload: string, key: string): string {
  return createHmac('sha256', key).update(`admin:${payload}`).digest('base64url');
}

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}

export function checkPassword(password: string): boolean {
  const expected = env('ADMIN_PASSWORD');
  return !!expected && !!password && safeEqual(password, expected);
}

export function createSessionToken(now = Date.now()): string {
  const key = secret();
  if (!key) throw new Error('ADMIN_PASSWORD is not configured');
  const expiresAt = String(now + SESSION_MAX_AGE * 1000);
  return `${expiresAt}.${sign(expiresAt, key)}`;
}

export function isValidSessionToken(token: string | undefined, now = Date.now()): boolean {
  const key = secret();
  if (!key || !token) return false;
  const [expiresAt, sig] = token.split('.');
  if (!expiresAt || !sig || !/^\d+$/.test(expiresAt)) return false;
  if (Number(expiresAt) < now) return false;
  return safeEqual(sig, sign(expiresAt, key));
}

export function isAdmin(cookies: AstroCookies): boolean {
  return isValidSessionToken(cookies.get(SESSION_COOKIE)?.value);
}

export function setSessionCookie(cookies: AstroCookies): void {
  cookies.set(SESSION_COOKIE, createSessionToken(), {
    path: '/',
    httpOnly: true,
    secure: import.meta.env.PROD,
    maxAge: SESSION_MAX_AGE,
    sameSite: 'lax', // lax (not strict) so the redirect after login keeps the cookie
  });
}

export function unauthorized(): Response {
  return new Response(JSON.stringify({ error: 'Unauthorized' }), {
    status: 401,
    headers: { 'Content-Type': 'application/json' },
  });
}

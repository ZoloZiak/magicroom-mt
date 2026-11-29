const JSON_HEADERS = { 'Content-Type': 'application/json' };

/** JSON response with Content-Type header. */
export function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: JSON_HEADERS });
}

/** JSON response without headers (kept for endpoints that historically sent none). */
export function jsonBare(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), { status });
}

export function methodNotAllowed(): Response {
  return json({ error: 'Method not allowed. Use POST.' }, 405);
}

/** Forward a failed GitHub API response as `{ error }` with the same status. */
export async function githubError(response: Response, fallback?: string, withHeaders = false): Promise<Response> {
  const error = await response.json();
  const body = { error: fallback ? error.message || fallback : error.message };
  return withHeaders ? json(body, response.status) : jsonBare(body, response.status);
}

export const tokenMissing = () => jsonBare({ error: 'GitHub token not configured' }, 500);

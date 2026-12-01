/**
 * GitHub Contents API helpers used by the /admin save endpoints.
 * The admin edits JSON in 1-content/ by committing straight to the repo.
 */
const GITHUB_API = 'https://api.github.com';

export const REPO = {
  owner: import.meta.env.GITHUB_REPO_OWNER || process.env.GITHUB_REPO_OWNER || 'ZoloZiak',
  name: import.meta.env.GITHUB_REPO_NAME || process.env.GITHUB_REPO_NAME || 'magicroom-mt',
  branch: 'main',
};

export const CONTENT_JSON_DIR = '1-content/02-json';

export function getGithubToken(): string | undefined {
  return import.meta.env.GITHUB_TOKEN;
}

function contentsUrl(path: string, withRef: boolean): string {
  const base = `${GITHUB_API}/repos/${REPO.owner}/${REPO.name}/contents/${path}`;
  return withRef ? `${base}?ref=${REPO.branch}` : base;
}

/** UTF-8 safe base64 of a string. */
export function encodeText(text: string): string {
  return btoa(unescape(encodeURIComponent(text)));
}

export function decodeText(base64: string): string {
  return decodeURIComponent(escape(atob(base64)));
}

export function encodeJson(data: unknown): string {
  return encodeText(JSON.stringify(data, null, 2));
}

export async function encodeFile(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  return btoa(String.fromCharCode(...new Uint8Array(arrayBuffer)));
}

export interface RepoFile<T> {
  ok: boolean;
  status: number;
  sha: string | null;
  data: T | null;
  /** Raw GitHub API body when the request failed. */
  error?: any;
}

/** Fetch a file; `parse` decodes content as JSON. Missing file => ok:false, sha:null. */
export async function readRepoFile<T = any>(path: string, token: string, parse = true): Promise<RepoFile<T>> {
  const response = await fetch(contentsUrl(path, true), {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Accept': 'application/vnd.github+json'
    }
  });
  if (!response.ok) {
    return { ok: false, status: response.status, sha: null, data: null };
  }
  const body = await response.json();
  return {
    ok: true,
    status: response.status,
    sha: body.sha,
    data: parse ? JSON.parse(decodeText(body.content)) : null,
  };
}

/**
 * Create/update a file. `content` must already be base64.
 * `withRef` mirrors the historic URL shape (JSON updates used ?ref=, binary uploads did not).
 */
export async function writeRepoFile(
  path: string,
  token: string,
  content: string,
  message: string,
  sha?: string | null,
  withRef = true,
): Promise<Response> {
  const body: Record<string, unknown> = { message, content, branch: REPO.branch };
  if (sha !== undefined) body.sha = sha;
  return fetch(contentsUrl(path, withRef), {
    method: 'PUT',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      'Accept': 'application/vnd.github+json'
    },
    body: JSON.stringify(body)
  });
}

/** Read-modify-write of a JSON file in 1-content/02-json. */
export async function updateContentJson<T>(
  fileName: string,
  token: string,
  fallback: T,
  update: (current: T) => unknown | Promise<unknown>,
  message: string,
): Promise<Response> {
  const path = `${CONTENT_JSON_DIR}/${fileName}`;
  const current = await readRepoFile<T>(path, token);
  const next = await update(current.ok ? (current.data as T) : fallback);
  return writeRepoFile(path, token, encodeJson(next), message, current.sha);
}

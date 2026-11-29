import type { APIRoute } from 'astro';
import { githubError, json, methodNotAllowed, tokenMissing } from '@/05-lib/api';
import { collectIndexed, field } from '@/05-lib/form';
import { isAdmin, unauthorized } from '@/05-lib/admin-auth';
import { encodeFile, getGithubToken, updateContentJson, writeRepoFile } from '@/05-lib/github-content';

const DRESS_IMAGES_DIR = '1-content/01-images/dresses';

function readNewDress(formData: FormData) {
  const id = field(formData, 'dress[id]');
  return {
    id,
    name: field(formData, 'dress[name]'),
    price: parseInt(field(formData, 'dress[price]')) || 0,
    size: field(formData, 'dress[size]') || '',
    color: field(formData, 'dress[color]') || '',
    style: field(formData, 'dress[style]') || '',
    status: field(formData, 'dress[status]') || 'available',
    description: field(formData, 'dress[description]') || '',
    details: field(formData, 'dress[details]') || '',
    type: 'new',
    featured: false,
    images: [id],
  };
}

function readEditedDresses(formData: FormData) {
  return collectIndexed(formData, (i) => `dresses[${i}][id]`, (i) => ({
    id: field(formData, `dresses[${i}][id]`),
    name: field(formData, `dresses[${i}][name]`),
    price: parseInt(field(formData, `dresses[${i}][price]`)) || 0,
    size: field(formData, `dresses[${i}][size]`),
    color: field(formData, `dresses[${i}][color]`),
    style: field(formData, `dresses[${i}][style]`),
    status: field(formData, `dresses[${i}][status]`),
    description: field(formData, `dresses[${i}][description]`),
    details: field(formData, `dresses[${i}][details]`),
    type: 'new',
    featured: false,
    images: [],
  }));
}

async function uploadDressImage(token: string, id: string, file: File) {
  const filename = `${id}.jpg`;
  await writeRepoFile(`${DRESS_IMAGES_DIR}/${filename}`, token, await encodeFile(file), `Add dress image ${filename} via Admin`, undefined, false);
}

export const POST: APIRoute = async ({ request, cookies }) => {
  if (!isAdmin(cookies)) return unauthorized();
  try {
    const contentType = request.headers.get('content-type') || '';
    const token = getGithubToken();
    if (!token) return tokenMissing();

    const res = await updateContentJson<any>('dresses.json', token, { dresses: [] }, async (data) => {
      if (contentType.includes('application/json')) {
        // JSON request: delete/add actions
        const body = await request.json();
        if (body.action === 'delete') {
          data.dresses = body.dresses || [];
        } else if (body.action === 'add') {
          const newDress = body.dress;
          newDress.images = [newDress.id];
          data.dresses.push(newDress);
        }
        return data;
      }

      const formData = await request.formData();
      if (field(formData, 'action') === 'add') {
        const newDress = readNewDress(formData);
        const file = formData.get('file') as File;
        if (file && file.size > 0) await uploadDressImage(token, newDress.id, file);
        data.dresses.push(newDress);
      } else {
        data.dresses = readEditedDresses(formData);
      }
      return data;
    }, 'Update dresses.json via Admin');
    if (!res.ok) return githubError(res);

    return json({ success: true, message: 'Uložené!' });
  } catch (error) {
    console.error('Save dresses error:', error);
    return json({ error: 'Chyba pri ukladaní' }, 500);
  }
};

export const GET: APIRoute = async () => methodNotAllowed();

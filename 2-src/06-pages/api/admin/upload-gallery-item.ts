import type { APIRoute } from 'astro';
import { githubError, json, jsonBare, methodNotAllowed, tokenMissing } from '@/05-lib/api';
import { field } from '@/05-lib/form';
import { encodeFile, getGithubToken, updateContentJson, writeRepoFile } from '@/05-lib/github-content';

export const POST: APIRoute = async ({ request }) => {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const folder = field(formData, 'folder') || 'gallery';
    const titleSk = field(formData, 'titleSk');
    const titleEn = field(formData, 'titleEn');
    const altSk = field(formData, 'altSk');
    const altEn = field(formData, 'altEn');

    if (!file) {
      return jsonBare({ error: 'No file provided' }, 400);
    }

    const token = getGithubToken();
    if (!token) return tokenMissing();

    const base64 = await encodeFile(file);
    const originalName = file.name.replace(/\s+/g, '-').toLowerCase();
    const filename = `${Date.now()}-${originalName}`;
    const filePath = `public/images/${folder}/${filename}`;

    const imageResponse = await writeRepoFile(filePath, token, base64, `Upload ${folder}/${filename} via Admin`, undefined, false);
    if (!imageResponse.ok) return githubError(imageResponse, 'Upload failed', true);

    const updateResponse = await updateContentJson<any>('gallery.json', token, { gallery: [] }, (gallery) => {
      gallery.gallery.push({
        filename,
        title: titleSk,
        titleEn: titleEn || titleSk,
        alt: altSk,
        altEn: altEn || altSk,
      });
      return gallery;
    }, `Update gallery.json - add ${filename}`);
    if (!updateResponse.ok) return githubError(updateResponse, 'Failed to update gallery', true);

    return json({
      success: true,
      message: 'Image uploaded and added to gallery',
      path: `/${filePath.replace('public/', '')}`,
      filename,
    });
  } catch (error) {
    console.error('Gallery upload error:', error);
    return json({ error: 'Chyba pri nahrávaní' }, 500);
  }
};

export const GET: APIRoute = async () => methodNotAllowed();

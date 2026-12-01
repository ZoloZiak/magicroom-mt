import { describe, it, expect, vi, afterEach } from 'vitest';
import { encodeJson, decodeText, updateContentJson, REPO } from '@/05-lib/github-content';
import { collectIndexed, field } from '@/05-lib/form';

afterEach(() => vi.unstubAllGlobals());

describe('github-content helpers', () => {
  it('round-trips UTF-8 JSON through base64', () => {
    const data = { title: 'Svadobné šaty – Žilina' };
    expect(JSON.parse(decodeText(encodeJson(data)))).toEqual(data);
  });

  it('read-modify-writes a content JSON file with the existing sha', async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(new Response(JSON.stringify({ sha: 'abc', content: encodeJson({ sk: [1] }) })))
      .mockResolvedValueOnce(new Response('{}', { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);

    const res = await updateContentJson<any>('faqs.json', 't', { sk: [] }, (d) => ({ sk: [...d.sk, 2] }), 'msg');

    expect(res.ok).toBe(true);
    const [getUrl] = fetchMock.mock.calls[0];
    expect(getUrl).toBe(`https://api.github.com/repos/${REPO.owner}/${REPO.name}/contents/1-content/02-json/faqs.json?ref=main`);
    const put = JSON.parse(fetchMock.mock.calls[1][1].body);
    expect(put).toMatchObject({ message: 'msg', branch: 'main', sha: 'abc' });
    expect(JSON.parse(decodeText(put.content))).toEqual({ sk: [1, 2] });
  });

  it('uses the fallback and sha:null when the file is missing', async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(new Response('{}', { status: 404 }))
      .mockResolvedValueOnce(new Response('{}', { status: 201 }));
    vi.stubGlobal('fetch', fetchMock);

    await updateContentJson('x.json', 't', { items: [] as number[] }, (d) => d, 'msg');
    const put = JSON.parse(fetchMock.mock.calls[1][1].body);
    expect(put.sha).toBeNull();
    expect(JSON.parse(decodeText(put.content))).toEqual({ items: [] });
  });
});

describe('form helpers', () => {
  it('collects indexed admin form rows until the key is missing', () => {
    const fd = new FormData();
    fd.set('items[0][name]', 'a');
    fd.set('items[1][name]', 'b');
    fd.set('items[3][name]', 'skipped');
    const rows = collectIndexed(fd, (i) => `items[${i}][name]`, (i) => field(fd, `items[${i}][name]`));
    expect(rows).toEqual(['a', 'b']);
  });
});

/** Helpers for the admin forms, which post arrays as `prefix[0][field]`, `prefix[1][field]`, ... */

export function field(formData: FormData, key: string): string {
  return formData.get(key) as string;
}

/** Collect items while `key(i)` exists in the form. */
export function collectIndexed<T>(formData: FormData, key: (i: number) => string, build: (i: number) => T): T[] {
  const items: T[] = [];
  for (let i = 0; formData.has(key(i)); i++) items.push(build(i));
  return items;
}

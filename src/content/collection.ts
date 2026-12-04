import { existsSync, readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { z } from 'zod';

/** A curated set of catalogue typefaces, shown inside Explore. Only real groupings of what we host. */
export const CollectionContent = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  description: z.string().min(1),          // one or two sentences, ours; no claims without a source
  members: z.array(z.string().regex(/^[a-z0-9-]+$/)).min(2, 'a collection needs at least two typefaces'),
});
export type CollectionContentT = z.infer<typeof CollectionContent>;

export function loadCollections(file = 'content/collections.yaml'): CollectionContentT[] {
  if (!existsSync(file)) return [];
  const result = z.array(CollectionContent).safeParse(parse(readFileSync(file, 'utf8')) ?? []);
  if (!result.success) throw new Error(`${file}: ${result.error.issues.map(i => `${i.path.join('.')}: ${i.message}`).join('; ')}`);
  const seen = new Set<string>();
  for (const c of result.data) { if (seen.has(c.slug)) throw new Error(`${file}: collection "${c.slug}" is listed twice`); seen.add(c.slug); }
  return result.data;
}

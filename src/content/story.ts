import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
import { z } from 'zod';

export const SERIES = ['anatomy', 'typeface-stories', 'type-in-the-wild', 'pairing-desk'] as const;

/** A Story: an editorial article in Markdown. Every claim is footnoted to an https source. */
export const StoryFront = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  standfirst: z.string().min(1),
  byline: z.string().min(1),
  published: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  series: z.enum(SERIES),
  typefaces: z.array(z.string().regex(/^[a-z0-9-]+$/)).default([]),   // featured typefaces, by slug
});
export type StoryT = z.infer<typeof StoryFront> & { body: string; minutes: number };

const DEF = /^\[\^([\w-]+)\]:\s*(.+)$/gm;
const REF = /\[\^([\w-]+)\](?!:)/g;

export function readingMinutes(body: string) {
  const prose = body.replace(DEF, '');
  return Math.max(1, Math.round(prose.split(/\s+/).filter(Boolean).length / 220));
}

export function parseStory(raw: string, file: string): StoryT {
  const m = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(raw);
  if (!m) throw new Error(`${file}: missing front matter between --- lines`);
  const result = StoryFront.safeParse(parse(m[1]));
  if (!result.success) throw new Error(`${file}: ${result.error.issues.map(i => `${i.path.join('.')}: ${i.message}`).join('; ')}`);
  const body = m[2];

  const defs = new Map([...body.matchAll(DEF)].map(d => [d[1], d[2]]));
  const refs = new Set([...body.matchAll(REF)].map(r => r[1]));
  if (defs.size === 0) throw new Error(`${file}: a story needs at least one source footnote`);
  for (const r of refs) if (!defs.has(r)) throw new Error(`${file}: [^${r}] is cited but has no footnote`);
  for (const [k, v] of defs) {
    if (!refs.has(k)) throw new Error(`${file}: footnote [^${k}] is never cited`);
    if (!/https:\/\/\S+/.test(v)) throw new Error(`${file}: footnote [^${k}] needs an https link`);
  }
  return { ...result.data, body, minutes: readingMinutes(body) };
}

export function loadStories(dir = 'content/stories'): StoryT[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).filter(f => f.endsWith('.md'))
    .map(f => parseStory(readFileSync(path.join(dir, f), 'utf8'), f))
    .sort((a, b) => b.published.localeCompare(a.published) || a.slug.localeCompare(b.slug));
}

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
import { z } from 'zod';
import { VOCAB } from './schema';

export const CATEGORIES = {
  'signage-wayfinding': 'Signage & Wayfinding',
  'editorial-publishing': 'Editorial & Publishing',
  'branding-packaging': 'Branding & Packaging',
  'food-hospitality-retail': 'Food, Hospitality & Retail',
  'digital-interfaces': 'Digital Interfaces',
  'posters-graphic-art': 'Posters & Graphic Art',
} as const;
export type CategoryKey = keyof typeof CATEGORIES;
const categoryKeys = Object.keys(CATEGORIES) as [CategoryKey, ...CategoryKey[]];

// Licences we may crop and republish with attribution. Non-commercial and no-derivative ones are refused.
export const LICENCES = [
  'Public domain', 'CC0',
  'CC BY 2.0', 'CC BY 2.5', 'CC BY 3.0', 'CC BY 4.0',
  'CC BY-SA 2.0', 'CC BY-SA 2.5', 'CC BY-SA 3.0', 'CC BY-SA 4.0',
] as const;

const httpsUrl = z.string().url().refine(u => u.startsWith('https://'), 'must be https');
const text = z.string().min(1);

const Credit = z.object({
  photographer: text, source: httpsUrl, licence: z.enum(LICENCES), licenceUrl: httpsUrl.nullable().default(null), attribution: text,
});

/**
 * A Fieldnote: one real-world appearance of typography, shown as photographs. Anything we cannot source is null.
 * A Fieldnote whose typeface is verified is that typeface's Usage (CONTEXT.md).
 */
export const FieldnoteContent = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/).refine(s => s !== 'archive', 'archive is the archive page, not a fieldnote'),
  number: z.number().int().positive(),
  // The monthly issue it belongs to. It is published on the 1st of that month (UTC) and hidden until then.
  issue: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'issue must be YYYY-MM'),
  added: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  featured: z.boolean().default(false),          // leads its issue; at most one per issue
  title: text,
  category: z.enum(categoryKeys),
  application: text.nullable().default(null),
  location: z.object({ place: text.nullable().default(null), city: text.nullable().default(null), country: text.nullable().default(null) }).nullable().default(null),
  year: z.object({ value: z.number().int().min(1400).max(2100), source: httpsUrl }).nullable().default(null),
  designer: z.object({ name: text, source: httpsUrl }).nullable().default(null),
  images: z.array(z.object({
    file: text,                                    // relative to public/
    alt: text,
    width: z.number().int().positive(),            // checked against the file when seeding
    height: z.number().int().positive(),
    focus: z.object({ x: z.number().min(0).max(100), y: z.number().min(0).max(100) }).optional(),
    caption: text.optional(),
    credit: Credit,
  })).min(1),
  // Only when a source names the typeface for this object. Never guessed from a photograph.
  typography: z.object({
    name: text,
    typeface: z.string().regex(/^[a-z0-9-]+$/).nullable().default(null),   // slug in our catalogue, if it is there
    foundry: z.object({ name: text, source: httpsUrl }).nullable().default(null),
    classification: z.enum(VOCAB.class).nullable().default(null),
    verification: httpsUrl,
  }).nullable().default(null),
  observation: z.array(z.object({ text, sources: z.array(httpsUrl).default([]) })).min(1),
  related: z.array(z.string().regex(/^[a-z0-9-]+$/)).default([]),
});
export type FieldnoteContentT = z.infer<typeof FieldnoteContent>;

export function loadFieldnotes(dir = 'content/fieldnotes'): FieldnoteContentT[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).filter(f => f.endsWith('.yaml')).sort().map(f => {
    const result = FieldnoteContent.safeParse(parse(readFileSync(path.join(dir, f), 'utf8')));
    if (!result.success) throw new Error(`${f}: ${result.error.issues.map(i => `${i.path.join('.')}: ${i.message}`).join('; ')}`);
    return result.data;
  }).sort((a, b) => a.number - b.number);
}

import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
import { z } from 'zod';

const httpsUrl = z.string().url().refine(u => u.startsWith('https://'), 'must be https');

/** Letter of the Week: one glyph of one typeface, with sourced anatomy notes. */
export const LetterContent = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  week: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),            // Monday of the week, YYYY-MM-DD
  typeface: z.string().regex(/^[a-z0-9-]+$/),             // slug of a typeface in content/typefaces
  glyph: z.string().refine(s => [...s].length === 1, 'exactly one character'),
  title: z.string().min(1),
  notes: z.array(z.object({
    term: z.string().min(1),
    text: z.string().min(1),
    // Optional callout: a point ON the glyph in font units (x from the glyph's left origin, y up from the baseline),
    // and which side of the glyph its label sits on. Placed by an editor.
    at: z.object({ x: z.number(), y: z.number() }).optional(),
    side: z.enum(['left', 'right']).default('right'),
    sources: z.array(httpsUrl).min(1, 'at least one source is required'),
  })).min(1),
});
export type LetterContentT = z.infer<typeof LetterContent>;

export function loadLetters(dir = 'content/letters'): LetterContentT[] {
  return readdirSync(dir).filter(f => f.endsWith('.yaml')).sort().map(f => {
    const result = LetterContent.safeParse(parse(readFileSync(path.join(dir, f), 'utf8')));
    if (!result.success) throw new Error(`${f}: ${JSON.stringify(result.error.issues, null, 2)}`);
    return result.data;
  });
}

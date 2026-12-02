import { z } from 'zod';

export const VOCAB = {
  class: ['grotesque', 'neo-grotesque', 'humanist', 'geometric', 'transitional', 'didone', 'old-style', 'slab', 'monospace', 'script'],
  aStorey: ['single-storey', 'double-storey'],
  gStorey: ['single-storey', 'double-storey'],
  terminals: ['flat', 'rounded', 'angled', 'ball'],
  apertures: ['open', 'closed'],
  contrast: ['low', 'moderate', 'high'],
} as const;

export const ROLES = ['display', 'heading', 'text', 'ui', 'code'] as const;

const httpsUrl = z.string().url().refine(u => u.startsWith('https://'), 'must be https');
const sources = z.array(httpsUrl).min(1, 'at least one source is required');
const tag = <T extends readonly [string, ...string[]]>(v: T) => z.enum(v).nullable();

export const TypefaceContent = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(1),
  plateNumber: z.number().int().positive(),
  fieldColour: z.enum(['terracotta', 'olive']).nullable(),
  fontFile: z.string().min(1),            // relative to public/
  licence: z.object({ name: z.literal('SIL Open Font License 1.1'), file: z.string().min(1) }),
  designers: z.array(z.object({ name: z.string().min(1), role: z.string().min(1), sources })),
  foundry: z.object({ name: z.string().min(1), sources }).nullable(),
  released: z.object({ year: z.number().int().min(1400).max(2100), sources }).nullable(),
  story: z.array(z.object({ text: z.string().min(1), sources })),
  tags: z.object({
    class: tag(VOCAB.class), aStorey: tag(VOCAB.aStorey), gStorey: tag(VOCAB.gStorey),
    terminals: tag(VOCAB.terminals), apertures: tag(VOCAB.apertures), contrast: tag(VOCAB.contrast),
  }),
  specimenWords: z.array(z.object({
    text: z.string().min(1), wght: z.number(), axes: z.record(z.string(), z.number()).default({}),
  })).min(1),
  getIt: z.object({ label: z.string().min(1), url: httpsUrl }),
  usage: z.array(z.object({
    project: z.string().min(1), credit: z.string().min(1), sourceUrl: httpsUrl,
    artworkYear: z.number().int().nullable(), addedOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    image: z.string().min(1), identification: z.string().min(1),
  })).default([]),
  // Jobs this typeface is approved for. "sourced" needs a source; "inferred" is our own judgement from measurement.
  roles: z.array(z.object({
    role: z.enum(ROLES), basis: z.enum(['sourced', 'inferred']), sources: z.array(httpsUrl).default([]),
  }).refine(r => r.basis === 'inferred' || r.sources.length > 0, 'a sourced role needs at least one source'))
    .default([])
    .refine(rs => new Set(rs.map(r => r.role)).size === rs.length, 'a role may be listed only once'),
  pairings: z.array(z.object({ slug: z.string(), reason: z.string().min(1) })).default([]),
});
export type TypefaceContentT = z.infer<typeof TypefaceContent>;

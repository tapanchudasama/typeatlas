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

export const PAIRING_REASONS = ['shared-structure', 'shared-character', 'contrast-of-role', 'missing-coverage', 'mono-for-code'] as const;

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
  // One glyph with its parts named and, optionally, placed: a point ON the glyph in font units (x from the
  // glyph's left origin, y up from the baseline) and which side its label sits on. Each note is sourced.
  anatomy: z.object({
    glyph: z.string().refine(g => [...g].length === 1, 'exactly one character'),
    title: z.string().min(1),
    notes: z.array(z.object({
      term: z.string().min(1), text: z.string().min(1),
      at: z.object({ x: z.number(), y: z.number() }).optional(),
      side: z.enum(['left', 'right']).default('right'),
      sources,
    })).min(1),
  }).nullable().default(null),
  // Jobs this typeface is approved for. "sourced" needs a source; "inferred" is our own judgement from measurement.
  roles: z.array(z.object({
    role: z.enum(ROLES), basis: z.enum(['sourced', 'inferred']), sources: z.array(httpsUrl).default([]),
  }).refine(r => r.basis === 'inferred' || r.sources.length > 0, 'a sourced role needs at least one source'))
    .default([])
    .refine(rs => new Set(rs.map(r => r.role)).size === rs.length, 'a role may be listed only once'),
  // Pairings this typeface leads: it is the heading face (kind "text") or the text face (kind "code").
  // The partner page shows the same pairing from its side. A pairing is published only with its own written sample.
  pairings: z.array(z.object({
    with: z.string().regex(/^[a-z0-9-]+$/),
    kind: z.enum(['text', 'code']),
    reason: z.enum(PAIRING_REASONS),
    basis: z.enum(['principle', 'convention']),
    sample: z.object({ heading: z.string().min(1), text: z.string().min(1), code: z.string().min(1).optional() }),
  }).refine(p => (p.kind === 'code') === (p.sample.code !== undefined), 'a code sample is needed for, and only for, a code pairing'))
    .default([])
    .refine(ps => new Set(ps.map(p => p.with)).size === ps.length, 'a partner may be listed only once'),
});
export type TypefaceContentT = z.infer<typeof TypefaceContent>;

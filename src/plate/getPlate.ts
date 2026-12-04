import { asc, eq, ne, sql } from 'drizzle-orm';
import type { Db } from '@/db/client';
import { collections as collectionsTable, fieldnotes, typefaces } from '@/db/schema';
import { publicUrl } from '@/media/publicUrl';
import { published, toSummary, type FnSummary } from '@/fieldnotes/summary';
import { VOCAB, type TypefaceContentT } from '@/content/schema';
import type { MeasuredFacts } from '@/fonts/measure';
import { scorePairing, type Score } from '@/pairing/score';

export type TagKey = keyof typeof VOCAB;
export type PairingFace = { slug: string; name: string; cls: string | null; fontUrl: string; wght: { min: number; max: number } | null; xHeightEm: number };
export type PairingView = {
  kind: 'text' | 'code';
  main: PairingFace;        // the heading face (kind "text") or the text face (kind "code")
  secondary: PairingFace;   // the text face (kind "text") or the code face (kind "code")
  reason: TypefaceContentT['pairings'][number]['reason']; basis: TypefaceContentT['pairings'][number]['basis'];
  sample: TypefaceContentT['pairings'][number]['sample'];
  score: Score;
};

export type PlateView = {
  slug: string; name: string; plateNumber: number; fieldColour: 'terracotta' | 'olive' | null;
  fontUrl: string; licence: { name: string; url: string };
  credits: Pick<TypefaceContentT, 'designers' | 'foundry' | 'released'>;
  story: TypefaceContentT['story']; tags: Record<TagKey, string | null>; measured: MeasuredFacts;
  specimenWords: TypefaceContentT['specimenWords']; getIt: TypefaceContentT['getIt'];
  usage: FnSummary[];   // fieldnotes that verifiably show this typeface
  roles: TypefaceContentT['roles'];
  anatomy: (NonNullable<TypefaceContentT['anatomy']> & {
    metrics: { unitsPerEm: number; ascender: number; descender: number; capHeight: number; xHeight: number; advance: number };
  }) | null;
  pairings: PairingView[];
  collections: { slug: string; title: string }[];   // collections in Explore that include it
  similar: { slug: string; name: string; shared: string[]; fontUrl: string; wght: { min: number; max: number } | null }[];
};

export { publicUrl };

function sharedTags(a: TypefaceContentT['tags'], b: TypefaceContentT['tags']) {
  return (Object.keys(VOCAB) as TagKey[]).filter(k => a[k] !== null && a[k] === b[k]);
}

type Row = typeof typefaces.$inferSelect;
type Other = Pick<Row, 'slug' | 'name' | 'content'> & { measured: Omit<MeasuredFacts, 'glyphs'> };
const EVIDENCE_RANK = { sourced: 0, 'partly sourced': 1, inferred: 2 } as const;

function faceOf(r: Other): PairingFace & { roles: TypefaceContentT['roles'] } {
  const wght = r.measured.axes.find(a => a.tag === 'wght');
  return {
    slug: r.slug, name: r.name, cls: r.content.tags.class, roles: r.content.roles, fontUrl: publicUrl(r.content.fontFile),
    wght: wght ? { min: wght.min, max: wght.max } : null,
    xHeightEm: Math.round((r.measured.xHeight / r.measured.unitsPerEm) * 1000) / 1000,
  };
}

function pairingsFor(self: Other, others: Other[]): PairingView[] {
  const partnerName = (p: PairingView) => (p.main.slug === self.slug ? p.secondary.name : p.main.name);
  const bySlug = new Map([self, ...others].map(r => [r.slug, r]));
  const pairs: { lead: Other; p: TypefaceContentT['pairings'][number] }[] = [
    ...self.content.pairings.map(p => ({ lead: self, p })),
    ...others.flatMap(o => o.content.pairings.filter(p => p.with === self.slug).map(p => ({ lead: o, p }))),
  ];
  return pairs.flatMap(({ lead, p }) => {
    const partner = bySlug.get(p.with);
    if (!partner) return [];
    const [main, secondary] = [faceOf(lead), faceOf(partner)];
    const score = scorePairing(main, secondary, p.kind);
    const strip = (f: typeof main): PairingFace => ({ slug: f.slug, name: f.name, cls: f.cls, fontUrl: f.fontUrl, wght: f.wght, xHeightEm: f.xHeightEm });
    return [{ kind: p.kind, main: strip(main), secondary: strip(secondary), reason: p.reason, basis: p.basis, sample: p.sample, score }];
  }).sort((a, b) => b.score.total - a.score.total
    || EVIDENCE_RANK[a.score.evidence] - EVIDENCE_RANK[b.score.evidence]
    || partnerName(a).localeCompare(partnerName(b)));
}

export async function getPlate(db: Db, slug: string, now = new Date()): Promise<PlateView | null> {
  const [row] = await db.select().from(typefaces).where(eq(typefaces.slug, slug));
  if (!row) return null;
  // Other typefaces only need their content and summary facts, not their full glyph lists.
  const others: Other[] = await db.select({
    slug: typefaces.slug, name: typefaces.name, content: typefaces.content,
    measured: sql<Omit<MeasuredFacts, 'glyphs'>>`${typefaces.measured} - 'glyphs'`,
  }).from(typefaces).where(ne(typefaces.slug, slug));
  const c = row.content;
  const notes = (await db.select().from(fieldnotes)).map(r => r.content);

  const similar = others.flatMap(o => {
    const shared = sharedTags(c.tags, o.content.tags);
    const sameMono = o.measured.isMonospace === row.measured.isMonospace;
    const hit = shared.includes('class') || (sameMono && shared.length >= 1);
    const { fontUrl, wght } = faceOf(o);
    return hit ? [{ slug: o.slug, name: o.name, shared, fontUrl, wght }] : [];
  }).sort((a, b) => b.shared.length - a.shared.length || a.name.localeCompare(b.name));

  return {
    slug: row.slug, name: row.name, plateNumber: row.plateNumber, fieldColour: c.fieldColour,
    fontUrl: publicUrl(c.fontFile),
    licence: { name: c.licence.name, url: publicUrl(c.licence.file) },
    credits: { designers: c.designers, foundry: c.foundry, released: c.released },
    story: c.story, tags: c.tags, measured: row.measured,
    specimenWords: c.specimenWords, getIt: c.getIt,
    usage: (() => {
      const { entries, ref } = published(notes, now);
      return entries.filter(f => f.typography?.typeface === slug).sort((a, b) => b.number - a.number).map(f => toSummary(f, ref(f.issue)));
    })(),
    roles: c.roles,
    anatomy: (() => {
      const g = c.anatomy && row.measured.glyphs.find(x => x.char === c.anatomy!.glyph);
      if (!c.anatomy || !g) return null;
      const m = row.measured;
      return { ...c.anatomy, metrics: { unitsPerEm: m.unitsPerEm, ascender: m.ascender, descender: m.descender, capHeight: m.capHeight, xHeight: m.xHeight, advance: g.advance } };
    })(),
    pairings: pairingsFor(row, others),
    collections: (await db.select().from(collectionsTable).orderBy(asc(collectionsTable.position)))
      .filter(r => r.content.members.includes(row.slug)).map(r => ({ slug: r.slug, title: r.content.title })),
    similar,
  };
}

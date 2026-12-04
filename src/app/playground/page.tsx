import type { Metadata } from 'next';
import { asc } from 'drizzle-orm';
import { getDb } from '@/db/client';
import { typefaces } from '@/db/schema';
import { publicUrl } from '@/media/publicUrl';
import { Playground, type PgFont } from '@/playground/Playground';
import { familyOf, parsePg } from '@/playground/state';

export const metadata: Metadata = { title: 'Playground — Typeatlas', description: 'Set your own text in the catalogue typefaces, side by side.' };
export const dynamic = 'force-dynamic';

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function Page({ searchParams }: Props) {
  const rows = await (await getDb()).select().from(typefaces).orderBy(asc(typefaces.plateNumber));
  const fonts: PgFont[] = rows.map(r => ({
    slug: r.slug, name: r.name, axes: r.measured.axes,
    measured: { axes: r.measured.axes, glyphs: r.measured.glyphs, unitsPerEm: r.measured.unitsPerEm, ascender: r.measured.ascender, descender: r.measured.descender, capHeight: r.measured.capHeight, xHeight: r.measured.xHeight },
  }));
  const faces = rows.map(r => {
    const w = r.measured.axes.find(a => a.tag === 'wght');
    return `@font-face{font-family:'${familyOf(r.slug)}';src:url('${publicUrl(r.content.fontFile)}') format('truetype');font-weight:${w ? `${w.min} ${w.max}` : 'normal'};font-display:swap}`;
  }).join('');
  const sp = await searchParams;
  const q = new URLSearchParams(Object.entries(sp).flatMap(([k, v]) => (typeof v === 'string' ? [[k, v]] : Array.isArray(v) ? [[k, v[0]]] : [])));
  const initial = parsePg(q.toString(), fonts.map(f => ({ slug: f.slug, axes: f.axes })));
  return (<><style>{faces}</style><Playground fonts={fonts} initial={initial} /></>);
}

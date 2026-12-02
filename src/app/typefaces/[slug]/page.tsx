import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDb } from '@/db/client';
import { getPlate } from '@/plate/getPlate';
import { parseState } from '@/tester/urlState';
import { Plate } from '@/plate/Plate';

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

function toQuery(sp: Record<string, string | string[] | undefined>) {
  const q = new URLSearchParams();
  for (const [k, v] of Object.entries(sp)) if (v !== undefined) q.set(k, Array.isArray(v) ? v[0] : v);
  return q.toString();
}

export default async function Page({ params, searchParams }: Props) {
  const { slug } = await params;
  const view = await getPlate(await getDb(), slug);
  if (!view) notFound();
  const tester = parseState(toQuery(await searchParams), view.measured.axes, view.measured.features);
  return <Plate view={view} tester={tester} />;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const view = await getPlate(await getDb(), slug);
  return { title: view ? `${view.name} · Typeface No. ${view.plateNumber} — Typeatlas` : 'Not found — Typeatlas' };
}

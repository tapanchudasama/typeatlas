import type { Metadata } from 'next';
import { getDb } from '@/db/client';
import { listFieldnotes } from '@/fieldnotes/getFieldnotes';
import { Landing } from '@/fieldnotes/Landing';

export const metadata: Metadata = { title: 'Fieldnotes — Typeatlas', description: 'Typography, observed in the world.' };
// Read on each request, so a re-seed shows up without a redeploy (like the other pages).
export const dynamic = 'force-dynamic';

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function Page({ searchParams }: Props) {
  const sp = await searchParams;
  const page = Number.parseInt(one(sp.page) ?? '', 10);
  const data = await listFieldnotes(await getDb(), { category: one(sp.category) ?? null, page: Number.isFinite(page) ? page : 1 });
  return <Landing data={data} />;
}

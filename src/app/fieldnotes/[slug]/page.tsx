import type { Metadata } from 'next';
import { cache } from 'react';
import { notFound } from 'next/navigation';
import { getDb } from '@/db/client';
import { getFieldnote } from '@/fieldnotes/getFieldnotes';
import { Entry } from '@/fieldnotes/Entry';

// The page and its metadata both need the entry; cache() makes that one read per request.
const load = cache(async (slug: string) => getFieldnote(await getDb(), slug));
export const dynamic = 'force-dynamic';
type Props = { params: Promise<{ slug: string }> };

export default async function Page({ params }: Props) {
  const view = await load((await params).slug);
  if (!view) notFound();
  return <Entry view={view} />;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const view = await load((await params).slug);
  return { title: view ? `${view.title} · Fieldnote No. ${view.number} — Typeatlas` : 'Not found — Typeatlas' };
}

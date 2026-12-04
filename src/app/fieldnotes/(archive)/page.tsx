import type { Metadata } from 'next';
import { getDb } from '@/db/client';
import { listFieldnotes } from '@/fieldnotes/getFieldnotes';
import { Landing } from '@/fieldnotes/Landing';

export const metadata: Metadata = { title: 'Fieldnotes — Typeatlas', description: 'Typography, observed in the world.' };
// Read on each request, so a re-seed shows up without a redeploy.
export const dynamic = 'force-dynamic';

export default async function Page() {
  const { featured, items } = await listFieldnotes(await getDb());
  return <Landing featured={featured} items={items} />;
}

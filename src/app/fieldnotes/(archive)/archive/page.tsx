import type { Metadata } from 'next';
import { getDb } from '@/db/client';
import { archive } from '@/fieldnotes/getFieldnotes';
import { Archive } from '@/fieldnotes/Archive';

export const metadata: Metadata = { title: 'Fieldnotes archive — Typeatlas', description: 'Every past issue of Fieldnotes.' };
export const dynamic = 'force-dynamic';

export default async function Page() {
  return <Archive issues={await archive(await getDb())} />;
}

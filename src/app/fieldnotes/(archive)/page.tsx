import type { Metadata } from 'next';
import { getDb } from '@/db/client';
import { archive, currentIssue } from '@/fieldnotes/getFieldnotes';
import { Landing } from '@/fieldnotes/Landing';

export const metadata: Metadata = { title: 'Fieldnotes — Typeatlas', description: 'Typography, observed in the world.' };
// Read on each request, so the new month's issue appears on the 1st without a redeploy.
export const dynamic = 'force-dynamic';

export default async function Page() {
  const db = await getDb();
  const now = new Date();
  const [current, past] = await Promise.all([currentIssue(db, now), archive(db, now)]);
  return <Landing current={current} hasArchive={past.length > 0} />;
}

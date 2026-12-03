import type { Metadata } from 'next';
import { getDb } from '@/db/client';
import { listStories } from '@/stories/getStories';
import { StoryList } from '@/stories/Story';

export const metadata: Metadata = { title: 'Stories — Typeatlas' };

// Read on each request, so a re-seed shows up without a redeploy (like the other pages).
export const dynamic = 'force-dynamic';

export default async function Page() {
  return <StoryList stories={await listStories(await getDb())} />;
}

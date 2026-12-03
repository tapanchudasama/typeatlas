import type { Metadata } from 'next';
import { cache } from 'react';
import { notFound } from 'next/navigation';
import { getDb } from '@/db/client';
import { getStory } from '@/stories/getStories';
import { StoryArticle } from '@/stories/Story';

const load = cache(async (slug: string) => getStory(await getDb(), slug));
type Props = { params: Promise<{ slug: string }> };

// Read on each request, so a re-seed shows up without a redeploy (like the other pages).
export const dynamic = 'force-dynamic';

export default async function Page({ params }: Props) {
  const story = await load((await params).slug);
  if (!story) notFound();
  return <StoryArticle story={story} />;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const story = await load((await params).slug);
  return story ? { title: `${story.title} — Typeatlas`, description: story.standfirst } : { title: 'Not found — Typeatlas' };
}

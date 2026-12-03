import { pgTable, text, integer, jsonb, timestamp } from 'drizzle-orm/pg-core';
import type { TypefaceContentT } from '@/content/schema';
import type { MeasuredFacts } from '@/fonts/measure';
import type { LetterContentT } from '@/content/letter';
import type { StoryT } from '@/content/story';

export const letters = pgTable('letters', {
  slug: text('slug').primaryKey(),
  week: text('week').notNull(),
  typeface: text('typeface').notNull(),
  content: jsonb('content').$type<LetterContentT>().notNull(),
});

export const typefaces = pgTable('typefaces', {
  slug: text('slug').primaryKey(),
  plateNumber: integer('plate_number').notNull().unique(),
  name: text('name').notNull(),
  content: jsonb('content').$type<TypefaceContentT>().notNull(),
  measured: jsonb('measured').$type<MeasuredFacts>().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const stories = pgTable('stories', {
  slug: text('slug').primaryKey(),
  published: text('published').notNull(),
  content: jsonb('content').$type<StoryT>().notNull(),
});

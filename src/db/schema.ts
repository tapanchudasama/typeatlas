import { pgTable, text, integer, jsonb, timestamp } from 'drizzle-orm/pg-core';
import type { TypefaceContentT } from '@/content/schema';
import type { MeasuredFacts } from '@/fonts/measure';
import type { FieldnoteContentT } from '@/content/fieldnote';
import type { CollectionContentT } from '@/content/collection';

export const typefaces = pgTable('typefaces', {
  slug: text('slug').primaryKey(),
  plateNumber: integer('plate_number').notNull().unique(),
  name: text('name').notNull(),
  content: jsonb('content').$type<TypefaceContentT>().notNull(),
  measured: jsonb('measured').$type<MeasuredFacts>().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const fieldnotes = pgTable('fieldnotes', {
  slug: text('slug').primaryKey(),
  number: integer('number').notNull().unique(),
  category: text('category').notNull(),
  added: text('added').notNull(),
  content: jsonb('content').$type<FieldnoteContentT>().notNull(),
});

export const collections = pgTable('collections', {
  slug: text('slug').primaryKey(),
  position: integer('position').notNull(),
  content: jsonb('content').$type<CollectionContentT>().notNull(),
});

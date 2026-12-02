import { describe, it, expect } from 'vitest';
import { migrate } from '@/db/client';
import { createDb } from '@/db/local';
import { seed } from '@/db/seed';
import { getPlate } from '@/plate/getPlate';
import { loadTypefaces } from '@/content/load';

// The product promise: every typeface page offers at least two pairings, best first.
describe('published pairings', () => {
  it('gives every typeface at least two, sorted by score', async () => {
    const db = createDb('memory://'); await migrate(db); await seed(db);
    for (const t of loadTypefaces()) {
      const view = (await getPlate(db, t.slug))!;
      expect(view.pairings.length, `${t.slug} pairings`).toBeGreaterThanOrEqual(2);
      const totals = view.pairings.map(p => p.score.total);
      expect(totals, `${t.slug} order`).toEqual([...totals].sort((a, b) => b - a));
    }
  });
});

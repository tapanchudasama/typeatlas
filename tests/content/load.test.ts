import { describe, it, expect } from 'vitest';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { loadTypefaces } from '@/content/load';

describe('loadTypefaces', () => {
  it('loads the real Fraunces content', () => {
    const all = loadTypefaces();
    expect(all.map(t => t.slug)).toContain('fraunces');
  });
  it('names the file when content is invalid', () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'ta-'));
    writeFileSync(path.join(dir, 'broken.yaml'), 'slug: Not Valid\n');
    expect(() => loadTypefaces(dir)).toThrow(/broken\.yaml/);
  });
});

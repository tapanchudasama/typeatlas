# Fraunces Plate (first vertical slice) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship one complete Typeface plate, `/typefaces/fraunces`, built from real repo content, a real hosted font file and facts measured from that file, with a working tester and glyph inspector.

**Architecture:** Content (YAML per Typeface) and font files live in the repo. An ingest step reads each font file with `fontkit`, measures facts (axes, features, metrics, coverage, per-glyph data), validates content with `zod`, and seeds Postgres through Drizzle. The Next.js App Router renders the plate as a server component from the DB. The tester and glyph inspector are client components driven only by the measured facts. Their state lives in the URL.

**Tech Stack:** Next.js (App Router, TypeScript), pnpm, Postgres via PGlite in development (`@electric-sql/pglite`, no Docker needed), Drizzle ORM, `fontkit`, `zod`, `yaml`, Vitest, Testing Library, jsdom.

**Spec:** `docs/proposal.md` (§2 identity, §4 plate, §5 Playground, §6 Characteristics), `CONTEXT.md` (vocabulary), `docs/adr/0001-*.md`, `docs/adr/0002-*.md`, `docs/mockups/plate.html` (visual reference).

## Global Constraints

- Vocabulary: use `CONTEXT.md` terms in code and copy. A Typeface page is a **Plate**. Say "Get it", never "Buy".
- Never invent history, credits or dates. Any historical or credit field without a verified source is `null` and renders as "Source needed".
- Every history claim carries at least one source URL. Content without a source fails validation.
- Tagged Characteristics come only from the closed vocabulary in `proposal.md` §6. Unreviewed tags are `null` and render as "Awaiting review".
- Measured facts come only from the font file. They are never typed by hand into YAML.
- No fake controls: the tester renders a control only if the font file contains that axis or feature.
- Fonts are hosted by us under OFL. The OFL licence text ships next to each font file.
- No accounts, no uploads, no admin (ADR 0002). The outbound "Get it" link is the only commerce (ADR 0001).
- Script coverage: Latin only.
- Palette, exact values: Paper `#EFE8DA`, Paper 2 `#E6DDCB`, Ink `#15130F`, Ink 2 `#4A453C`, Terracotta `#B4532A` (large type, graphics), Terracotta field `#A3471F` (hero backgrounds), Olive `#6B6B3A`, Vermilion `#E0412B` (lines, large text, underlines only; never small text), Cobalt `#2340A8`.
- Site typefaces: Fraunces (display), Inter Tight (UI), JetBrains Mono (annotations), self-hosted, not from a font CDN.
- Animation respects `prefers-reduced-motion: reduce`.
- Every control is keyboard-operable and labelled.

## Review Focus

1. **Hand-edited share URLs** (`?wght=abc`, `?wght=5000`, an unknown axis such as `?XXXX=3`). Expect bad values clamped to the axis range or ignored, never a crash and never a value outside the font's range. Test in Task 6.
2. **Out-of-range numbers typed into the number fields** (size `-5`, tracking `9999`, empty field). Expect clamping on blur and the sample still rendering. Test in Task 6.
3. **The visitor deletes all the sample text.** Expect the area to stay editable, with a visible placeholder and nothing collapsing. Test in Task 6.
4. **An unknown slug** (`/typefaces/nope`). Expect a real 404, not a crash or an empty plate. Test in Task 8.
5. **A Typeface with no Usage and null credits.** Expect honest empty states ("No verified Usage yet", "Source needed"), never invented filler. Test in Task 8.

---

## File Structure

```
typeatlas/
  content/
    typefaces/fraunces.yaml          # editorial content (story, sources, tags, field colour, get-it link)
  public/fonts/
    fraunces/Fraunces[SOFT,WONK,opsz,wght].ttf
    fraunces/OFL.txt
    inter-tight/InterTight[wght].ttf
    inter-tight/OFL.txt
    jetbrains-mono/JetBrainsMono[wght].ttf
    jetbrains-mono/OFL.txt
  src/
    content/schema.ts                # zod schema for Typeface YAML + controlled vocabulary
    content/load.ts                  # read + validate YAML
    fonts/measure.ts                 # fontkit -> MeasuredFacts
    db/schema.ts                     # drizzle tables
    db/client.ts                     # PGlite + drizzle instance
    db/seed.ts                       # content + measured facts -> DB
    plate/getPlate.ts                # DB -> PlateView
    tester/urlState.ts               # parse/serialise/clamp tester state
    tester/Tester.tsx                # client component
    glyphs/GlyphInspector.tsx        # client component
    plate/sections.tsx               # header, nav, story, specimen, characteristics, specs, usage, related, get-it
    plate/Plate.tsx                  # assembles the sections + tester + inspector
    plate/contrast.ts                # WCAG contrast for field colours
    app/layout.tsx, app/page.tsx, app/globals.css, app/fonts.css
    app/typefaces/[slug]/page.tsx
    app/typefaces/[slug]/not-found.tsx
  scripts/fetch-fonts.sh             # downloads OFL fonts from google/fonts
  tests/ ...                         # mirrors src/
```

One responsibility per file. The ingest (`fonts/measure.ts`, `content/*`, `db/seed.ts`) is independent of the UI. The UI consumes only `PlateView`.

---

### Task 1: Scaffold the app, the test runner and the fonts

**Files:**
- Create: the Next.js app at the repo root, `vitest.config.ts`, `tests/setup.ts`, `tests/smoke.test.ts`, `scripts/fetch-fonts.sh`, `.gitignore` additions

**Interfaces:**
- Produces: `pnpm test` runs Vitest. The font files exist at the paths in File Structure.

- [ ] **Step 1: Initialise git and scaffold Next.js into the existing folder** (it already contains `CONTEXT.md` and `docs/`)

```bash
cd typeatlas
git init -b main
pnpm dlx create-next-app@latest . --ts --app --src-dir --eslint --no-tailwind --import-alias "@/*" --use-pnpm --yes
```
Expected: the app files are created and `CONTEXT.md` and `docs/` are untouched. If create-next-app refuses a non-empty directory, scaffold into `/tmp/ta-scaffold` and copy everything except `.git` into the repo.

- [ ] **Step 2: Install the dependencies**

```bash
pnpm add drizzle-orm @electric-sql/pglite fontkit zod yaml
pnpm add -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/user-event @testing-library/jest-dom @types/fontkit tsx
```

- [ ] **Step 3: Configure Vitest**

`vitest.config.ts`:
```ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@': path.resolve(__dirname, 'src') } },
  test: { environment: 'node', setupFiles: ['tests/setup.ts'], include: ['tests/**/*.test.{ts,tsx}'] },
});
```
`tests/setup.ts`:
```ts
import '@testing-library/jest-dom/vitest';
```
In `package.json` scripts add `"test": "vitest run"`, `"seed": "tsx src/db/seed.ts"`, `"fonts": "bash scripts/fetch-fonts.sh"`.

- [ ] **Step 4: Write the font fetch script**

`scripts/fetch-fonts.sh`:
```bash
#!/usr/bin/env bash
set -euo pipefail
BASE="https://raw.githubusercontent.com/google/fonts/main/ofl"
fetch() { # family-dir  file  dest-dir
  mkdir -p "public/fonts/$3"
  curl -fsSL "$BASE/$1/$(printf %s "$2" | sed 's/\[/%5B/g; s/\]/%5D/g')" -o "public/fonts/$3/$2"
  curl -fsSL "$BASE/$1/OFL.txt" -o "public/fonts/$3/OFL.txt"
}
fetch fraunces      'Fraunces[SOFT,WONK,opsz,wght].ttf' fraunces
fetch intertight    'InterTight[wght].ttf'              inter-tight
fetch jetbrainsmono 'JetBrainsMono[wght].ttf'           jetbrains-mono
echo "fonts ok"
```
Run: `pnpm fonts`
Expected: `fonts ok` and six non-empty files. If a 404 appears, check the current file name in https://github.com/google/fonts/tree/main/ofl/<family> and update the script. Don't substitute a different font.

- [ ] **Step 5: Write the smoke test**

`tests/smoke.test.ts`:
```ts
import { existsSync, statSync } from 'node:fs';
import { describe, it, expect } from 'vitest';

const files = [
  'public/fonts/fraunces/Fraunces[SOFT,WONK,opsz,wght].ttf',
  'public/fonts/fraunces/OFL.txt',
  'public/fonts/inter-tight/InterTight[wght].ttf',
  'public/fonts/jetbrains-mono/JetBrainsMono[wght].ttf',
];
describe('fonts are present', () => {
  it.each(files)('%s exists and is non-empty', f => {
    expect(existsSync(f)).toBe(true);
    expect(statSync(f).size).toBeGreaterThan(1000);
  });
});
```

- [ ] **Step 6: Run the tests**

Run: `pnpm test`
Expected: 4 passed.

- [ ] **Step 7: Commit**

Add `.data/` (the PGlite directory) to `.gitignore`.
```bash
git add -A && git commit -m "chore: scaffold Next.js app, vitest and OFL fonts"
```

---
### Task 2: Content schema, controlled vocabulary and loader

**Files:**
- Create: `src/content/schema.ts`, `src/content/load.ts`, `content/typefaces/fraunces.yaml`
- Test: `tests/content/schema.test.ts`, `tests/content/load.test.ts`

**Interfaces:**
- Produces: `VOCAB` (the closed tag lists), `TypefaceContent` (zod schema), `type TypefaceContentT = z.infer<typeof TypefaceContent>`, `loadTypefaces(dir = 'content/typefaces'): TypefaceContentT[]` (throws with the file name and zod issues on invalid content)

- [ ] **Step 1: Write the failing schema tests**

`tests/content/schema.test.ts`:
```ts
import { describe, it, expect } from 'vitest';
import { TypefaceContent } from '@/content/schema';

const valid = {
  slug: 'fraunces', name: 'Fraunces', plateNumber: 14, fieldColour: 'olive',
  fontFile: 'fonts/fraunces/Fraunces[SOFT,WONK,opsz,wght].ttf',
  licence: { name: 'SIL Open Font License 1.1', file: 'fonts/fraunces/OFL.txt' },
  designers: [], foundry: null, released: null, story: [],
  tags: { class: null, aStorey: null, gStorey: null, terminals: null, apertures: null, contrast: null },
  specimenWords: [{ text: 'Handgloves', wght: 400 }],
  getIt: { label: 'Source on GitHub', url: 'https://github.com/google/fonts/tree/main/ofl/fraunces' },
};

describe('TypefaceContent', () => {
  it('accepts content with unknown credits left null', () => {
    expect(TypefaceContent.parse(valid).foundry).toBeNull();
  });
  it('rejects a story claim with no sources', () => {
    const bad = { ...valid, story: [{ text: 'Designed in 1900.', sources: [] }] };
    expect(() => TypefaceContent.parse(bad)).toThrow();
  });
  it('rejects a designer without a source', () => {
    const bad = { ...valid, designers: [{ name: 'Someone', role: 'Design', sources: [] }] };
    expect(() => TypefaceContent.parse(bad)).toThrow();
  });
  it('rejects a tag outside the controlled vocabulary', () => {
    const bad = { ...valid, tags: { ...valid.tags, terminals: 'spiky' } };
    expect(() => TypefaceContent.parse(bad)).toThrow();
  });
  it('rejects a non-https get-it link', () => {
    expect(() => TypefaceContent.parse({ ...valid, getIt: { label: 'x', url: 'javascript:alert(1)' } })).toThrow();
  });
  it('defaults usage and pairings to empty lists', () => {
    const p = TypefaceContent.parse(valid);
    expect(p.usage).toEqual([]);
    expect(p.pairings).toEqual([]);
  });
});
```

- [ ] **Step 2: Run them to confirm they fail**

Run: `pnpm test tests/content/schema.test.ts`
Expected: FAIL, "Cannot find module '@/content/schema'".

- [ ] **Step 3: Implement the schema**

`src/content/schema.ts`:
```ts
import { z } from 'zod';

export const VOCAB = {
  class: ['grotesque', 'neo-grotesque', 'humanist', 'geometric', 'transitional', 'didone', 'old-style', 'slab', 'monospace', 'script'],
  aStorey: ['single-storey', 'double-storey'],
  gStorey: ['single-storey', 'double-storey'],
  terminals: ['flat', 'rounded', 'angled', 'ball'],
  apertures: ['open', 'closed'],
  contrast: ['low', 'moderate', 'high'],
} as const;

const httpsUrl = z.string().url().refine(u => u.startsWith('https://'), 'must be https');
const sources = z.array(httpsUrl).min(1, 'at least one source is required');
const tag = <T extends readonly [string, ...string[]]>(v: T) => z.enum(v).nullable();

export const TypefaceContent = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(1),
  plateNumber: z.number().int().positive(),
  fieldColour: z.enum(['terracotta', 'olive']).nullable(),
  fontFile: z.string().min(1),            // relative to public/
  licence: z.object({ name: z.literal('SIL Open Font License 1.1'), file: z.string().min(1) }),
  designers: z.array(z.object({ name: z.string().min(1), role: z.string().min(1), sources })),
  foundry: z.object({ name: z.string().min(1), sources }).nullable(),
  released: z.object({ year: z.number().int().min(1400).max(2100), sources }).nullable(),
  story: z.array(z.object({ text: z.string().min(1), sources })),
  tags: z.object({
    class: tag(VOCAB.class), aStorey: tag(VOCAB.aStorey), gStorey: tag(VOCAB.gStorey),
    terminals: tag(VOCAB.terminals), apertures: tag(VOCAB.apertures), contrast: tag(VOCAB.contrast),
  }),
  specimenWords: z.array(z.object({
    text: z.string().min(1), wght: z.number(), axes: z.record(z.string(), z.number()).default({}),
  })).min(1),
  getIt: z.object({ label: z.string().min(1), url: httpsUrl }),
  usage: z.array(z.object({
    project: z.string().min(1), credit: z.string().min(1), sourceUrl: httpsUrl,
    artworkYear: z.number().int().nullable(), addedOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    image: z.string().min(1), identification: z.string().min(1),
  })).default([]),
  pairings: z.array(z.object({ slug: z.string(), reason: z.string().min(1) })).default([]),
});
export type TypefaceContentT = z.infer<typeof TypefaceContent>;
```

- [ ] **Step 4: Run the schema tests**

Run: `pnpm test tests/content/schema.test.ts`
Expected: 6 passed.

- [ ] **Step 5: Write the Fraunces content file.** Every credit and history field stays `null` or empty. Task 9 fills them from sources.

`content/typefaces/fraunces.yaml`:
```yaml
slug: fraunces
name: Fraunces
plateNumber: 14
fieldColour: olive
fontFile: fonts/fraunces/Fraunces[SOFT,WONK,opsz,wght].ttf
licence: { name: SIL Open Font License 1.1, file: fonts/fraunces/OFL.txt }
designers: []
foundry: null
released: null
story: []
tags: { class: null, aStorey: null, gStorey: null, terminals: null, apertures: null, contrast: null }
specimenWords:
  - { text: Quixotic, wght: 100, axes: { opsz: 144 } }
  - { text: Handgloves, wght: 400, axes: { opsz: 144, WONK: 1 } }
  - { text: Bramble, wght: 900, axes: { opsz: 144, SOFT: 100 } }
  - { text: Rag & bone, wght: 400, axes: { opsz: 9 } }
getIt: { label: Source on GitHub, url: https://github.com/google/fonts/tree/main/ofl/fraunces }
```

- [ ] **Step 6: Write the failing loader test**

`tests/content/load.test.ts`:
```ts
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
```

- [ ] **Step 7: Run it to confirm it fails**

Run: `pnpm test tests/content/load.test.ts`
Expected: FAIL, module not found.

- [ ] **Step 8: Implement the loader**

`src/content/load.ts`:
```ts
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
import { TypefaceContent, type TypefaceContentT } from './schema';

export function loadTypefaces(dir = 'content/typefaces'): TypefaceContentT[] {
  return readdirSync(dir).filter(f => f.endsWith('.yaml')).sort().map(f => {
    const result = TypefaceContent.safeParse(parse(readFileSync(path.join(dir, f), 'utf8')));
    if (!result.success) throw new Error(`${f}: ${JSON.stringify(result.error.issues, null, 2)}`);
    return result.data;
  });
}
```

- [ ] **Step 9: Run the content tests**

Run: `pnpm test tests/content`
Expected: 8 passed.

- [ ] **Step 10: Commit**

```bash
git add -A && git commit -m "feat: typeface content schema, controlled vocabulary and loader"
```

---

### Task 3: Measure facts from the font file

**Files:**
- Create: `src/fonts/measure.ts`
- Test: `tests/fonts/measure.test.ts`

**Interfaces:**
- Produces:
```ts
type Axis = { tag: string; name: string; min: number; max: number; default: number };
type GlyphFact = { char: string; codePoint: number; name: string; advance: number }; // advance in font units
type MeasuredFacts = {
  familyName: string; unitsPerEm: number; ascender: number; descender: number;
  capHeight: number; xHeight: number; xHeightRatio: number;   // xHeight / capHeight, 3 decimals
  axes: Axis[]; features: string[]; glyphCount: number; isMonospace: boolean;
  latin: { basic: boolean; extended: boolean }; glyphs: GlyphFact[];
};
function measureFont(filePath: string): MeasuredFacts;
```

- [ ] **Step 1: Write the failing tests against the real files**

`tests/fonts/measure.test.ts`:
```ts
import { describe, it, expect } from 'vitest';
import { measureFont } from '@/fonts/measure';

const FRAUNCES = 'public/fonts/fraunces/Fraunces[SOFT,WONK,opsz,wght].ttf';
const MONO = 'public/fonts/jetbrains-mono/JetBrainsMono[wght].ttf';

describe('measureFont', () => {
  const f = measureFont(FRAUNCES);
  it('reads the four Fraunces axes with their ranges', () => {
    const byTag = Object.fromEntries(f.axes.map(a => [a.tag, a]));
    expect(Object.keys(byTag).sort()).toEqual(['SOFT', 'WONK', 'opsz', 'wght']);
    expect([byTag.wght.min, byTag.wght.max]).toEqual([100, 900]);
    expect([byTag.opsz.min, byTag.opsz.max]).toEqual([9, 144]);
  });
  it('reads OpenType feature tags', () => {
    expect(f.features.length).toBeGreaterThan(0);
    f.features.forEach(t => expect(t).toMatch(/^[a-zA-Z0-9 ]{4}$/));
  });
  it('reads metrics and a plausible x-height ratio', () => {
    expect(f.unitsPerEm).toBeGreaterThan(0);
    expect(f.xHeightRatio).toBeGreaterThan(0.4);
    expect(f.xHeightRatio).toBeLessThan(0.9);
  });
  it('reports full basic Latin and per-glyph data', () => {
    expect(f.latin.basic).toBe(true);
    const g = f.glyphs.find(x => x.char === 'g')!;
    expect(g.codePoint).toBe(0x67);
    expect(g.advance).toBeGreaterThan(0);
  });
  it('is not monospace, and JetBrains Mono is', () => {
    expect(f.isMonospace).toBe(false);
    expect(measureFont(MONO).isMonospace).toBe(true);
  });
});
```

- [ ] **Step 2: Run them to confirm they fail**

Run: `pnpm test tests/fonts`
Expected: FAIL, module not found.

- [ ] **Step 3: Implement the measurement**

`src/fonts/measure.ts`:
```ts
import * as fontkit from 'fontkit';

export type Axis = { tag: string; name: string; min: number; max: number; default: number };
export type GlyphFact = { char: string; codePoint: number; name: string; advance: number };
export type MeasuredFacts = {
  familyName: string; unitsPerEm: number; ascender: number; descender: number;
  capHeight: number; xHeight: number; xHeightRatio: number;
  axes: Axis[]; features: string[]; glyphCount: number; isMonospace: boolean;
  latin: { basic: boolean; extended: boolean }; glyphs: GlyphFact[];
};

const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const BASIC = range(0x21, 0x7e);                                  // printable ASCII
const EXTENDED = [...range(0xc0, 0xff), ...range(0x100, 0x17f)]   // Latin-1 letters + Latin Extended-A
  .filter(cp => cp !== 0xd7 && cp !== 0xf7);                      // skip × and ÷

export function measureFont(filePath: string): MeasuredFacts {
  const opened = fontkit.openSync(filePath);
  if ('fonts' in opened) throw new Error(`${filePath}: font collections are not supported`);
  const font = opened as fontkit.Font;

  const axes = Object.entries(font.variationAxes ?? {}).map(([tag, a]) => ({
    tag, name: a.name, min: a.min, max: a.max, default: a.default,
  }));
  const glyphs: GlyphFact[] = [...BASIC, ...EXTENDED]
    .filter(cp => font.hasGlyphForCodePoint(cp))
    .map(cp => {
      const g = font.glyphForCodePoint(cp);
      return { char: String.fromCodePoint(cp), codePoint: cp, name: g.name, advance: g.advanceWidth };
    });
  const basicAdvances = new Set(glyphs.filter(g => BASIC.includes(g.codePoint)).map(g => g.advance));

  return {
    familyName: font.familyName,
    unitsPerEm: font.unitsPerEm,
    ascender: font.ascent,
    descender: font.descent,
    capHeight: font.capHeight,
    xHeight: font.xHeight,
    xHeightRatio: Math.round((font.xHeight / font.capHeight) * 1000) / 1000,
    axes,
    features: [...font.availableFeatures].sort(),
    glyphCount: font.numGlyphs,
    isMonospace: basicAdvances.size === 1,
    latin: {
      basic: BASIC.every(cp => font.hasGlyphForCodePoint(cp)),
      extended: EXTENDED.every(cp => font.hasGlyphForCodePoint(cp)),
    },
    glyphs,
  };
}
```
If the `@types/fontkit` names differ from the ones used here, adjust to the types. Don't change the shape of `MeasuredFacts`.

- [ ] **Step 4: Run the font tests**

Run: `pnpm test tests/fonts`
Expected: 5 passed. If the x-height ratio assertion fails, print `f.xHeight` and `f.capHeight` and check whether the font's OS/2 table has zeros. If it does, stop and report it rather than loosening the test.

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat: measure axes, features, metrics and Latin coverage from font files"
```

---
### Task 4: Database schema, client and seed

The slice stores content and measured facts as `jsonb` on one `typefaces` table. Normalised Designer, Foundry and Characteristic tables come with the Explore Index slice, which is the first thing that queries them. Until then, one table is enough.

**Files:**
- Create: `src/db/schema.ts`, `src/db/client.ts`, `src/db/seed.ts`
- Test: `tests/db/seed.test.ts`

**Interfaces:**
- Consumes: `loadTypefaces(dir)`, `TypefaceContentT` (Task 2), `measureFont(path)`, `MeasuredFacts` (Task 3)
- Produces:
```ts
const typefaces: PgTable  // columns: slug (pk), plateNumber, name, content (jsonb TypefaceContentT), measured (jsonb MeasuredFacts), updatedAt
type Db = ReturnType<typeof createDb>;
function createDb(dataDir?: string): Db;          // default process.env.PGLITE_DIR ?? '.data/pglite'; 'memory://' for tests
async function migrate(db: Db): Promise<void>;     // idempotent CREATE TABLE IF NOT EXISTS
async function seed(db: Db, opts?: { contentDir?: string; publicDir?: string }): Promise<number>; // returns rows upserted
function getDb(): Promise<Db>;                     // process-wide singleton for the app, migrated
```

- [ ] **Step 1: Write the failing seed tests**

`tests/db/seed.test.ts`:
```ts
import { describe, it, expect } from 'vitest';
import { mkdtempSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { eq } from 'drizzle-orm';
import { createDb, migrate } from '@/db/client';
import { typefaces } from '@/db/schema';
import { seed } from '@/db/seed';

async function freshDb() { const db = createDb('memory://'); await migrate(db); return db; }

describe('seed', () => {
  it('stores content plus facts measured from the font file', async () => {
    const db = await freshDb();
    expect(await seed(db)).toBeGreaterThanOrEqual(1);
    const [row] = await db.select().from(typefaces).where(eq(typefaces.slug, 'fraunces'));
    expect(row.name).toBe('Fraunces');
    expect(row.measured.axes.map(a => a.tag).sort()).toEqual(['SOFT', 'WONK', 'opsz', 'wght']);
  });
  it('is idempotent', async () => {
    const db = await freshDb();
    await seed(db); await seed(db);
    expect((await db.select().from(typefaces)).filter(r => r.slug === 'fraunces')).toHaveLength(1);
  });
  it('refuses a typeface whose licence file is missing', async () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'ta-'));
    const yaml = readFileSync('content/typefaces/fraunces.yaml', 'utf8').replace('fonts/fraunces/OFL.txt', 'fonts/fraunces/MISSING.txt');
    writeFileSync(path.join(dir, 'fraunces.yaml'), yaml);
    await expect(seed(await freshDb(), { contentDir: dir })).rejects.toThrow(/licence file/);
  });
});
```

- [ ] **Step 2: Run them to confirm they fail**

Run: `pnpm test tests/db`
Expected: FAIL, module not found.

- [ ] **Step 3: Implement the schema and client**

`src/db/schema.ts`:
```ts
import { pgTable, text, integer, jsonb, timestamp } from 'drizzle-orm/pg-core';
import type { TypefaceContentT } from '@/content/schema';
import type { MeasuredFacts } from '@/fonts/measure';

export const typefaces = pgTable('typefaces', {
  slug: text('slug').primaryKey(),
  plateNumber: integer('plate_number').notNull().unique(),
  name: text('name').notNull(),
  content: jsonb('content').$type<TypefaceContentT>().notNull(),
  measured: jsonb('measured').$type<MeasuredFacts>().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});
```
`src/db/client.ts`:
```ts
import { PGlite } from '@electric-sql/pglite';
import { drizzle } from 'drizzle-orm/pglite';
import { sql } from 'drizzle-orm';
import * as schema from './schema';

export function createDb(dataDir = process.env.PGLITE_DIR ?? '.data/pglite') {
  return drizzle(new PGlite(dataDir), { schema });
}
export type Db = ReturnType<typeof createDb>;

export async function migrate(db: Db) {
  await db.execute(sql`CREATE TABLE IF NOT EXISTS typefaces (
    slug text PRIMARY KEY,
    plate_number integer NOT NULL UNIQUE,
    name text NOT NULL,
    content jsonb NOT NULL,
    measured jsonb NOT NULL,
    updated_at timestamp NOT NULL DEFAULT now()
  )`);
}

let shared: Promise<Db> | undefined;
export function getDb(): Promise<Db> {
  shared ??= (async () => { const db = createDb(); await migrate(db); return db; })();
  return shared;
}
```

- [ ] **Step 4: Implement the seed**

`src/db/seed.ts`:
```ts
import { existsSync } from 'node:fs';
import path from 'node:path';
import { loadTypefaces } from '@/content/load';
import { measureFont } from '@/fonts/measure';
import { createDb, migrate, type Db } from './client';
import { typefaces } from './schema';

export async function seed(db: Db, opts: { contentDir?: string; publicDir?: string } = {}) {
  const publicDir = opts.publicDir ?? 'public';
  const all = loadTypefaces(opts.contentDir);
  for (const c of all) {
    const licence = path.join(publicDir, c.licence.file);
    if (!existsSync(licence)) throw new Error(`${c.slug}: licence file not found at ${licence}`);
    const measured = measureFont(path.join(publicDir, c.fontFile));
    const row = { slug: c.slug, plateNumber: c.plateNumber, name: c.name, content: c, measured, updatedAt: new Date() };
    await db.insert(typefaces).values(row).onConflictDoUpdate({ target: typefaces.slug, set: row });
  }
  return all.length;
}

if (process.argv[1]?.endsWith('seed.ts')) {
  (async () => { const db = createDb(); await migrate(db); console.log(`seeded ${await seed(db)} typeface(s)`); })();
}
```

- [ ] **Step 5: Run the DB tests**

Run: `pnpm test tests/db`
Expected: 3 passed.

- [ ] **Step 6: Seed the development DB**

Run: `pnpm seed`
Expected: `seeded 1 typeface(s)`, and `.data/pglite` exists (it is git-ignored).

- [ ] **Step 7: Commit**

```bash
git add -A && git commit -m "feat: postgres (pglite) schema and seed from content + measured font facts"
```

---

### Task 5: Plate view model

**Files:**
- Create: `src/plate/getPlate.ts`
- Test: `tests/plate/getPlate.test.ts`

**Interfaces:**
- Consumes: `Db`, `typefaces` (Task 4), `TypefaceContentT`, `VOCAB` (Task 2), `MeasuredFacts` (Task 3)
- Produces:
```ts
type TagKey = keyof typeof VOCAB;
type PlateView = {
  slug: string; name: string; plateNumber: number; fieldColour: 'terracotta' | 'olive' | null;
  fontUrl: string;                       // URL-encoded path under public/, e.g. /fonts/fraunces/Fraunces%5BSOFT%2CWONK%2Copsz%2Cwght%5D.ttf
  licence: { name: string; url: string };
  credits: Pick<TypefaceContentT, 'designers' | 'foundry' | 'released'>;
  story: TypefaceContentT['story'];
  tags: Record<TagKey, string | null>;
  measured: MeasuredFacts;
  specimenWords: TypefaceContentT['specimenWords'];
  getIt: TypefaceContentT['getIt'];
  usage: TypefaceContentT['usage'];
  pairings: { slug: string; name: string; reason: string }[];   // only pairings whose slug exists
  similar: { slug: string; name: string; shared: string[] }[];  // computed
};
function publicUrl(file: string): string;
async function getPlate(db: Db, slug: string): Promise<PlateView | null>;
```
Similarity rule for this slice: another Typeface is similar if it shares a non-null `class` tag, or the same `isMonospace` value plus at least one other identical non-null tag. `shared` lists the matching Characteristic names. The full similarity model comes with the Index slice.

- [ ] **Step 1: Write the failing tests**

`tests/plate/getPlate.test.ts`:
```ts
import { describe, it, expect } from 'vitest';
import { mkdtempSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { createDb, migrate } from '@/db/client';
import { seed } from '@/db/seed';
import { getPlate, publicUrl } from '@/plate/getPlate';

async function dbWith(files: Record<string, string>) {
  const dir = mkdtempSync(path.join(tmpdir(), 'ta-'));
  for (const [n, body] of Object.entries(files)) writeFileSync(path.join(dir, n), body);
  const db = createDb('memory://'); await migrate(db); await seed(db, { contentDir: dir });
  return db;
}
const fraunces = readFileSync('content/typefaces/fraunces.yaml', 'utf8');

describe('getPlate', () => {
  it('returns null for an unknown slug', async () => {
    expect(await getPlate(await dbWith({ 'f.yaml': fraunces }), 'nope')).toBeNull();
  });
  it('builds a view with measured facts and an encoded font URL', async () => {
    const p = (await getPlate(await dbWith({ 'f.yaml': fraunces }), 'fraunces'))!;
    expect(p.measured.axes.length).toBe(4);
    expect(p.fontUrl).toBe('/fonts/fraunces/Fraunces%5BSOFT%2CWONK%2Copsz%2Cwght%5D.ttf');
    expect(p.credits.foundry).toBeNull();
  });
  it('drops pairings that point at missing typefaces', async () => {
    const y = fraunces + 'pairings:\n  - { slug: ghost, reason: none }\n';
    expect((await getPlate(await dbWith({ 'f.yaml': y }), 'fraunces'))!.pairings).toEqual([]);
  });
  it('computes similar typefaces from shared tags', async () => {
    const a = fraunces.replace('class: null', 'class: old-style');
    const b = a.replace(/slug: fraunces/, 'slug: other').replace('name: Fraunces', 'name: Other').replace('plateNumber: 14', 'plateNumber: 15');
    const p = (await getPlate(await dbWith({ 'a.yaml': a, 'b.yaml': b }), 'fraunces'))!;
    expect(p.similar).toEqual([{ slug: 'other', name: 'Other', shared: ['class'] }]);
  });
  it('encodes each path segment', () => {
    expect(publicUrl('fonts/a b/[x].ttf')).toBe('/fonts/a%20b/%5Bx%5D.ttf');
  });
});
```

- [ ] **Step 2: Run them to confirm they fail**

Run: `pnpm test tests/plate`
Expected: FAIL, module not found.

- [ ] **Step 3: Implement**

`src/plate/getPlate.ts`:
```ts
import { eq, ne } from 'drizzle-orm';
import type { Db } from '@/db/client';
import { typefaces } from '@/db/schema';
import { VOCAB, type TypefaceContentT } from '@/content/schema';
import type { MeasuredFacts } from '@/fonts/measure';

export type TagKey = keyof typeof VOCAB;
export type PlateView = {
  slug: string; name: string; plateNumber: number; fieldColour: 'terracotta' | 'olive' | null;
  fontUrl: string; licence: { name: string; url: string };
  credits: Pick<TypefaceContentT, 'designers' | 'foundry' | 'released'>;
  story: TypefaceContentT['story']; tags: Record<TagKey, string | null>; measured: MeasuredFacts;
  specimenWords: TypefaceContentT['specimenWords']; getIt: TypefaceContentT['getIt'];
  usage: TypefaceContentT['usage'];
  pairings: { slug: string; name: string; reason: string }[];
  similar: { slug: string; name: string; shared: string[] }[];
};

export const publicUrl = (file: string) => '/' + file.split('/').map(encodeURIComponent).join('/');

function sharedTags(a: TypefaceContentT['tags'], b: TypefaceContentT['tags']) {
  return (Object.keys(VOCAB) as TagKey[]).filter(k => a[k] !== null && a[k] === b[k]);
}

export async function getPlate(db: Db, slug: string): Promise<PlateView | null> {
  const [row] = await db.select().from(typefaces).where(eq(typefaces.slug, slug));
  if (!row) return null;
  const others = await db.select().from(typefaces).where(ne(typefaces.slug, slug));
  const c = row.content;

  const similar = others.flatMap(o => {
    const shared = sharedTags(c.tags, o.content.tags);
    const sameMono = o.measured.isMonospace === row.measured.isMonospace;
    const hit = shared.includes('class') || (sameMono && shared.length >= 1);
    return hit ? [{ slug: o.slug, name: o.name, shared }] : [];
  });
  const names = new Map(others.map(o => [o.slug, o.name]));

  return {
    slug: row.slug, name: row.name, plateNumber: row.plateNumber, fieldColour: c.fieldColour,
    fontUrl: publicUrl(c.fontFile),
    licence: { name: c.licence.name, url: publicUrl(c.licence.file) },
    credits: { designers: c.designers, foundry: c.foundry, released: c.released },
    story: c.story, tags: c.tags, measured: row.measured,
    specimenWords: c.specimenWords, getIt: c.getIt, usage: c.usage,
    pairings: c.pairings.filter(p => names.has(p.slug)).map(p => ({ ...p, name: names.get(p.slug)! })),
    similar,
  };
}
```
- [ ] **Step 4: Run the tests**

Run: `pnpm test tests/plate`
Expected: 5 passed.

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat: plate view model with computed similarity"
```

---
### Task 6: Tester (URL state plus client component)

**Files:**
- Create: `src/tester/urlState.ts`, `src/tester/NumberSlider.tsx`, `src/tester/Tester.tsx`, `src/tester/tester.module.css`
- Test: `tests/tester/urlState.test.ts`, `tests/tester/Tester.test.tsx`

**Interfaces:**
- Consumes: `Axis` (Task 3)
- Produces:
```ts
type TesterState = { size: number; leading: number; tracking: number; axes: Record<string, number>; features: string[]; text: string };
const LIMITS: { size: [8, 400]; leading: [0.7, 2.5]; tracking: [-200, 400] };  // tracking in em/1000
const DEFAULT_TEXT: string;
function defaultState(axes: Axis[]): TesterState;
function parseState(search: string, axes: Axis[], features: string[]): TesterState;
function serialiseState(s: TesterState, axes: Axis[]): string;   // '' when everything is default; no leading '?'
function styleFor(s: TesterState): React.CSSProperties;
// <Tester family: string, axes: Axis[], features: string[], initialState: TesterState, syncUrl?: boolean />
```
URL params: `size`, `lh`, `tr`, `ax.<tag>` (for example `ax.wght=700`), `ft` (comma-separated feature tags), `t` (text, at most 500 characters).

- [ ] **Step 1: Write the failing URL-state tests** (these cover Review Focus items 1 and 2)

`tests/tester/urlState.test.ts`:
```ts
import { describe, it, expect } from 'vitest';
import { defaultState, parseState, serialiseState, DEFAULT_TEXT } from '@/tester/urlState';

const AXES = [
  { tag: 'wght', name: 'Weight', min: 100, max: 900, default: 400 },
  { tag: 'opsz', name: 'Optical size', min: 9, max: 144, default: 144 },
];
const FEATS = ['liga', 'onum'];

describe('parseState', () => {
  it('uses axis defaults when the URL is empty', () => {
    expect(parseState('', AXES, FEATS)).toEqual(defaultState(AXES));
    expect(defaultState(AXES).text).toBe(DEFAULT_TEXT);
  });
  it('reads valid values', () => {
    const s = parseState('size=64&lh=1.3&tr=-20&ax.wght=700&ft=onum&t=Hello', AXES, FEATS);
    expect(s).toMatchObject({ size: 64, leading: 1.3, tracking: -20, axes: { wght: 700, opsz: 144 }, features: ['onum'], text: 'Hello' });
  });
  it('clamps out-of-range values to the font and limits', () => {
    const s = parseState('size=-5&tr=9999&ax.wght=5000', AXES, FEATS);
    expect(s.size).toBe(8); expect(s.tracking).toBe(400); expect(s.axes.wght).toBe(900);
  });
  it('ignores garbage, unknown axes and unknown features', () => {
    const s = parseState('size=abc&ax.wght=abc&ax.XXXX=3&ft=liga,zzzz', AXES, FEATS);
    expect(s.size).toBe(defaultState(AXES).size);
    expect(s.axes).toEqual({ wght: 400, opsz: 144 });
    expect(s.features).toEqual(['liga']);
  });
  it('caps text length at 500', () => {
    expect(parseState('t=' + 'a'.repeat(900), AXES, FEATS).text).toHaveLength(500);
  });
});

describe('serialiseState', () => {
  it('omits defaults', () => {
    expect(serialiseState(defaultState(AXES), AXES)).toBe('');
  });
  it('round-trips', () => {
    const s = { ...defaultState(AXES), size: 50, axes: { wght: 650, opsz: 144 }, features: ['liga'], text: 'Hi there' };
    expect(parseState(serialiseState(s, AXES), AXES, FEATS)).toEqual(s);
  });
});
```

- [ ] **Step 2: Run them to confirm they fail**

Run: `pnpm test tests/tester/urlState.test.ts`
Expected: FAIL, module not found.

- [ ] **Step 3: Implement the URL state**

`src/tester/urlState.ts`:
```ts
import type { CSSProperties } from 'react';
import type { Axis } from '@/fonts/measure';

export type TesterState = { size: number; leading: number; tracking: number; axes: Record<string, number>; features: string[]; text: string };
export const LIMITS = { size: [8, 400], leading: [0.7, 2.5], tracking: [-200, 400] } as const;
export const DEFAULT_TEXT = 'Sphinx of black quartz, judge my vow';
const DEFAULTS = { size: 96, leading: 1.1, tracking: 0 };
const MAX_TEXT = 500;

export const clamp = (v: number, [lo, hi]: readonly [number, number]) => Math.min(hi, Math.max(lo, v));
const num = (raw: string | null) => (raw === null || raw.trim() === '' ? NaN : Number(raw));

export function defaultState(axes: Axis[]): TesterState {
  return { ...DEFAULTS, axes: Object.fromEntries(axes.map(a => [a.tag, a.default])), features: [], text: DEFAULT_TEXT };
}

export function parseState(search: string, axes: Axis[], features: string[]): TesterState {
  const q = new URLSearchParams(search);
  const d = defaultState(axes);
  const pick = (key: string, fallback: number, lim: readonly [number, number]) => {
    const v = num(q.get(key)); return Number.isFinite(v) ? clamp(v, lim) : fallback;
  };
  return {
    size: pick('size', d.size, LIMITS.size),
    leading: pick('lh', d.leading, LIMITS.leading),
    tracking: pick('tr', d.tracking, LIMITS.tracking),
    axes: Object.fromEntries(axes.map(a => [a.tag, pick(`ax.${a.tag}`, a.default, [a.min, a.max])])),
    features: (q.get('ft') ?? '').split(',').filter(f => features.includes(f)),
    text: q.has('t') ? (q.get('t') ?? '').slice(0, MAX_TEXT) : d.text,
  };
}

export function serialiseState(s: TesterState, axes: Axis[]): string {
  const d = defaultState(axes);
  const q = new URLSearchParams();
  if (s.size !== d.size) q.set('size', String(s.size));
  if (s.leading !== d.leading) q.set('lh', String(s.leading));
  if (s.tracking !== d.tracking) q.set('tr', String(s.tracking));
  for (const a of axes) if (s.axes[a.tag] !== a.default) q.set(`ax.${a.tag}`, String(s.axes[a.tag]));
  if (s.features.length) q.set('ft', s.features.join(','));
  if (s.text !== d.text) q.set('t', s.text);
  return q.toString();
}

export function styleFor(s: TesterState): CSSProperties {
  const vs = Object.entries(s.axes).map(([t, v]) => `'${t}' ${v}`).join(', ');
  const fs = s.features.map(f => `'${f}' 1`).join(', ');
  return {
    fontSize: `${s.size}px`, lineHeight: s.leading, letterSpacing: `${s.tracking / 1000}em`,
    fontVariationSettings: vs || 'normal', fontFeatureSettings: fs || 'normal',
  };
}
```

- [ ] **Step 4: Run the URL-state tests**

Run: `pnpm test tests/tester/urlState.test.ts`
Expected: 7 passed.

- [ ] **Step 5: Write the failing component tests** (covers Review Focus items 2 and 3, and "no fake controls")

`tests/tester/Tester.test.tsx`:
```tsx
// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { Tester } from '@/tester/Tester';
import { defaultState } from '@/tester/urlState';

const AXES = [{ tag: 'wght', name: 'Weight', min: 100, max: 900, default: 400 }];
afterEach(cleanup);
const setup = (axes = AXES, features = ['liga', 'onum']) =>
  render(<Tester family="Fraunces" axes={axes} features={features} initialState={defaultState(axes)} syncUrl />);

describe('Tester', () => {
  it('renders one slider per axis and one toggle per feature', () => {
    setup();
    expect(screen.getByRole('slider', { name: /Weight/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'liga' })).toHaveAttribute('aria-pressed', 'false');
    expect(screen.queryByRole('button', { name: 'ss01' })).toBeNull();
  });
  it('shows no axis sliders for a static font, and says why', () => {
    setup([], []);
    expect(screen.queryByRole('slider', { name: /Weight/ })).toBeNull();
    expect(screen.getByText(/no variable axes/i)).toBeInTheDocument();
  });
  it('applies an axis change to the sample', () => {
    setup();
    fireEvent.change(screen.getByRole('slider', { name: /Weight/ }), { target: { value: '700' } });
    expect(screen.getByRole('textbox', { name: /sample/i }).style.fontVariationSettings).toContain("'wght' 700");
  });
  it('clamps an out-of-range number on blur', () => {
    setup();
    const n = screen.getByRole('spinbutton', { name: /Tracking value/ });
    fireEvent.change(n, { target: { value: '9999' } });
    fireEvent.blur(n);
    expect(n).toHaveValue(400);
  });
  it('keeps an empty sample editable with a placeholder', () => {
    setup();
    const t = screen.getByRole('textbox', { name: /sample/i });
    fireEvent.change(t, { target: { value: '' } });
    expect(t).toHaveValue('');
    expect(t).toHaveAttribute('placeholder');
  });
  it('writes state to the URL', () => {
    const spy = vi.spyOn(window.history, 'replaceState');
    setup();
    fireEvent.click(screen.getByRole('button', { name: 'onum' }));
    expect(spy).toHaveBeenLastCalledWith(null, '', expect.stringContaining('ft=onum'));
  });
});
```

- [ ] **Step 6: Run them to confirm they fail**

Run: `pnpm test tests/tester/Tester.test.tsx`
Expected: FAIL, module not found.

- [ ] **Step 7: Implement the slider and the Tester**

`src/tester/NumberSlider.tsx`:
```tsx
'use client';
import { useEffect, useId, useState } from 'react';
import { clamp } from './urlState';
import css from './tester.module.css';

type Props = { label: string; hint?: string; value: number; min: number; max: number; step?: number; onChange: (v: number) => void };

export function NumberSlider({ label, hint, value, min, max, step = 1, onChange }: Props) {
  const id = useId();
  const [draft, setDraft] = useState(String(value));
  useEffect(() => setDraft(String(value)), [value]);
  const commit = () => {
    const v = Number(draft);
    const next = draft.trim() === '' || !Number.isFinite(v) ? value : clamp(v, [min, max]);
    setDraft(String(next)); onChange(next);
  };
  return (
    <div className={css.ctl}>
      <label htmlFor={id}>{label} {hint && <span>{hint}</span>}</label>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={e => onChange(Number(e.target.value))} />
      <input type="number" aria-label={`${label} value`} min={min} max={max} step={step} value={draft}
        onChange={e => setDraft(e.target.value)} onBlur={commit} onKeyDown={e => e.key === 'Enter' && commit()} />
    </div>
  );
}
```
`src/tester/Tester.tsx`:
```tsx
'use client';
import { useEffect, useState } from 'react';
import type { Axis } from '@/fonts/measure';
import { LIMITS, serialiseState, styleFor, type TesterState } from './urlState';
import { NumberSlider } from './NumberSlider';
import css from './tester.module.css';

type Props = { family: string; axes: Axis[]; features: string[]; initialState: TesterState; syncUrl?: boolean };

export function Tester({ family, axes, features, initialState, syncUrl = false }: Props) {
  const [s, set] = useState(initialState);
  const patch = (p: Partial<TesterState>) => set(prev => ({ ...prev, ...p }));

  useEffect(() => {
    if (!syncUrl) return;
    const q = serialiseState(s, axes);
    window.history.replaceState(null, '', q ? `?${q}` : window.location.pathname);
  }, [s, axes, syncUrl]);

  const readout = [family, `${s.size}px`, `lh ${s.leading}`, `tr ${s.tracking}`, ...axes.map(a => `${a.tag} ${s.axes[a.tag]}`)];

  return (
    <div className={css.tester}>
      <div className={css.bar}>
        <NumberSlider label="Size" hint="px" value={s.size} min={LIMITS.size[0]} max={LIMITS.size[1]} onChange={v => patch({ size: v })} />
        <NumberSlider label="Leading" hint="×" value={s.leading} min={LIMITS.leading[0]} max={LIMITS.leading[1]} step={0.01} onChange={v => patch({ leading: v })} />
        <NumberSlider label="Tracking" hint="em/1000" value={s.tracking} min={LIMITS.tracking[0]} max={LIMITS.tracking[1]} onChange={v => patch({ tracking: v })} />
        {axes.length === 0 && <p className={css.empty}>This font has no variable axes, so there are no axis sliders.</p>}
        {axes.map(a => (
          <NumberSlider key={a.tag} label={`${a.name} (${a.tag})`} hint={`${a.min}–${a.max}`} value={s.axes[a.tag]}
            min={a.min} max={a.max} step={a.max - a.min <= 1 ? 0.01 : 1}
            onChange={v => patch({ axes: { ...s.axes, [a.tag]: v } })} />
        ))}
        {features.length > 0 && (
          <div className={css.pills} role="group" aria-label="OpenType features">
            {features.map(f => {
              const on = s.features.includes(f);
              return <button key={f} type="button" aria-pressed={on}
                onClick={() => patch({ features: on ? s.features.filter(x => x !== f) : [...s.features, f] })}>{f}</button>;
            })}
          </div>
        )}
      </div>
      <p className={css.readout} aria-live="polite">{readout.join(' · ')}</p>
      <textarea className={css.sample} aria-label="Sample text" placeholder="Type something to test"
        value={s.text} maxLength={500} onChange={e => patch({ text: e.target.value })}
        style={{ fontFamily: `'${family}'`, ...styleFor(s) }} spellCheck={false} />
    </div>
  );
}
```
`src/tester/tester.module.css`:
```css
.tester { background: var(--paper-2); border: 1px solid var(--ink); }
.bar { display: flex; flex-wrap: wrap; gap: 16px 28px; padding: 14px 16px; border-bottom: 1px solid var(--ink); align-items: end; }
.ctl { display: grid; grid-template-columns: 120px 64px; gap: 4px 8px; align-items: center; }
.ctl label { grid-column: 1 / -1; font: 500 11px/1 var(--mono); text-transform: uppercase; display: flex; justify-content: space-between; }
.ctl label span { color: var(--ink-2); }
.ctl input[type=range] { accent-color: var(--ink); }
.ctl input[type=number] { font: 12px var(--mono); border: 1px solid var(--ink); background: var(--paper); padding: 3px 5px; width: 64px; }
.pills { display: flex; gap: 6px; flex-wrap: wrap; }
.pills button { font: 11px var(--mono); border: 1px solid var(--ink); background: transparent; padding: 4px 8px; cursor: pointer; }
.pills button[aria-pressed=true] { background: var(--ink); color: var(--paper); }
.empty { font: 11px var(--mono); color: var(--ink-2); }
.readout { font: 11px var(--mono); text-transform: uppercase; color: var(--ink-2); padding: 8px 16px; }
.sample { display: block; width: 100%; min-height: 1.4em; field-sizing: content; resize: vertical; border: 0; background: transparent; color: var(--ink); padding: 16px 16px 28px; outline-offset: -4px; }
:focus-visible { outline: 2px solid var(--cobalt); outline-offset: 2px; }
```
CSS modules don't resolve in the Vitest node config by default. If tests fail on the `.module.css` import, add `css: { modules: { classNameStrategy: 'non-scoped' } }` to the `test` block in `vitest.config.ts`.

- [ ] **Step 8: Run all the tester tests**

Run: `pnpm test tests/tester`
Expected: 13 passed.

- [ ] **Step 9: Commit**

```bash
git add -A && git commit -m "feat: tester with controls derived from the font and clamped URL state"
```

---
### Task 7: Glyph inspector

The glyph is drawn as SVG `<text>` in a viewBox measured in font units, with `font-size` equal to `unitsPerEm`. The metric lines come from the measured facts, so they line up with the rendered glyph exactly. Nothing is estimated.

**Files:**
- Create: `src/glyphs/GlyphInspector.tsx`, `src/glyphs/glyphs.module.css`
- Test: `tests/glyphs/GlyphInspector.test.tsx`

**Interfaces:**
- Consumes: `GlyphFact`, `MeasuredFacts` (Task 3)
- Produces: `<GlyphInspector family: string, measured: Pick<MeasuredFacts, 'glyphs' | 'unitsPerEm' | 'ascender' | 'descender' | 'capHeight' | 'xHeight'>, variationSettings?: string />`. Metric lines carry `data-metric="baseline" | "x-height" | "cap-height" | "ascender" | "descender"`.

- [ ] **Step 1: Write the failing tests**

`tests/glyphs/GlyphInspector.test.tsx`:
```tsx
// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { GlyphInspector } from '@/glyphs/GlyphInspector';

afterEach(cleanup);
const M = {
  unitsPerEm: 1000, ascender: 900, descender: -250, capHeight: 700, xHeight: 500,
  glyphs: [
    { char: 'A', codePoint: 0x41, name: 'A', advance: 640 },
    { char: 'g', codePoint: 0x67, name: 'g', advance: 520 },
  ],
};

describe('GlyphInspector', () => {
  it('selects g by default and shows its facts', () => {
    render(<GlyphInspector family="Fraunces" measured={M} />);
    expect(screen.getByRole('button', { name: 'Inspect g' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('U+0067')).toBeInTheDocument();
    expect(screen.getByText('520 / 1000')).toBeInTheDocument();
  });
  it('switches glyph on click', () => {
    render(<GlyphInspector family="Fraunces" measured={M} />);
    fireEvent.click(screen.getByRole('button', { name: 'Inspect A' }));
    expect(screen.getByText('U+0041')).toBeInTheDocument();
  });
  it('places metric lines from font units', () => {
    const { container } = render(<GlyphInspector family="Fraunces" measured={M} />);
    const y = (m: string) => Number(container.querySelector(`[data-metric="${m}"]`)!.getAttribute('y1'));
    expect(y('baseline') - y('x-height')).toBe(500);
    expect(y('baseline') - y('cap-height')).toBe(700);
    expect(y('descender') - y('baseline')).toBe(250);
  });
  it('says so when the font has no Latin glyphs', () => {
    render(<GlyphInspector family="X" measured={{ ...M, glyphs: [] }} />);
    expect(screen.getByText(/no latin glyphs/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run them to confirm they fail**

Run: `pnpm test tests/glyphs`
Expected: FAIL, module not found.

- [ ] **Step 3: Implement**

`src/glyphs/GlyphInspector.tsx`:
```tsx
'use client';
import { useState } from 'react';
import type { MeasuredFacts } from '@/fonts/measure';
import css from './glyphs.module.css';

type Props = {
  family: string;
  measured: Pick<MeasuredFacts, 'glyphs' | 'unitsPerEm' | 'ascender' | 'descender' | 'capHeight' | 'xHeight'>;
  variationSettings?: string;
};
const PAD = 120;

export function GlyphInspector({ family, measured: m, variationSettings }: Props) {
  const [cp, setCp] = useState(() => (m.glyphs.find(g => g.char === 'g') ?? m.glyphs[0])?.codePoint);
  if (!m.glyphs.length) return <p className={css.empty}>This font has no Latin glyphs to inspect.</p>;
  const g = m.glyphs.find(x => x.codePoint === cp) ?? m.glyphs[0];

  const width = g.advance + PAD * 2;
  const height = m.ascender - m.descender + PAD * 2;
  const base = PAD + m.ascender;
  const lines = [
    ['ascender', base - m.ascender], ['cap-height', base - m.capHeight],
    ['x-height', base - m.xHeight], ['baseline', base], ['descender', base - m.descender],
  ] as const;

  return (
    <div className={css.inspector}>
      <figure className={css.view}>
        <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`${g.char} with metric lines`}>
          {lines.map(([name, y]) => (
            <g key={name}>
              <line data-metric={name} x1={0} x2={width} y1={y} y2={y} className={css[name.replace('-', '')]} />
              <text x={8} y={y - 12} className={css.label}>{name.toUpperCase()}</text>
            </g>
          ))}
          <line x1={PAD} x2={PAD} y1={0} y2={height} className={css.advance} />
          <line x1={PAD + g.advance} x2={PAD + g.advance} y1={0} y2={height} className={css.advance} />
          <text x={PAD} y={base} fontSize={m.unitsPerEm}
            style={{ fontFamily: `'${family}'`, fontVariationSettings: variationSettings ?? 'normal' }}>{g.char}</text>
        </svg>
        <dl className={css.meta}>
          <dt>Glyph</dt><dd>{g.char}</dd>
          <dt>Name</dt><dd>{g.name}</dd>
          <dt>Unicode</dt><dd>U+{g.codePoint.toString(16).toUpperCase().padStart(4, '0')}</dd>
          <dt>Advance (default)</dt><dd>{g.advance} / {m.unitsPerEm}</dd>
        </dl>
      </figure>
      <div className={css.grid} role="group" aria-label="Glyphs" style={{ fontFamily: `'${family}'` }}>
        {m.glyphs.map(x => (
          <button key={x.codePoint} type="button" aria-label={`Inspect ${x.char}`} aria-pressed={x.codePoint === g.codePoint}
            onClick={() => setCp(x.codePoint)}>{x.char}</button>
        ))}
      </div>
    </div>
  );
}
```
The advance figure is the default instance's, so it is labelled "Advance (default)". The drawn glyph follows the axes, the number doesn't.

`src/glyphs/glyphs.module.css`:
```css
.inspector { display: grid; grid-template-columns: minmax(280px, 420px) 1fr; gap: 24px; }
.view { background: var(--paper); border: 1px solid var(--ink); }
.view svg { width: 100%; height: auto; display: block; }
.view svg line { stroke-width: 3; stroke-dasharray: 12 12; }
.baseline { stroke: var(--ink); } .xheight { stroke: var(--terracotta); } .capheight { stroke: var(--cobalt); }
.ascender, .descender { stroke: var(--olive); }
.advance { stroke: var(--vermilion); stroke-dasharray: none !important; }
.label { font: 500 36px var(--mono); fill: var(--ink-2); }
.meta { display: grid; grid-template-columns: 140px 1fr; gap: 6px; padding: 12px; border-top: 1px solid var(--ink); font: 12px var(--mono); text-transform: uppercase; }
.meta dt { color: var(--ink-2); }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(52px, 1fr)); border-top: 1px solid var(--ink); border-left: 1px solid var(--ink); max-height: 420px; overflow: auto; align-self: start; }
.grid button { aspect-ratio: 1; font-size: 26px; background: transparent; border: 0; border-right: 1px solid var(--ink); border-bottom: 1px solid var(--ink); cursor: pointer; color: var(--ink); }
.grid button:hover, .grid button[aria-pressed=true] { background: var(--ink); color: var(--paper); }
.empty { font: 12px var(--mono); color: var(--ink-2); }
@media (max-width: 800px) { .inspector { grid-template-columns: 1fr; } }
```

- [ ] **Step 4: Run the tests**

Run: `pnpm test tests/glyphs`
Expected: 4 passed.

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat: glyph inspector with metric lines from font units"
```

---
### Task 8: Plate page (layout, sections, route, 404)

**Files:**
- Create: `src/app/fonts.css`, `src/plate/contrast.ts`, `src/plate/sections.tsx`, `src/plate/Plate.tsx`, `src/plate/plate.module.css`, `src/app/typefaces/[slug]/page.tsx`, `src/app/typefaces/[slug]/not-found.tsx`, `tests/fixtures/plateView.ts`
- Replace: `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css` (create-next-app versions)
- Modify: `next.config.ts` (add `serverExternalPackages`)
- Test: `tests/plate/contrast.test.ts`, `tests/plate/Plate.test.tsx`, `tests/plate/page.test.tsx`

**Interfaces:**
- Consumes: `PlateView`, `getPlate`, `publicUrl` (Task 5), `getDb` (Task 4), `parseState`, `TesterState`, `Tester` (Task 6), `GlyphInspector` (Task 7)
- Produces: route `/typefaces/[slug]`, `<Plate view: PlateView, tester: TesterState />`, `contrast(a: string, b: string): number`, `FIELD: { terracotta: string; olive: string }`, `PAPER: string`

- [ ] **Step 1: Write the failing contrast test**

`tests/plate/contrast.test.ts`:
```ts
import { describe, it, expect } from 'vitest';
import { contrast, FIELD, PAPER } from '@/plate/contrast';

describe('field colours', () => {
  it('computes WCAG contrast', () => {
    expect(contrast('#000000', '#FFFFFF')).toBeCloseTo(21, 1);
  });
  it.each(Object.entries(FIELD))('%s with paper text passes AA for small text', (_, hex) => {
    expect(contrast(hex, PAPER)).toBeGreaterThanOrEqual(4.5);
  });
});
```

- [ ] **Step 2: Implement the contrast check**

`src/plate/contrast.ts`:
```ts
export const PAPER = '#EFE8DA';
export const FIELD = { terracotta: '#A3471F', olive: '#6B6B3A' } as const; // field variants, AA with paper text

const channel = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const lum = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map(i => channel(parseInt(hex.slice(i, i + 2), 16) / 255));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export function contrast(a: string, b: string) {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
```
Run: `pnpm test tests/plate/contrast.test.ts`
Expected: 3 passed (olive 4.55, terracotta field 4.95).

- [ ] **Step 3: Write the plate fixture and the failing component tests** (covers Review Focus item 5)

`tests/fixtures/plateView.ts`:
```ts
import { measureFont } from '@/fonts/measure';
import type { PlateView } from '@/plate/getPlate';

const measured = measureFont('public/fonts/fraunces/Fraunces[SOFT,WONK,opsz,wght].ttf');
export function plateView(over: Partial<PlateView> = {}): PlateView {
  return {
    slug: 'fraunces', name: 'Fraunces', plateNumber: 14, fieldColour: 'olive',
    fontUrl: '/fonts/fraunces/Fraunces%5BSOFT%2CWONK%2Copsz%2Cwght%5D.ttf',
    licence: { name: 'SIL Open Font License 1.1', url: '/fonts/fraunces/OFL.txt' },
    credits: { designers: [], foundry: null, released: null }, story: [],
    tags: { class: null, aStorey: null, gStorey: null, terminals: null, apertures: null, contrast: null },
    measured, specimenWords: [{ text: 'Handgloves', wght: 400, axes: {} }],
    getIt: { label: 'Source on GitHub', url: 'https://github.com/google/fonts/tree/main/ofl/fraunces' },
    usage: [], pairings: [], similar: [], ...over,
  };
}
```
`tests/plate/Plate.test.tsx`:
```tsx
// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { Plate } from '@/plate/Plate';
import { defaultState } from '@/tester/urlState';
import { plateView } from '../fixtures/plateView';

afterEach(cleanup);
const show = (over = {}) => { const v = plateView(over); render(<Plate view={v} tester={defaultState(v.measured.axes)} />); };

describe('Plate', () => {
  it('shows Source needed for every unverified credit', () => {
    show();
    expect(screen.getAllByText('Source needed').length).toBeGreaterThanOrEqual(3);
  });
  it('says history is unwritten rather than inventing it', () => {
    show();
    expect(screen.getByText(/History not yet written/)).toBeInTheDocument();
  });
  it('numbers story sources and links them', () => {
    show({ story: [{ text: 'A sourced claim.', sources: ['https://example.org/a'] }] });
    expect(screen.getByRole('link', { name: '[1]' })).toHaveAttribute('href', '#src-1');
    expect(screen.getByRole('link', { name: 'https://example.org/a' })).toBeInTheDocument();
  });
  it('marks unreviewed tags as Awaiting review', () => {
    show();
    expect(screen.getAllByText('Awaiting review').length).toBeGreaterThanOrEqual(6);
  });
  it('lists measured axes from the font file', () => {
    show();
    expect(screen.getByText(/wght 100–900/)).toBeInTheDocument();
  });
  it('has honest empty states for Usage, Similar and Pairings', () => {
    show();
    expect(screen.getByText('No verified Usage yet.')).toBeInTheDocument();
    expect(screen.getByText(/Similar typefaces appear once/)).toBeInTheDocument();
    expect(screen.getByText(/No pairings from The Pairing Desk yet/)).toBeInTheDocument();
  });
  it('links out to get the font safely', () => {
    show();
    const a = screen.getByRole('link', { name: /Source on GitHub/ });
    expect(a).toHaveAttribute('href', 'https://github.com/google/fonts/tree/main/ofl/fraunces');
    expect(a.getAttribute('rel')).toContain('noopener');
  });
  it('renders the tester and the glyph inspector', () => {
    show();
    expect(screen.getByRole('textbox', { name: /Sample text/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Inspect g' })).toBeInTheDocument();
  });
});
```
Run: `pnpm test tests/plate/Plate.test.tsx`
Expected: FAIL, module not found.

- [ ] **Step 4: Global tokens, site fonts and layout**

`src/app/fonts.css`:
```css
@font-face { font-family: 'Fraunces'; src: url('/fonts/fraunces/Fraunces%5BSOFT%2CWONK%2Copsz%2Cwght%5D.ttf') format('truetype'); font-weight: 100 900; font-display: swap; }
@font-face { font-family: 'Inter Tight'; src: url('/fonts/inter-tight/InterTight%5Bwght%5D.ttf') format('truetype'); font-weight: 100 900; font-display: swap; }
@font-face { font-family: 'JetBrains Mono'; src: url('/fonts/jetbrains-mono/JetBrainsMono%5Bwght%5D.ttf') format('truetype'); font-weight: 100 800; font-display: swap; }
```
`src/app/globals.css` (replace the generated file completely):
```css
:root {
  --paper: #EFE8DA; --paper-2: #E6DDCB; --ink: #15130F; --ink-2: #4A453C;
  --terracotta: #B4532A; --olive: #6B6B3A; --vermilion: #E0412B; --cobalt: #2340A8;
  --terracotta-field: #A3471F;
  --olive-field: #6B6B3A;
  --display: 'Fraunces', Georgia, serif; --ui: 'Inter Tight', system-ui, sans-serif; --mono: 'JetBrains Mono', ui-monospace, monospace;
  --m: clamp(16px, 2vw, 24px);
}
* { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-padding-top: 110px; }
body { background: var(--paper); color: var(--ink); font: 15px/1.4 var(--ui); -webkit-font-smoothing: antialiased; }
a { color: inherit; }
:focus-visible { outline: 2px solid var(--cobalt); outline-offset: 2px; }
.mast { position: sticky; top: 0; z-index: 20; display: flex; gap: 32px; align-items: center; padding: 12px var(--m); background: var(--paper); border-bottom: 1px solid var(--ink); height: 52px; }
.mast .logo { font: 600 24px/1 var(--display); font-variation-settings: 'opsz' 144, 'WONK' 1; letter-spacing: -.02em; text-decoration: none; }
.mast nav { display: flex; gap: 24px; font-weight: 500; }
.mast nav [aria-disabled] { color: var(--ink-2); cursor: not-allowed; }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
```
`src/app/layout.tsx`:
```tsx
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './fonts.css';
import './globals.css';

export const metadata: Metadata = { title: 'Typeatlas' };
const NOT_BUILT = ['Explore', 'Stories', 'Playground', 'Collections'];

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="mast">
          <a className="logo" href="/">Typeatlas</a>
          <nav aria-label="Main">
            {NOT_BUILT.map(n => <span key={n} aria-disabled="true" title="Not built yet">{n}</span>)}
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
```
`src/app/page.tsx` (the homepage is a later slice, so for now `/` goes to the only plate):
```tsx
import { redirect } from 'next/navigation';
export default function Home() { redirect('/typefaces/fraunces'); }
```
`next.config.ts`:
```ts
import type { NextConfig } from 'next';
const nextConfig: NextConfig = { serverExternalPackages: ['@electric-sql/pglite'] };
export default nextConfig;
```

- [ ] **Step 5: Implement the sections**

`src/plate/sections.tsx`:
```tsx
import type { ReactNode } from 'react';
import type { PlateView, TagKey } from './getPlate';
import { publicUrl } from './getPlate';
import css from './plate.module.css';

const Missing = () => <span className={css.missing}>Source needed</span>;
const Pending = () => <span className={css.missing}>Awaiting review</span>;
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;
const pad = (n: number) => String(n).padStart(3, '0');

function Block({ id, title, aside, children }: { id: string; title: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className={css.block} aria-labelledby={`${id}-h`}>
      <div className={css.label}><h2 id={`${id}-h`}>{title}</h2>{aside && <p>{aside}</p>}</div>
      <div>{children}</div>
    </section>
  );
}

const SECTIONS = [['story', 'Story'], ['specimen', 'Specimen'], ['test', 'Test'], ['characteristics', 'Characteristics'], ['specs', 'Specs'], ['usage', 'Usage'], ['related', 'Related']] as const;

export function PlateNav({ view }: { view: PlateView }) {
  return (
    <nav className={css.platenav} aria-label="Plate sections">
      <span className={css.mono}>Plate {pad(view.plateNumber)} — {view.name}</span>
      <ul>{SECTIONS.map(([id, t]) => <li key={id}><a href={`#${id}`}>{t}</a></li>)}</ul>
      <a className={css.getit} href="#get">Get it ↗</a>
    </nav>
  );
}

export function Header({ view, family }: { view: PlateView; family: string }) {
  const c = view.credits;
  const field = view.fieldColour ? `var(--${view.fieldColour}-field)` : 'var(--ink)';
  const axes = view.measured.axes.map(a => `${a.tag} ${a.min}–${a.max}`).join(' · ');
  return (
    <header className={css.hero} style={{ background: field }}>
      <dl className={css.heroMeta}>
        <div><dt>Plate</dt><dd>{pad(view.plateNumber)}</dd></div>
        <div><dt>Designer</dt><dd>{c.designers.length ? c.designers.map(d => d.name).join(', ') : <Missing />}</dd></div>
        <div><dt>Foundry</dt><dd>{c.foundry?.name ?? <Missing />}</dd></div>
        <div><dt>Released</dt><dd>{c.released?.year ?? <Missing />}</dd></div>
        <div><dt>Class</dt><dd>{view.tags.class ?? <Pending />}</dd></div>
      </dl>
      <div>
        <p className={css.readout}>{axes || 'Static font'}</p>
        <h1 className={css.title} style={{ fontFamily: `'${family}'` }}>{view.name}</h1>
      </div>
    </header>
  );
}

export function Story({ view }: { view: PlateView }) {
  const sources = [...new Set(view.story.flatMap(s => s.sources))];
  return (
    <Block id="story" title="Story">
      {view.story.length === 0 ? (
        <p className={css.note}>History not yet written. Typeatlas only publishes sourced history.</p>
      ) : (
        <div className={css.story}>
          {view.story.map((s, i) => (
            <p key={i}>{s.text}{s.sources.map(u => {
              const n = sources.indexOf(u) + 1;
              return <sup key={u}><a href={`#src-${n}`}>[{n}]</a></sup>;
            })}</p>
          ))}
          <ol className={css.sources}>{sources.map((u, i) => <li key={u} id={`src-${i + 1}`}><a href={u} {...ext}>{u}</a></li>)}</ol>
        </div>
      )}
    </Block>
  );
}

export function Specimen({ view, family }: { view: PlateView; family: string }) {
  return (
    <Block id="specimen" title="Specimen" aside="Click any line to type">
      {view.specimenWords.map((w, i) => {
        const vs = Object.entries(w.axes).map(([t, v]) => `'${t}' ${v}`).join(', ');
        return (
          <div key={i} className={css.specRow}>
            <p className={css.caption}><span>{view.name}</span><span>wght {w.wght}</span>{Object.entries(w.axes).map(([t, v]) => <span key={t}>{t} {v}</span>)}</p>
            <div className={css.specWord} contentEditable suppressContentEditableWarning spellCheck={false}
              role="textbox" aria-label={`Specimen line ${i + 1}, editable`}
              style={{ fontFamily: `'${family}'`, fontWeight: w.wght, fontVariationSettings: vs || 'normal' }}>{w.text}</div>
          </div>
        );
      })}
    </Block>
  );
}

const TAG_LABEL: Record<TagKey, string> = { class: 'Class', aStorey: 'a — storey', gStorey: 'g — storey', terminals: 'Terminals', apertures: 'Apertures', contrast: 'Contrast' };

export function Characteristics({ view }: { view: PlateView }) {
  const m = view.measured;
  const measured: [string, string][] = [
    ['Variable axes', m.axes.length ? m.axes.map(a => `${a.tag} ${a.min}–${a.max}`).join(' · ') : 'None (static)'],
    ['x-height / cap height', m.xHeightRatio.toFixed(3)],
    ['Glyphs', String(m.glyphCount)],
    ['Latin', m.latin.extended ? 'Basic + Extended' : m.latin.basic ? 'Basic' : 'Incomplete'],
    ['Monospace', m.isMonospace ? 'Yes' : 'No'],
    ['OpenType features', m.features.join(' ') || 'None'],
  ];
  return (
    <Block id="characteristics" title="Characteristics">
      <div className={css.chars}>
        <div><h3>Measured</h3><p className={css.sub}>Read from the font file</p>
          <table><tbody>{measured.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody></table></div>
        <div><h3>Tagged</h3><p className={css.sub}>Editorial, from a controlled vocabulary</p>
          <table><tbody>{(Object.keys(TAG_LABEL) as TagKey[]).map(k => <tr key={k}><th scope="row">{TAG_LABEL[k]}</th><td>{view.tags[k] ?? <Pending />}</td></tr>)}</tbody></table></div>
      </div>
    </Block>
  );
}

export function Specs({ view }: { view: PlateView }) {
  const c = view.credits, m = view.measured;
  return (
    <Block id="specs" title="Specs & credits">
      <details open><summary>Credits</summary><dl className={css.dl}>
        <dt>Designer</dt><dd>{c.designers.length ? c.designers.map(d => <span key={d.name}>{d.name} ({d.role}) <a href={d.sources[0]} {...ext}>source</a> </span>) : <Missing />}</dd>
        <dt>Foundry</dt><dd>{c.foundry ? <>{c.foundry.name} <a href={c.foundry.sources[0]} {...ext}>source</a></> : <Missing />}</dd>
        <dt>Released</dt><dd>{c.released ? <>{c.released.year} <a href={c.released.sources[0]} {...ext}>source</a></> : <Missing />}</dd>
      </dl></details>
      <details><summary>Technical</summary><dl className={css.dl}>
        <dt>Format</dt><dd>{m.axes.length ? 'TrueType, variable' : 'TrueType'}</dd>
        <dt>Units per em</dt><dd>{m.unitsPerEm}</dd>
        <dt>Glyphs</dt><dd>{m.glyphCount}</dd>
      </dl></details>
      <details><summary>Licence</summary><dl className={css.dl}>
        <dt>Licence</dt><dd>{view.licence.name} — <a href={view.licence.url}>read the licence</a></dd>
      </dl></details>
    </Block>
  );
}

export function Usage({ view }: { view: PlateView }) {
  return (
    <Block id="usage" title="Usage" aside="Verified only">
      {view.usage.length === 0 ? <p className={css.note}>No verified Usage yet.</p> : (
        <ul className={css.usage}>{view.usage.map(u => (
          <li key={u.sourceUrl}><figure>
            <img src={publicUrl(u.image)} alt={`${u.project}, credit ${u.credit}`} loading="lazy" />
            <figcaption>{u.project} · {u.credit}<br />{u.identification}<br />
              Artwork {u.artworkYear ?? 'date unknown'} · Added {u.addedOn} · <a href={u.sourceUrl} {...ext}>Source ↗</a></figcaption>
          </figure></li>
        ))}</ul>
      )}
    </Block>
  );
}

export function Related({ view }: { view: PlateView }) {
  return (
    <Block id="related" title="Related">
      <div className={css.rel}>
        <div><h3>Similar — computed from Characteristics</h3>
          {view.similar.length === 0 ? <p className={css.note}>Similar typefaces appear once the Atlas has more plates.</p>
            : view.similar.map(s => <a key={s.slug} href={`/typefaces/${s.slug}`}>{s.name}<small>Shares: {s.shared.join(', ')}</small></a>)}</div>
        <div><h3>Pairings — The Pairing Desk</h3>
          {view.pairings.length === 0 ? <p className={css.note}>No pairings from The Pairing Desk yet.</p>
            : view.pairings.map(p => <a key={p.slug} href={`/typefaces/${p.slug}`}>{p.name}<small>{p.reason}</small></a>)}</div>
      </div>
    </Block>
  );
}

export function GetIt({ view }: { view: PlateView }) {
  return (
    <section id="get" className={`${css.block} ${css.get}`} aria-labelledby="get-h">
      <div className={css.label}><h2 id="get-h">Get it</h2></div>
      <div>
        <p className={css.big}>Free under the {view.licence.name}.</p>
        <p className={css.links}><a href={view.getIt.url} {...ext}>{view.getIt.label} ↗</a><a href={view.licence.url}>Licence text</a></p>
      </div>
    </section>
  );
}
```
`src/plate/Plate.tsx`:
```tsx
import type { PlateView } from './getPlate';
import type { TesterState } from '@/tester/urlState';
import { Tester } from '@/tester/Tester';
import { GlyphInspector } from '@/glyphs/GlyphInspector';
import { PlateNav, Header, Story, Specimen, Characteristics, Specs, Usage, Related, GetIt } from './sections';
import css from './plate.module.css';

export function Plate({ view, tester }: { view: PlateView; tester: TesterState }) {
  const family = `plate-${view.slug}`;
  const wght = view.measured.axes.find(a => a.tag === 'wght');
  const face = `@font-face{font-family:'${family}';src:url('${view.fontUrl}') format('truetype');font-weight:${wght ? `${wght.min} ${wght.max}` : 'normal'};font-display:swap}`;
  return (
    <>
      <style>{face}</style>
      <PlateNav view={view} />
      <Header view={view} family={family} />
      <Story view={view} />
      <Specimen view={view} family={family} />
      <section id="test" className={css.block} aria-labelledby="test-h">
        <div className={css.label}><h2 id="test-h">Test</h2></div>
        <div className={css.stack}>
          <Tester family={family} axes={view.measured.axes} features={view.measured.features} initialState={tester} syncUrl />
          <GlyphInspector family={family} measured={view.measured} />
        </div>
      </section>
      <Characteristics view={view} />
      <Specs view={view} />
      <Usage view={view} />
      <Related view={view} />
      <GetIt view={view} />
    </>
  );
}
```
`slug` is restricted to `[a-z0-9-]` by the schema, and `fontUrl` is percent-encoded by `publicUrl`, so neither can break out of the inline `@font-face` string.

`src/plate/plate.module.css`:
```css
.mono, .caption, .readout, .sub, .label p, .missing, .dl, .platenav > span { font-family: var(--mono); font-size: 11px; text-transform: uppercase; letter-spacing: .02em; }
.platenav { position: sticky; top: 52px; z-index: 10; display: flex; gap: 24px; align-items: center; justify-content: space-between; padding: 10px var(--m); background: var(--paper); border-bottom: 1px solid var(--ink); }
.platenav ul { display: flex; gap: 20px; list-style: none; font-size: 13px; overflow-x: auto; }
.platenav a { text-decoration: none; }
.getit { font: 11px var(--mono); text-transform: uppercase; border: 1px solid var(--ink); padding: 6px 12px; white-space: nowrap; }
.hero { color: var(--paper); padding: 24px var(--m) 0; min-height: min(820px, 90vh); display: flex; flex-direction: column; justify-content: space-between; overflow: hidden; border-bottom: 1px solid var(--ink); }
.heroMeta { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 16px 24px; font: 11px var(--mono); text-transform: uppercase; border-bottom: 1px solid rgba(239,232,218,.4); padding-bottom: 14px; }
.heroMeta dt { opacity: .75; margin-bottom: 4px; }
.hero .missing { background: rgba(239,232,218,.15); color: inherit; }
.title { font-size: clamp(96px, 28vw, 430px); line-height: .8; letter-spacing: -.05em; font-weight: 700; margin-bottom: -.09em; animation: breathe 9s ease-in-out infinite alternate; overflow-wrap: anywhere; }
@keyframes breathe { from { font-weight: 200; } to { font-weight: 900; } }
.block { display: grid; grid-template-columns: 220px minmax(0, 1fr); gap: 24px; padding: 32px var(--m); border-bottom: 1px solid var(--ink); }
.label h2 { font: 500 11px var(--mono); text-transform: uppercase; }
.label p { color: var(--ink-2); margin-top: 12px; }
.note { font: 13px var(--mono); color: var(--ink-2); }
.missing { background: var(--paper-2); padding: 1px 6px; color: var(--ink-2); }
.story p { font-family: var(--display); font-variation-settings: 'opsz' 18; font-size: 22px; line-height: 1.5; max-width: 68ch; }
.story p + p { margin-top: 14px; }
.story sup a { font: 10px var(--mono); color: var(--terracotta); text-decoration: none; margin-left: 2px; }
.sources { margin-top: 24px; font: 11px var(--mono); padding-left: 2em; overflow-wrap: anywhere; }
.specRow { border-top: 1px solid var(--ink); padding: 8px 0 18px; }
.specRow:first-child { border-top: 0; padding-top: 0; }
.caption { display: flex; gap: 32px; color: var(--ink-2); }
.specWord { font-size: clamp(56px, 14vw, 210px); line-height: 1.05; letter-spacing: -.03em; white-space: nowrap; overflow: hidden; outline-offset: 4px; }
.stack { display: grid; gap: 24px; }
.chars { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 24px; }
.chars h3 { font: 400 32px var(--display); font-variation-settings: 'opsz' 72; }
.sub { color: var(--ink-2); margin: 4px 0 12px; }
.chars table { width: 100%; border-collapse: collapse; font-size: 14px; }
.chars th, .chars td { border-top: 1px solid var(--ink); padding: 8px 0; text-align: left; vertical-align: top; }
.chars th { font: 500 11px var(--mono); text-transform: uppercase; width: 40%; }
details { border-top: 1px solid var(--ink); padding: 12px 0; }
details:last-child { border-bottom: 1px solid var(--ink); }
summary { cursor: pointer; font: 26px var(--display); font-variation-settings: 'opsz' 48; }
.dl { display: grid; grid-template-columns: 200px 1fr; gap: 6px; padding-top: 10px; }
.usage { list-style: none; display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 12px; }
.usage img { width: 100%; height: auto; display: block; }
.usage figcaption { font: 10px var(--mono); text-transform: uppercase; padding-top: 6px; line-height: 1.5; }
.rel { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 24px; }
.rel h3 { font: 500 11px var(--mono); text-transform: uppercase; margin-bottom: 8px; }
.rel a { display: block; border-top: 1px solid var(--ink); padding: 10px 0; font-size: 40px; text-decoration: none; }
.rel small { display: block; font: 10px var(--mono); text-transform: uppercase; color: var(--ink-2); }
.get { background: var(--ink); color: var(--paper); }
.get .label h2 { color: var(--paper); }
.big { font: 300 clamp(36px, 5vw, 64px)/1 var(--display); font-variation-settings: 'opsz' 144; letter-spacing: -.02em; }
.links { display: flex; flex-wrap: wrap; gap: 32px; margin-top: 24px; font: 12px var(--mono); text-transform: uppercase; }
.links a { color: var(--paper); text-decoration-color: var(--vermilion); text-decoration-thickness: 2px; text-underline-offset: 4px; }
@media (max-width: 800px) { .block { grid-template-columns: 1fr; } .platenav > span { display: none; } }
```
Vermilion text on ink is about 4.4:1, which fails AA for small text. So links on the dark Get it block are paper-coloured with a vermilion underline, and vermilion is never used as small text on ink.

- [ ] **Step 6: Run the component tests**

Run: `pnpm test tests/plate`
Expected: all pass (contrast 3, getPlate 5, Plate 8).

- [ ] **Step 7: Write the failing route tests** (covers Review Focus items 1 and 4)

`tests/plate/page.test.tsx`:
```tsx
import { describe, it, expect, vi } from 'vitest';

vi.mock('next/navigation', () => ({ notFound: () => { throw new Error('NEXT_NOT_FOUND'); } }));
vi.mock('@/db/client', async importOriginal => {
  const m = await importOriginal<typeof import('@/db/client')>();
  let db: Awaited<ReturnType<typeof m.getDb>> | undefined;
  return {
    ...m,
    getDb: async () => {
      if (!db) { db = m.createDb('memory://'); await m.migrate(db); await (await import('@/db/seed')).seed(db); }
      return db;
    },
  };
});

import Page from '@/app/typefaces/[slug]/page';
const call = (slug: string, sp: Record<string, string> = {}) =>
  Page({ params: Promise.resolve({ slug }), searchParams: Promise.resolve(sp) });

describe('/typefaces/[slug]', () => {
  it('404s an unknown slug', async () => {
    await expect(call('nope')).rejects.toThrow('NEXT_NOT_FOUND');
  });
  it('renders a plate and clamps a hand-edited axis value', async () => {
    const el = await call('fraunces', { 'ax.wght': '5000', 'ax.XXXX': '3' });
    expect(el.props.view.slug).toBe('fraunces');
    expect(el.props.tester.axes.wght).toBe(900);
    expect(el.props.tester.axes).not.toHaveProperty('XXXX');
  });
});
```
Run: `pnpm test tests/plate/page.test.tsx`
Expected: FAIL, module not found.

- [ ] **Step 8: Implement the route**

`src/app/typefaces/[slug]/page.tsx`:
```tsx
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDb } from '@/db/client';
import { getPlate } from '@/plate/getPlate';
import { parseState } from '@/tester/urlState';
import { Plate } from '@/plate/Plate';

export const dynamic = 'force-dynamic';
type Props = { params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

function toQuery(sp: Record<string, string | string[] | undefined>) {
  const q = new URLSearchParams();
  for (const [k, v] of Object.entries(sp)) if (v !== undefined) q.set(k, Array.isArray(v) ? v[0] : v);
  return q.toString();
}

export default async function Page({ params, searchParams }: Props) {
  const { slug } = await params;
  const view = await getPlate(await getDb(), slug);
  if (!view) notFound();
  const tester = parseState(toQuery(await searchParams), view.measured.axes, view.measured.features);
  return <Plate view={view} tester={tester} />;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const view = await getPlate(await getDb(), slug);
  return { title: view ? `Plate ${view.plateNumber}: ${view.name} — Typeatlas` : 'Not found — Typeatlas' };
}
```
`src/app/typefaces/[slug]/not-found.tsx`:
```tsx
export default function NotFound() {
  return (
    <section style={{ padding: '64px var(--m)' }}>
      <p style={{ font: '11px var(--mono)', textTransform: 'uppercase' }}>404</p>
      <h1 style={{ font: '300 72px/1 var(--display)' }}>This plate isn’t in the Atlas.</h1>
      <p style={{ marginTop: 16 }}><a href="/typefaces/fraunces">See Plate 014 — Fraunces</a></p>
    </section>
  );
}
```

- [ ] **Step 9: Run the full suite and the type check**

Run: `pnpm test && pnpm exec tsc --noEmit && pnpm lint`
Expected: all tests pass, no type errors, no lint errors.

- [ ] **Step 10: Commit**

```bash
git add -A && git commit -m "feat: Fraunces plate route with honest empty states and 404"
```

---
### Task 9: Source the Fraunces content

This is content work, not code. The schema from Task 2 enforces the rule that every claim has a source.

**Files:**
- Modify: `content/typefaces/fraunces.yaml`

**Rules:**
- Use primary sources first: the Fraunces repository README (https://github.com/undercasetype/Fraunces), the Google Fonts specimen and "About" page for Fraunces, and the designers' or foundry's own site. Use secondary sources (articles, interviews) only for claims the primary sources don't cover.
- A source counts only if the page itself states the claim. Fetch each URL and confirm the wording before citing it. Don't cite from memory.
- Write the claims in your own words, 2–5 short paragraphs, focused on why the letterforms look the way they do (influences, the axes, intended use).
- If two sources disagree (for example on a release year), leave the field `null` and note the conflict in the commit message.
- **Tags:** don't commit tag values yourself. Open the plate's glyph inspector, propose values from `VOCAB` for `class`, `aStorey`, `gStorey`, `terminals`, `apertures` and `contrast` with a one-line reason each, and get the user's approval. Tags that aren't approved stay `null`.

- [ ] **Step 1: Fetch the sources and draft the credits, release and story** in `fraunces.yaml` (`designers`, `foundry`, `released`, `story`, each with `sources`).
- [ ] **Step 2: Validate**

Run: `pnpm test tests/content && pnpm seed`
Expected: pass and `seeded 1 typeface(s)`. A validation error naming `fraunces.yaml` means a claim without a source. Fix the content, never the schema.

- [ ] **Step 3: Present the drafted story, credits and proposed tags to the user.** Apply the approved tags.
- [ ] **Step 4: Commit**

```bash
git add content/typefaces/fraunces.yaml && git commit -m "content: sourced Fraunces credits and story"
```

---

### Task 10: Browser verification

Unit tests can't see layout, fonts actually loading, or motion. Check these in a real browser with the chrome-devtools MCP tools (not Playwright).

**Files:** whatever a failed check points at. Each fix gets a test where one is possible.

- [ ] **Step 1: Start the app**

Run: `pnpm seed && pnpm dev` (in the background; PGlite allows one process per data directory, so seed before starting dev). The dev server binds to localhost by default. Don't add `-H 0.0.0.0`.

- [ ] **Step 2: Check each item at http://localhost:3000/typefaces/fraunces**

| Check | How | Expected |
|---|---|---|
| Fonts load | `evaluate_script`: `document.fonts.check("700 40px plate-fraunces")` plus the network list | `true`, and the `.ttf` responses are 200 |
| No console errors | `list_console_messages` | none (React hydration warnings count as errors) |
| Axis slider works | move Weight to 800, read the textarea's computed `font-variation-settings` | contains `"wght" 800`, and the URL has `ax.wght=800` |
| Hand-edited URL | open `?ax.wght=5000&size=abc` | Weight shows 900, size shows the default, no error |
| 404 | open `/typefaces/nope` | status 404 and "This plate isn't in the Atlas." |
| Reduced motion | `emulate` with `prefers-reduced-motion: reduce`, then read the hero `h1` computed `animation-name` | `none` |
| Keyboard | Tab from the top of the page | focus visible on the nav, sliders, number fields, feature pills, glyph buttons and Get it, in order |
| Mobile | `resize_page` to 390×844, then `evaluate_script`: `document.documentElement.scrollWidth <= innerWidth` | `true` (no horizontal scroll) |
| Glyph metrics | inspect `g`, then `A` | the lines sit on the glyph's baseline and x-height visually, and the Unicode value updates |

- [ ] **Step 3: Fix any failures.** Add a test for each one where possible, re-run `pnpm test`, and commit:

```bash
git add -A && git commit -m "fix: issues found in browser verification"
```

---

## Decision: terracotta field variant (resolved 2026-12-01)

Measured WCAG ratios against Paper `#EFE8DA`:

| Colour | Ratio | Small text (AA 4.5) |
|---|---|---|
| Olive `#6B6B3A` | 4.55 | passes, narrowly |
| Terracotta `#B4532A` | 4.09 | **fails** |
| Terracotta darkened to `#A3471F` | 4.95 | passes |
| Vermilion `#E0412B` on Paper | 3.47 | fails (fine for lines and large text only) |
| Vermilion `#E0412B` on Ink | 4.38 | fails (fine for lines and large text only) |

The plate hero puts small paper-coloured captions on the field colour, so terracotta as decided fails AA. Options:
1. Add a darker **field** variant `--terracotta-field: #A3471F` and keep `#B4532A` for large type and graphics.
2. Use terracotta only behind large type, with no small captions on it.
3. Accept the failure (not recommended).

Decided: option 1. Hero backgrounds use `#A3471F`. `#B4532A` stays for large type and graphics.

## Not in this slice

The homepage, Explore and the Index, Stories, Collections, compare mode, realistic contexts, normalised Designer and Foundry tables, WOFF2 conversion, production hosting and a production Postgres.

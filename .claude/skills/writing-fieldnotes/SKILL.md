---
name: writing-fieldnotes
description: Find, import and write a Typeatlas Fieldnote, the site's photograph-led records of typography in the world (content/fieldnotes/*.yaml with images in public/fieldnotes/). Use this whenever the user asks to add, find, source, import, write, edit or fact-check a fieldnote, a photo of signage, a poster, a cover, packaging, a storefront or any "type in the wild" for Typeatlas, or asks to identify the typeface in such an image, or says the copy sounds like AI, even if they don't say "fieldnote". Not for typeface Story paragraphs, Letter of the Week notes or pairing samples.
---

# Writing a Typeatlas Fieldnote

A Fieldnote is one real-world appearance of typography: one or more photographs, each with its photographer, licence and source, plus a short observation. Files live in `content/fieldnotes/<slug>.yaml`, photos in `public/fieldnotes/<slug>/`. The editor guide is `docs/fieldnotes.md`; the rules and their reasons are in `docs/adr/0003-fieldnotes-free-licences-verified-typefaces.md`.

Fieldnotes work only if they can be trusted. Three things matter, in this order:

1. **The image is free to republish.** Public domain, CC0, CC BY or CC BY-SA (2.0 to 4.0). No NC or ND licences, nothing that is merely viewable online. The schema refuses anything else.
2. **Nothing is invented.** A typeface is named only when a source names it for this object, never by looking at the photo. Location, year and designer come from a source or stay `null`. "Typeface not identified" is a normal, honest result.
3. **The observation sounds like a person who looked closely.** Plain, specific, no humour, no praise.

## Workflow

### 1. Find photographs

Search Wikimedia Commons. Its API gives licence and author:

```bash
curl -s -A "typeatlas-research/0.1" "https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=filetype:bitmap%20ghost%20sign&gsrnamespace=6&gsrlimit=8&prop=imageinfo&iiprop=extmetadata|size&format=json&formatversion=2"
```

Short queries work best. Commons rate-limits (HTTP 429): pause a few seconds between requests. Pick photos where the lettering is clear and fills the frame; skip ones where the location or subject is uncertain in the description, and scans with colour bars or rulers.

Look at each image before writing about it (open the downloaded file). Several earlier drafts described things that were not in the photo.

### 2. Import

```bash
pnpm fieldnote:import "File:<exact Commons title>" <slug> [--n 2] [--photographer "Name as credited"]
```

It refuses unusable licences, downloads a rendition, reads the real pixel size and prints the `images:` block. If the author field is a link or a paragraph, read the file page and pass `--photographer`.

### 3. Write the YAML

Follow the template in `docs/fieldnotes.md`. Notes:

- `number` is the next free number. `issue: "YYYY-MM"` is the month it comes out in; it stays hidden until the 1st of that month. `featured: true` leads its issue, at most one per issue.
- Fill `application`, `location`, `year`, `designer` only from the Commons description or another source; otherwise `null`. `year` and `designer` need a `source`.
- Quote any URL that contains a comma.
- `alt` says what the photo shows, for someone who can't see it.
- `typography` stays `null` unless a source names the typeface for this object. Then give `name`, `verification` (required), and `typeface` only if we host it (a catalogue slug), which also makes this the typeface's Usage.

### 4. Write the observation

Two short paragraphs. Read `references/tone.md` first: it has the voice, the stance for each category, before-and-after rewrites and model observations from published Fieldnotes.

- Describe what is visible: letter shapes, weight, spacing, colour against ground, how the lettering sits on the object, what overlaps it.
- Anything not visible (who made it, when, where, what it advertised) needs a source in `sources:`, and the sentence says where it comes from ("Wikimedia Commons describes it as…").
- Quote only exact words from the source.
- Our judgement is allowed when it is plainly ours and about what we can see.

### 5. Check

```bash
python3 .claude/skills/writing-fieldnotes/scripts/tone_lint.py content/fieldnotes/<slug>.yaml
pnpm vitest run tests/content/fieldnotes-repo.test.ts tests/content/fieldnote.test.ts
DATABASE_URL= pnpm dev     # then open http://127.0.0.1:3000/fieldnotes/<slug>
```

The linter catches stock phrases, em dashes, rhetorical questions and long sentences; fix them by rewriting, then do the read-aloud check in `references/tone.md` §7. The tests check the licence, every image's file and size, and the typeface rules. Without the empty `DATABASE_URL`, dev reads Neon, which won't have the new entry yet.

For numbers about a font we host (rarely needed here), `scripts/measure.cjs` prints x-height and widths at any axis setting.

### 6. Hand over

Tell the user: the entries added and which issue they are in, each image's licence and photographer, which facts came from which source, anything left `null` or unidentified and why. Don't run `pnpm db:seed`, commit or push unless asked; seeding writes to the production database.

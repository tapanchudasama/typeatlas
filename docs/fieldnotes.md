# Adding a Fieldnote

A Fieldnote is a YAML file in `content/fieldnotes/` with its photographs under `public/fieldnotes/<slug>/`. The repo is the source of truth (ADR 0002); `pnpm db:seed` copies it into the database. Rules and reasons are in ADR 0003.

## 1. Find a photograph

Wikimedia Commons, free licences only (public domain, CC0, CC BY, CC BY-SA). Read the file's page: description, author, licence. Choose images that show lettering clearly, even if the typeface is unknown.

## 2. Import it

```bash
pnpm fieldnote:import "File:Some photo.jpg" <fieldnote-slug> [--n 1] [--photographer "Name"]
```

It downloads a 2000px rendition to `public/fieldnotes/<slug>/<n>.jpg` and prints the `images:` entry with the real pixel size and the photographer, licence, licence link and attribution from Commons. It refuses licences we can't use. If the Commons author field is a link or a paragraph, it stops and asks for `--photographer`; read the file page and give the name as credited there.

## 3. Write the file

```yaml
slug: lisbon-metro-signage
number: 11                  # next free number
issue: "2027-02"            # the month it comes out in; hidden until the 1st of that month (UTC)
added: "2026-12-03"
featured: false             # leads its issue; at most one per issue (else the newest leads)
title: Station name, Baixa-Chiado
category: signage-wayfinding   # signage-wayfinding | editorial-publishing | branding-packaging | food-hospitality-retail | digital-interfaces | posters-graphic-art
application: Station sign      # null if unknown
location: { place: Baixa-Chiado station, city: Lisbon, country: Portugal }   # null if unknown
year: null                     # or { value: 1998, source: "https://…" }
designer: null                 # or { name: …, source: "https://…" }
images:                        # first is the main image; paste the import output, then write alt text
  - file: fieldnotes/lisbon-metro-signage/1.jpg
    alt: What the photograph shows
    width: 2000
    height: 1333
    credit: { … }
typography: null               # only with a verification source, see below
observation:                   # 2 short paragraphs; plain description of what is visible
  - text: …
    sources: []                # add https links for any fact that is not visible in the photo
related: []                    # optional; otherwise the same category is shown
```

Quote any URL that contains a comma. Write `null` for anything you cannot source.

### Naming a typeface

Only when a source names it for this object:

```yaml
typography:
  name: New Johnston
  typeface: null               # catalogue slug if we host it, else null
  foundry: null
  classification: humanist     # optional; from the typeface vocabulary
  verification: "https://en.wikipedia.org/wiki/Johnston_(typeface)"   # required
```

A catalogue `typeface` also makes the Fieldnote that typeface's Usage. Don't identify a typeface by eye.

### Observation

Say what a reader can see in this photograph: where strokes thicken, how letters are spaced, how the lettering sits on the object. Keep it short and concrete, with no jokes and no praise. Facts you can't see (dates, designers, places) need a source link. Run `python3 .claude/skills/writing-fieldnotes/scripts/tone_lint.py content/fieldnotes/<slug>.yaml` to catch stock phrases.

## Issues

Fieldnotes come out monthly. `/fieldnotes` shows the current issue (the latest month that has started); older issues move to `/fieldnotes/archive`. To prepare next month, add its files with that month in `issue`, seed, and push any time: they stay hidden until the 1st and then appear without a redeploy. Aim for five or more entries per issue, and mark one `featured: true` to lead it.

## 4. Check and publish

```bash
pnpm test                 # validates every file, image size and credit
DATABASE_URL= pnpm dev    # look at /fieldnotes and /fieldnotes/<slug>
pnpm db:seed              # writes to Neon
```

Then commit the YAML and the images and push.

# Typeatlas: design proposal (draft v0)

> **Naming update:** this document says "plate" throughout. Visitors now see "typeface page" and "Typeface No. 014" instead; "plate" survives only in internal code names. See `CONTEXT.md`.

Vocabulary follows `CONTEXT.md`. Decisions already made are in `docs/adr/`. Evidence for the claims about reference sites is in `docs/research/reference-sites.md`. Nothing here is built yet. Specific typefaces named as candidates are unverified choices to be tested, not decisions.

## 1. Where Typeatlas differs

The references each do one job well. Foundry sites (Klim, Grilli, Pangram Pangram, Dinamo) put a specimen first and a buy step last. Fonts In Use has the best evidence standard but no live type. Typewolf curates. Eye and BP&O publish essays and case studies. None joins them. Three gaps are worth building around:

1. **One Typeface page that holds specimen, evidence and story together.** Usage is low on foundry pages, absent from Typewolf's metadata, and unrelated to specimens on editorial sites.
2. **Search by visual Characteristic.** No reference lets you ask for "single-storey `a`, rounded terminals, open apertures". Foundries give one classification word.
3. **A neutral voice.** A foundry can't honestly say "this other face is closer to what you want". Typeatlas can, because it doesn't sell (ADR 0001).

## 2. Identity: the atlas

**Concept.** An atlas of letterforms. Every Typeface is a numbered **plate**: a specimen page with the technical annotation of a survey sheet (plate number, coordinates for the Characteristics, callouts pointing into the letterforms). Explore is "the index". The name does the conceptual work, so the design doesn't need a decorative map metaphor, only the discipline of plates, indexes, scale bars and marginalia.

**Palette.** Warm paper ground (about `#EFE8DA`), ink black text (about `#15130F`), with terracotta, muted olive, and sparing cobalt or vermilion as accents. The references show page colour is part of a typeface's identity (Signifier blue, Marfa orange). We keep that, with a limit: the site chrome stays paper and ink, and each Typeface plate may carry **one editorially chosen field colour**, checked for contrast, used on its hero and nowhere else. Hexes are starting points and need testing in context.

**Type system.** The site is set in typefaces from our own catalogue (OFL), so the chrome is itself a specimen. Roles: a display serif for headlines, a grotesque for UI, a monospace for annotations, axis readouts and metadata. Candidates to test, not chosen: Fraunces or Instrument Serif, Inter or a similar grotesque, JetBrains Mono or IBM Plex Mono. On a Typeface plate, the plate's own typeface takes over the display role.

**Layout.** Full-width, minimal outer margins, a 12-column grid used asymmetrically. Specimen rows run edge to edge. Story body text keeps a readable measure (about 60–75 characters), with images and pull-quotes breaking out of it. Full-width everywhere would hurt long-form reading.

**Annotation language.** Monospace captions under every specimen sample: style name, weight value, size in px, tracking. Grilli and Klim both do this and it's the best idea on the Evaluate side. Letterform anatomy callouts (A, B, C…) drawn as thin rules over the glyphs.

**Imagery.** Real Usage only under "Type in the Wild". Mockups are always labelled. Generated imagery is for brand assets (posters, abstract letterform compositions, Story headers), not for evidence. Anatomy illustrations are drawn from the actual font outlines, not stock or generated.

**Motion.** Restrained, like the references. One live axis animation is allowed on a hero. Everything animated respects `prefers-reduced-motion`.

## 3. Homepage information architecture

The homepage is an index, not a pitch. No left headline, no right illustration, no three-card row.

1. **Slim masthead (sticky).** Wordmark, Explore, Stories, Playground, Collections, a search field focused with `/`.
2. **Letter of the Week (decided).** The first viewport is one glyph from one Typeface, edge to edge, in a field colour: metric guides, lettered anatomy callouts with a short explanation of each part, a monospace caption (Typeface, class, axes, licence), a live editable line, and a link to the related Anatomy of Type Story. It is editorial and rotates weekly by hand.
3. **The Index (Characteristic filter).** A horizontal strip of live facets (`a`: single / double-storey, terminals, contrast, class, monospace) that filters a ribbon of specimens right on the home page. This is the product's main differentiator, shown immediately, with counts per facet.
4. **Stories.** One lead story at scale, then the series as a text list (Anatomy of Type, Typeface Stories, Type in the Wild, The Pairing Desk…). Byline, date and reading time before the title, as Eye and Klim do.
5. **Type in the Wild.** A masonry of Usage, mixed tile sizes, each caption naming the project and all typefaces used, with provenance on hover or focus.
6. **Playground entry.** An inline tester with the week's Typeface and a "Take this to the Playground" link that carries the state in the URL.
7. **The Atlas (directory).** A typographic table of contents: Typefaces A–Z with year and classification, then Designers and Foundries. This doubles as the footer.

## 4. Typeface plate (detail page)

Sticky in-page nav with the section name tracking scroll. The "Get it" link sits in that nav (like the references' Buy), but it is an outbound link to the Foundry and never the page's hero action.

1. **Plate header.** Plate number, name set huge in the typeface, Designer, Foundry, year, classification. Optional field colour.
2. **Design story.** Short history with a source link on every claim. Unverified fields are left blank, not filled. A longer Story links from here.
3. **Specimen.** One row per style: monospace caption (style, weight, px, tracking) above a large editable word. Words are chosen to show letterforms, not Lorem ipsum.
4. **Playground embed.** The single-font tester and glyph inspector (see §5).
5. **Characteristics.** Two clearly separated groups: *Measured* (from the font file: axes, features, Latin coverage, glyph count, x-height ratio, monospace) and *Tagged* (editorial, from the controlled vocabulary: `a` form, terminals, apertures). Each tag links to Explore filtered by that Characteristic.
6. **Specs and credits.** Disclosure panels, as Klim does: Designer(s) and collaborators, Foundry, release year or version, number of styles, formats, variable axes with ranges, web file sizes, licence type.
7. **Usage.** Verified entries only. Each shows project, credit, source link, artwork date versus date added, and which typeface is which where several are present (Fonts In Use's standard).
8. **Stories featuring this Typeface.**
9. **Similar and Pairings.** Similar is computed from Characteristics. Pairings are curated with a one-line reason.
10. **Licence and "Get it".** Licence type, a free-licence indicator where relevant, and the outbound link. An attribution and OFL text for hosted fonts.

## 5. Playground

**First slice (decided):** single-font tester plus glyph inspector, on hosted fonts only (ADR 0002).

- **Controls.** Style selector, size, leading, tracking (slider with a numeric field each, the Pangram Pangram pattern), variable-axis sliders with a live monospace readout (the Dinamo pattern), OpenType feature pills. Text is editable in place.
- **No fake controls.** Controls are generated from what the font file actually contains. A font with no weight axis has no weight slider. A feature the font lacks is absent, not greyed and inert.
- **Glyph inspector.** A glyph grid for the font. Selecting a glyph opens a large view with metric lines (baseline, x-height, cap height, ascender, descender), advance width, its Unicode value and name, and an outlines toggle.
- **State in the URL.** Typeface, style, text, sizes, axes and features are all in the URL. Sharing a comparison needs no accounts or storage, and a Story can link into a configured Playground.
- **Later slices, not in the first:** side-by-side compare with synchronised text and size; Characteristic diffs between two Typefaces; realistic contexts (terminal, code editor, dashboard, editorial headline, long-form reading, wordmark, e-commerce, mobile app), every one labelled **Mockup**.
- **Accessibility.** Full keyboard operation, visible focus, labelled sliders, and reduced-motion support. The editable text areas get proper labels.

## 6. Explore and the Characteristic vocabulary

Explore combines faceted filters (with counts), a Characteristic filter strip, and curated Collections. A draft vocabulary, to be reviewed by someone with type-design expertise before use:

| Characteristic | Kind | Values (draft) |
|---|---|---|
| Class | Tagged | grotesque, neo-grotesque, humanist, geometric, transitional, Didone, old-style, slab, monospace, script… |
| `a` form | Tagged | single-storey, double-storey |
| `g` form | Tagged | single-storey, double-storey |
| Terminals | Tagged | flat, rounded, angled, ball |
| Apertures | Tagged | open, closed |
| Stroke contrast | Tagged at first, measurable later | low, moderate, high |
| x-height ratio | Measured | number |
| Monospace | Measured | yes / no |
| Variable axes | Measured | names and ranges |
| OpenType features | Measured | list from the font |
| Latin coverage | Measured | Basic, Extended |

The values are a closed list per Characteristic, so tags stay searchable and consistent.

## 7. Stories

A structured page with a byline, date, reading time and a standfirst. A readable text column with breakouts. Footnotes and source lists, as Klim does. A "Featured Typefaces" block with live specimens that open in the Playground. Anatomy illustrations come from real outlines. Stories reference Typeface, Designer and Foundry records directly, so every name is a link.

## 8. Where I'd push back on the brief

- **Page colour per Typeface** needs a contrast check and an editorial owner, or it becomes noise. Proposal: one chosen colour per plate, tested for AA on the hero text.
- **Edge-to-edge everywhere** works for specimens but hurts reading. Stories keep a measure.
- **Searchable Characteristics don't scale for free.** Each tag is a typographic judgement. Starting with 20–30 deep profiles keeps this honest, and the vocabulary should stay small.
- **A free-fonts-only catalogue risks looking like Google Fonts with better pages.** Depth (story, Usage, Characteristics, pairings) is the differentiator, so the first slice must show that depth on one plate.
- **Realistic contexts are Mockups.** They are useful for evaluation and must never sit near Usage without a label.
- **Live weight animation and 400px type** need reduced-motion fallbacks and sensible behaviour on small screens. The references didn't show these, and I haven't tested their mobile layouts.

## 9. Decisions I need from you

1. ~~**The atlas concept.**~~ Decided: keep it. Plates, the Index, legend-style annotations, measurement lines and an A–Z gazetteer, with no literal map graphics.
2. ~~**Palette direction.**~~ Decided: Paper `#EFE8DA`, Paper 2 `#E6DDCB`, Ink `#15130F`, Ink 2 `#4A453C`; Terracotta `#B4532A` for large type and graphics; field colours Terracotta field `#A3471F` (4.95:1) and Olive `#6B6B3A` (4.55:1), one per plate, hero only, AA-checked; accents Vermilion `#E0412B` (lines, large text, underlines; fails AA as small text) and Cobalt `#2340A8` (technical annotation).
3. ~~**Site typefaces.**~~ Decided: Fraunces (display), Inter Tight (UI), JetBrains Mono (annotations, readouts), all OFL and hosted from our own catalogue.
4. ~~**Homepage.**~~ Decided: Letter of the Week is the first viewport, as in `docs/mockups/home.html`.
5. ~~**First vertical slice.**~~ Decided: the Fraunces plate. Its history, credits and dates must be sourced before they appear.

## 10. Not implemented

No code exists. This proposal is unvalidated on mobile. Reference-site observations are limited as noted in the research file (lazy-loaded imagery, one desktop viewport, no tester driven with real typing).

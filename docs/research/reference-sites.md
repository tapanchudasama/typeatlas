# Reference site research: specimen, detail and editorial pages

Researched 2026-12-01. Vocabulary follows `CONTEXT.md` (Typeface, Family, Font, Designer, Foundry, Usage, Mockup, Characteristic, Explore, Stories, Playground).

## Method and confidence

Two evidence levels are used. Statements are tagged where it matters.

- **[B]** Observed in a real browser (chrome-devtools): screenshots, DOM inspection (control types, ranges, computed font sizes, scroll heights).
- **[F]** Taken from a text-only page fetch (WebFetch returns a summarised markdown view with no visuals). Section order and metadata are reliable. Anything about colour, scale or motion is not.

Limits:

- Klim "in use" and Dinamo "In Use" images were lazy-loaded placeholders in the browser. I saw the grid layout and captions, not the work itself.
- Eye Magazine: a newsletter modal covered the article and could not be dismissed by script. I saw the page chrome and three-column structure behind it, plus the article text via the DOM.
- Typewolf and Fonts In Use pages were screenshotted at the top only. Lower sections come from [F].
- No tester was driven end to end with real typing. Control types and ranges come from the DOM, so exact behaviour on input (live re-render, debounce) is inferred from that and marked as such.
- Prices, version numbers and dates below are as seen on the day and will change.

---

## 1. Klim Type Foundry (klim.co.nz)

URL patterns [F]: `/fonts/<family>/` (family page), `/collections/<name>/` (multi-family collection, for example Söhne), `/buy/<name>/`, `/blog/<slug>/`, `/in-use/`, `/blog/tag/interviews/`, `/test-fonts/`.

### Collection page (Söhne) [B+F]

Section order:

1. Slim fixed top bar: foundry name, "Fonts", collection name on the left. Red "Buy fonts" button and menu icon on the right.
2. Full-viewport black hero with a single giant lowercase "a" in white. It is a rough, ink-textured scan of a physical letter, so the hero is an artefact photograph, not clean vector.
3. Black screen with a huge two-line title: "Söhne" in the heavy weight, "—Collection." in a light weight. Both are set at about 200px or more and left-aligned to the page margin. Weight contrast does the work.
4. Information: short description plus "Continue reading" to a long design essay on the blog.
5. Credits and awards (design, engineering, collaborators, awards with years).
6. Technical details: release year, current version, classification, formats, glyph counts, number of styles, kerning pair count (a precise figure, which signals craft).
7. Test font and PDF specimen links.
8. Families: one block per family. A left-hung label ("Families") sits in a narrow column. The right column has the family name large, then every style as a live word in its own style, with the numeric weight as a small superscript. Style names are in German (Extraleicht, Kräftig, Halbfett). The words sit on one wrapped line. "View Söhne →" goes to the family page.
9. Newsletter, footer. The footer is a full site map: all families, custom fonts, information, support.

### Family page (Signifier) [B+F]

Page is about 32,000px tall.

- **Colour:** the page takes its colour from the typeface. Signifier is saturated blue with white type. A header control toggles light and dark ("◑").
- **Header:** foundry, "Fonts", family name. On the right a section-jump dropdown ("Select", which changes to the current section name as you scroll), the theme toggle, "Download test fonts" and a red "Buy fonts" button.
- **Hero:** a blank blue screen with the word "Signifier." set huge and cropped at the bottom edge of the first viewport. The wordmark is the hero image.
- **Collapsible disclosure rows** (all closed by default): Credits and awards, Technical details, Variable font axes, Language support, Recommended minimum size and web font file sizes. The last holds a table of sizes in px and pt and the file size per web font. The axis panel states the axis range (weight 100 to 900, default 400).
- **Detail strip:** twelve "Detail 1 to 12" buttons, a numbered carousel of close-up crops of letters.
- **Specimens:** one row per style (14). Each row has a four-column meta line (style name, weight number, size in px, tracking value, for example "Thin / 100 / 273px / 0.000") above a single huge editable word ("Neoplatonist"). The word is set around 270px and fills the viewport width. Words are chosen to show off letters (long words with ascenders, descenders and rare joins). The rows are `contenteditable`, so the visitor can type into any row. Style buttons beside each row.
- **OpenType features and Glyphs:** both have "Show outlines" toggles. There are "See all glyphs" and "See all OpenType features" buttons.
- **"Signifier in use":** a masonry grid in mixed tile sizes (one large, several tall, several wide). Each tile caption is: project name, a small count badge (number of images in that project, for example 10, 13, 9) and the typefaces used in it, often more than one ("Die Grotesk & Signifier"). So Usage is credited at project level with every typeface named.
- **Metadata presented:** designer, engineer, collaborators, awards (year-stamped), release year, version, classification (for example "Modern: Oldstyle"), formats, feature list, glyph count, kerning, number of styles, axis range. No prices on the page. Buying is a separate `/buy/` flow.

### Blog / story page (Die Grotesk design information) [B+F]

- Black top bar with breadcrumb (Klim, Blog, post title).
- Full-bleed hero: a collage of a vintage Helvetica specimen in red and grey with the word "Grotesk" overlaid. The imagery is archival, not a mockup.
- The title is set in the foundry's own grotesque, very large, left-aligned to a central column. The body then scrolls up over the image on a grey ground.
- Body text: a serif (Martina Plantijn, the foundry's own face), 36px / 42px, column about 980px wide. The text is hyphenated ("type-face", "famil-iar"). About 3,600 words, a roughly 15-minute read. No subheadings in the body. It is one continuous essay.
- Epigraphs and quoted excerpts are italic set-off blocks. Footnotes are numbered, with back-links.
- Ends with a "Featured fonts" block (preview plus Buy), "Notes & references", three "More blog posts" cards, a newsletter box.
- Byline, date, word count and reading time sit directly under the standfirst.

### Distinctive

- The foundry sells its fonts by writing about them. Each design has a long-form "design information" essay, linked from the specimen.
- Dense but quiet technical detail (kerning pair counts, minimum recommended sizes, web file sizes) that other sites leave out.
- Page theme colour is part of the typeface's identity.
- Type is shown at a scale that makes the page layout the specimen.

---

## 2. Grilli Type: GT Eesti (grillitype.com/font/gt-eesti) [B+F]

### Section order

1. Two-tier fixed header. Top line (small): Grilli Type, Fonts, Custom, More on the left; Trials, Sign in, Cart on the right. Second line (very large, same scale as a headline): "GT Eesti", "Design", "Specimen", "Specs" on the left and "Buy fonts" on the right. The second line is the in-page nav and highlights (black versus grey) the section you are in. Clicking scrolls and updates the URL hash (`#design`, `#specimen`, `#specs`).
2. Hero: full-viewport black field with a collage of huge flat-colour letters ("b", "a", "c" in green, yellow, red) and geometric shapes, plus two cartoon faces. The imagery is made from the letterforms. It is illustration, not a photograph.
3. Intro paragraph about the design's Soviet-era roots, plus a short metadata list and "Buy fonts".
4. Design: heading "Soviet style", two huge "Aa" samples comparing the Display and Text subfamilies at different weights, four numbered feature blocks with lettered callouts (A to D), and Latin and Cyrillic samples side by side ("Laika" and "Лайка").
5. Design body text: a two-column block of very large running text (about 50px) that is itself a variable-font sample. The caption bar under each text shows the font name, a live "Weight" number and the px size ("Weight 104 / 316px").
6. Specimen: tabs "Variables" and "Styles". The Variables tab shows a single giant word ("Täheke", about 440px) whose weight animates continuously. The caption reads "GT Eesti Display VF / Weight 102 / 441px", and the weight number changes in real time. Below it is a row of four columns of 17px running text, each in a different weight (Light, Book, Regular, Medium), each with its own caption (font name, size). More rows follow: Cyrillic, uppercase alphabets at the extremes, a repeated word across weights.
7. Controls (in the specimen): style dropdown, Upright and Italic buttons, Script dropdown (Latin or Cyrillic), Features dropdown (case, cpsp, dlig, pnum, ss01 and so on, each shown as on or off). The specimen blocks are `contenteditable` (four of them), so visitors type their own text.
8. Specs: collection summary for the Text and Display families (14 styles each), a full style list with numeric weights (25 to 800), glyph-set grids, an OpenType feature list, and four stylistic-set toggles (ss01 Circular dots, ss02 Compact accents, ss03 Historical "ß", ss04 Alternate "w" and "v"). Each toggle button shows its name, a description and On or Off.
9. Credits (collapsible), Minisite card (links out to gt-eesti.com), Specimen PDF card, "Show OpenType Features", "Show Language Support" (188 and 74 languages, with the long lists expandable), "Show Design Space".
10. Licensing banner in saturated violet with the statement set in large type: "Licensing … full collection $745+, single-family $660+, single styles $80+". Next to it, a trial card ("free trial fonts package"). Both have cartoon illustrations (a detective cat on a dog).
11. Footer with a full site map and "Fonts in use" and "Stories" links.

### Metadata presentation

Designer (Reto Moser), year (2016), number of styles (28), subfamilies, number of scripts and languages, price tiers in a sentence at the end. Price is large, not in a table. Trial and PDF are cards, not buttons.

### Imagery of real-world use

Very little on this page. Two images only: a photograph of a printed alphabet book that inspired the design, and a minisite thumbnail. Real use is pushed to a separate "Fonts in use" section reached from the footer.

### Distinctive

- A navigation row set as headlines, so the nav is itself specimen.
- Live numeric readouts (weight, px size) printed under every sample as a caption, so the specimen shows its own parameters.
- Auto-animating variable axis plus an editable sample.
- The licence banner turns the commercial step into a poster.

---

## 3. Pangram Pangram: PP Neue Montreal (pangrampangram.com/products/neue-montreal) [B+F]

URL pattern: `/products/<slug>`. Other: `/blogs/font-in-use`, `/blogs/journal` (called "Academy"), `/collections/fonts`, plus microsites for flagship families (neuemontreal.com).

### Section order

1. Header: foundry name, "All fonts", "Font starter pack", "Font in use", "Academy", "Support", search, cart and account icons.
2. Hero: small yellow "Update" pill, family name very large in the family's own heaviest weight, one-line tagline ("Rooted in Montreal's design heritage, from Expo 67 to today's global creative landscape"). On the right: outlined "Try for Free" and solid orange-red "Buy Now" buttons, and under them "Free to try / Licenses start at $40".
3. Full-width photograph (archive film still of Montreal) with the letter "W" arranged in a rotating ring over it. Then rounded cards: a red poster with black "NVI" letters and a vintage Expo photo with credit "Designed by Francesca Bolognini & Mat Desjardins, © 2026".
4. **Sticky in-page nav** appears on scroll as a blurred translucent bar: home icon, family name pill, then "Styles / Sampler / Variable / Glyphs Set / Features / Infos / Pairings", then "Try for Free" and "Buy Now". The buy buttons never leave the screen.
5. Style list: "36 Styles", with sample rows, Hairline 100 to Black Italic.
6. **Type tester cards** [B, DOM verified]: each is a rounded grey card with controls in a top row and a very large editable line below (for example "A timeless grotesque."):
   - style dropdown (the card shown starts at Black; another at Hairline Italic)
   - three labelled sliders each paired with a numeric input: **Size** (11 to 800), **Leading** (0 to 20), **Spacing** (-50 to 100)
   - pill toggles for OpenType features: Alt a, Round dots, liga, Case, dlig, tnum
   - a pill with the family name that acts as a family switcher
   Several cards stack (different default sizes: 160, 120, 32, 13), so a single page demonstrates display through text sizes.
7. A variable-font card with **Weight** (100 to 900) and **Italic** (0 to 1) sliders [B, DOM].
8. Descriptive history copy, glyph overview ("See all glyphs"), microsite promo.
9. Features: alternates, round dots, ligatures, case-sensitive forms, tabular numbers, each shown as a mini specimen.
10. Version changelog ("What's new in Version 3.00"), credits (designers Mat Desjardins and Francesca Bolognini, collaborator Demande Spéciale), categories (Cyrillic, Grotesk, Sans Serif, Text, Variable), formats, scripts.
11. Licensing and cart: package options (Complete, Upright, Italic, Essentials, Text, single weights), subtotal, "Add to cart", corporate licence contact. The purchase widget is embedded in the specimen page.
12. "Neue Montreal in use": project cards with category labels (Branding, Digital, Print, Event) and project names (for example Canada-EU Summit, Veda, The Moraine).
13. "Pairs well with": four other Pangram Pangram typefaces, each with "Check it out".

### Distinctive

- The most complete tester controls of any site visited: size, leading and tracking sliders with numeric entry, feature pills, style dropdown, all per card.
- Buying is built into the page, with a free try and a visible price floor ("from $40").
- Cross-selling is through typographic pairings from the same foundry, not other brands.
- Warm, saturated, rounded UI (pills, soft cards) in contrast to Klim and Grilli.

---

## 4. ABC Dinamo: Marfa (abcdinamo.com/typefaces/marfa) [B+F]

URL pattern: `/typefaces/<slug>`, `/buy/<slug>`, `/news` (blog), `/custom` (client work), `/font-customizer`.

### Section order

1. Minimal header: round menu button, "DINAMO" wordmark with a lips emoji, a live "10 online" visitor pill, Login. Header sits on the page's colour field.
2. Hero: full-viewport orange-red field. In the centre a white pill containing the family name in the typeface with up/down arrows: this is a **typeface switcher** for jumping between the roughly 50 Dinamo families.
3. Purple band with a **pill anchor nav**: Families, Try, Features, Info, Glyphs, In Use, then PDF Specimen and Trial fonts (orange pills with arrows), and "Buy" (black pill). The nav is sticky and collapses to "Try, ..., PDF Specimen, Trial fonts, Buy" as you scroll.
4. Playful cookie banner: a hand tossing a fortune cookie reading "Accept Cookies?" and a yellow card ("No tracking").
5. Families: three pill tabs (Marfa, Marfa Semi Mono, Marfa Mono) listing weights Thin to Black plus italics.
6. **Try**: a huge rounded card with a large sample ("Programming my Dog") in the typeface. A variable-axis control row sits below it in a monospaced font: **Mono 0, Slant -14, Weight 286**, each a small slider with its live value printed beside it [B, DOM verified: Mono 0 to 1, Slant -16 to 0, Weight 200 to 900]. Further cards use lines like "you have to show True the..." with per-card **Fontsize** sliders (ranges 16 to 235, 16 to 483, set per card). Feature checkboxes at the top: ss01, ss02, onum, tnum, zero.
7. Features: alternate a, circled numbers and small caps, each with a copyable CSS snippet (`font-feature-settings`, for example ss01 and smcp). Free font customisation promo.
8. Info: background text ("Gothic No. 6"), a supported languages list with "Show more / Show less".
9. Credits (design, spacing and kerning, production). No release year on this page.
10. Glyphs (character overview).
11. **In Use**: image and video gallery with captions naming project and designer (James Fuentes Gallery by OtherMeans, Sqirl by Stephen Bogdan, D&AD "Imagine Everything" by Studio Dumbar with video, La Gaîté Lyrique by Large, Plasma Magazine with photographer credit).
12. "Buy Marfa", footer.

### Metadata

Designers, spacing and kerning credit, production credit, language list, number of styles. Licensing is "value-based" and explained on a separate page. No prices on the specimen.

### Distinctive

- Personality: jokes, pills, emoji, a live visitor count. The brand voice is as much the product as the font.
- Variable-axis sliders labelled in code-like monospace with live numbers.
- CSS snippets shown beside OpenType feature demos, a developer-friendly touch.
- Usage includes video and credits both the designer and photographer.

---

## 5. Fonts In Use (fontsinuse.com) [B+F]

URL patterns: `/typefaces/<id>/<slug>`, `/uses/<id>/<slug>`, `/tags/...`, `/search/advanced`, `/map`, `/blog`.

### Typeface page (Helvetica) [B+F]

1. Masthead: condensed bold wordmark, tagline "An independent archive of typography", sponsor line, search box with "Advanced Search", nav "Collection, Blog".
2. Thick rule, then three dropdown facets: **Topics, Formats, Typefaces**.
3. Typeface header: the typeface name is rendered as an image of itself (a specimen, not live text). Beside it, prose history with inline links to every person, foundry and related design ("By Max Miedinger with art direction by Eduard Hoffmann at Haas. Design began in 1956…"). "More…" expander.
4. Four metadata columns next to the prose: **Foundries** (Haas 3765, Linotype 13619, Stempel 2844), **Designers** (with counts), **Release Date** (1957), **Related Typefaces** (with counts and "47 More…"), **Get the Fonts** (MyFonts link) and **Info** (a long list of external primary sources: history articles, Wikipedia, index cards, dated historical ads and specimens, with "8 More…"). Every number is the count of uses in the archive.
5. "Helvetica in use" heading with filter "Show: All (1545) / Staff Picks (313) / Blog (16)", sort "Contribution Date / Artwork Date / Most Discussed / Most Liked / Most Viewed" and a grid or list toggle.
6. Grid of Usage thumbnails (about six across, mixed aspect), each with title, year, credits, contributor and up to three typeface chips. Pagination to page 5.

### Use entry page (Alka-Seltzer International ad series) [B+F]

1. Same masthead and facets.
2. Title in the condensed bold face at 48px, then "Contributed by <person> on <date>. Artwork published in <year>." with "Like" count and "Add to Set" buttons.
3. Two-column layout: left column (about 700px) article with 4 large images (700px wide, portrait posters) interleaved with prose; right sidebar lists **Typefaces** (each rendered as a small image of its name in its own letters, with a "+" to follow; one "Sample unavailable"), **Formats**, **Topics**, designers or agencies with use counts, tags, artwork location, and **Sets**.
4. Article prose in four sections: context, the campaign's history, a quotation from a period trade magazine, a typeface identification note explaining which face is which and where the type was set.
5. Every image has a caption with source credit ("eBay source credit… (edited)"), licence ("All Rights Reserved") and links to full size.
6. Comments (the contributor adds supplementary evidence in comments, such as a 1962 sample), comment form.
7. "More in Food/Beverage", "More in Posters/Flyers", "More Fonts In Use" strips.

### Distinctive

- The model of a Usage with verified identification: typefaces are listed with where and how they were set.
- Provenance: image source, rights status and date of the artwork versus date of contribution are separate fields.
- Everything is faceted and counted (Topics, Formats, Typefaces, Designers, Foundries). Counts double as a navigation signal.
- Plain web typography: a utilitarian, text-dense, link-heavy layout (underlined links, no cards). Authority comes from content.
- Sponsors replace ads. Staff Picks as an editorial layer.

---

## 6. Typewolf (typewolf.com) [B top of one page; F elsewhere]

### Typeface page (Neue Montreal) [B+F]

1. Centered wordmark in a high-contrast display serif with tagline "What's Trending in Type", and a small-caps spaced sans nav: Font Lists, Lookbooks, Checklist, Free Fonts, Learning Resources. Whole page is one muted palette (dusty mauve ground, plum text). The palette is a single colour pair.
2. Two columns. Left: typeface name in a bold serif, one paragraph of prose (designer, foundry, year, character of the design) and a solid "Get Neue Montreal →" button to the foundry. Right: a **specimen** that is only one short word ("Handgloves") set in the font, then small-caps labelled link groups: **Similar fonts**, **Closest match on Adobe Fonts**, **Monotype Fonts subscription**, **Closest free alternative on Google Fonts**, **Suggested pairing**. Affiliate links are marked with an asterisk and a disclosure.
3. "Font Pairings" feed: about 28 "Site of the Day" entries, newest first, each a thumbnail, site name, date and a "Fonts:" line linking every face used on that site.
4. Promo for a paid checklist, affiliate disclosure, popular fonts 1 to 15, footer.

### Site of the Day page [F]

Title (linked to site), "Site of the Day" label and date, a one-line "Fonts:" credit list with each face linked to its Typewolf page (no roles such as headline or body), one large screenshot, a Lookbooks promo, sidebars of popular fonts, recommendations, guides.

### Home [F]

Site of the Day feed of thumbnails with fonts used, then four blog posts, guides and a checklist promo, recommendation lists grouped (Classification, Alternative, Favorites, Fun, Free Font, Site Collection), popular fonts sidebar.

### Distinctive

- Curation as the product: the value is "which fonts are trending and what to pair with them". Every typeface page answers "what else could I use?" (similar, nearest free, nearest Adobe, pairing).
- Real-world proof is screenshots of live websites, always with the face list beside it.
- Minimal metadata. Facts live in a paragraph, not fields.
- Monetised with affiliate links, openly disclosed.

---

## 7. Eye Magazine (eyemagazine.com) [F; B partial]

URL patterns: `/feature/article/<slug>`, `/review/article/<slug>`, `/blog/post/<slug>`, `/magazine/issue-110`, `/issues`, `/critique`.

### Article page (An Atlas of Typeforms) [B partial, DOM text]

Three-column page on a fine-dotted grey ground with a pale content panel and a dark top strip:

- Left rail: issue season and year ("Autumn 2013"), then contributor names (author and subject) as orange links, separated by rules.
- Centre: a round magenta badge with the issue number (86) above the title (bold sans), standfirst in the same sans, then body in Georgia at 14px / 18px in a column about 610px wide. Article opens with a large illustration (book cover).
- Right rail: site blurb, search, an image of the current issue and a "Buy Eye" box with stockist links and a phone number.
- Over the page: a circular newsletter pop-up ("Subscribe to our newsletter") that blocks reading until closed.

Content facts: the home page is a small card grid of blog posts, review articles and features from the current issue, with a "Buy Eye" block. Content types are separated by URL: `blog`, `review`, `feature`, `critique`. The magazine's identity is print-first ("a printed magazine").

### Distinctive

- Citation-style authority. Issue number, season and contributors are first-class metadata and appear before the title.
- Articles are written essays and reviews with images of books and spreads, not product pages. The commerce is the magazine, not fonts.
- Dated, dense, almost bibliographic layout.

---

## 8. BP&O (bpando.org) [B+F]

URL patterns: `/YYYY/MM/DD/<slug>/` for articles, `/logos/<slug>/` for logo entries, `/articles/`, `/guides/`, `/collections/`, `/submissions/`.

### Case-study page (SMK by eTypes) [B]

1. Header: bird-in-globe logo mark, nav (Articles, Guides, Collections, Logos, Submissions), a pill group of sister sites (Partners: LogoHistories, Brand Archive, LogoArchive), BP&O Plus, Login, search. A violet band under it advertises a paid tier (£6 per month).
2. Centred headline in a bold grotesque at about 80px (display scale), three lines. Under it "Opinion by <author> / Posted <date>". Cases are written commentary, not press releases.
3. Hero image: full column width (about 1210px), on the client's colour (SMK wordmark in beige on bright blue).
4. Intro prose, then a **Key takeaways** block of three numbered items (01 to 03, each with a bold title and a sentence), then a **Colour palette** list of nine hex values (#FAADF7, #181818, #DBCBBA, #01A6FF, #FF0203, …) shown as swatches.
5. Alternating H2 sections and images: "From Statens Museum for Kunst to SMK", **"Typography: Playtype's Hill takes centre stage"** (typeface named in the heading), "A confident SMK wordmark and crown emblem", "The frame device that holds it all together", "A punchy, unexpected colour palette", "Scandi minimalism meets acid house".
6. About 15 images at about 1210px wide (heights 680 to 1615), a few smaller pairs (464×309) at the end, page about 17,700px tall. Image heights vary so the rhythm is irregular.
7. "Discover more" at the end.

### Home [F]

Chronological feed of cards (thumbnail, title, excerpt, category label such as "BP&O Voices" or "Logo") with 200+ pages, a "Discover" strip from the archive, subscription pitch, grid of logo entries.

### Distinctive

- Image-led case studies with a repeatable summary scaffold (Key takeaways, Colour palette) at the top, then long image runs.
- Typography is one section among several, linked to the face name.
- Metadata that is useful for design lookup (palette hexes) shown in the article, not hidden.
- A freemium model: a paid layer visible on every page.

---

## Cross-site common patterns

1. **The page is built from the typeface.** Every foundry page sets its main headings in its own font at very large scale (150px to 450px), so the first viewport is a specimen. Klim and Grilli crop or bleed the wordmark. Pangram uses a heavy weight. Dinamo puts the name in a pill. Fonts In Use and Typewolf show the name as an image or in a display serif.
2. **Order of sections is stable**: hero, introduction and story, styles or families, tester/specimens, features and glyphs, technical specs and credits, licensing and trial, usage, related. Usage sits low on foundry pages, near the buy step.
3. **Sticky section navigation** that tracks scroll: Grilli (large type), Klim (dropdown that renames itself), Pangram (blurred bar), Dinamo (pill row). All keep the "buy" and "try" actions in reach.
4. **Specimen rows carry their own parameters.** Weight number, px size and style name appear as small captions (Grilli, Klim, Dinamo with monospaced axis labels, Pangram with sliders).
5. **Testers use a narrow, repeated control set**: style or weight selector, size, leading, tracking, OpenType feature toggles, variable-axis sliders, and an editable text area. The text is directly editable in place on the specimen (Grilli, Klim, Pangram, Dinamo).
6. **Auto-animation of one variable axis** where the font is variable (Grilli weight sweep) as a passive demo.
7. **Sample text is chosen**: long single words for letter shapes (Neoplatonist, Täheke, Handgloves), pangrams, language-specific text, a witty sentence (Dinamo).
8. **Metadata is a fixed small set**: designer (and collaborators), year or version, number of styles, formats, languages and scripts, classification, glyph count, awards. Prices appear on some foundry pages (Grilli, Pangram) and are separated onto a buy flow on others (Klim, Dinamo).
9. **Collapse long detail.** Credits, technical details, languages and feature lists sit behind toggles or "Show more" (Klim, Grilli, Dinamo).
10. **Free trial is a first-class action** next to buying (Klim "Download test fonts", Grilli trials, Pangram "Try for Free", Dinamo "Trial fonts").
11. **Usage is credited with people and context**: project name, studio or designer, sometimes photographer, and often multiple typefaces named per project (Klim, Dinamo, Fonts In Use). Fonts In Use adds source, rights and date of artwork, plus identification notes.
12. **Cross-links form a graph**: related typefaces, same-designer, same-foundry, pairings, "More in <topic>". Counts are shown where possible (Fonts In Use).
13. **Editorial pages put the type story in the text**: long-form essays with footnotes and archival images (Klim, Eye), or a summary scaffold followed by images (BP&O). Authors and dates are always shown.
14. **Colour carries identity** per typeface or per site: flat saturated fields (Signifier blue, Marfa orange, Grilli black/violet) or a single muted pair (Typewolf). Neutral white appears mainly on the tester cards and utilitarian archives.
15. **Motion is restrained.** Sticky bars, scroll-over hero, live number readouts, one animated axis. No heavy page transitions were seen.

## What makes each distinctive

| Site | Distinctive |
| --- | --- |
| Klim | Design essays as marketing. Quiet technical rigour (kerning pairs, minimum sizes, file sizes). Page colour per typeface. Per-style full-width editable rows with parameter readouts. |
| Grilli Type | The nav is set as headlines. Live weight and size readouts under every sample. Illustrated, characterful hero art made from letters. Licence statement set as a poster. |
| Pangram Pangram | Best tester: size, leading and spacing sliders with numeric entry, feature pills, family switcher. Free to try and buy in the page. Pairings from its own catalogue. |
| ABC Dinamo | Personality and humour (fortune-cookie consent banner, live visitors). Typeface switcher pill. Variable-axis sliders with monospaced live labels. CSS snippets with feature demos. |
| Fonts In Use | Verified identification with provenance. Everything faceted and counted. Dense text-first archive, sponsor-funded, with staff picks. |
| Typewolf | Curation answers "what else?": similar, nearest free, nearest Adobe, pairing. Real-site screenshots with font lists. Open affiliate model. |
| Eye | Print-journal authority: issue, season, contributors before title. Essays and reviews, not product pages. |
| BP&O | Repeatable case-study scaffold: key takeaways, colour palette hexes, then long image runs with a typography section. Freemium layer. |

## Gaps and opportunities for Typeatlas

Typeatlas is independent and does not sell fonts (CONTEXT.md). That removes the buy-first structure of every foundry page and opens room the references leave empty.

1. **No site joins specimen, evidence and story on one Typeface page.** Foundry sites bury usage low, Fonts In Use has no live type, Typewolf has little metadata, and editorial sites (Eye, BP&O) are separate from specimens. A Typeface profile could carry a specimen, a Characteristic panel, verified Usage and links into Stories.
2. **Neutral comparison is missing.** Foundries cannot compare against competitors. Typewolf gives "similar" lists without showing differences. Typeatlas could offer side-by-side Playground comparisons and Characteristic diffs (extracted values such as x-height or contrast versus tagged perceptual ones).
3. **Characteristics as searchable data.** None of the references let you search by visual attribute (single-storey `a`, stroke contrast, x-height). Foundries give a classification word at most. This is the clearest Explore opportunity.
4. **Playground limited to hosted Fonts**, which is a constraint, but the references show what to include at minimum: style selector, size, leading, tracking, feature toggles, variable axes with live numeric readouts, editable text in place. The gap is **realistic contexts** (in-situ previews such as UI, poster, book page). Only Pangram's static cards come close, and none are labelled. Per CONTEXT.md these must be labelled Mockup and kept separate from Usage.
5. **Usage standards.** Fonts In Use sets the bar (source, rights, identification note, artwork date vs contribution date). Foundry sites mostly credit the project only and show many typefaces in one image without saying which is which. Typeatlas Usage can require a verified Typeface identification, credit and source link, and link to a Designer or Foundry.
6. **Stories** that reuse the same objects. Klim's essays and BP&O's scaffold show the shape (standfirst, byline with date and reading time, footnotes, a featured-typeface block at the end, summary box near the top). Neither is linked to structured data. Typeatlas Stories could embed live specimens, anatomy diagrams and comparisons, and reference Typeface, Designer and Foundry records directly.
7. **Designer and Foundry as first-class pages.** Fonts In Use has them with counts. Foundry sites do not give Designer pages. The many-to-many relation in CONTEXT.md is an opening for "more by this Designer" and timelines.
8. **Licensing and buy links without being a seller.** References show a small, stable set (price floor, trial, link to foundry). Typeatlas can show licence type and "get it from the Foundry" links plus a free or open licence indicator (Typewolf's "closest free alternative" is a valued answer).
9. **History and context.** Only Fonts In Use and Klim essays give provenance (dates, revivals, specimens). A visual timeline of a Typeface's revivals and releases is uncovered.
10. **Accessibility and performance** were not addressed by any visited page in the parts I could see (live-weight animation and 400px text have no obvious reduced-motion fallback; Eye's modal blocks reading). Typeatlas should treat these as requirements. These were not tested and are an observation of what was visible, not a finding.

## Patterns worth adopting (shortlist)

- Sticky section nav that shows where you are (Grilli, Klim, Pangram).
- Specimen blocks with a caption bar showing font name, axis values, size (Grilli).
- Tester card control set (Pangram) plus variable axis sliders with live values (Dinamo).
- Editable-in-place sample text on every specimen row (Klim, Grilli).
- Disclosure panels for credits, specs, languages (Klim).
- Usage caption format: project, count of images, all typefaces used (Klim), with source and rights fields (Fonts In Use).
- Summary scaffold on editorial pieces: key takeaways and palette (BP&O), footnotes and reading time (Klim).
- Facets with counts for Explore (Fonts In Use).

## Still unverified

- How testers behave under typing, copy-paste, and on mobile widths.
- Mobile layouts of all sites (all checks were at a single desktop viewport of about 2000px).
- Klim, Dinamo and Pangram usage imagery (placeholders only).
- Typewolf lower page sections, Eye article body layout beneath the modal, BP&O logos pages.

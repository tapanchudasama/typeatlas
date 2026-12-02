# 07. Applying pairing guidance to OUR catalogue (measured data + sourced designer statements)

Angle: take the 8 typefaces in `content/typefaces/*.yaml` (fonts in `public/fonts/`), measure them with the repo's own tooling, read what each typeface's own designers or publisher say it is for, and propose roles and pairings.

Status of everything below: **PROPOSALS for the editor to approve.** No content file was edited. Nothing here is a general typographic rule; general pairing authorities are covered by the other research files.

Labels used throughout:
- **sourced** = the typeface's own designer, foundry or publisher says so (quote and URL given).
- **inferred** = my reading of the measured numbers. It may be wrong and needs editor judgement.
- **derived** = simple arithmetic on measured numbers.

All measurements were taken on 2026-12-02 from the font files in `public/fonts/`.

---

## 1. Summary of findings

1. **Only three of the eight typefaces have a publisher/designer statement that points to text or UI use.** Bitter ("for text"), Source Sans 3 ("work well in user interfaces"), Space Grotesk ("improved readability at non-display sizes"). [strong: designer READMEs and Google Fonts descriptions] https://raw.githubusercontent.com/googlefonts/BitterPro/master/README.md , https://raw.githubusercontent.com/adobe-fonts/source-sans/release/README.md , https://raw.githubusercontent.com/floriankarsten/space-grotesk/master/README.md
2. **Three are explicitly display-oriented by their own publishers.** Playfair Display ("well suited for titling and headlines", "a Display (large size) design"), Fraunces ("a display, 'Old Style' soft-serif typeface"), Inter Tight ("tighter spacing, for display usage"). [strong/medium] https://raw.githubusercontent.com/google/fonts/main/ofl/playfairdisplay/FONTLOG.txt , https://raw.githubusercontent.com/google/fonts/main/ofl/fraunces/DESCRIPTION.en_us.html , https://raw.githubusercontent.com/google/fonts/main/ofl/intertight/DESCRIPTION.en_us.html
3. **JetBrains Mono is the only face with a single sourced job: code** ("made for the specific needs of developers"). Measured: it is the only strictly monospaced face (every basic Latin glyph advances 0.6 em). [strong] https://raw.githubusercontent.com/google/fonts/main/ofl/jetbrainsmono/DESCRIPTION.en_us.html , https://www.jetbrains.com/lp/mono/
4. **Outfit has no stated typographic use.** Its publisher describes it only as the official brand typeface of outfit.io ("on brand by default"). Any role we give it is inferred. [strong for what it says, which is brand identity only] https://raw.githubusercontent.com/Outfitio/Outfit-Fonts/main/README.md
5. **x-height per em (the number that decides how big a face looks at the same font-size) ranges from 0.470 to 0.550 at weight 400** (Fraunces at text optical size is lowest, JetBrains Mono highest). It is a fact about the font files, derived by me; the general warning that same point size does not look the same size is sourced to Butterick: "different fonts set at the same point size won't necessarily appear the same on the page." [measured; Butterick medium-strong] https://practicaltypography.com/point-size.html
6. **Stroke contrast (my indicative metric, `o` stem width / top thickness) separates the catalogue into three bands**: monoline 1.07 to 1.13 (Outfit, Space Grotesk, Inter Tight, JetBrains Mono), low 1.25 to 1.42 (Source Sans 3, Bitter), and high 2.6 to 4.9 at weight 400 (Fraunces 2.6 at text size, Playfair 4.85). Contrast rises with weight in Playfair (7.55 at 700). [inferred from outlines; method and limits in 2.1]
7. **Fraunces changes shape with size, so it is effectively two faces.** Its own README: "As `opsz` decreases, the x-height increases, spacing opens up, and the characters expand in width." Measured: x-height/em 0.470 at opsz 9, 0.434 at opsz 144; contrast 2.6 at opsz 14 but 11.8 at opsz 144; average a-z advance 0.539 vs 0.431 em. The same README says wonky forms are "less desirable for more continuous reading". [strong] https://raw.githubusercontent.com/undercasetype/Fraunces/master/README.md
8. **Playfair Display's own publisher already names a body-text partner class**: "functionally and stylistically it can accompany Georgia or Gelasio for body text" (Gelasio is a Georgia-metric serif; neither is in our catalogue). This is the only sourced pairing statement among the 8 faces. [strong/medium] https://raw.githubusercontent.com/google/fonts/main/ofl/playfairdisplay/DESCRIPTION.en_us.html
9. **Inter Tight's tightness is baked into the font and its source says it is for a constraint, not a design preference**: it was made "for use Google Workspace which does not provide control over letter spacing", with spacing "-48 U" at Regular. Derived: 48/2048 = about -0.023 em. This is evidence against using it for long text, but the publishers do not say "not for body". [strong for facts; the role conclusion is inferred] https://raw.githubusercontent.com/rsms/inter-gf-tight/main/README.md
10. **Coverage gaps matter for roles.** Outfit has 416 glyphs and lacks 29 of the Latin Extended-A letters the repo checks; Fraunces, Inter Tight and JetBrains Mono each lack only 1-2 such letters (Fraunces: ŉ ſ; Inter Tight: ŉ; JetBrains Mono: Ĳ ĳ). Bitter, Playfair Display, Source Sans 3 and Space Grotesk pass the repo's "extended" check. [measured with `src/fonts/measure.ts`]
11. **Weight ranges limit role flexibility**: Playfair Display runs 400-900 only (no light for large display), Space Grotesk 300-700 only, JetBrains Mono 100-800; Bitter, Inter Tight, Outfit 100-900; Source Sans 3 200-900; Fraunces 100-900 plus opsz 9-144, SOFT 0-100, WONK 0-1. [measured]
12. **Nine pairings are proposed (section 2.4).** Strongest on facts: Bitter body + Playfair Display headline (closest x-heights of any serif/serif combination, 0.017 em apart; Bitter is sourced as a text face, Playfair as a headline face) and Bitter body + JetBrains Mono code (0.018 em apart; two sourced roles). The only pairings where both roles are **sourced** are those with Playfair or Fraunces as display + Bitter or Source Sans 3 as text, and Bitter/Source Sans 3 + JetBrains Mono for code. Every verdict that the combination looks good is an inference.

---

## 2. Detailed notes

### 2.1 Measurement method, tools and limits

Tooling: the repo's `src/fonts/measure.ts` (`measureFont`, fontkit) for xHeightRatio, unitsPerEm, axes, features, glyph count, isMonospace, Latin coverage. I ran a throwaway script in `/tmp` (not in the repo; I did not edit any repo file) that calls `measureFont` and then fontkit directly for the extra numbers. Variable fonts were instanced with `getVariation` at wght 400 (and wght 700 for the check). Fraunces was instanced with SOFT 0, WONK 0 at the stated opsz. A font file's default instance is used by `measureFont`.

**Important limit in the repo's own number:** `measureFont` reports `xHeightRatio = xHeight / capHeight` taken from the font's *default instance* metrics. The defaults are not weight 400 for several files: Bitter (Thin, wght 100), Outfit (Thin), Source Sans 3 (ExtraLight, wght 200), Space Grotesk (Light, wght 300), Fraunces (opsz 9, wght 900, per fontkit axes default). I therefore also measured the glyph `x` and `H` bounding boxes at wght 400. The two agree within about 0.01 except Fraunces and Source Sans 3 (table below).

**Stroke contrast method (indicative only).** For glyph `o`: flatten the outline to polylines (16 segments per curve); cast a horizontal line at mid-height and take the average thickness of the left and right strokes ("stem", the thick part of an upright round); cast a vertical line at mid-width and take the average thickness of the top and bottom strokes ("hairline", the thin part). Contrast = stem / hairline. Limits, stated honestly:
- It uses one letter at one position. Real contrast varies across the alphabet (a slab `o` is not a slab `n`).
- It is oriented to vertical/horizontal stress. For faces with a slanted axis of stress (old-style forms such as Fraunces) the values are understated or distorted.
- Overshoot and ink traps at the cut positions are ignored; values are rounded in the table.
- It is a ratio of thicknesses, not a judgement of looks. Treat 1.0-1.3 as "monoline or low", about 1.4 as "low-moderate", 2.5+ as "pronounced", 4+ as "high". Those band names are mine, not a published standard.
- Variable-font results depend on the instance (weight and opsz), so they are listed per instance.
I consider the metric honest enough to rank faces within this catalogue, not to publish as a standard "contrast" value without the caveat. It could fill the currently `contrast: null` tag field only with that caveat or after an editor reviews it visually.

**Average advance** = mean advance width of the 26 lowercase letters a-z at wght 400, divided by unitsPerEm. It is an unweighted proxy for width (letter frequency is ignored). For Fraunces it varies strongly with opsz.

### 2.1.1 Measured table (wght 400 unless noted)

Source of every number in this table: the font files in `public/fonts/` via the scripts described above.

| Typeface | upm | repo xHeightRatio (x/cap, default instance) | x-height / em (wght 400) | cap-height / em | x/cap (wght 400) | avg a-z advance / em | stroke contrast (o) |
|---|---|---|---|---|---|---|---|
| Bitter | 1000 | 0.754 | 0.532 | 0.698 | 0.762 | 0.533 | 1.42 (1.45 at 700) |
| Fraunces (opsz 14) | 2000 | 0.689 | 0.469 | 0.700 | 0.671 | 0.536 | 2.61 |
| Fraunces (opsz 9 / 72 / 144) | 2000 | n/a | 0.470 / 0.454 / 0.434 | 0.700 | 0.672 / 0.648 / 0.620 | 0.539 / 0.488 / 0.431 | 2.57 / 3.82 / 11.79 (6.95 at wght 900, opsz 144) |
| Inter Tight | 2048 | 0.750 | 0.546 | 0.728 | 0.750 | 0.486 | 1.12 (1.30 at 700) |
| JetBrains Mono | 1000 | 0.753 | 0.550 | 0.730 | 0.753 | 0.600 | 1.13 (1.15 at 700) |
| Outfit | 1000 | 0.680 | 0.475 | 0.694 | 0.684 | 0.502 | 1.07 (1.12 at 700) |
| Playfair Display | 1000 | 0.726 | 0.515 | 0.708 | 0.727 | 0.509 | 4.85 (7.55 at 700) |
| Source Sans 3 | 1000 | 0.724 | 0.486 | 0.656 | 0.741 | 0.475 | 1.25 (1.26 at 700) |
| Space Grotesk | 1000 | 0.694 | 0.489 | 0.700 | 0.699 | 0.556 | 1.11 (1.13 at 700) |

Table of other facts from `measureFont`:

| Typeface | Axes (min-max, file default) | isMonospace | Glyph count | Basic Latin | Extended Latin (repo check) | Missing in the repo's extended set | OpenType features (count) and notable ones |
|---|---|---|---|---|---|---|---|
| Bitter | wght 100-900 (def 100) | false | 1542 | yes | yes | none | 25: smcp, c2sc, onum, lnum, pnum, tnum, frac, zero, ss01, dlig |
| Fraunces | opsz 9-144 (def 9), wght 100-900 (def 900), SOFT 0-100 (def 0), WONK 0-1 (def 1) | false | 698 | yes | no | ŉ ſ | 5: case, kern, liga, rvrn, ss01 (no tnum/onum/smcp) |
| Inter Tight | wght 100-900 (def 400) | false | 2547 | yes | no | ŉ | 36: tnum, pnum, frac, zero, case, cv01-cv11, ss01-ss05, salt |
| JetBrains Mono | wght 100-800 (def 400) | **true** | 1179 | yes | no | Ĳ ĳ | 11: calt (code ligatures), zero, case, frac |
| Outfit | wght 100-900 (def 100) | false | 416 | yes | no | 29 letters (e.g. Ĉ ĉ Ĕ ĕ Ĝ ĝ Ĥ ĥ Ĩ ĩ ... Ũ ũ ſ) | 15: tnum, pnum, salt, ss01, liga, dlig, frac |
| Playfair Display | wght 400-900 (def 400) | false | 1103 | yes | yes | none | 21: smcp, c2sc, onum, lnum, liga, dlig, frac, case, cpsp |
| Source Sans 3 | wght 200-900 (def 200) | false | 2478 | yes | yes | none | 53: onum, pnum, smcp, c2sc, frac, zero, cv01-cv19, ss01-ss10, salt, case, titl, size (no tnum or lnum listed) |
| Space Grotesk | wght 300-700 (def 300) | false | 1001 | yes | yes | none | 25: tnum, pnum, onum, lnum, frac, zero, ss01-ss05, salt, case |

Discrepancy worth noting: the Fraunces upstream README (master branch) says the opsz default is 144 and SOFT default is 100, but the font file in `public/fonts/` reports defaults of opsz 9 and SOFT 0 (WONK 1 and wght 900 agree). The file in the repo is what the Playground would render, so the README table should not be used for default values. (README: https://raw.githubusercontent.com/undercasetype/Fraunces/master/README.md)

Arithmetic derived from the table (x-height gaps if the body face is set at the same CSS font-size as the other face; matching factor = body x-height / other face x-height):
- Bitter 0.532 vs Playfair 0.515: gap 0.017.
- Bitter vs Inter Tight 0.546: gap 0.014.
- Bitter vs JetBrains Mono 0.550: gap 0.018; mono at 0.967 of Bitter's size matches.
- Source Sans 3 0.486 vs JetBrains Mono 0.550: gap 0.064; mono at 0.884 matches.
- Source Sans 3 vs Outfit 0.475: gap 0.011.
- Source Sans 3 vs Playfair 0.515: gap 0.029.
- Bitter vs Outfit: gap 0.057. Bitter vs Space Grotesk 0.489: gap 0.043.

### 2.2 What each typeface's designers or publisher say it is for (quotes, fetched)

All pages below were fetched on 2026-12-02. Authority notes: "Google Fonts DESCRIPTION" files are in the `google/fonts` GitHub repo and are written/approved by the font's maintainers when onboarding to Google Fonts (strong for the font's own intent, medium for completeness). Designer READMEs are strong primary sources.

**Bitter**
- Source: Bitter Pro README by Sol Matas, https://raw.githubusercontent.com/googlefonts/BitterPro/master/README.md (undated; changelog says v1.010, "Google commissioned Sol Matas to do an extension weight"). Authority: strong (the designer).
  - "A "contemporary" slab serif typeface for text, it is specially designed for comfortably reading on any computer or device."
  - "It combines the large x-heights and legibility of the humanistic tradition with subtle characteristics in the characters that inject a certain rhythm to flowing texts."
  - "Bitter has little variation in stroke weight and the Regular is thicker than a normal 'Regular' style for print design. This generates an intense color in paragraphs, accentuated by the serifs that are as thick as strokes with square terminals."
  - "The typeface is balanced and manually spaced to use very few kerning pairs, especially important for web font use since most browsers do not currently support this feature."
- Source: Google Fonts DESCRIPTION, https://raw.githubusercontent.com/google/fonts/main/ofl/bitter/DESCRIPTION.en_us.html . Same text, plus: "What happens on screen ends up being more important than what comes out of the printer." Authority: strong/medium.
- Cross-check against measurement: large x-height claim is consistent (0.532 em, second highest of the proportional faces after Inter Tight 0.546); low contrast claim consistent (1.42).

**Fraunces**
- Source: Google Fonts DESCRIPTION, https://raw.githubusercontent.com/google/fonts/main/ofl/fraunces/DESCRIPTION.en_us.html . Authority: strong/medium.
  - "Fraunces is a display, "Old Style" soft-serif typeface inspired by the mannerisms of early 20th century typefaces such as Windsor, Souvenir, and the Cooper Series. Fraunces was designed by Phaedra Charles and Flavia Zimbardi, partners at Undercase Type."
- Source: Fraunces README (Undercase Type), https://raw.githubusercontent.com/undercasetype/Fraunces/master/README.md . Authority: strong (designers).
  - "The `opsz` axis ties together changes in contrast, x-height, spacing, and character widths. As `opsz` decreases, the x-height increases, spacing opens up, and the characters expand in width."
  - "Many of the peculiar, wonky characteristics that are suitable for display usage are less desirable for more continuous reading. At certain smaller optical sizes (18px and less), the `wonk` axis is disabled."
  - "The `SOFT` axis gives access to the softer, rounded forms that are available towards the Optical Min, but still retaining other Optical Sizing considerations, such as change in character width, spacing, tall ascenders, and shorter x-height"
- Source: "Wonky, goofy, playful, elegant and a workhorse: Meet a new breed of 'Old Style' typeface", design.google, https://design.google/library/wonky-goofy-fraunces-typeface/ (no byline or publication date on the page; only 2018 as the commission date). Authority: medium (Google's own article quoting the designers; quotes via fetch summary, so check wording before publishing).
  - The article says Google Fonts commissioned the designers "to make a new display typeface that would demonstrate the power and promise of variable fonts".
  - Phaedra Charles: "Those typefaces were meant to evoke a hand-drawn quality more appropriate for display advertising."
  - The page does not address body text or headlines directly (not found).
- Cross-check: the README's "x-height grows as opsz decreases" matches measurement (0.434 at opsz 144 to 0.470 at opsz 9).

**Inter Tight**
- Source: Google Fonts DESCRIPTION, https://raw.githubusercontent.com/google/fonts/main/ofl/intertight/DESCRIPTION.en_us.html . Authority: strong/medium.
  - "This is a specialized version of Inter with tighter spacing, for display usage. This version also has Roman and Italic styles."
- Source: inter-gf-tight README (Rasmus Andersson's repo), https://raw.githubusercontent.com/rsms/inter-gf-tight/main/README.md . Authority: strong.
  - "This is a specialized version of Inter with tighter spacing, for use Google Workspace which does not provide control over letter spacing. This version does _not_ receive updates and improvements from standard Inter."
  - "Space differences in UPM, compared to Inter: Thin: 0 U, Regular: -48 U, Black: -24 U"
- Source: Inter README, https://raw.githubusercontent.com/rsms/inter/master/README.md . Authority: strong (about the parent family, not Inter Tight).
  - "Inter is a typeface carefully crafted & designed for computer screens. Inter features a tall x-height to aid in readability of mixed-case and lower-case text."
- Source: Inter site, https://rsms.me/inter/ (fetched via summarizer; first 100,000 of about 218,000 characters read). Authority: strong for parent family. It says Inter spans "a wide range of applications, from detailed user interfaces to marketing & signage", with a "text" design that "features a tall x-height to aid in legibility of lower-case text" and a "display" design that "offers clean lines, smooth curves and delicate details for excellent rhythm of large text." Inter Tight is not mentioned on that page.
- Cross-check: Inter Tight's x-height (0.546) is the highest of the proportional faces, matching the parent's "tall x-height" statement; its average advance (0.486) is narrower than every other face except Source Sans 3 (0.475).

**JetBrains Mono**
- Source: Google Fonts DESCRIPTION, https://raw.githubusercontent.com/google/fonts/main/ofl/jetbrainsmono/DESCRIPTION.en_us.html . "JetBrains Mono is a typeface made for the specific needs of developers... JetBrains Mono is designed by Philipp Nurullin and Konstantin Bulenkov."
- Source: JetBrains Mono page, https://www.jetbrains.com/lp/mono/ (publisher; no date, shows "v1.0.3"). Authority: strong (the publisher).
  - "Characters remain standard in width, but the height of the lowercase is maximized. This approach keeps code lines to the length that developers expect, and it helps improve rendering since each letter occupies more pixels."
  - "JetBrains Mono's typeface forms are simple and free from unnecessary details. Rendered in small sizes, the text looks crisper."
  - ""1", "l", and "I" are all easily distinguishable from each other. The zero has a dot inside. The letter "O" does not."
  - "A radical cut at the end of strokes fits the pixel grid better and gives the typeface a stricter and more 'tech' personality."
  - "Default editor font in JetBrains IDEs"
- Source: README, https://raw.githubusercontent.com/JetBrains/JetBrainsMono/master/README.md ("JetBrains Mono: a typeface made for developers"; "Increased x-height ... helps improve rendering in small size, since each symbol occupies more pixels").
- Cross-check: x-height/em 0.550 is the highest in the catalogue; every basic Latin glyph is 0.6 em wide (isMonospace true).

**Outfit**
- Source: Outfit README, https://raw.githubusercontent.com/Outfitio/Outfit-Fonts/main/README.md ("29 August 2021. Version 1.0 - Hello World - Initial Public Release."). Authority: strong (the foundry) but silent on text use.
  - "A beautiful geometric sans: The official typeface for brand automation company outfit.io"
  - "Inspired by the ligature-rich outfit wordmark, Outfit.io is delighted to release it's own type family. The Outfit typeface links the Outfit written voice to Outfit product marks; on brand by default."
- Source: Google Fonts DESCRIPTION, https://raw.githubusercontent.com/google/fonts/main/ofl/outfit/DESCRIPTION.en_us.html : same wording, plus "In 2023, the font has been updated, offering a more expanded language support."
- Guidance on headings, display, body or sizes: **not found** (the GitHub page fetched via WebFetch also had none).

**Playfair Display**
- Source: FONTLOG, https://raw.githubusercontent.com/google/fonts/main/ofl/playfairdisplay/FONTLOG.txt (by Claus Eggers Sørensen's project; latest dated entry 2019-03-19). Authority: strong (designer's own text).
  - "As the name indicates, Playfair Display is well suited for titling and headlines. It has an extra large x-height and short descenders. It can be set with no leading if space is tight, for instance in news headlines, or for stylistic effect in titles."
  - "Capitals are extra short, and only very slightly heavier than the lowercase characters. This helps achieve a more even typographical colour when typesetting proper nouns and initialisms."
  - "In German, with its many capitalised words, and in other European languages that use many diacritical characters, it is advised to use more leading."
  - "Being a transitional design, stylistically Playfair can accompany Georgia, where Georgia is used for body text."
- Source: Google Fonts DESCRIPTION, https://raw.githubusercontent.com/google/fonts/main/ofl/playfairdisplay/DESCRIPTION.en_us.html . Authority: strong/medium.
  - "Being a Display (large size) design in the transitional genre, functionally and stylistically it can accompany Georgia or Gelasio for body text."
  - "It was succeeded in 2023 by the complete Playfair design, which as a variable font includes body text designs in the optical size axis."
- Cross-check: measured contrast is the highest of the catalogue at weight 400 (4.85) with a hairline of 0.020 em that does not thicken with weight (0.020 at 700), consistent with "Display (large size)". "Extra large x-height" is relative: 0.515 em is mid-pack in our catalogue.

**Source Sans 3**
- Source: Source Sans README (Adobe), https://raw.githubusercontent.com/adobe-fonts/source-sans/release/README.md . Authority: strong.
  - "Source Sans is a set of OpenType fonts that have been designed to work well in user interface (UI) environments."
- Source: Google Fonts DESCRIPTION, https://raw.githubusercontent.com/google/fonts/main/ofl/sourcesans3/DESCRIPTION.en_us.html : "Source Sans Pro, Adobe's first open source typeface family, was designed by Paul D. Hunt. It is a sans serif typeface intended to work well in user interfaces."
- Specimen page https://adobe-fonts.github.io/source-sans/ contains only samples and weight names; no intended-use statement (not found).
- Cross-check: 53 OpenType features (most in the catalogue), 2478 glyphs, the narrowest average advance (0.475).

**Space Grotesk**
- Source: Space Grotesk README (Florian Karsten), https://raw.githubusercontent.com/floriankarsten/space-grotesk/master/README.md . Authority: strong.
  - "Space Grotesk is a proportional sans-serif typeface variant based on Colophon Foundry's fixed-width Space Mono family (2016). Originally designed by Florian Karsten in 2018, Space Grotesk retains the monospace's idiosyncratic details while optimizing for improved readability at non-display sizes."
- Source: specimen site, https://floriankarsten.github.io/space-grotesk/ shows the same About text and sets Space Mono beside Space Grotesk, with sample paragraphs at 13px, 21px and 24px as well as 36px and 48px headings. Authority: strong. (The page labels the Grotesk "Florian Karsten, 2020" while the text says designed in 2018; minor inconsistency in the source itself.)
- Cross-check: widest average advance of the proportional faces (0.556), plausible for a monospace descendant.

**General sizing note from outside the repo**
- Butterick's Practical Typography, "Point size", https://practicaltypography.com/point-size.html . Authority: medium-strong (single well-known author, widely cited, not peer reviewed). Quotes: "different fonts set at the same point size won't necessarily appear the same on the page." and "For websites, I recommend body text of 15-25 pixels." The page does not mention x-height itself (the fetch summary said so), so the x-height link is my inference.

### 2.3 Proposed roles per typeface (PROPOSALS, editor to approve)

Role list: display, heading, subheading, body, caption, UI, code. "Sourced" = the designer/publisher states it. "Inferred" = from measurement or from a sourced statement about a neighbouring role. Where a role is not listed, I do not propose it.

| Typeface | Role | Basis | Label | Reasoning |
|---|---|---|---|---|
| Bitter | body | "slab serif typeface for text, ... comfortably reading on any computer or device" | sourced | Large x-height 0.532, low contrast 1.42, heavier-than-print Regular (designer). |
| Bitter | caption | inferred | inferred | Same properties (sturdy strokes, hand-spaced) should hold at small sizes. No source says "caption". |
| Bitter | subheading | inferred | inferred | Weights up to 900 and contrast 1.45 at 700. Sourced only for text. |
| Bitter | heading | inferred | inferred | Heavy slab can head a page, but the designer frames it as a text face; treat as secondary. |
| Fraunces | display | "a display, 'Old Style' soft-serif typeface" | sourced | At opsz 144: contrast 11.8, x-height 0.434, tightened advance 0.431. |
| Fraunces | heading | display statement extended to headlines | inferred | Between opsz 14 and 72 the face stays distinctive (contrast 2.6 to 3.8). |
| Fraunces | subheading | inferred | inferred | Medium opsz. |
| Fraunces | body | not recommended by publisher: wonky forms "less desirable for more continuous reading" | inferred (against) | Lowest x-height/em in the catalogue at text size (0.469), only 5 OpenType features (no tabular or old-style figures). The opsz axis would allow it, but nobody sourced says "use it for body". Keep out of body role unless editor decides otherwise. |
| Inter Tight | display | "tighter spacing, for display usage" | sourced | Highest x-height among proportional faces (0.546), monoline 1.12. |
| Inter Tight | heading | same statement | inferred | Narrow advance (0.486) fits headlines. |
| Inter Tight | UI | parent Inter is "designed for computer screens" | inferred | The statement is about Inter, not Inter Tight; and Inter Tight "does not receive updates". Weak. |
| Inter Tight | body | not proposed | inferred (against) | Spacing is -48 U (about -0.023 em, derived) tighter at Regular, built in, for display. |
| JetBrains Mono | code | "made for the specific needs of developers" | sourced | Monospaced (0.6 em), code ligatures (calt), slashed/dotted zero feature, distinguishable 1 l I. |
| JetBrains Mono | caption/UI label | inferred | inferred | Only for technical labels (file names, shortcuts); the face is not for prose. |
| Outfit | display | inferred from measurement only | inferred | Geometric, single-storey `a`, contrast 1.07, lowest x/cap in the catalogue (0.68), 100-900 weights. |
| Outfit | heading | inferred | inferred | Same. |
| Outfit | subheading/UI | inferred | inferred | The publisher says only "on brand by default" (brand identity, not text). 416 glyphs and 29 missing extended-Latin letters restrict language reach. |
| Outfit | body | not proposed | inferred (against) | Low x-height/em 0.475 for long text; no publisher support. |
| Playfair Display | display | "well suited for titling and headlines"; "Display (large size) design" | sourced | Contrast 4.85 to 7.55, hairline 0.020 em at every weight. |
| Playfair Display | heading | same | sourced | Can be set "with no leading if space is tight". |
| Playfair Display | subheading | inferred | inferred | Only at large-ish sizes because of the hairlines. |
| Playfair Display | body, caption | not proposed | sourced (against) | Publisher: a "Display (large size) design" that needs Georgia/Gelasio for body; successor Playfair has the body optical sizes, which our file does not. |
| Source Sans 3 | UI | "designed to work well in user interface (UI) environments" | sourced | 53 features, 2478 glyphs, narrowest advance 0.475. |
| Source Sans 3 | body | inferred from UI statement and measurements | inferred | Low contrast 1.25, x-height 0.486, proportional figures plus old-style. The publisher does not say "body". |
| Source Sans 3 | caption | inferred | inferred | Narrow advance helps at small sizes. |
| Source Sans 3 | subheading, heading | inferred | inferred | Weights 200-900. |
| Space Grotesk | body (small amounts), caption, UI | "improved readability at non-display sizes" | sourced (that non-display use is intended); body-over-long-text is inferred | Widest average advance of proportional faces (0.556, fewer characters per line), 5 stylistic sets. |
| Space Grotesk | heading, subheading | inferred | inferred | The designer says it "retains the monospace's idiosyncratic details". Weight range 300-700 only. |

Observations from the table:
- Roles with a **sourced** basis in our catalogue: body (Bitter), display/heading (Playfair Display), display (Fraunces, Inter Tight), code (JetBrains Mono), UI (Source Sans 3), non-display (Space Grotesk). The rest is inferred. Outfit has no sourced typographic role.
- There are only **three** candidate body faces (Bitter, Source Sans 3, Space Grotesk). That constrains how many distinct pairings can truthfully be published without stretching a headline face into a body role.

### 2.4 Proposed pairings (PROPOSALS: headline face + text face, roles named)

How I scored: (a) role fit from 2.3, (b) x-height gap (derived, section 2.1.1; smaller is better when the two faces appear near each other in a similar size range), (c) structural contrast (class and stroke contrast) so the pair is clearly different rather than nearly alike. The weight of each point is my judgement, not a published rule. "S" = sourced role, "I" = inferred.

| # | Headline / display role | Text role | Facts behind the proposal | Evidence level |
|---|---|---|---|---|
| 1 | **Playfair Display** (display/heading, S) | **Bitter** (body, S) | Closest x-heights of any serif pair (0.515 vs 0.532, gap 0.017); stroke contrast 4.85 vs 1.42 gives a clear difference inside one serif family group; Bitter is sourced as a text face. Playfair's publisher names Georgia/Gelasio, not Bitter (so the pair itself is inferred). Check: both are serifs, so keep Playfair at large sizes only. | Roles sourced, pair inferred |
| 2 | **Playfair Display** (display/heading, S) | **Source Sans 3** (body/UI, I for body, S for UI) | Maximum structural contrast (serif contrast 4.85 against sans 1.25); x-height gap 0.029; Source Sans 3 has the broadest feature set (53) for figures in captions and tables. Publisher advice for Playfair is a serif body face; this is a sans substitute, so inferred. | Role partly sourced, pair inferred |
| 3 | **Fraunces** (display/heading at high opsz, S) | **Source Sans 3** (body, I) | Fraunces becomes high-contrast (11.8) at opsz 144 while Source Sans 3 stays at 1.25; heading and body sizes differ so x-height matching matters less. Fraunces's own README says wonk is "less desirable for more continuous reading", i.e. the designers steer long text away from it. | Roles sourced/inferred, pair inferred |
| 4 | **Inter Tight** (heading, S as display) | **Bitter** (body, S) | Closest x-heights of any sans/serif pair (0.546 vs 0.532, gap 0.014); monoline sans against sturdy slab; Inter Tight is narrow (0.486) and Bitter wide (0.533), which gives headlines a compact shape over a roomy text face. | Roles sourced, pair inferred |
| 5 | **Outfit** (display/heading, I) | **Bitter** (body, S) | Geometric single-storey sans over a slab; contrast 1.07 vs 1.42; but x-height gap 0.057 is the largest in the proposed set, so expect Outfit to look small beside Bitter if sizes are close. Outfit's role is entirely inferred. | Weak: Outfit role inferred, gap large |
| 6 | **Outfit** (heading, I) | **Source Sans 3** (body, I) | Smallest x-height gap in the set (0.475 vs 0.486, gap 0.011); but both are sans serifs; they differ by `a` storey (single vs double, from the YAMLs' tags) and by uniform vs modulated strokes (1.07 vs 1.25), which may be too subtle to read as deliberate contrast. Flag as the riskiest pair for "too similar". | Weak: roles inferred, similarity risk |
| 7 | **Space Grotesk** (heading, I) | **Bitter** (body, S) | Sans/slab class contrast, contrast 1.11 vs 1.42; x-height gap 0.043. Space Grotesk's quirkier forms ("idiosyncratic details", sourced) suit short lines more than prose, which the pair respects by putting it on headings. | Moderate, pair inferred |
| 8 | **Source Sans 3** (body/UI, S UI) | **JetBrains Mono** (code, S) | A documentation pairing: both have clear sourced jobs. x-height gap 0.064 (mono is taller), so inline code in `JetBrains Mono` set at about 0.88 of the text size (derived: 0.486/0.550 = 0.884) would match x-heights. | Roles sourced, scaling derived |
| 9 | **Bitter** (body, S) | **JetBrains Mono** (code, S) | Closest x-height match to the mono (0.532 vs 0.550, gap 0.018, scale 0.967). Both are low-contrast, sturdy-stroked designs (1.42 vs 1.13). | Roles sourced, pair inferred |

Grouped with the headline faces: Playfair Display (1, 2), Fraunces (3), Inter Tight (4), Outfit (5, 6), Space Grotesk (7). Body faces: Bitter (1, 4, 5, 7, 9), Source Sans 3 (2, 3, 6, 8). Mono: JetBrains Mono (8, 9). Every face appears in at least one pairing.

Pairings I would **not** propose (flag for the editor):
- Playfair Display + Fraunces: two display serifs competing; no role gap.
- Any pairing that puts Inter Tight, Playfair Display, Fraunces or Outfit in the body role (reasons in 2.3).
- JetBrains Mono as anything but code or technical labels.
- Outfit + Space Grotesk or Outfit + Inter Tight: three sans faces with overlapping jobs.

The three "weak" pairings (5, 6, and to a degree 3) are included for completeness; the editor may want to publish only 1, 2, 4, 7, 8, 9.

---

## 3. Where sources disagree

- **Fraunces defaults.** The upstream README says defaults opsz 144 and SOFT 100; the file in our repo reports opsz 9 and SOFT 0. The repo's file is what we ship. (README https://raw.githubusercontent.com/undercasetype/Fraunces/master/README.md vs font file measurement.)
- **Fraunces readme vs article on uses.** The designers' README says wonky shapes are for display and less desirable for continuous reading; the design.google article's title says it is "a workhorse". The article text I retrieved did not clarify (fetch summary says text/body is not addressed directly). The article also frames Fraunces as a display commission. https://design.google/library/wonky-goofy-fraunces-typeface/
- **Playfair "extra large x-height" vs measurement.** FONTLOG: "extra large x-height". Measured: 0.515 em, which is mid-range in our catalogue (Bitter 0.532, Inter Tight 0.546, JetBrains Mono 0.550 are larger). Likely relative to other display transitionals; I cannot verify the comparison class.
- **Inter Tight's purpose.** Google Fonts DESCRIPTION says "for display usage"; the upstream README says it exists for "use Google Workspace which does not provide control over letter spacing". The two do not conflict strictly, but the YAML story text states both and the Google description is the only one that names a role.
- **Space Grotesk dates.** Same project says designed 2018 (README) and shows "2020" on the specimen page. Not relevant to roles.

## 4. Gaps and what I could not verify

- **Outfit**: no designer or foundry statement about typographic use beyond brand identity. Not found.
- **Source Sans 3 specimen page** has no intended-use text. Not found beyond the README and Google description.
- **Fraunces design.google article**: fetched via a summarizing tool, no byline or date on the page; quoted fragments should be re-read on the live page before publishing. Statements about "body text" or "headlines" were not found.
- **Inter's site**: only the first 100,000 of about 218,000 characters read; statements about "Inter Tight" not found there.
- **Google Fonts Knowledge, "Pairing typefaces"** (https://fonts.google.com/knowledge/choosing_type/pairing_typefaces): page is JS-rendered, content not retrieved by WebFetch; I did not drive Chrome to fetch it because other research angles cover general pairing authority. Butterick's "combining fonts" URL I tried returned 404 (so no Butterick pairing rules in this file).
- **Stroke contrast** is my own computed number from one glyph; no external verification. It should not be published as a Typeatlas "contrast" value without the editor deciding on the method (e.g. replacing it by visual tagging).
- **Average advance** is unweighted a-z; a frequency-weighted version (English letter frequency) might shift ranks slightly. Not computed.
- **Pairing quality** (whether a pair "looks good") is untested visually. I did not render anything; no screenshots were made. Every claim in 2.4 that goes beyond "roles are sourced" is inference.
- **Italics and other font files** (the YAMLs mention italic styles for Inter Tight, JetBrains Mono, Source Sans 3) are not in `public/fonts/`; only the roman variable files were measured.
- I did not check any other web source (Typewolf, Fonts In Use) for how people actually pair these eight faces. Those would be useful evidence for the "inferred" pairings and are not in this file.

## 5. Implications for Typeatlas (actionable, each tied to the above)

1. **Store role suitability with a provenance flag.** For each typeface, a list of `{role, basis: sourced|inferred, source: url|null}` mirroring the repo's `story[].sources` discipline. Data from 2.3 can seed it. Ties to finding 1-4. Outfit would be entirely `inferred`.
2. **Dictate roles from the typeface that has the narrowest sourced role.** E.g. a pairing page whose body face is Bitter or Source Sans 3 can say "Bitter, the designer's text face" and cite the README; a page whose headline face is Playfair can say "set at large sizes only: the publisher calls it a Display (large size) design". Ties to findings 1, 2, 8.
3. **Never assign body to Fraunces, Playfair Display, Inter Tight or Outfit** in generated pairings unless an editor overrides with a cited reason. Ties to findings 2, 7, 9, 4 and the 2.3 table.
4. **Add measured fields to each typeface record** alongside `xHeightRatio` that matter for pairing: `xHeightPerEm` (at wght 400, and per opsz for Fraunces), `avgAdvancePerEm` (proxy for width), `weightRange`, and `hasTabularFigures`. Note the repo's current `xHeightRatio` is x-height over cap height from the default instance (Thin/ExtraLight for several files), not x-height per em at 400; they answer different questions and are named alike. Ties to finding 5 and the 2.1 caveat.
5. **Fraunces needs per-opsz values.** A single x-height number is misleading (0.434 to 0.470). Playground and pairing pages should state the opsz at which a pair is shown. Ties to finding 7.
6. **Compute a suggested size adjustment for code beside text** from x-heights (Source Sans 3 + JetBrains Mono: about 0.88; Bitter + JetBrains Mono: about 0.97) and show it as "derived from measurements". Ties to 2.4 pairings 8 and 9 and to the Butterick same-point-size warning (finding 5).
7. **Show x-height gap as a reason on the pairing page** ("0.017 em apart at weight 400"), with the number from the font file. It is verifiable, unlike taste statements. Ties to finding 5, 12.
8. **Treat the `contrast` tag carefully.** If we populate it, use banded labels (monoline, low, pronounced, high) and the 2.1 caveats, or tag visually instead. Playfair's hairline barely changes with weight (0.020 em at 400 and 700), which is a more useful fact than a ratio. Ties to finding 6.
9. **Flag coverage in role cards.** Outfit (416 glyphs, 29 missing extended-Latin letters) and the 1-2 letter gaps in Fraunces, Inter Tight and JetBrains Mono should limit "language support" claims on pairing pages. Ties to finding 10.
10. **Only publish the pairings the editor approves**, and mark pairings 5 and 6 (and 3) as lower-confidence. The first publishable set based on strongest evidence: 1 (Playfair + Bitter), 2 (Playfair + Source Sans 3), 4 (Inter Tight + Bitter), 8 (Source Sans 3 + JetBrains Mono), 9 (Bitter + JetBrains Mono), 7 (Space Grotesk + Bitter). Ties to finding 12.
11. **Add a body-capable face if the site needs more pairings.** The catalogue has only three faces with any sourced text/UI/non-display statement (Bitter, Source Sans 3, Space Grotesk). Each new headline face will pair with one of them, which will make the pairings repetitive. Ties to 2.3 observation.

## Source list (all fetched 2026-12-02)

| Source | Publisher/author | URL | Authority |
|---|---|---|---|
| Bitter Pro README | Sol Matas (Bitter Pro project) | https://raw.githubusercontent.com/googlefonts/BitterPro/master/README.md | strong (designer) |
| Bitter DESCRIPTION | Google Fonts repo | https://raw.githubusercontent.com/google/fonts/main/ofl/bitter/DESCRIPTION.en_us.html | strong/medium |
| Fraunces DESCRIPTION | Google Fonts repo | https://raw.githubusercontent.com/google/fonts/main/ofl/fraunces/DESCRIPTION.en_us.html | strong/medium |
| Fraunces README | Undercase Type | https://raw.githubusercontent.com/undercasetype/Fraunces/master/README.md | strong (designers) |
| Wonky, goofy, playful, elegant and a workhorse | design.google (Google) | https://design.google/library/wonky-goofy-fraunces-typeface/ | medium (undated, no byline, summarised fetch) |
| Inter Tight DESCRIPTION | Google Fonts repo | https://raw.githubusercontent.com/google/fonts/main/ofl/intertight/DESCRIPTION.en_us.html | strong/medium |
| Inter Tight README | Rasmus Andersson (rsms) | https://raw.githubusercontent.com/rsms/inter-gf-tight/main/README.md | strong |
| Inter README | Rasmus Andersson (rsms) | https://raw.githubusercontent.com/rsms/inter/master/README.md | strong (parent family) |
| Inter site | Rasmus Andersson | https://rsms.me/inter/ | strong (parent family; partly read) |
| JetBrains Mono DESCRIPTION | Google Fonts repo | https://raw.githubusercontent.com/google/fonts/main/ofl/jetbrainsmono/DESCRIPTION.en_us.html | strong/medium |
| JetBrains Mono page | JetBrains | https://www.jetbrains.com/lp/mono/ | strong (publisher) |
| JetBrains Mono README | JetBrains | https://raw.githubusercontent.com/JetBrains/JetBrainsMono/master/README.md | strong |
| Outfit README | Outfit.io | https://raw.githubusercontent.com/Outfitio/Outfit-Fonts/main/README.md | strong (brand use only) |
| Outfit DESCRIPTION | Google Fonts repo | https://raw.githubusercontent.com/google/fonts/main/ofl/outfit/DESCRIPTION.en_us.html | strong/medium |
| Playfair Display FONTLOG | Claus Eggers Sørensen / Google Fonts repo | https://raw.githubusercontent.com/google/fonts/main/ofl/playfairdisplay/FONTLOG.txt | strong (designer) |
| Playfair Display DESCRIPTION | Google Fonts repo | https://raw.githubusercontent.com/google/fonts/main/ofl/playfairdisplay/DESCRIPTION.en_us.html | strong/medium |
| Source Sans README | Adobe (Paul D. Hunt) | https://raw.githubusercontent.com/adobe-fonts/source-sans/release/README.md | strong |
| Source Sans 3 DESCRIPTION | Google Fonts repo | https://raw.githubusercontent.com/google/fonts/main/ofl/sourcesans3/DESCRIPTION.en_us.html | strong/medium |
| Source Sans specimen | Adobe | https://adobe-fonts.github.io/source-sans/ | strong, but no intended-use text |
| Space Grotesk README | Florian Karsten | https://raw.githubusercontent.com/floriankarsten/space-grotesk/master/README.md | strong |
| Space Grotesk specimen | Florian Karsten | https://floriankarsten.github.io/space-grotesk/ | strong |
| Space Grotesk DESCRIPTION | Google Fonts repo | https://raw.githubusercontent.com/google/fonts/main/ofl/spacegrotesk/DESCRIPTION.en_us.html | strong/medium |
| Point size | Matthew Butterick, Practical Typography | https://practicaltypography.com/point-size.html | medium-strong (single expert, widely cited) |
| Pairing typefaces | Google Fonts Knowledge | https://fonts.google.com/knowledge/choosing_type/pairing_typefaces | content not retrieved (JS) |
| Combining fonts | Butterick | https://practicaltypography.com/combining-fonts.html | 404, not retrieved |

That is 22 sources with usable text (20 on the typefaces, one on design.google, one Butterick page) and two attempted but not retrievable.

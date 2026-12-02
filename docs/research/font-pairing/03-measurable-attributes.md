# 03. Measurable attributes that predict pairing success, and algorithmic pairing

Research angle: which font attributes (x-height, width, stroke contrast, weight range, optical size, spacing) can be measured from a font file versus which are judgement, what automated pairing tools and research exist, and what variable-font axes change.

Method note. Fetched 2026-12-02. Every claim below comes from a page I fetched. Text marked "verbatim (raw)" was read directly from the page text (curl, browser DOM, or a paper's HTML). Quotes marked "(WebFetch)" passed through WebFetch's summarising model, so treat them as near-verbatim and re-check before publishing. "Paraphrase" means my own wording of what the page says. Anything not found is written as "not found". Material in section 5 labelled "inference" is my reasoning, not a sourced claim.

---

## 1. Summary of findings

1. **x-height is cheap to measure and is a real driver of perceived size, but "match x-heights in a pair" is a rule of thumb, not an established finding.** The OpenType OS/2 table carries `sxHeight` (v2+). Legge and Bigelow (vision-science review) say x-height is a more salient determinant of perceived size than body size, but flag this as "not proven by rigorous laboratory studies". [strong for the measurement and perceived-size point; medium for the matching rule] Sources: https://learn.microsoft.com/en-us/typography/opentype/spec/os2 , https://pmc.ncbi.nlm.nih.gov/articles/PMC3428264/ , https://fonts.google.com/knowledge/choosing_type/exploring_x_height_the_em_square

2. **Authorities disagree on whether x-height must match.** Google Fonts Knowledge lists "similar x-height" as a trait of a "sibling" pairing and Monotype's guide quotes a designer saying pairs should share "their x-heights". The same Google article shows a pairing where "the x-height doesn't match" and says the ascenders compensate, and says x-height "might not always matter—especially for headline or display type". [strong, but they conflict] Sources: https://fonts.google.com/knowledge/choosing_type/pairing_typefaces , https://fonts.google.com/knowledge/choosing_type/exploring_x_height_the_em_square , https://www.myfonts.com/a/font/content/monotype-studio-pairing-guide

3. **I found no controlled study showing that x-height matching improves pairing judgments.** The only quantitative test I found is a hobbyist repo (Typeorem) where an x-height match term was "a wash" and a width match term was "the clean win", on small self-built benchmarks. [weak] Source: https://raw.githubusercontent.com/fuzzyporpoise/typeorem/main/model/validate/README.md

4. **x-height mismatch is fixable in CSS, so it is an engineering problem more than a taste problem.** `font-size-adjust` (MDN: Baseline 2024; W3C CSS Fonts 5 Working Draft) rescales a font so a chosen metric (default `ex-height`) matches. This lets a site publish a pair and correct the mismatch rather than reject the pair. [strong] Sources: https://developer.mozilla.org/en-US/docs/Web/CSS/font-size-adjust , https://www.w3.org/TR/css-fonts-5/#font-size-adjust-prop

5. **Optical size changes the attributes you would measure.** Per Google Fonts Knowledge, small optical sizes tend to have "less stroke contrast, larger x-heights, wider characters, and more open spacing". The `opsz` axis scale is text size in points (OpenType spec); CSS auto-applies it from font-size. So any stored x-height, contrast or width value must be tied to a named optical size or instance. [strong] Sources: https://fonts.google.com/knowledge/choosing_type/choosing_typefaces_that_have_optical_sizes , https://learn.microsoft.com/en-us/typography/opentype/spec/dvaraxistag_opsz , https://www.w3.org/TR/css-fonts-4/

6. **Axis values are not comparable across families, except `opsz`.** The OpenType registry says two fonts at `wght` 700 "may not result in the same amount of darkness"; `wdth` is "a percentage of whatever the font designer considers normal width"; `opsz` is the one axis designed for strong interoperability. So weight and width must be measured per font, not read from axis numbers. [strong] Sources: https://learn.microsoft.com/en-us/typography/opentype/spec/dvaraxisreg , https://learn.microsoft.com/en-us/typography/opentype/spec/dvaraxistag_wdth

7. **Within one superfamily the guarantees are stronger.** Google: a shared x-height is "likely", and "the x-height of a display optical size in the serif should match the x-height of a display optical size in the sans". Same-family and same-designer pairs are the lowest-risk pairs on the page. [strong; Google article reviewed by named experts] Sources: https://fonts.google.com/knowledge/choosing_type/pairing_typefaces_within_a_family_superfamily , https://fonts.google.com/knowledge/choosing_type/pairing_typefaces_by_the_same_type_designer_or_type_foundry

8. **Automated pairing works by embedding glyph images and scoring "similar in some dimensions, different in others".** Fontjoy: ImageNet-style feature extractor on a grid of letters, PCA, and a custom metric that splits cosine distance into positive and negative halves. It admits "not all axis of contrast are visually pleasing". No measured accuracy is given. [medium for method description; weak for validity] Sources: https://api.github.com/repos/Jack000/fontjoy/readme (README text), https://fontjoy.com/pairing/

9. **The one study with a user test that I found for automated pairing (Visual Font Pairing, arXiv 2018) shows pairing is learnable but weakly predictable, and role-asymmetric.** Experts preferred real PDF pairs over random 75% of the time. Best model predicted ratings at about 68% (average users) and about 60% (designers). Hand-built baselines (simple similarity, contrast similarity, popularity) scored 45 to 58%, near the 50% chance level. Average users preferred similar pairs; designers preferred contrasting pairs. [medium: arXiv preprint, I did not see a venue] Source: https://arxiv.org/abs/1811.08015

10. **Header and body are not interchangeable in the data.** The VFP authors state pairing is "asymmetric": "the roles played by header and body fonts are not interchangeable". This supports Typeatlas dictating roles. [medium] Source: https://arxiv.org/abs/1811.08015

11. **Real-world usage data show that mainstream pairings stay within type class, and that quality is confounded with popularity.** Choi and Hyun (Scientific Reports 2024, 22,897 Fonts In Use cases): serif/sans class pairs mostly within class in some media (Album Art significant; Books tend sans-with-sans, serif-with-serif); most uses combine light and bold; Helvetica, Futura, Univers dominate. Usage frequency is not quality. [medium-strong: peer-reviewed, but measures usage, not success] Source: https://www.nature.com/articles/s41598-024-81601-w

12. **Existing web pairing lists are skewed to popular body fonts.** VFP found 43% of pairs on Google Fonts, Typo.io and Typewolf involve one of the five most popular fonts, and that Google Fonts had 0 pairings for the test heading. Any recommendation by popularity will be dominated by a handful of faces. [medium; 2018 data, may be out of date] Source: https://arxiv.org/abs/1811.08015

13. **The expert frameworks that Google endorses rely on judgement-based traits: skeleton (aperture and form model) and contrast.** Kupferschmid's "font matrix" (via Google Fonts Knowledge): same skeleton goes together; differing skeleton and flesh gives contrast; same flesh with different skeleton is irritating. The authors say "combining type is not a science with hard and fast rules". [strong source; judgement content] Source: https://fonts.google.com/knowledge/choosing_type/pairing_typefaces_based_on_their_construction_using_the_font_matrix

14. **Stroke contrast and aperture can be measured only by rendering and analysing glyphs, not read from metadata.** The OS/2 table exposes x-height, cap height, weight class, width class, optical point-size range and a PANOSE field, but nothing for stroke contrast or aperture. A hobbyist harness that measured them found they did not help rank pairings. [medium for the file-format fact; weak for the usefulness result] Sources: https://learn.microsoft.com/en-us/typography/opentype/spec/os2 , https://raw.githubusercontent.com/fuzzyporpoise/typeorem/main/model/validate/README.md

15. **General vision-language models are poor at telling fonts apart.** A March 2026 preprint finds VLMs "largely typography-blind", with "font style detection" universally poor. Do not trust a generic image model to tag perceptual traits. [weak-medium: preprint, abstract only] Source: https://arxiv.org/abs/2603.08497

---

## 2. Detailed notes per source

### 2.1 Google Fonts Knowledge: "Pairing typefaces"
- URL: https://fonts.google.com/knowledge/choosing_type/pairing_typefaces
- Publisher: Google Fonts; guest article by Elliot Jay Stocks; reviewers listed on page (Santa Maria, Rausch, Willen and others). CC BY-SA 4.0. Date not shown.
- Authority: strong. Official Google resource, named expert authorship and review. It is editorial guidance, not research.
- Read via browser DOM (verbatim raw).
- "Do we really need a secondary typeface? Have we explored all of the possibilities on offer in our primary one, such as the various weights, styles, widths, and optical sizes?"
- "Although the x-height doesn't match, note how the lavish ascenders and descenders makes up for it, and the stroke weight appears approximately the same." (caption under scenario 3, adding weights/widths/styles)
- Citing Hische: "A 'sibling' typeface in this example might have a similar x-height, similar contrast, similar width, and may even share similarities in some of the more abstract traits of a superfamily, such as similar mood and similar style, whereas a cousin may only possess two or three of those shared properties. A distant relative might only have one connecting factor".
- "The single biggest challenge we face when pairing type is choosing a secondary typeface that's different enough from our primary choice, but not too different."
- Quoting Santa Maria: "When in doubt […] pair a serif and a sans serif."
- Four stated reasons to add a second typeface: changing context, augmenting personality, adding weights/widths/styles, accounting for missing features.
- Note: Hische's essay is quoted second-hand. I could not fetch the original (jessicahische.is URLs returned 404).

### 2.2 Google Fonts Knowledge: "Exploring x-height & the em square"
- URL: https://fonts.google.com/knowledge/choosing_type/exploring_x_height_the_em_square
- Same publisher and author as above; reviewers include Bram Stein, Thomas Phinney, Yves Peters. Strong. Verbatim raw.
- "X-height is an important factor in readability because, at any given font size, it determines how large or small the typeface actually looks."
- "X-heights vary between typefaces, causing some typefaces to appear larger or smaller than others when typed, even though the actual font size remains the same. This might not always matter—especially for headline or display type".
- On two typefaces side by side: "It's also a consideration if we decide to use two typefaces next to each other, as we might if we use a secondary typeface in place of a bold weight."
- "even for typefaces with the same (or very similar) values for their x-heights, if their baselines don't sit at the same position within the em square, they can still appear vertically mismatched when set next to each other."
- "Long ascenders and descenders ... don't contribute to the overall perceived size".
- "Ultimately, metrics offer guidance, but we should trust our eyes and do what feels right for our designs."
- Paraphrase of what this means for Typeatlas: x-height ratio alone does not fully predict visual match (baseline position within the em also matters).

### 2.3 Google Fonts Knowledge: "Choosing typefaces that have optical sizes"
- URL: https://fonts.google.com/knowledge/choosing_type/choosing_typefaces_that_have_optical_sizes
- Google Fonts, Stocks; reviewers Micah Rich, Thomas Jockin. Strong. Verbatim raw.
- "Generally speaking, small (body or caption) optical sizes tend to have less stroke contrast, larger x-heights, wider characters, and more open spacing. Their large (or display) counterparts have refined features and tighter spacing".
- "Captions, body type, headings, and poster sizes simply look better—and work better together—when the appropriate optical sizes are used."
- File-size cost: "any time we add an Optical Size axis, the font file-size will typically double ... it can range between 1.2× and 2.6×."
- "it's generally more appropriate to design for TVs as you would for mobile and use a body optical size".

### 2.4 Google Fonts Knowledge: "Pairing typefaces within a family & superfamily"
- URL: https://fonts.google.com/knowledge/choosing_type/pairing_typefaces_within_a_family_superfamily
- Strong (reviewers Doug Wilson, Ellen Lupton, Thomas Phinney). Verbatim raw.
- "With a variety of options in a family and ... a multitude of options in a superfamily, we have enough contrast at our disposal to not require a pairing from another typeface."
- "A shared x-height is likely, although note that this will naturally change between optical size. (Even so, the x-height of a display optical size in the serif should match the x-height of a display optical size in the sans.)"
- Examples given: Merriweather and Merriweather Sans; Roboto Slab and Roboto Mono; Nunito and Nunito Sans; Quattrocento and Quattrocento Sans; Breve (DSType).
- "we should only introduce a secondary typeface if it can do something our primary typeface cannot."

### 2.5 Google Fonts Knowledge: "Pairing typefaces by the same type designer or type foundry"
- URL: https://fonts.google.com/knowledge/choosing_type/pairing_typefaces_by_the_same_type_designer_or_type_foundry
- Strong (reviewers include Jessica Hische, Thomas Phinney). Verbatim raw.
- "type designers have certain stylistic ways of drawing letterforms, and certain technical ways of creating font files."
- "we must treat this generalization with care—we can't assume that will be shared elements".
- Examples: Epilogue and Anybody (Etcetera Type Company); Lobster Two and Kaushan Script (Impallari Type).
- Paraphrase: "same designer" is a candidate-narrowing heuristic, explicitly hedged.

### 2.6 Google Fonts Knowledge: "Pairing typefaces using the font matrix"
- URL: https://fonts.google.com/knowledge/choosing_type/pairing_typefaces_based_on_their_construction_using_the_font_matrix
- Guest article by Oliver Schöndorfer, based on work of Indra Kupferschmid. Strong as an editorial source. Verbatim raw.
- Layers: Skeleton (form model: dynamic, rational, geometric), Flesh (contrast and serifs), Skin (finer detail).
- "Dynamic forms show open apertures, while the rational form model has closed apertures."
- Three guidelines: "Pair typefaces with similar form models"; "Pair typefaces with varying contrast and serifs"; "Avoid combinations with different form models, but the same contrast and serifs".
- "Combining typefaces from the same row will create an irritating result."
- Process step: "Decide on a role for your secondary typeface. What should it add to your primary typeface?" and "Decide on a primary typeface ... What role has the primary typeface? Is it body text, headings, or for something else?"
- Caveats: "combining type is not a science with hard and fast rules"; "Not every typeface fits into it"; for display, script, handwritten, blackletter "don't spend too much energy training to put them into the matrix".
- Relevance: the only framework I found that names concrete, nameable structural traits (aperture, contrast). It is judgement-based, though aperture and contrast can in principle be measured by rendering.

### 2.7 Google Fonts Knowledge: "Exploring width in type"
- URL: https://fonts.google.com/knowledge/choosing_type/exploring_width_in_type
- Strong. Verbatim raw.
- "Like weights, different widths share the typeface's skeletal structure".
- "Bold fonts are typically designed to be somewhat wider than light fonts—otherwise they tend to look rather cramped."
- "the names of different widths are arbitrary and down to the personal preferences of the type designer or type foundry." (Implication: do not trust width names.)
- Suggested use of widths within one family: "an extra condensed width for playful headings, a normal width for body text, and a wide width for small pull quotes."

### 2.8 Microsoft OpenType spec: Design-Variation Axis Tag Registry, `opsz`, `wdth`
- URLs: https://learn.microsoft.com/en-us/typography/opentype/spec/dvaraxisreg , .../dvaraxistag_opsz , .../dvaraxistag_wdth
- Publisher: Microsoft (OpenType 1.9.1; pages dated 2024-05). Authority: strong, the normative spec. Quotes via WebFetch returned the page markdown in full, so these are effectively verbatim.
- Registered axes: `ital`, `opsz`, `slnt`, `wdth`, `wght`.
- Weight interoperability: "Two different fonts with a Weight axis value of 700 (or 'Bold') may not result in the same amount of darkness or 'color' when applied to the same text".
- Optical size interoperability: "the scale for the Optical size axis is designed to provide a much stronger degree of interoperability. For instance, two different fonts with an optical-size value of 20 are assumed to be best suited to text set at 20 points".
- `opsz`: "Values can be interpreted as text size, in typographic points". "A value in the range 10 to 16 is recommended for typical text settings."
- `opsz` adaptation: "Typical font implementation of optical size design variants involves adapting glyph proportions, stem weights, and details to be appropriate to specific sizes".
- `wdth`: "Values can be interpreted as a percentage of whatever the font designer considers 'normal width' for that font design." "100 is required." Also: "Percentage of normal width is a comparitive scale that will depend on the specific items being compared." (spelling as on page)
- Paraphrase: `wdth` is relative to each font's own normal, so a `wdth` 100 in two families does not mean equal widths.

### 2.9 Microsoft OpenType spec: OS/2 table
- URL: https://learn.microsoft.com/en-us/typography/opentype/spec/os2
- Authority: strong (normative). Raw page text read from saved output.
- `sxHeight`: "the distance between the baseline and the approximate height of non-ascending lowercase letters measured in font design units. This value would normally be specified by a type designer but in situations where that is not possible ... the value may be set equal to the top of the unscaled and unhinted glyph bounding box of the glyph encoded at U+0078 (LATIN SMALL LETTER X)." "This metric, if specified, can be used in font substitution: the xHeight value of one font can be scaled to approximate the apparent size of another." Defined in OS/2 version 2 and later. (Caveat for us: legacy fonts may have 0 or a bbox-derived value.)
- `sCapHeight`: same pattern, from U+0048.
- `usWeightClass`: "Indicates the visual weight (degree of blackness or thickness of strokes) of the characters in the font. Values from 1 to 1000 are valid." Same scale as `wght`.
- `usLowerOpticalPointSize` / `usUpperOpticalPointSize`: added in OS/2 version 5, units TWIPs, "for fonts with multiple optical styles".
- `xAvgCharWidth`: arithmetic average of widths of all non-zero width glyphs; spec says "strongly recommended that implementers do not rely on this value for computing layout" and notes some fonts do not conform. (Implication: not a reliable cross-font width measure.)
- `panose`: 10-byte descriptor with serif style, weight, proportion; "used to describe the visual characteristics of a given typeface". Coverage in real fonts: not found.
- Not found in the table: any field for stroke contrast or aperture as a number. (PANOSE has a contrast digit in its own spec, which I did not fetch.)

### 2.10 MDN: `font-size-adjust`
- URL: https://developer.mozilla.org/en-US/docs/Web/CSS/font-size-adjust
- Publisher: MDN (Mozilla and contributors). Authority: strong for web-platform behaviour. Quotes via WebFetch.
- "adjusts the size of a font to match a chosen font metric, such as the height of lowercase letters, to a specified proportion of the font-size."
- "Legibility of fonts, especially at small font sizes, is determined more by the size of lowercase letters than by the size of uppercase letters."
- `ex-height` "is used to normalize lowercase letters across fonts."
- "The adjustment is applied to each font used to render text, not only to fallback fonts." (so it can be used to normalise a pair)
- Page marked "Baseline 2024 ... Since July 2024, this feature works across the latest devices and browser versions." Worked example: Verdana aspect 0.545 versus Times 0.447.

### 2.11 W3C CSS Fonts Module Level 5 and Level 4
- URLs: https://www.w3.org/TR/css-fonts-5/#font-size-adjust-prop ; https://www.w3.org/TR/css-fonts-4/
- Publisher: W3C CSS WG. Both are Working Drafts (Level 5 dated 4 Nov 2026; Level 4 dated 12 Nov 2026, per the pages). Authority: strong, but drafts.
- Level 5 (WebFetch): `font-size-adjust` "provides a way to preserve the readability and apparent size of text when font fallback occurs."; `ex-height` default metric; "does not change the computed font-size or line-height", so tight line heights can overlap.
- Level 4 (verbatim raw, from the HTML): for `font-optical-sizing: auto`, "User agents are expected to supply a value for the 'opsz' axis which is close to the used value for font-size." and "Experiments have shown, however, that disregarding these other ancillary factors and using only font-size might be the best way for a user agent to select this value." Also: "font-width: The font-width property will set the wdth axis if one is present."

### 2.12 Google Fonts Axis Registry
- URLs: https://raw.githubusercontent.com/googlefonts/axisregistry/main/Lib/axisregistry/data/optical_size.textproto , .../y_transparent_lowercase.textproto , .../grade.textproto
- Publisher: Google Fonts (GitHub, googlefonts/axisregistry). Authority: strong for what Google Fonts accepts; descriptive only. Verbatim raw.
- `opsz`: min 5, max 1200, default 14. "At smaller sizes, letters typically become optimized for more legibility. At larger sizes, optimized for headlines, with more extreme weights and widths. In CSS this axis is activated automatically when it is available."
- `YTLC`: "A parametric axis for varying the height of the lowercase." (range 0 to 1000, default 500; based on Type Network's variations guide)
- `GRAD` (Grade): "Finesse the style from lighter to bolder in typographic color, without any changes overall width, line breaks or page layout."
- Paraphrase: a handful of families expose parametric axes, so x-height and weight-without-reflow can be tuned inside one font.

### 2.13 Material Design 3: Typography > Fonts
- URL: https://m3.material.io/styles/typography/fonts
- Publisher: Google (design system). Authority: strong for a design system; it is product guidance. Read via browser DOM (verbatim raw).
- Roboto Flex "Available axes: Slant, Width, Weight, Grade, Optical Size. Advanced axes: Thick stroke (XOPQ), thin stroke (YOPQ), counter width (XTRA), uppercase height (YTUC), lowercase height (YTLC), ascender height (YTAS), descender depth (YTDE), figure height (YTFI)".
- "Static fonts like Roboto are currently applied by default to all Material 3 components. Variable fonts like Roboto Flex ... aren't yet part of the M3 typescale."
- Fallback order: "Roboto Flex / Roboto / Noto Sans font collection".
- Pairing roles: not found on this page (it covers font families, not heading/body pairing).

### 2.14 Legge and Bigelow, "Does print size matter for reading?" (Journal of Vision, 2011)
- URL: https://pmc.ncbi.nlm.nih.gov/articles/PMC3428264/ (DOI 10.1167/11.5.8)
- Authority: strong. Peer-reviewed review by vision scientists (Legge) and type designer (Bigelow). Read via browser DOM (verbatim raw).
- "The fluent range extends over a factor of 10 in angular print size (x-height) from approximately 0.2° to 2°."
- "Although not proven by rigorous laboratory studies, typographic opinion (Williamson, 1966) and informal observation indicate that x-height is a more salient determinant of perceived type size than is body size. For a given body size, the apparent sizes of typefaces are influenced by their x-heights: faces with larger x-height fractions appear to be bigger than those with smaller fractions".
- Figure 1a: "Three typefaces with the same body size but different x-height fractions ...: Lucida Bright (0.53); Times Roman (0.45); Centaur (0.37)."
- "Karow (1993) measured the x-heights of 1049 roman typefaces and found that the x-height fraction ranged from 0.28 to 0.58, with a mean of 0.46."
- Cites Sheedy et al. (2005): at a given body size Verdana (0.55) most legible, Times New Roman (0.45) least, Arial (0.52) and Georgia (0.48) between. (Second-hand, I did not read that study.)
- Also: a traditional horizontal measure is "the length of the 26 letters of the lower-case alphabet, placed side by side".
- Not in this source: any evidence about pairs. It covers single-typeface legibility.

### 2.15 Fontjoy (site and Jack000/fontjoy README)
- URLs: https://fontjoy.com/ ; https://fontjoy.com/pairing/ ; README text via https://api.github.com/repos/Jack000/fontjoy/readme (repo https://github.com/Jack000/fontjoy, MIT)
- Author: Jack Qiao (repo owner Jack000; the README author is not named in the text I read, so attribution to a person is not confirmed from the page). No date shown.
- Authority: medium for what the method is (author's own README); weak for whether the output is good (no evaluation).
- README (verbatim raw): "If we use images of fonts, we get a vector that encodes the visual information of the font." Input is "a grid of important letters". "I treated each variant as a separate font, so the weights can be included in the font vector. There are 1883 different fonts in the dataset (from Google webfonts)".
- "we want fonts that contrast with each other, yet share certain similarities. Fonts that resemble each other create an uncomfortable discord, but wildly contrasting fonts look haphazard and unintentional."
- "This is just the cosine distance split into two halves - the positive bits and the negative bits."
- "The contrasting pairings that are produced in this fashion don't always work together (clearly not all axis of contrast are visually pleasing), but the hit rate is surprisingly high." No number given.
- "Another consideration for body text is legibility - many fonts that are suitable for titles aren't very readable at small sizes. ... we can try to optimize for best overall contrast, while weighing the legibility of the body font as a secondary factor."
- Fontjoy pairing page (WebFetch): "Good font combinations tend to be fonts that share certain similarities, but contrast in some specific way."; "Not all of these axes of contrast will be visually pleasing, but the map can serve as a guide."
- Limits: trained on 2017-era Google Fonts only; no role model beyond a legibility weighting for body; no x-height or width term.
- The fontjoy.com home page text I got says it "approach[es] this problem with a neural net" (WebFetch).

### 2.16 Jiang, Wang, Hertzmann, Jin, Fu: "Visual Font Pairing" (arXiv:1811.08015, 19 Nov 2018)
- URL: https://arxiv.org/abs/1811.08015 (full text read from https://arxiv.org/html/1811.08015)
- Authors: Shuhui Jiang, Zhaowen Wang, Aaron Hertzmann, Hailin Jin, Yun Fu. The text I read does not state affiliations. Preprint; no venue seen.
- Authority: medium. Real data and a user study (60 participants for dataset validation; about 150 average users and 10 designers for the evaluation), but small designer sample and noisy ground truth (PDF mining).
- Verbatim raw: "font pairing is an asymmetric problem in that the roles played by header and body fonts are not interchangeable."
- "Font pairing is not simply a problem of similarity: designers typically pair contrasting fonts as well as similar fonts."
- Design-book rules cited: "'Use Fonts from the Same Family', 'Mix Serifs and Sans Serifs' and 'Create Contrast'".
- Web lists: "43% of the font pairs involve one of the five most-popular fonts." For header "Caecilia Heavy": "1 pairing on typewolf.com, 2 on typ.io.com, and 0 on Google Fonts".
- Data: more than 300,000 PDFs, over 15 million pages; header and body detected as largest text box and nearest long text box; 95% precision on header/body detection (small manual check).
- Quality check: "experts prefer the original layout 75% of the time. Non-experts prefer the original 65% of the time ... and 60% of the time when viewing the sub-page."
- Evaluation: "average users prefer the pairing with similar header and sub-header fonts, while designers prefer the pairing with contrast header and sub-header fonts."
- Accuracy predicting ratings (Table III, subheader pairs): average users: Popularity 55.56, Simple kNN 55.33, ContrastSimilarity (fontjoy-style) 54.32, SML 56.22, DS-kNN 68.18, ASML 58.67. Designers: 57.89, 45.45, 52.15, 54.59, 59.81, 56.94.
- Paraphrase of significance: the fontjoy-style contrast-similarity metric did not beat popularity or chance by much on these tests. Designers' top-ranked method in the user study was simple popularity.
- Limits: features were generic deep font features; no explicit x-height, width or contrast variable; pairs mined from PDFs include many same-family pairs; "designers would prefer popular fonts most" (they say designers are more familiar with them).

### 2.17 Choi and Hyun: "Typeface network and the principle of font pairing" (Scientific Reports, published 2024-12-28, DOI 10.1038/s41598-024-81601-w)
- URL: https://www.nature.com/articles/s41598-024-81601-w (read via HTML; the "s41598-024-81166-1" guess I tried first was wrong and redirected to a login)
- Note: the Typeorem repo cites it as "Sci Rep 14:30820, 2024"; I confirmed the title and DOI via Crossref, not the volume number.
- Authority: medium-strong (peer-reviewed). Measures usage from Fonts In Use, not quality.
- Verbatim raw: data = "22,897 font-use cases and 9,022 fonts", 3,798 fonts with glyph files analysed. NMF reduced glyph images to three axes: "Serif vs. Sans-Serif, Basic vs. Decorative letterforms, and Light vs. Bold".
- "Sans-Serif tends to pair with Sans-Serif and Serif with Serif more than expected" (only Album Art significant on that axis).
- "all mediums tended to use both light and bold fonts simultaneously" (z-axis, i.e. weight contrast within pairs is the norm).
- "Web, Booklets/Pamphlets, Branding/Identity, and Magazines/Periodicals ... a tendency to pair fonts with minimal differences along the y-axis" (basic vs decorative: pairs are of similar plainness).
- Most used: "Futura, Helvetica, Gotham, Akzidenz-Grotesk, and FF-DIN"; most common pairs "Futura-Futura Condensed, Futura-Helvetica, and Helvetica-Times".
- Self-stated limits: three axes "may not fully explain the complexity of all fonts"; only pairs and triplets; "Future research should explore ... user interaction data".
- Gap: no heading/body role data and no x-height analysis.

### 2.18 Monotype Studio Pairings Guide (MyFonts)
- URL: https://www.myfonts.com/a/font/content/monotype-studio-pairing-guide
- Publisher: Monotype / MyFonts. Authority: medium-strong for foundry practice; a marketing-adjacent compilation of designer quotes. Quotes via WebFetch (short, may be trimmed).
- (WebFetch) Pairing "is about contrast"; Charles Nix: "contrast is the key".
- (WebFetch) Sara Soskolne: the pair should share "their x-heights, open apertures, simplicity of form" even when styling differs.
- (WebFetch) "pairing fonts of two completely different styles in the same weight."
- (WebFetch) Nix on optical sizes: "specific typefaces for specific sizes", with display, text, and micro fonts each serving a role.
- Re-fetch with a browser before quoting these publicly.

### 2.19 Typeorem (fuzzyporpoise/typeorem), a third-party fontjoy extension
- URLs: https://raw.githubusercontent.com/fuzzyporpoise/typeorem/main/README.md , .../docs/sources.md , .../model/validate/README.md
- Publisher: unnamed individual (GitHub user fuzzyporpoise). Authority: weak. Unreviewed, personal benchmarks (101 headings "endorsement" fixture and 138 "usage" fixture), self-reported numbers, results dated into October 2026. Useful because it is the only place I found that tests measured attributes (x-height, width, stroke contrast, aperture) against pairing data, and states negative results.
- README (verbatim raw): pipeline is "Google Fonts -> glyph grid -> DINOv2 ViT-S/14 -> PCA (200d) -> corpus".
- validate README (verbatim raw): "Result (2026-10-10): width/proportion and x-height match are unscored and carry signal. Both shipped in the engine as bounded structural matches. x-height alone (STRUCT_WEIGHT = 0.5) was a wash across the two fixtures (endorsement hit@100 27 -> 29, usage 19 -> 16, both ~1-2 SE). Width (WIDTH_WEIGHT = 0.5) is the clean win ... Stroke contrast and aperture do not help."
- A "hard rule: the subheading must not be heavier than the heading", shipped as `bodyOrdered`; the table shows hit@50 22/101 to 27/101 with a stroke-order term. The README attributes this to Microsoft Designer (arXiv 2501.10969).
- sources.md verdict table includes: FontCLIP "poor contrast geometry", FontFusion dual encoder "worst space on every downstream measure", NMF three-axis "not adopted".
- Caveats: the "endorsement" labels come from curated sources (the repo mentions Fonts In Use and published pairings, details not fully read); "a wash ... ~1-2 SE" means no strong conclusion either way.

### 2.20 Singh and Bhakthavatsalam, "AI Based Font Pair Suggestion Modelling For Graphic Design" (arXiv:2501.10969, 19 Jan 2025)
- URL: https://arxiv.org/abs/2501.10969
- Authority: weak-medium. Preprint on an industry product (Microsoft Designer; abstract mentions heading and subheading pairs); I read only the abstract and metadata.
- (WebFetch) Components: font visual embeddings, "a font stroke width algorithm", a category-to-font mapping, "a lightweight, low latency knowledge-distilled mini language model (Mini LM V2)", weighted scoring, nearest neighbour, stratified sampling.
- Not verified: whether the paper states a "subheading must be lighter than heading" rule. The abstract does not.

### 2.21 Other ML papers (abstract level only)
- FontCLIP (arXiv:2403.06453, Mar 2024; Tatsukawa, Shen, Qi, Koyama, Igarashi, Shamir): fine-tunes CLIP for font retrieval with semantic attributes; abstract only. https://arxiv.org/abs/2403.06453 (weak-medium for our purposes; it retrieves single fonts, not pairs).
- O'Donovan, Lībeks, Agarwala, Hertzmann, "Exploratory Font Selection Using Crowdsourced Attributes" (ACM TOG 2014): crowd-labelled attributes such as "dramatic" or "legible" plus a learned similarity metric; project page did not name measured features. https://www.dgp.toronto.edu/~donovan/font/ (medium; single-font retrieval, not pairs)
- Kubota and Uchida, "Embedding Font Impression Word Tags Based on Co-occurrence" (arXiv:2508.18825, Aug 2025): impression-word embeddings for retrieval and generation. (weak-medium; abstract only)
- Zhou et al., "Reading ≠ Seeing: Diagnosing and Closing the Typography Gap in Vision-Language Models" (arXiv:2603.08497, 9 Mar 2026): "font style detection remains universally poor". (weak-medium; abstract only) https://arxiv.org/abs/2603.08497

### 2.22 Capsize and web.dev (fallback metrics)
- https://seek-oss.github.io/capsize/ (SEEK, open source tool; medium) says its font metadata includes `capHeight`, `ascent`, `descent`, `unitsPerEm` and `xHeight` (WebFetch).
- https://web.dev/articles/css-size-adjust (Google; strong): `size-adjust` "sets a global glyph adjustment for the font face"; `ascent-override` "defines the height above the baseline of a font" (WebFetch). Neither page discusses pairing; they show that vertical metrics can be overridden per `@font-face`.

---

## 3. Where sources disagree

1. **Must x-heights match?**
   - Yes-leaning: Google Fonts "Pairing typefaces" (Hische-derived "sibling" similar x-height); Monotype guide quoting Soskolne ("share their x-heights"); Google superfamily article ("shared x-height is likely").
   - Not required: the same Google article's caption "Although the x-height doesn't match ... makes up for it"; "might not always matter—especially for headline or display type"; "metrics offer guidance, but we should trust our eyes".
   - Data: Typeorem x-height term was "a wash" on its benchmarks (weak source). No controlled study found either way.
   - My reading (inference): the advice is conditional. The x-height concern applies where two faces sit at the same size near each other (inline, caption, "secondary typeface in place of a bold weight"). It applies less when one face is set big as a heading and the other small as body.

2. **Similarity versus contrast.** Fontjoy and VFP both say pairs need both. But VFP's user study found average users preferred similar pairs while designers preferred contrasting ones. Monotype: "contrast is the key". Google: "different enough ... but not too different". Choi and Hyun: real-world pairs often stay within class (sans with sans) and have similar plainness, with light/bold mixed. So "contrast" in practice means weight/size/contrast of stroke inside a shared structure, not mixing classes freely. (paraphrase, my synthesis)

3. **Automated metrics versus designer judgement.** Fontjoy claims a "surprisingly high" hit rate without evidence. VFP found the fontjoy-style "ConSim" baseline near chance (52 to 54%) on its rating-prediction test and designers' preferred recommender was plain popularity. Typeorem found measurable axes (stroke contrast, aperture) did not help. Meanwhile Google's font matrix treats aperture and contrast as the decisive traits. Unresolved: whether those traits are decisive but badly measured, or not decisive.

4. **Same designer/foundry or family as a shortcut.** Google endorses it with hedging; VFP notes same-family pairs are common in real documents and "very easy for users to pick ... by themselves", so recommending them adds little.

5. **Popularity as quality.** VFP: designers rated popularity top; the same paper warns popular body fonts dominate and are "less interesting". Choi and Hyun's authenticity measure is built to correct for frequency.

---

## 4. Gaps and what I could not verify

- **No evidence that x-height matching, or any single measurable attribute, causes better-rated pairings.** Not found in any source I could fetch. The nearest evidence is Legge and Bigelow (x-height drives perceived size, unproven in lab) and Typeorem (weak).
- **Stroke contrast and aperture as measurable attributes:** no standard file field. I did not find a published, validated measurement method. Typeorem's "renderer" measures them but I did not read its code or validation of the measurement itself.
- **PANOSE contrast digit:** the OS/2 page lists PANOSE but I did not fetch the PANOSE spec, so I cannot say what its contrast values contain or how widely fonts fill them in.
- **Typewolf pairing principles:** typewolf.com/cheatsheet and /guides have no pairing text; its paid "Type Pairing Lookbooks" are not free. Typewolf's blog "how to pair fonts" 404ed. Not found.
- **Tim Brown "Combining Typefaces" (Typekit), Hische "Upping Your Type Game", Smashing pairing articles, Butterick on pairing:** the URLs I tried 404ed or the page had nothing on pairing (Butterick's font-recommendations page has no pairing text). Not fetched, so not cited except via Google's second-hand mention.
- **Adobe Fonts, Fonts In Use editorial pairing advice, FontBase, FontPair methodology:** FontPair's about page has no method statement; FontBase blog unreachable; Adobe not found.
- **Fontjoy accuracy:** none published. Fontjoy author's identity not confirmed from the page.
- **Apple HIG typography (SF Text/Display optical switching):** page is JS-rendered and the extracted content was title-only; not cited.
- **Microsoft Designer paper full text:** only the abstract read, so the weight-ordering rule's source is unverified.
- **Primary-source check of Choi and Hyun supplementary data and the Sheedy et al. 2005 study:** not read.
- **Quantitative thresholds** (how close x-heights must be, how much width or weight difference is "enough"): not found in any source. Do not invent them.
- The VFP data are 2018 PDFs; they may not reflect current web practice.

---

## 5. Implications for Typeatlas

Each item is tied to the findings above. "Data field" suggestions fit CONTEXT.md's split between objective Characteristics (extracted from the font file) and perceptual ones (tagged from a controlled vocabulary).

**A. Objective Characteristics to extract from each font (cheap, defensible)**

1. `x_height_ratio` = OS/2 `sxHeight` / `unitsPerEm`, and `cap_height_ratio` the same way (findings 1, 4, 14; OS/2 spec). Record which Font instance and which `opsz` value it was measured at. Fall back to measuring the outline of "x" when `sxHeight` is 0 (the spec itself describes that fallback). Flag the source ("designer-supplied" or "derived") because legacy fonts may be wrong.
2. `weight_class` from `usWeightClass` or `wght` range, per family (finding 6). Store the family's min and max, but do not compare weights across families by number alone.
3. `width_proportion` measured from outlines (for example the lowercase alphabet length, which Legge and Bigelow call a traditional measure) rather than from `wdth` or `xAvgCharWidth` (finding 6; the OS/2 spec warns against `xAvgCharWidth`). Keep `wdth` range as a separate "family has widths" fact.
4. `opsz_range` from the variable font's `fvar` or OS/2 v5 fields, and a boolean "has optical sizes" (findings 5, 7). This is itself a role signal: families with display and text optical sizes can supply both roles themselves.
5. `has_parametric_axes` (YTLC and similar) as a note that x-height can be tuned within the family (finding 4, Material and axis registry).
6. Optional: render-measured `stroke_contrast` and `aperture`, only if we can validate the measurement ourselves. Mark as "experimental" because no source validates their predictive value (findings 13, 14; gaps).
7. Store the spec URL or tool used for each extracted value, so numbers are auditable (project honesty rules).

**B. Rules we can state, and how to word them**

8. **Do not publish "x-heights must match" as a rule.** Sources conflict (disagreement 1) and no study supports it. Safe wording: "x-height difference is shown as a measured fact; where two faces sit at the same size side by side, a large gap makes one look smaller" (finding 1, Google x-height article, MDN).
9. **Show the measured ratio and offer a CSS fix.** For each recommended pair, display both x-height ratios and, where they differ, a `font-size-adjust` value so the visitor can see the correction (finding 4; MDN notes Baseline 2024, W3C is still a Working Draft). Pair with the Playground, since only Typeatlas-hosted Fonts can be tested.
10. **Role-specific measurement.** Measure the heading face at its display optical size or a display Font, and the body face at its text optical size (finding 5). The Google rule that "a display optical size in the serif should match ... display optical size in the sans" is the only optical-size-aware matching rule I found, and it is for same-family pairs (finding 7).
11. **Prefer these candidate-narrowing heuristics, each cited:** same superfamily (finding 7), same designer or foundry (finding 7, hedged by Google), and the font-matrix pattern (same skeleton with different flesh, or "diagonal" for contrast; avoid different skeleton with same flesh; finding 13). Present the font-matrix classes (dynamic, rational, geometric, and linear versus contrasting) as editorial tags, since they are judgement (finding 13).
12. **Role dictation.** VFP supports that header and body are not interchangeable (finding 10). Use that to justify fixed roles in the data model. Add a role-fitness check using measurable facts: body candidate should have a text-suited design (large enough x-height, an optical size or weight range appropriate to reading; findings 1, 5, Legge and Bigelow). Fontjoy likewise gives the body face a legibility weighting (finding 8). Do not hard-code a numeric legibility cutoff; none was found.
13. **Weight ordering (heading not lighter than body or vice versa)** is only a hobbyist rule attributed to a paper whose body I did not read (finding 14, gap). Do not state it as sourced. Choi and Hyun show light and bold mixed in pairs is the norm, which suggests weight contrast is acceptable and expected (finding 11).

**C. If we build any algorithmic ranking (optional, later)**

14. Treat it as a candidate generator only. Evidence says the best learned model reaches about 68% (average users) and about 60% (designers) on pairwise rating prediction (finding 9), and a fontjoy-style metric sits near chance there. Every shipped pair still needs an editor's review and a sourced rationale.
15. Use the Choi and Hyun usage-null-model idea (compare against frequency-matched random pairs) to avoid recommending only the most popular faces (findings 11, 12).
16. Do not use a general vision-language model to tag perceptual traits without checking against human labels (finding 15).
17. Keep the training or reference data open and recorded. Fontjoy's vectors are MIT-licensed; Google Fonts is OFL; VFP's PDF dataset terms were not checked.

**D. Presentation**

18. In pairing pages, separate "measured" (x-height ratio, optical size range, weight range, width) from "editorial" (mood, skeleton class, contrast level) so readers can see which parts are fact and which are judgement. This mirrors the project's Characteristic split and answers the owner's "grounded, not opinion" requirement.
19. Where the evidence is thin (which is most pairing rules), say so on the page rather than imply science. Google's own pairing article says "combining type is not a science with hard and fast rules".

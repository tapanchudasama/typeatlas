# 02. Typographic hierarchy and ROLES

Research angle: the vocabulary and conventions for levels of text (display, headline/heading, subheading, body, caption/footnote, UI label, code); what each role needs from a typeface; how design systems define roles; which typeface properties make a face suit display or text.

Research date: 2026-12-02. All pages fetched during this session.

## How to read the evidence labels

- Quotes marked **(DOM)** were copied from the rendered page text through the browser (Material 3, Apple HIG, Google Fonts Knowledge). They are verbatim.
- Quotes marked **(WF)** came back from the WebFetch tool, which passes the page through a small summarising model. Short quoted fragments there are very likely verbatim, but table values and paraphrases should be re-checked against the page before they go into published copy.
- "paraphrase" means I am restating, not quoting.
- "Not found" means I looked and the page did not contain it.
- Source authority: strong / medium / weak, with the reason.

---

## 1. Summary of findings

1. **Display and body are different jobs, and the major systems say so in their role names.** Material 3 defines five roles (display, headline, title, body, label), each with large/medium/small sizes. Carbon, Atlassian, Primer and Geist each use a similar split: heading/title, body/copy, label, code. [strong] https://m3.material.io/styles/typography/applying-type ; https://carbondesignsystem.com/elements/typography/type-sets/ ; https://atlassian.design/foundations/typography ; https://primer.style/product/primitives/typography/ ; https://vercel.com/geist/typography

2. **Material 3 explicitly assigns a different typeface to large vs small roles.** "The brand typeface is used for larger type styles, like Headline and Display, to focus on expression. The plain typeface is used for smaller type styles, like Body and Label, to focus on readability." This is the closest design-system precedent for "we dictate which face is heading and which is body." [strong] https://m3.material.io/styles/typography/type-scale-tokens

3. **Body text needs a face "intended for body styles"; expressive/decorative faces are explicitly ruled out for body.** Material: "Avoid expressive or decorative fonts for body text because these can be harder to read at small sizes." Google Fonts Knowledge: "An elaborate script typeface... is unlikely to work well for body text. And monospaced fonts should probably be the only ones considered for typesetting code." [strong] https://m3.material.io/styles/typography/applying-type ; https://fonts.google.com/knowledge/choosing_type/a_checklist_for_choosing_type

4. **Display vs text faces differ in measurable ways (optical size).** Small/text designs: "less stroke contrast, larger x-heights, wider characters, and more open spacing." Display designs: "refined features and tighter spacing." Variable fonts expose this as the `opsz` axis. [strong, Google Fonts Knowledge; medium for the Wikipedia size bands] https://fonts.google.com/knowledge/choosing_type/choosing_typefaces_that_have_optical_sizes ; https://developer.mozilla.org/en-US/docs/Web/CSS/font-optical-sizing ; https://en.wikipedia.org/wiki/Optical_size

5. **Text faces can be enlarged for headings, but display faces cannot be shrunk for text.** Wikipedia's Display typeface article reports Walter Tracy's point: text faces enlarged can serve as headings, reduced display faces cannot be used for text setting. This is the asymmetry that justifies dictating roles. [medium: secondary source citing Tracy, *Letters of Credit*, 2003] https://en.wikipedia.org/wiki/Display_typeface

6. **Foundries ship role-specific cuts as separate families.** Klim: "Tiempos Headline is designed for larger headline sizes"; "Tiempos Text ... robust and clear, perfect for economic and legible typesetting." Adobe's optical size naming scheme (per Wikipedia citing the Arno Pro specimen): Poster >72 pt, Display 19-72, Subhead ~14-18, Text ~10-13, SmText ~8-10, Caption ~4-8. [strong for Klim's own words; medium for the Adobe bands via Wikipedia] https://klim.co.nz/retail-fonts/tiempos-headline/ ; https://en.wikipedia.org/wiki/Optical_size

7. **Line height shrinks as size grows, per role.** Material: roughly 1.2 for title/headline/display, around 1.5 for body/label. Google Fonts Knowledge: 115-150% generally; display "a line height smaller than the type size will usually look better. Consider 72px type with a line height of between 90% and 100%." Butterick: 120-145%. WCAG 1.4.12 requires content to survive 1.5. [strong] https://m3.material.io/styles/typography/applying-type ; https://fonts.google.com/knowledge/using_type/choosing_a_suitable_line_height ; https://practicaltypography.com/line-spacing.html ; https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html

8. **Tracking is role-dependent.** Google Fonts Knowledge: "Display sizes often benefit from a little negative tracking and very small text often benefits from positive tracking." Add more tracking to all-caps and small caps. [strong] https://fonts.google.com/knowledge/using_type/track_carefully_or_not_at_all

9. **X-height is the main readability property for small sizes, and it is the property most likely to clash in a pair.** "When the x-height is large, the typeface will probably be easier to read at small sizes." X-height "might not always matter, especially for headline or display type." So x-height matters most for the body face, less for the heading face. [strong] https://fonts.google.com/knowledge/choosing_type/exploring_x_height_the_em_square

10. **Range of comfortable reading sizes has peer-reviewed support.** Legge and Bigelow (J Vision 2011): the "fluent range" for reading at maximum speed spans a factor of 10 in x-height, "approximately 0.2 deg to 2 deg", about 4 pt to 40 pt x-height at 40 cm. That is a ceiling and floor on text roles, independent of taste. [strong, peer-reviewed] https://doi.org/10.1167/11.5.8 (abstract retrieved through Europe PMC)

11. **Weight guidance differs by role.** Apple: "avoid light font weights" for UI text, "especially when text is small." Carbon uses weight 300 for its largest headings and display (42 px and up) and 600 for small headings, and says semibold "should not be used for long text." So thin/light weights belong to large roles only. [strong] https://developer.apple.com/design/human-interface-guidelines/typography ; https://carbondesignsystem.com/elements/typography/type-sets/ ; https://carbondesignsystem.com/elements/typography/overview/

12. **Code is a distinct role with its own face (monospaced).** Butterick: "Do you need to quote software code or HTML in your document? Then use a monospaced font." and "In standard body text, there are no good reasons to use monospaced fonts." Material: monospaced fonts "are particularly useful for code and keeping numbers aligned." Carbon, Primer, Atlassian and Geist each define a separate code/mono style. [strong] https://practicaltypography.com/monospaced-fonts.html ; https://m3.material.io/styles/typography/fonts

13. **Pairing guidance assumes a consistent role per font.** Butterick: "Mixing fonts is most successful when each font has a consistent role in the document." Apple: "Minimize the number of typefaces you use." Google Fonts Knowledge asks first "Do we really need a secondary typeface?" [strong/medium] https://practicaltypography.com/mixing-fonts.html ; https://developer.apple.com/design/human-interface-guidelines/typography ; https://fonts.google.com/knowledge/choosing_type/pairing_typefaces

14. **Three of the five design systems checked use ONE family across heading and body.** Carbon (IBM Plex Sans), Atlassian (Atlassian Sans), Primer (Mona Sans stack, with a separate "display" stack token holding the same value). Material and Apple allow a split but default to a single family. So "heading face differs from body face" is a choice, not a universal rule; the strongest case for splitting is expressive/editorial work, which matches Typeatlas's editorial use. [medium: inference from several strong sources] sources in section 2.

---

## 2. Detailed notes per source

### 2.1 Material Design 3, "Applying type"
- URL: https://m3.material.io/styles/typography/applying-type
- Publisher: Google. Date: not shown. Fetched via browser (JS-rendered). Authority: **strong** (official design system, widely implemented).
- Quotes **(DOM)**:
  - "The Material 3 type scale organizes styles into five roles that are named to describe their purposes: display, headline, title, label, body. Each role has three sizes: large, medium, and small."
  - Display: "As the largest text on the screen, display styles are reserved for short, important text or numerals. They work best on large screens." / "For display type, consider choosing a more expressive font, such as a handwritten or script style." / "If available, set the appropriate optical size to your usage."
  - Headline: "best-suited for short, high-emphasis text on smaller screens." / "Headlines can also make use of expressive typefaces, provided that appropriate line height and letter spacing is also integrated to maintain readability."
  - Title: "smaller than headline styles, and should be used for medium-emphasis text that remains relatively short." / "For titles, use caution when using expressive fonts, including display, handwritten, and script styles."
  - Body: "Body styles are used for longer passages of text in your app. Use typefaces intended for body styles, which are readable at smaller sizes and can be comfortably read in longer passages. Avoid expressive or decorative fonts for body text because these can be harder to read at small sizes."
  - Label: "Label styles are smaller, utilitarian styles, used for things like the text inside components or for very small text in the content body, such as captions. Buttons, for example, use the label large style."
  - Line height: "For larger type legibility using styles like title, headline, and display, we recommend a line height ratio of 1.2 times the type size. For smaller body copy using styles like body and label, we recommend a line height ratio around 1.5 times the type size."
  - Tabular figures: "Use tabular figures (also known as monospaced numbers) rather than proportional digits in tables or places where values may change often, such as clocks."
- Note: expressive-font tolerance is a gradient: display (most), headline (yes, with care), title (caution), body (no).

### 2.2 Material Design 3, "Type scale and tokens"
- URL: https://m3.material.io/styles/typography/type-scale-tokens
- Authority: **strong**. Fetched via browser. Date not shown.
- Quotes **(DOM)**:
  - "Material 3 has one type scale containing two sets of type styles: 15 baseline and 15 emphasized."
  - "The M3 type scale has the option to set different typefaces at different sizes. The brand typeface is used for larger type styles, like Headline and Display, to focus on expression. The plain typeface is used for smaller type styles, like Body and Label, to focus on readability. Roboto is the default for both typefaces."
  - Language height: "Medium (~7% taller): ... Chinese, Japanese ... Hindi ... Thai ... Vietnamese"; "Large (~30% taller): Burmese, Telugu"; "Extra large (~100% taller): Nastaliq". Relevant to line-height defaults for non-Latin scripts.
- Not found: the per-role numeric size table (it is an embedded widget; only unit conversion tables were readable).

### 2.3 Material Design 3, "Fonts"
- URL: https://m3.material.io/styles/typography/fonts
- Authority: **strong**. Fetched via browser.
- Quotes **(DOM)**: "Roboto Flex ... has an extended range of weights, widths, and additional customizable attributes (like size-specific designs)". "Roboto Serif ... designed to create a comfortable reading experience." "Monospaced fonts are easier to scan vertically, so are particularly useful for code and keeping numbers aligned." Roboto Flex axes listed: "Slant, Width, Weight, Grade, Optical Size."

### 2.4 Material Web typography doc (GitHub raw, via WebFetch)
- URL: https://raw.githubusercontent.com/material-components/material-web/main/docs/theming/typography.md
- Authority: **medium** (official repo doc, but thin). **(WF)**
- Paraphrase: five roles, each with small/medium/large; tokens `--md-ref-typeface-brand` and `--md-ref-typeface-plain` exist for the brand/plain split.

### 2.5 Apple Human Interface Guidelines, "Typography"
- URL: https://developer.apple.com/design/human-interface-guidelines/typography
- Publisher: Apple. Date: not shown. Fetched via browser. Authority: **strong**.
- Quotes **(DOM)**:
  - Size table: iOS/iPadOS default 17 pt, minimum 11 pt; macOS 13 pt / 10 pt; tvOS 29 / 23; visionOS 17 / 12; watchOS 16 / 12.
  - "In general, avoid light font weights. ... prefer Regular, Medium, Semibold, or Bold font weights, and avoid Ultralight, Thin, and Light font weights, which can be difficult to see, especially when text is small."
  - "Adjust font weight, size, and color as needed to emphasize important information and help people visualize hierarchy."
  - "Minimize the number of typefaces you use, even in a highly customized interface. Mixing too many different typefaces can obscure your information hierarchy and hinder readability."
  - "New York (NY) is a serif typeface family designed to work well by itself and alongside the SF fonts." (Apple ships a sans and a serif intended to coexist.)
  - "Variable fonts support optical sizing ... the system fonts support dynamic optical sizes, which merge discrete optical sizes (like Text and Display) and weights into a single, continuous design."
  - "A text style specifies a combination of font weight, point size, and leading values for each text size. For example, the body text style uses values that support a comfortable reading experience over multiple lines of text, while the headline style assigns a font size and weight that help distinguish a heading from surrounding content."
  - "when you display text in wide columns or long passages, more space between lines (loose leading) can make it easier for people to keep their place"
  - "If you use a custom font with a thin weight, aim for larger than the recommended sizes."
- Not found on this fetch: the text style size table (Large Title, Title 1 ... Caption 2) lives on a separate Specifications section I did not read; I will not quote sizes from memory.

### 2.6 IBM Carbon, "Type sets" and "Overview"
- URLs: https://carbondesignsystem.com/elements/typography/type-sets/ ; https://carbondesignsystem.com/elements/typography/overview/
- Publisher: IBM. Authority: **strong**. Fetched via WebFetch **(WF)**. Table values should be rechecked.
- Overview quotes **(WF)**:
  - "Carbon's typography system uses IBM Plex with carefully designed scales, styles, and weights to create hierarchy, organize information, and guide users."
  - Expressive: "the larger expressive type styles allow for a more dramatic, graphic use of type in editorial and marketing design."
  - "These type styles are excellent for long form reading and scanning, but would be distracting if used in product."
  - "The semibold weight is ideal for section headers, but should not be used for long text."
  - Weights: Light, Regular, SemiBold for digital.
  - Italics only to emphasise certain words, such as titles of works, technical terms, names of devices, and captions (paraphrase of list).
  - "The productive type set uses a base type size of 14px, while the expressive type set uses a base type size of 16px."
- Type-sets table **(WF, recheck)**: code 12/16 and 14/20 Mono 400; label and helper text 12/16 and 14/18, 400; legal 12/16; body-compact 14/18, 16/22; body 14/20, 16/24 (all 400); heading-compact/heading-01/02 at 14-16 px weight 600; heading-03 to 05 at 20/28, 28/36, 32/40 weight 400; heading-06/07 at 42/50 and 54/64 weight 300; fluid display 54 to 92 px weight 300 or 600. The page "does not define a separate caption style. Captions use the label styles."
- Pattern: weight falls as size rises (600 for 14-16 px headings, 300 for 42 px and up).
- Not found: line-length guidance on the Carbon overview page.

### 2.7 GOV.UK Design System, "Type scale" and related pages
- URLs: https://design-system.service.gov.uk/styles/type-scale/ ; https://design-system.service.gov.uk/styles/typeface/ ; https://design-system.service.gov.uk/styles/font-override-classes/
- Publisher: UK Government Digital Service. Authority: **strong** for accessibility-first practice. **(WF)**
- Type scale quotes: the scale is "a collection of font sizes and line heights that underpin all of the typographic styles on GOV.UK." Every point uses a line height that is a multiple of 5px.
- Table **(WF)**: 80 px (exceptional only); 48/50 `govuk-heading-xl`; 36/40 `-l`; 24/30 `-m` and `govuk-body-l`; 19/25 `-s` and `govuk-body` (body default 19 px); 16/20 `govuk-body-s`. Small screens shrink the larger steps (48 becomes 32).
- Typeface: "If your service is on the service.gov.uk subdomain you must use the GDS Transport font."
- Overrides: justified body text is discouraged because it creates wider spaces between words; use bold sparingly "because overuse makes it hard for users to tell what needs their attention most" (paraphrase of WF summary).
- Not found: a stated reason for GDS Transport; the page the first URL guess (`/styles/typography/`) returned 404.

### 2.8 Atlassian Design System, "Typography"
- URL: https://atlassian.design/foundations/typography
- Authority: **strong** (large product design system). **(WF)**
- Content: App typefaces Atlassian Sans and Atlassian Mono; brand (marketing) typeface Charlie Sans. Heading tokens xxlarge 32/36 down to xxsmall 12/16, all Bold. Guidance: XXL and XL for "brand and marketing content"; XL and L for app page titles; M for modals; S and XS for small components; XXS "use sparingly, paired with Body S, such as fine print". Body L 16/24 "default for long-form content, such as blogs"; Body M 14/20 default in components; Body S 12/16 "use sparingly for secondary content". Weights: Regular for paragraphs; Medium "in most components"; Bold sparingly. Code token 12/20, reserved for the code block. Also "Use heading styles, rather than bold or a change of font size, as they're important for accessibility." and "Only use one h1 per page."
- Notable: Atlassian uses a different typeface for brand/marketing than for the app. That is a role split by context, not by size.

### 2.9 GitHub Primer, "Typography" primitives
- URL: https://primer.style/product/primitives/typography/
- Authority: **strong** for tokens, **medium** for usage guidance (page is mostly a token reference). **(WF)**
- Roles (size / weight / line height): Display 2.5rem / 500 / 1.375; Title large 2rem / 600 / 1.5; Title medium 1.25rem / 600 / 1.625; Title small 1rem / 600 / 1.5; Subtitle 1.25rem / 400 / 1.625; Body large 1rem / 1.5; Body medium 0.875rem / 1.5; Body small 0.75rem / 1.625; Caption 0.75rem / 400 / 1.25; Code block 13px / 400 / 1.5 monospace; Inline code 0.9285em monospace. Display, title large/medium and subtitle use the `sansSerifDisplay` stack; body, title small and caption use `sansSerif`. The page notes both stacks currently have the same listed value.
- Notable: the system has a separate "display" family slot even when unused.

### 2.10 Vercel Geist, "Typography"
- URL: https://vercel.com/geist/typography
- Authority: **medium-strong** (a respected product design system). **(WF)**
- Content: classes by role: Heading (72, 64, 56, 48, 40, 32, 24, 20, 16, 14) "to introduce pages or sections"; Label "designed for single lines, with generous line-height for highlighting and pairing with icons" (20 to 12); Copy "designed for multiple lines, with higher line-height than Label" (24 to 13); Button classes restricted to components that render buttons. `text-copy-14` "the most widely used"; `text-label-14` "the most common". Mono variants: "`text-copy-13-mono`: inline code mentions." Mono variants are sized slightly smaller to sit beside sans (paraphrase: label-13-mono pairs with label-14).
- Not found: numeric values; the page does not describe Geist Sans itself.

### 2.11 Shopify Polaris
- URLs tried: https://polaris-react.shopify.com/design/typography and /foundations/typography (301 to https://shopify.dev/docs/api/polaris); https://shopify.dev/docs/api/polaris.
- Result: **not found.** The destination page has no typography guidance. Not used.

### 2.12 Butterick's Practical Typography
- Authority: **medium-strong**. One working typographer/lawyer; widely cited; opinionated but explicit. Dates not shown. All **(WF)**.
- https://practicaltypography.com/body-text.html: "I strongly recommend using a serif font, not a sans serif font, for body text in print." "On the web, body text can be in a sans serif or serif font." "Sans serifs were once preferred for screen text because they rendered better on the lower-resolution screens of the past." Also: body text is "the most common element of a document", "you should set up the body text FIRST."
- https://practicaltypography.com/point-size.html: "In print, the optimal point size for body text is 10-12 point." "On the web, the optimal size is 15-25 pixels." Criticises the habit of heading = 200% of body: "There is no typographic universe in which you need to double the point size to achieve emphasis."
- https://practicaltypography.com/line-length.html: "Aim for an average line length of 45-90 characters, including spaces."
- https://practicaltypography.com/line-spacing.html: "For most text, the optimal line spacing is between 120% and 145% of the point size." "fonts that run small will need less line spacing, and vice versa."
- https://practicaltypography.com/headings.html: "Use the smallest increment necessary to make a visible difference." "Use bold, not italic." "Don't use all caps." "Limit yourself to three levels of headings. Two is better."
- https://practicaltypography.com/mixing-fonts.html: "Mixing fonts is never a requirement, it's an option." "Most documents can tolerate a second font. Few can tolerate a third." "Mixing fonts is most successful when each font has a consistent role in the document." "In a research paper, try one font for body text and one font for headings." "combine fonts by the same font designer." "much like mixing colors, lower contrast between fonts can be more effective than higher contrast." "Look at any American newspaper: typically, the body text and the headlines are both in serif fonts, but different ones."
- https://practicaltypography.com/monospaced-fonts.html: see finding 12.
- https://practicaltypography.com/small-caps.html: "The rules for all caps also apply to small caps: use small caps sparingly, add letterspacing, and turn on kerning."
- https://practicaltypography.com/bold-or-italic.html: "Bold or italic: think of them as mutually exclusive." Serif: italic for gentle emphasis, bold for heavier. Sans: "skip italic and use bold."
- https://practicaltypography.com/font-basics.html: "For body text, the core styles you will want are roman, italic, bold, bold italic, and roman small caps." (This is a requirement list for a body face.)
- https://practicaltypography.com/system-fonts.html: "Fonts plausible for body text are marked with a star." (He rates faces by role-fitness.)
- Not found: a Butterick page on heading-specific typeface choice (`heading-and-title-fonts.html` returned 404); `font-recommendations.html` gives no role assignment.

### 2.13 Google Fonts Knowledge (CC BY-SA 4.0 guest articles, mostly by Elliot Jay Stocks)
- Publisher: Google. Authority: **strong** (reviewed by named practitioners listed on each page; dates not shown). All fetched via browser **(DOM)**.
- "Choosing typefaces that have optical sizes" https://fonts.google.com/knowledge/choosing_type/choosing_typefaces_that_have_optical_sizes : "Generally speaking, small (body or caption) optical sizes tend to have less stroke contrast, larger x-heights, wider characters, and more open spacing. Their large (or display) counterparts have refined features and tighter spacing, characteristics that would hinder their readability at small sizes." "Captions, body type, headings, and poster sizes simply look better, and work better together, when the appropriate optical sizes are used." File-size cost of an opsz axis: "typically double ... can range between 1.2x and 2.6x." TV viewing: "use a body optical size ... (i.e., one with lower contrast and more generous spacing)." Glossary on the same page: "'display' is a counterpart to 'body,' representing stylistic differences that make the variant more suitable to being set at large sizes."
- "Pairing typefaces" https://fonts.google.com/knowledge/choosing_type/pairing_typefaces : "Do we really need a secondary typeface? Have we explored all of the possibilities on offer in our primary one, such as the various weights, styles, widths, and optical sizes?" Four reasons for a second face: changing context (data beside editorial, asides, footnotes), augmenting brand personality, adding weights/widths/styles, accounting for missing features. Jessica Hische's family analogy (sibling = similar x-height, contrast, width, mood). Jason Santa Maria: "When in doubt ... pair a serif and a sans serif."
- "Emotive considerations" https://fonts.google.com/knowledge/choosing_type/emotive_considerations_for_choosing_typefaces : "a more neutral and readable body typeface could be paired with the evocative heading typeface"; image caption "This typeface works great for display type, but is virtually unreadable when used for body text."
- "A checklist for choosing type" https://fonts.google.com/knowledge/choosing_type/a_checklist_for_choosing_type : "Its design fits the intended use"; body face should have "legible details" (distinct I / l / 1), "at least the basic weights and styles" (regular, italic, bold, bold italic), and "Even better: It has different optical sizes."
- "Exploring x-height & the em square" https://fonts.google.com/knowledge/choosing_type/exploring_x_height_the_em_square : see finding 9; also "As x-heights become taller, white space is redistributed from outside the letters to inside letters ... it's usually a good idea to increase the line height." A secondary face used "in place of a bold weight" can break baseline alignment.
- "Choosing a suitable line height" https://fonts.google.com/knowledge/using_type/choosing_a_suitable_line_height : "between 115% and 150% is where the optimum value sits"; "The smaller the type, the more generous we should be with our line height values"; display "Consider 72px type with a line height of between 90% and 100%"; mobile body "150% for wide viewports might instead be 130% at mobile sizes."
- "Understanding measure/line length" https://fonts.google.com/knowledge/using_type/understanding_measure_line_length : Bringhurst, quoted: "anything from 45 to 75 characters is widely regarded as a satisfactory length of line for a single-column page set in a serifed text face in a text size"; "The Material Design guidelines suggest 'between 40 to 60 characters' as a suitable measure for body text on screen." As measure grows, leading should grow.
- "Track carefully or not at all" https://fonts.google.com/knowledge/using_type/track_carefully_or_not_at_all : see finding 8.
- "Pairing typefaces using the font matrix" https://fonts.google.com/knowledge/choosing_type/pairing_typefaces_based_on_their_construction_using_the_font_matrix : Kupferschmid's three layers (skeleton: dynamic/rational/geometric; flesh: contrast and serifs; skin: finer detail). Out of scope for this angle but relevant to pairing.

### 2.14 W3C WCAG 2.2 Understanding 1.4.8 and 1.4.12
- URLs: https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html ; https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html
- Authority: **strong** (standard). **(WF)**
- 1.4.8 (Level AAA): "Width is no more than 80 characters or glyphs (40 if CJK)." "Line spacing (leading) is at least space-and-a-half within paragraphs," "paragraph spacing is at least 1.5 times larger than the line spacing." "Text is not justified."
- 1.4.12 (Level AA): content must not break when users set "Line height ... to at least 1.5 times the font size; Spacing following paragraphs to at least 2 times the font size; Letter spacing (tracking) to at least 0.12 times the font size; Word spacing to at least 0.16 times the font size."
- Note: 1.4.12 is a robustness test (layout must tolerate it), not a requirement that body be set at 1.5.

### 2.15 Wikipedia: Optical size and Display typeface (secondary)
- URLs: https://en.wikipedia.org/wiki/Optical_size ; https://en.wikipedia.org/wiki/Display_typeface
- Authority: **medium/weak** on its own; used only because it cites primary sources. **(WF)**
- Optical size: display designs may use "thinner stroke weight"; "The fonts become thicker and more widely spaced as the point size for which they are designed decreases" (figure caption, Leipziger Antiqua / URW); serif detail "can need to be bulked up for smaller sizes and made less overpowering at larger ones." Adobe size categories from the Arno Pro specimen: Poster (>72 pt), Display (19-72 pt), Subhead (about 14-18 pt), Text (about 10-13 pt), SmText (about 8-10 pt), Caption (about 4-8 pt).
- Display typeface: "a typeface that is intended for use in display type (display copy) at large sizes"; contrasted with "the simple, relatively restrained typefaces generally used for body text"; Tracy: display type is "sizes of type over 14 point" in metal terms; text faces enlarged can serve as headings, display faces reduced cannot serve for text; adapting a text face for headlines wants "a judicious closing-up of the letters."
- The size bands should be confirmed against the Arno Pro specimen or Adobe documentation before publication.

### 2.16 MDN, `font-optical-sizing`
- URL: https://developer.mozilla.org/en-US/docs/Web/CSS/font-optical-sizing
- Authority: **strong** (browser-vendor reference). **(WF)**
- Quote: "When optical sizing is used, small text sizes are often rendered with thicker strokes and larger serifs, whereas larger text is often rendered more delicately with more contrast between thicker and thinner strokes." Default is `auto`; the axis tag is `opsz`.

### 2.17 web.dev, "Variable fonts"
- URL: https://web.dev/articles/variable-fonts
- Authority: **medium-strong** (Google Chrome team). **(WF)**
- Paraphrase: `font-optical-sizing` defaults to `auto`, so the browser sets `opsz` from the font size; override with `font-variation-settings` only deliberately.

### 2.18 Klim Type Foundry, Tiempos Headline page
- URL: https://klim.co.nz/retail-fonts/tiempos-headline/
- Authority: **strong** (the foundry describing its own product). **(WF)**
- Quotes: "Tiempos Headline is designed for larger headline sizes, striking a balance between practicality and elegance." "Tiempos Text takes the functionality of Plantin and Times, gently updating it for contemporary use. It's robust and clear, perfect for economic and legible typesetting."
- Not found: explicit size ranges for either cut.

### 2.19 Legge and Bigelow (2011), "Does print size matter for reading?"
- URL: https://doi.org/10.1167/11.5.8 (Journal of Vision). Abstract read via Europe PMC REST API (PMID 21828237).
- Authority: **strong** (peer-reviewed, vision science plus typography).
- Quote from abstract: "The fluent range extends over a factor of 10 in angular print size (x-height) from approximately 0.2 deg to 2 deg. Assuming a standard reading distance of 40 cm (16 inches), the corresponding physical x-heights are 1.4 mm (4 points) and 14 mm (40 points)." Conclusion: "properties of human visual processing play a dominant role in constraining the distribution of print sizes in common use."
- Not read: the full paper (the journal returned 403).

### 2.20 Smashing Magazine, "10 Principles for Readable Web Typography" (2009)
- URL: https://www.smashingmagazine.com/2009/03/10-principles-for-readable-web-typography/
- Authority: **weak-medium** (blog, old; useful only as a statement of common practice). **(WF)**
- Quotes: "Hierarchy defines how to read through content. It differentiates headers from body text." "all headers of the same importance in the hierarchy should be the same size, color and font." No numeric targets.

### 2.21 Typewolf
- URLs: https://www.typewolf.com/ ; https://www.typewolf.com/top-10-body-text-fonts ; https://www.typewolf.com/checklist
- Authority: **medium** (curator with strong industry following; opinion and curation, not research). **(WF)**
- Quote: the body list are "highly readable text faces that are perfect for setting long-form, running text on screens." Named: Electra, Minion, Sabon, Calluna, Neue Haas Unica, Tiempos Text, Freight Text, Plantin, Baskerville, Acumin.
- The pairing checklist content is paywalled. Home page lists sites with their faces but does "not say which font in each site example is the heading and which is the body."
- Pages tried that returned 404: /blog/how-to-pair-fonts.

---

## 3. Where sources disagree

| Topic | Positions |
|---|---|
| Line length | Butterick 45-90 characters. Bringhurst (quoted by Google Fonts) 45-75. Material (quoted by Google Fonts) 40-60 for screen body. WCAG 1.4.8 (AAA) at most 80. None of them reconcile their ranges; the figure depends on face width and size. |
| Line height, body | Butterick 120-145%. Google Fonts 115-150%. Material about 150%. Primer 1.5. Carbon body 14/20 (1.43) and 16/24 (1.5). Atlassian 14/20 and 16/24. GOV.UK 19/25 (1.32). The 1.3-1.5 band is common; one number is not safe. |
| Body size on screen | Butterick 15-25 px. Carbon productive 14 px, expressive 16 px. Atlassian 14 px in components, 16 px for long-form. GOV.UK 19 px. Apple iOS 17 pt. Different audiences (dense product UI vs public reading) explain much of this. |
| Serif vs sans for body | Butterick: serif strongly for print, either on the web. Typewolf's body list mixes both. Santa Maria: "pair a serif and a sans serif." Butterick: "If you've heard that you can only mix a serif font with a sans serif font, it's not true." Newspaper example: two serifs. |
| Pair contrast | Butterick: "lower contrast between fonts can be more effective than higher contrast"; combine fonts by the same designer. Google/Stocks: second face should be "different enough from our primary choice, but not too different." These agree on moderation but give opposite default leanings (similar vs distinct). |
| Number of typefaces | Apple: minimise. Butterick: second font tolerable, third rare. Google: first ask if a secondary is needed. Atlassian: separate brand and app typefaces. All allow two; none endorses more. |
| Same family or split across roles | Carbon, Atlassian (in-app) and Primer use one family. Material is built to split brand vs plain. Butterick suggests body vs heading as a natural split in a research paper. |
| Heading emphasis | Butterick: increase size by the "smallest increment", not 200%, and heading size can drop if bold is heavy. Design systems routinely scale headings by large steps (GOV.UK 19 to 48 px; Carbon up to 92 px display). The difference is document typography vs UI/marketing typography. |
| Light weights | Apple: avoid Light/Thin, "especially when text is small." Carbon: weight 300 at 42 px and above. These are consistent only if "light" is confined to large sizes. |
| Display line height | Material 1.2; Primer display 1.375; Carbon 42/50 (1.19); Google: 90-100% at 72 px. Large display wants tighter than headings, but the numeric target varies. |
| Emphasis style | Butterick: bold and italic mutually exclusive; serif can take italic, sans should use bold. Carbon: italics only for titles of works, technical terms, device names, captions. Not a conflict, but shows italics are a role of their own. |

---

## 4. Gaps and what I could not verify

- **Polaris (Shopify)**: both documented URLs redirected to a landing page with no type guidance. Not covered.
- **Material 3 numeric scale** (Display Large 57 etc.): the table is an embedded widget; not readable. Do not publish M3 sizes without re-fetching from material-web or the token JSON.
- **Apple text style table** (Large Title through Caption 2): not on the fetched section. Only default and minimum sizes confirmed.
- **Foundry guidance beyond Klim**: Commercial Type returned no role or size text; Typotheque, Hoefler/Typography.com and Monotype guesses returned 404/empty; Adobe Fonts help returned 403; Fontsmith returned 522. No Grilli, Pangram Pangram or ABC Dinamo pages fetched. Foundry-voice evidence in this file is one source (Klim) plus Google's articles.
- **Adobe optical size bands** (Poster/Display/Subhead/Text/SmText/Caption) come second-hand from Wikipedia citing the Arno Pro specimen. Needs a primary check.
- **Dates** are not shown on most pages. Material 3 and Carbon are living docs.
- **WebFetch quotes** (Carbon, GOV.UK, Atlassian, Primer, Geist, Butterick, WCAG, Wikipedia, MDN, Klim) pass through a summariser. Short quoted fragments are probably exact; tables and paraphrases need a second read before publication.
- **Research on legibility properties of display vs text faces**: only Legge and Bigelow's abstract. No study found (in this session) that tests display faces at body sizes directly. The "display faces fail at small sizes" claim rests on foundry/practitioner statements and MDN/Google descriptions, not experiments I read. Beier's x-height work not fetched.
- **Heading font choice per Butterick**: the page that sounded relevant (`heading-and-title-fonts.html`) does not exist; only `mixing-fonts.html` and `headings.html` were usable.
- **Caption/footnote role**: Material says labels cover "very small text in the content body, such as captions"; Carbon has no caption style (uses label); Primer has a Caption role (12 px / 400 / 1.25). No source found that says what a caption or footnote typeface needs beyond "small size, legible."
- **Subheading role**: Primer has Subtitle (20 px, regular weight, display stack); Carbon and Atlassian cover it as lower heading levels. No authority defines "subheading" as a typeface-selection role.

---

## 5. Implications for Typeatlas

These are proposals. Each is tied to the findings above; anything not tied is marked as an editorial decision for the owner.

### 5.1 Role vocabulary to adopt
Use a small, defensible set that maps onto the systems surveyed (findings 1, 2, 12, 14):

| Typeatlas role | Maps to | Notes |
|---|---|---|
| **Display** | M3 Display, Carbon fluid-display, Primer Display | Largest sizes, short text. Expressive faces allowed (M3). |
| **Heading** | M3 Headline/Title, Carbon heading, Atlassian heading, Geist heading, Primer Title | Short, high-emphasis. Expressive allowed with care (M3). Butterick: at most three levels. |
| **Text** (body) | M3 Body, Carbon body, Atlassian Body, Geist copy, Primer Body | Long reading. Needs a face "intended for body styles" (M3). |
| **UI label / caption** | M3 Label, Carbon label, Geist label, Primer Caption | Small, utilitarian. Optional. |
| **Code** | Carbon code, Primer code, Atlassian code, Geist mono | Monospaced only (Butterick, Google checklist). |

Suggestion: for editorial pairings, the two-face case is "one face for Display and Heading, one face for Text", plus an optional Code face. That mirrors Material's brand/plain split (finding 2) and Butterick's "each font has a consistent role" (finding 13). The Display+Heading to one face grouping and the exact wording are editorial decisions.

### 5.2 Dictating roles: asymmetry rules (findings 3, 4, 5)
- A face may be assigned **Text** only if it is a text-capable face. Evidence of text capability: a text optical size or `opsz` axis reaching small values; regular, italic, bold, bold italic available (Butterick, Google checklist); distinguishable I/l/1 (Google checklist); not decorative, script or monospaced.
- A face may be assigned **Display/Heading** if it is a display cut or an expressive face. A pure text face may also be assigned Heading (the asymmetry: text faces enlarged can serve as headings), so "text face as heading" is allowed and "display-only face as text" is never allowed.
- A display-only face (no text sizes, expressive/decorative) must never be the Text face. That gives Typeatlas a hard rule that does not depend on taste.
- A monospaced face is only ever Code (or Label, if the editor chooses), never Text.

### 5.3 Data fields we can store per typeface (objective where possible)
Each ties to a cited property.
- `roleFit`: enumerated per role (`display`, `heading`, `text`, `label`, `code`) with values `primary` / `possible` / `avoid`. Source basis: findings 3-5. The mapping from properties to values is an editorial decision.
- `hasOpticalSize` and `opszRange` (min/max) from the font's `fvar` table. Finding 4. Google notes opsz roughly doubles variable file size (1.2x-2.6x).
- `opticalSizeIntent`: `caption` / `text` / `subhead` / `display` / `poster` for static cuts, using Adobe's labels (needs primary check, see gap).
- `xHeightRatio` (x-height / UPM) from OS/2. Finding 9. Matters most for the Text face.
- `strokeContrast` (low / medium / high) and `spacing` (tight / normal / open). Findings 4 and 8. These are perceptual tags unless measured.
- `weightRange` (min, max numeric) and `hasItalic`, `hasBold` as Text prerequisites. Findings 11, Butterick font-basics, Google checklist.
- `minRecommendedWeight` for small text (rule: do not recommend Light/Thin below the text role; Apple, Carbon, finding 11).
- `isMonospaced`, `hasTabularFigures` (OpenType `tnum`) for Code and Label roles. Material, finding 12.
- `scriptSupport` / language coverage per face (Google checklist: a text face with missing diacritics falls back; M3 language-height note).
- `designerFoundrySiblingIds`: companion cuts such as Tiempos Text/Headline, so a "same-family display + text" pairing can be offered first (Klim; Butterick "combine fonts by the same font designer"; Google "pairing within a family").

### 5.4 Per-role typesetting defaults for the Playground and pairing previews
Use cited ranges and say they are starting points, not rules (findings 7, 8; section 3):
- Text: line height 1.4-1.5, line length 45-75 characters (Bringhurst quoted by Google; Butterick allows to 90; WCAG AAA 80 max). Pick one number and cite it; I would not publish a single "correct" figure given the disagreement.
- Heading: line height about 1.2; Display: about 0.9-1.2 (Material 1.2; Google 90-100% at 72 px).
- Tracking: slightly negative for Display, neutral for Heading, slightly positive for very small Label text, extra for all-caps (Google tracking article).
- Weight guardrails: no Light/Thin below text sizes (Apple); Carbon's 300 at 42 px+ is a precedent for light display.
- Preview sizes: show each role at a representative size (for example Display 54-72 px, Heading 24-32 px, Text 16-18 px, Label 12-14 px, taken from Carbon/Primer/GOV.UK/Atlassian ranges above) and let the optical size follow `font-optical-sizing: auto`.

### 5.5 Pairing-page rules that follow
- Show each pairing as role assignments, never "swap" (project brief). Support text for each: "Heading: X because ... (display cut / expressive / tight spacing). Text: Y because ... (large x-height, low contrast, full style set)."
- Always ask "is a second face needed?" first (Google). If the primary face has an opsz axis plus weights, the editorial note can say the single face already covers both roles.
- Check x-height ratio of the two faces; flag mismatch for the Text face more than for the Heading face (Google x-height article; "might not always matter" for headline).
- Never recommend more than two text-role faces plus one Code face on a pairing (Apple, Butterick).
- Where two faces are by the same designer or foundry, say so; Butterick recommends it as a "reliable" method, and Google has a dedicated article for it.

### 5.6 Cautions for copy
- Cite specific systems, not "design systems say". Where Material says brand/plain, quote Material.
- Do not publish the Adobe size bands, the Carbon table values, or any WebFetch-only figure without re-reading the source page.
- Do not attribute display-at-small-size failure to experiments; the sources describe it as design practice.

---

## Source index (all fetched this session)

| # | Source | URL | Authority |
|---|---|---|---|
| 1 | Material 3, Applying type | https://m3.material.io/styles/typography/applying-type | strong |
| 2 | Material 3, Type scale and tokens | https://m3.material.io/styles/typography/type-scale-tokens | strong |
| 3 | Material 3, Fonts | https://m3.material.io/styles/typography/fonts | strong |
| 4 | Material Web typography doc | https://raw.githubusercontent.com/material-components/material-web/main/docs/theming/typography.md | medium |
| 5 | Apple HIG, Typography | https://developer.apple.com/design/human-interface-guidelines/typography | strong |
| 6 | IBM Carbon, Type sets and Overview | https://carbondesignsystem.com/elements/typography/type-sets/ | strong |
| 7 | GOV.UK Design System (type scale, typeface, overrides) | https://design-system.service.gov.uk/styles/type-scale/ | strong |
| 8 | Atlassian Design System, Typography | https://atlassian.design/foundations/typography | strong |
| 9 | GitHub Primer, Typography | https://primer.style/product/primitives/typography/ | strong/medium |
| 10 | Vercel Geist, Typography | https://vercel.com/geist/typography | medium-strong |
| 11 | Butterick, Practical Typography (10 pages) | https://practicaltypography.com/mixing-fonts.html and others in 2.12 | medium-strong |
| 12 | Google Fonts Knowledge (8 articles) | https://fonts.google.com/knowledge/ (see 2.13) | strong |
| 13 | W3C WCAG 2.2 Understanding 1.4.8 and 1.4.12 | https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html | strong |
| 14 | Wikipedia, Optical size and Display typeface | https://en.wikipedia.org/wiki/Optical_size | medium/weak |
| 15 | MDN, font-optical-sizing | https://developer.mozilla.org/en-US/docs/Web/CSS/font-optical-sizing | strong |
| 16 | web.dev, Variable fonts | https://web.dev/articles/variable-fonts | medium-strong |
| 17 | Klim, Tiempos Headline | https://klim.co.nz/retail-fonts/tiempos-headline/ | strong |
| 18 | Legge and Bigelow 2011 (abstract) | https://doi.org/10.1167/11.5.8 | strong |
| 19 | Smashing Magazine, 10 Principles for Readable Web Typography | https://www.smashingmagazine.com/2009/03/10-principles-for-readable-web-typography/ | weak-medium |
| 20 | Typewolf (home, body text list, checklist page) | https://www.typewolf.com/top-10-body-text-fonts | medium |

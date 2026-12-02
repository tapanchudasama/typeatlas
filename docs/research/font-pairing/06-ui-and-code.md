# Font pairing for product, UI and developer contexts

Angle: how real design systems and products pair typefaces (sans for UI, serif for editorial, monospace for code and data, display for marketing); how monospace should relate to a sans; tabular numerals and data tables; the typeface properties these contexts need.

Research date: 2026-12-02. All pages were fetched on that date. Where a page was JS-rendered I read the underlying source (raw GitHub files or Apple's public JSON) or used chrome-devtools. Quotes are verbatim from fetched text unless marked "paraphrase". Typos in quotes are the source's own.

Authority key: strong = the publisher of the typeface or system, or peer-reviewed; medium = established reference or de facto library default; weak = opinion or marketing.

---

## 1. Summary of findings

1. **The dominant product pattern is a three-slot model: one UI sans, one monospace for code, optionally one display/brand face.** Documented by Primer, Geist, Carbon/Plex, Atlassian, Polaris, Material 3, Apple. Most systems ship these as one family or a companion pair. [strong]
   - https://github.com/primer/primitives (font-stack.json5), https://github.com/vercel/geist-font, https://carbondesignsystem.com/elements/typography/overview/ (source: carbon-website overview.mdx), https://atlassian.design/foundations/typography, https://m3.material.io/styles/typography/fonts, https://developer.apple.com/fonts/

2. **Mono companions are usually designed as part of the sans family, or adapted from it.** Geist Mono is "crafted to be the perfect partner to Geist Sans"; Source Code Pro was adapted from Source Sans; Plex Mono, Roboto Mono, SF Mono, Atlassian Mono, Mona Sans Mono and Monaspace are all family members or siblings. [strong]
   - https://github.com/vercel/geist-font, https://blog.typekit.com/2012/09/24/source-code-pro/, https://github.com/IBM/plex, https://m3.material.io/styles/typography/fonts, https://developer.apple.com/fonts/, https://atlassian.design/foundations/typography, https://brand.github.com/foundations/typography, https://monaspace.githubnext.com/

3. **Not all systems pair a matched mono.** Primer and Polaris pair a sans (Mona Sans VF / Inter) with the operating system's monospace stack (ui-monospace, SF Mono, Menlo, Consolas). A matched mono is a preference, not a requirement. [strong, as documented in their tokens]
   - https://raw.githubusercontent.com/primer/primitives/main/src/tokens/functional/typography/font-stack.json5, https://raw.githubusercontent.com/Shopify/polaris/main/polaris-tokens/src/themes/base/font.ts

4. **Monospace is for code and fixed-width technical content only, not body text and not decoration.** Butterick: "In standard body text, there are no good reasons to use monospaced fonts. So don't." Polaris: "Don't use mono for decoration, or to grab attention." GitHub brand: don't set mono in uppercase multiline text. [strong for Polaris/GitHub as system rules; medium for Butterick as a single author's opinion]
   - https://practicaltypography.com/monospaced-fonts.html, https://raw.githubusercontent.com/Shopify/polaris/main/polaris.shopify.com/content/design/typography/font-and-typescale.mdx, https://brand.github.com/foundations/typography

5. **Inline code is set slightly smaller than surrounding text, as a ratio in em.** Primer 0.9285em (13px on a 14px body), Atlassian 12.25px at 14px (0.875em), Tailwind Typography 14/16 (0.875em). The shared reason is not stated by these sources; the x-height evidence in finding 8 is the likely explanation, which is my inference, not a sourced claim. [strong for Primer/Atlassian numbers; medium for Tailwind]
   - https://raw.githubusercontent.com/primer/primitives/main/src/tokens/functional/typography/typography.json5, https://atlassian.design/foundations/typography, https://raw.githubusercontent.com/tailwindlabs/tailwindcss-typography/main/src/styles.js

6. **Numbers that must align need tabular figures, not a monospace font.** Polaris: "Don't use mono to align numbers for readability. Use tabular numbers instead." GOV.UK, Google Fonts Knowledge, Butterick, Inter and MDN all define tabular figures as equal-width digits for tables and for values that update (counters, timers). [strong]
   - https://raw.githubusercontent.com/Shopify/polaris/main/polaris.shopify.com/content/design/typography/font-and-typescale.mdx, https://design-system.service.gov.uk/styles/font-override-classes/, https://fonts.google.com/knowledge/using_type/understanding_numerals, https://practicaltypography.com/alternate-figures.html, https://rsms.me/inter/, https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric

7. **Body text wants proportional figures; data wants tabular.** Google Fonts: "If in doubt, use proportional lining numerals". Butterick: "In body text, proportional figures are preferred... But tabular figures are essential for one purpose: vertically aligned columns". So a typeface's default figure style matters for its role. [strong/medium]
   - https://fonts.google.com/knowledge/using_type/understanding_numerals, https://practicaltypography.com/alternate-figures.html

8. **Perceived size is driven by x-height, so a mono and a sans at the same font-size will not look the same size.** Legge and Bigelow (Journal of Vision, 2011): "faces with larger x-height fractions appear to be bigger than those with smaller fractions". Across 1049 roman typefaces x-height fraction ranged 0.28 to 0.58, mean 0.46. MDN says the same about small-size legibility. [strong]
   - https://pmc.ncbi.nlm.nih.gov/articles/PMC3428264/, https://developer.mozilla.org/en-US/docs/Web/CSS/font-size-adjust

9. **Code fonts are engineered around confusable glyphs.** JetBrains Mono: "1, l, and I are all easily distinguishable"; dotted zero. Source Code Pro: dotted zero and serifed I. Inter ships `zero` and `ss02` (disambiguation). Atkinson Hyperlegible is built on "letterform distinction". Disambiguated 0/O, 1/l/I is a hard requirement for code and ID-like data. [strong]
   - https://www.jetbrains.com/lp/mono/, https://blog.typekit.com/2012/09/24/source-code-pro/, https://rsms.me/inter/, https://www.brailleinstitute.org/freefont/

10. **Monospace metrics are typically fixed per design (Plex Mono 600 units, Source Code 60% of the em), and different monos are not interchangeable.** Monaspace states mono fonts "use different metrics, making it impossible to mix", and built five matched mono families to fix that. [strong]
    - https://www.ibm.com/design/language/typography/typeface/, https://blog.typekit.com/2012/09/24/source-code-pro/, https://monaspace.githubnext.com/

11. **Display versus text: systems split into "one family, two modes" and "separate brand face".** Material 3 uses a "brand typeface" for Display/Headline and a "plain typeface" for Body/Label (both Roboto by default). Carbon uses Plex in productive and expressive sets. Linear uses Inter Display for headings and Inter for text. Atlassian, GitHub and Mozilla add a distinct brand/display face for marketing (Charlie Sans, Hubot Sans, Mozilla Headline). [strong]
    - https://m3.material.io/styles/typography/type-scale-tokens, https://carbondesignsystem.com/elements/typography/type-sets/, https://linear.app/now/how-we-redesigned-the-linear-ui, https://atlassian.design/foundations/typography, https://github.blog/news-insights/company-news/introducing-mona-sans-and-hubot-sans/, https://brand.mozilla.com/d/5UkPdpbtt8LS/visual-elements

12. **Serif in product is documented only by Apple and Google.** Apple: New York is "designed to work well by itself and alongside the SF fonts". Material: Roboto Serif "can be used anywhere (even in app interfaces)". Carbon lists Plex Serif but does not say when to use it; Primer, Polaris, GOV.UK document no serif. Editorial serif plus UI sans is therefore a convention I could not source as a design-system rule beyond Apple/Material. [strong, but narrow]
    - https://developer.apple.com/design/human-interface-guidelines/typography, https://m3.material.io/styles/typography/fonts

13. **Fewer typefaces is the norm.** Apple: "Minimize the number of typefaces you use". Butterick: "Most documents can tolerate a second font. Few can tolerate a third." In practice the UI contexts above use at most sans + mono (+ one brand/display face outside the product). [strong/medium]
    - https://developer.apple.com/design/human-interface-guidelines/typography, https://practicaltypography.com/mixing-fonts.html

14. **Same-designer pairing is endorsed by Butterick and implemented by Monaspace, Geist, Plex and Source.** Butterick: "combine fonts by the same font designer." [medium for Butterick; strong for the foundry implementations]
    - https://practicaltypography.com/mixing-fonts.html

---

## 2. Exact pairings the systems publish

Roles are as stated by the source. "Not stated" means I did not find it.

| System / product | UI sans (body, labels) | Heading / display | Monospace (code, data) | Serif / editorial | Source |
|---|---|---|---|---|---|
| GitHub Primer (product) | Mona Sans VF, then system fonts (`-apple-system`, `Segoe UI`, `Noto Sans`...) | Same stack (`sansSerifDisplay`: "Same as sansSerif but semantically distinct.") | `ui-monospace, SFMono-Regular, SF Mono, Menlo, Consolas, Liberation Mono, monospace` (system stack, not Mona Sans Mono) | not stated | primer/primitives font-stack.json5 |
| GitHub brand (marketing) | Mona Sans ("our primary font across mediums") | Hubot Sans ("our secondary brand font", "perfect for headers and pull quotes") | Mona Sans Mono | not stated | brand.github.com; github.blog |
| Vercel Geist | Geist Sans | Geist Serif (display), Geist Pixel (display) | Geist Mono | Geist Serif is "a high-contrast display serif", not a text serif | github.com/vercel/geist-font; vercel.com/font |
| IBM Carbon | IBM Plex Sans | Same family; expressive set for "editorial and marketing design" | IBM Plex Mono | IBM Plex Serif (role not stated) | carbon-website overview.mdx, type-sets.mdx |
| Atlassian | Atlassian Sans | Charlie Sans (brand font, marketing) | Atlassian Mono | not stated | atlassian.design/foundations/typography |
| Shopify Polaris | Inter (system font for unsupported scripts) | Same (Inter) | System mono: `ui-monospace, SFMono-Regular, 'SF Mono', Consolas, 'Liberation Mono', Menlo, monospace` | not stated | polaris content + font.ts |
| Material 3 | Roboto ("plain typeface", Body and Label) | Roboto ("brand typeface", Display and Headline); Roboto Flex optional | Roboto Mono | Roboto Serif | m3.material.io |
| Apple HIG | SF Pro (SF Compact on watchOS) | SF Pro (variable optical sizes) | SF Mono | New York (companion serif) | developer.apple.com |
| GOV.UK | GDS Transport (mandatory on service.gov.uk) | Same | not stated | not stated | design-system.service.gov.uk |
| Mozilla / Firefox brand | Mozilla Text (body 13-18pt; small body 10-12pt) | Mozilla Headline Condensed (24pt+), Mozilla Headline (subheads 19-23pt) | not stated | not stated | brand.mozilla.com |
| Linear | Inter | Inter Display | not found | not found | linear.app/now |
| Adobe Source family | Source Sans | Source Sans | Source Code (adapted from Source Sans) | Source Serif (not fetched) | blog.typekit.com |
| Monaspace (GitHub Next) | n/a | n/a | Neon (neo-grotesque), Argon (humanist), Xenon (slab serif), Radon (handwriting), Krypton (mechanical), designed to mix | n/a | monaspace.githubnext.com |
| Stripe, Spotify, Notion | not found | not found | not found | not found | see Gaps |

---

## 3. Detailed notes per source

### 3.1 GitHub Primer, design tokens (primer/primitives)
- Files (raw, main branch, fetched 2026-12-02):
  - https://raw.githubusercontent.com/primer/primitives/main/src/tokens/functional/typography/font-stack.json5
  - https://raw.githubusercontent.com/primer/primitives/main/src/tokens/functional/typography/typography.json5
  - https://raw.githubusercontent.com/primer/primitives/main/src/tokens/base/typography/typography.json5
  - https://raw.githubusercontent.com/primer/css/main/src/support/variables/typography.scss (legacy Primer CSS)
- Authority: strong (GitHub's own system), but these are tokens with short descriptions, not essays. The primer.style page itself is JS-rendered and the text I could fetch had no font-family detail, so I read the tokens.
- Quotes:
  - sansSerif: "Default font stack for all UI text. Use for body text and standard UI elements. MUST use for readable content." (rules field, joined from the two fields)
  - sansSerifDisplay: "Display font stack for headings and titles. Same as sansSerif but semantically distinct."
  - monospace: "Monospace font stack for code, technical content, and tabular data." Rules: "MUST use for all code display. Use for technical content requiring fixed-width characters." Usage list includes `tabular-numbers`.
  - codeBlock: size 13px; description "Default style for rendering code blocks." Base body size token: "14px - Default body text size for UI."
  - codeInline: size 0.9285 em; "Inline code blocks using em units to inherit size from its parent."
  - text.display: "Hero-style text for brand to product transition pages." text.title.large: "Page headings for user-created objects, such as issues or pull requests."
  - Legacy SCSS comment: "SFMono-Regular needs to come before SF Mono to fix an older version of the font in Chrome". Legacy body size 14px.
- Notes: Primer's own sans stack leads with Mona Sans VF but its mono stack is system fonts only. The tokens put tabular-numbers under monospace usage, which differs from Polaris (see section 4).

### 3.2 Vercel Geist
- Pages: https://vercel.com/geist/typography (read via chrome-devtools), https://vercel.com/font (chrome-devtools), https://raw.githubusercontent.com/vercel/geist-font/main/readme.md
- Authority: strong (the foundry itself).
- Quotes, typography page (verified in rendered DOM):
  - "text-label-14-mono: Largest form of mono, to pair with larger (>14) text."
  - "text-label-13-mono: Used to pair with Label 14, as the smaller mono size looks better in that pairing."
  - "text-copy-13-mono: Used for inline code mentions."
  - "Tabular is used when conveying numbers for consistent spacing." (on text-label-13)
  - Paraphrase: the system sets mono one size smaller than the adjacent sans (mono 13 with sans 14) to look balanced.
- Quotes, readme:
  - "Geist Mono is a monospaced typeface that has been crafted to be the perfect partner to Geist Sans. It is designed to be used in code editors, diagrams, terminals, and other textbased interfaces where code is represented."
  - "Geist Sans is a sans-serif typeface designed for legibility and simplicity... It is designed to be used in headlines, logos, posters, and other large display sizes."
  - "Geist Serif is a high-contrast display serif with fine, saw-toothed serifs and sharp hairlines."
  - "Geist Pixel... Conceived as a display font".
  - Inspirations listed: Inter, Univers, SF Mono, SF Pro, Suisse International, ABC Diatype Mono, ABC Diatype.
- Quote, vercel.com/font: "At Vercel, we've developed Geist, a typeface specifically designed for developers and designers. We began by creating a monospace version that prioritized readability and seamlessly integrated into coding environments." Glyph inspector shows Geist Sans cap height 710, x-height 530 (units not stated; relative to a 1000 em is my assumption).
- Caution: an earlier automated summary of vercel.com/font attributed the quote "Geist Sans is designed for interfaces and body copy" to the page. I could not find that sentence in the rendered text, so I do not use it.

### 3.3 IBM Carbon and IBM Plex
- Carbon source: https://raw.githubusercontent.com/carbon-design-system/carbon-website/main/src/pages/elements/typography/overview.mdx and type-sets.mdx (published at https://carbondesignsystem.com/elements/typography/overview/ and /type-sets/). Authority: strong.
- Quotes:
  - "Carbon uses the open-source typeface IBM Plex."
  - Font stacks given for Sans (`'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif`), Serif (`'IBM Plex Serif', 'Georgia', Times, serif`) and Mono (`'IBM Plex Mono', 'Menlo', 'DejaVu Sans Mono', 'Bitstream Vera Sans Mono', Courier, monospace`). When to use Serif or Mono is not stated on the overview page.
  - "The productive type set is primarily used within product spaces, where users benefit from a more condensed treatment of content to maintain focus on tasks."
  - "the larger expressive type styles allow for a more dramatic, graphic use of type in editorial and marketing design. These type styles are excellent for long form reading and scanning, but would be distracting if used in product."
  - "The utility styles... include styles for code snippets, labels for captions and helper text, as well as legal copy."
  - "We suggest using IBM Plex Light, Regular, and SemiBold for digital experiences. The semibold weight is ideal for section headers, but should not be used for long text."
- Tabular numerals: not found on any fetched Carbon typography page.
- Plex README (https://raw.githubusercontent.com/IBM/plex/master/README.md; strong): "The IBM Plex family comes in Sans, Serif, Mono, and Sans Condensed, all with Roman and true italics. Plex has been designed to work well in user interface (UI) environments and other mediums."
- IBM Design Language (https://www.ibm.com/design/language/typography/typeface/; strong): "The monospaced version of IBM Plex is especially designed to fit every glyph into a 600 unit space, which takes its cues from the typewriter era. Monospaced fonts are used for coding by developers and should also be used to demonstrate code snippets in our communications and specifications."

### 3.4 Material Design 3
- Pages (read via chrome-devtools because JS-rendered): https://m3.material.io/styles/typography/fonts and https://m3.material.io/styles/typography/type-scale-tokens. Authority: strong.
- Quotes:
  - "Static fonts like Roboto are currently applied by default to all Material 3 components."
  - "Roboto is the default typeface for Android, and is used in the M3 typescale."
  - Roboto Serif: "designed to create a comfortable reading experience. Minimal and highly functional, it can be used anywhere (even in app interfaces) due to its extensive set of weights and widths across a broad range of sizes."
  - Roboto Mono: "Roboto Mono is a monospaced version of the classic Roboto design... Monospaced fonts are easier to scan vertically, so are particularly useful for code and keeping numbers aligned."
  - Noto Sans: "Each Noto Sans family is compatible with Roboto". Fallback order for Roboto Flex products: Roboto Flex, Roboto, Noto Sans.
  - "The brand typeface is used for larger type styles, like Headline and Display, to focus on expression. The plain typeface is used for smaller type styles, like Body and Label, to focus on readability. Roboto is the default for both typefaces."
  - Variable axes listed: Roboto Flex has Slant, Width, Weight, Grade, Optical Size; Roboto Mono has Weight, Italic.
- Note: this is the clearest published role split by type size (brand for large, plain for small).

### 3.5 Apple Human Interface Guidelines
- Pages: https://developer.apple.com/design/human-interface-guidelines/typography (read from Apple's public JSON endpoint behind the page, `tutorials/data/design/human-interface-guidelines/typography.json`), https://developer.apple.com/fonts/. Authority: strong.
- Quotes:
  - "Minimize the number of typefaces you use, even in a highly customized interface. Mixing too many different typefaces can obscure your information hierarchy and hinder readability, in addition to making an interface feel internally inconsistent or poorly designed."
  - "San Francisco (SF) is a sans serif typeface family that includes the SF Pro, SF Compact, SF Arabic, SF Armenian, SF Georgian, SF Hebrew, and SF Mono variants."
  - "New York (NY) is a serif typeface family designed to work well by itself and alongside the SF fonts."
  - "In general, avoid light font weights." and "prefer Regular, Medium, Semibold, or Bold font weights, and avoid Ultralight, Thin, and Light font weights, which can be difficult to see, especially when text is small."
  - Default and minimum sizes table: iOS/iPadOS 17 pt default, 11 pt minimum; macOS 13 pt, 10 pt; tvOS 29 pt, 23 pt; visionOS 17 pt, 12 pt; watchOS 16 pt, 12 pt.
  - "the system fonts support dynamic optical sizes, which merge discrete optical sizes (like Text and Display) and weights into a single, continuous design".
  - fonts page, SF Mono: "This monospaced variant of San Francisco enables alignment between rows and columns of text, and is used in coding environments like Xcode."
  - fonts page, New York: "A companion to San Francisco, this serif typeface... features variable optical sizes allowing it to perform as a traditional reading face at small sizes and a graphic display face at larger sizes."
- Not found: any HIG rule on pairing SF Mono with SF Pro (size or weight).

### 3.6 Atlassian Design System
- Page: https://atlassian.design/foundations/typography (server-rendered; fetched with curl). Authority: strong.
- Quotes:
  - "For all in-app experiences, we use our Atlassian fonts, Atlassian Sans and Atlassian Mono. This ensures the UI is optimized, performs well and is frictionless as you move between Atlassian apps and experiences regardless of platform."
  - "When you need to express the Atlassian brand, such as in marketing, we use our custom brand font, Charlie Sans."
  - "The code text style is reserved for representing code in our code block component." Token font.code: Regular 12 px, 20 px line height.
  - "Code can also appear inline following the style settings of the block of text it sits within. In this context, this token is relative to its container's font size. Assuming a container font size of 14 px (0.875 rem), this token will have a font size of 12.25 px. The line height is equal to the font size."
  - Body text is 14 px (font.body, 20 px line height); heading tokens are all Bold; "font.metric" tokens (large numbers) are Bold.
- Tabular numerals: not found on this page.

### 3.7 Shopify Polaris
- Files (raw from github.com/Shopify/polaris, main branch):
  - https://raw.githubusercontent.com/Shopify/polaris/main/polaris.shopify.com/content/design/typography/font-and-typescale.mdx
  - .../typography/index.mdx and .../typography/using-type.mdx
  - https://raw.githubusercontent.com/Shopify/polaris/main/polaris-tokens/src/themes/base/font.ts
- Authority: strong for the system as documented. I did not check whether this documentation is still the current Shopify guidance, so treat it as published guidance of unverified currency.
- Quotes:
  - "The Shopify admin utilizes the Inter font, an open-source variable font that offers adjustable knobs for fine-tuning font weight and slant."
  - "For languages where Inter doesn't offer a complete set of glyphs, the admin employs the system font to ensure proper rendering and compatibility."
  - "In code applications, the system mono font is used consistently. Use the mono font in all instances where there is any type of reference to code."
  - "Always use mono font in any place, like text inputs, where code is expected."
  - "Don't use mono to align numbers for readability. Use tabular numbers instead."
  - "Don't use mono for decoration, or to grab attention."
  - "Mono is used for code; tabular number stylesets are employed for numbers and currency amounts; and typescales are designed with UI design in mind."
  - "Tabular numbers are a feature that equalizes the widths of all numbers in type to make sure lists of numbers align with each other vertically."
  - "The Shopify admin uses tabular numbers every time currency or money amounts are presented." "Use tabular for numbers that repeat in tables to increase their scannability."
  - Exception: "For larger numbers, like in the case of the plans page, or any promotional or incentive visual where numbers are larger than the rest of the content, you can forgo tabular numbers."
  - font.ts stacks: sans `'Inter', -apple-system, BlinkMacSystemFont, 'San Francisco', 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif`; mono `ui-monospace, SFMono-Regular, 'SF Mono', Consolas, 'Liberation Mono', Menlo, monospace`.

### 3.8 GOV.UK Design System
- Pages: https://design-system.service.gov.uk/styles/typeface/ , https://design-system.service.gov.uk/styles/font-override-classes/ , https://design-system.service.gov.uk/components/table/ (fetched with curl). Authority: strong (UK government service standard).
- Quotes:
  - "If your service is on the service.gov.uk subdomain you must use the GDS Transport font." "If your service is publicly available on a subdomain other than service.gov.uk, use an alternative typeface."
  - "Tabular numbers are an alternative style where each digit is given equal width. Using tabular numbers can make numbers intended for comparison to one another easier to read. For example, numbers in data tables, or reference numbers where the additional spacing makes it easier to read each digit individually."
  - "You can also use tabular numbers for numbers that dynamically update, such as in a counter. The equal width of each digit prevents the numbers from visually moving towards and away from each other as the counter updates." Class: `govuk-!-font-tabular-numbers`.
  - Table component: "When comparing columns of numbers, align the numbers to the right in table cells."
  - "The full GOV.UK typography scale goes from 16px up to 80px on large screens." Frontend v6 "includes an updated the type scale to increase the size of text on small screens, improving legibility and accessibility."
- Not found: any GOV.UK monospace or serif rule. The system uses a single typeface.

### 3.9 Mozilla / Firefox brand
- Page: https://brand.mozilla.com/d/5UkPdpbtt8LS/visual-elements#/-/typography (Frontify, read via chrome-devtools; page footer says "Last modified on October 13, 2026"). Authority: strong (Mozilla's own brand guide).
- Quotes (the page contains one typo, "idea" for "ideal", left as-is):
  - "Mozilla Text is designed for legibility and clarity, making it the default font for body copy and small text."
  - "Mozilla Headline is designed for legibility and clarity, making it idea for smaller type sizes where the condensed font begins to make legibility challenging."
  - Size and hierarchy: "XL headlines: Mozilla Headline Condensed (61pt+)", "Headlines: Mozilla Headline Condensed (24pt+)", "Subheads: Mozilla Headline (19pt-23pt)", "Body copy: Mozilla Text (13pt-18pt)", "Small body copy: Mozilla Text (10pt-12pt)".
  - "Line spacing: XL headlines and headlines (90%), subheads (100%), body (125%), small body (140%)". "Letter spacing: Keep at 0%, except XL headlines can adjust to -2% maximum".
  - "For Firefox we do not use the variable font features. When creating content for Firefox, use only the condensed (75) width."
- Useful as a documented case of three width/size-specific cuts of one superfamily assigned by point-size bands, with looser leading at small sizes.

### 3.10 GitHub brand toolkit, Mona Sans and Hubot Sans
- Pages: https://brand.github.com/foundations/typography , https://github.blog/news-insights/company-news/introducing-mona-sans-and-hubot-sans/ . Authority: strong.
- Quotes:
  - "Our typographic approach centers around Mona Sans, an open source super family with an optical size, 5 widths, italics, and a mono companion."
  - "Font pairing is tricky, especially with our complex layout system. When in doubt, bias toward readability and clear hierarchy."
  - "Don't use the mono style in uppercase multiline text treatments. As an uppercase monospace, the texture and readability gets awkward."
  - "Don't use ligatures in headlines and body copy. Ligatures can be distracting and make words harder to read."
  - "Don't use letterspacing to track letters. Mona Sans v2.0+ includes an OPS2 feature which tightens and loosens letterspacing by size."
  - Blog: Mona Sans "as our primary font across mediums"; "Hubot Sans is Mona Sans's robotic sidekick... more geometric accents lend a technical and idiosyncratic feel, perfect for headers and pull quotes. This is our secondary brand font at GitHub".

### 3.11 Linear
- Page: https://linear.app/now/how-we-redesigned-the-linear-ui (curl). Authority: medium (first-party engineering/design blog, one sentence on type).
- Quote: "We started using Inter Display to add more expression to our headings while maintaining their readability and kept using regular Inter for the rest of the text elements."
- Date not captured. Linear's mono choice: not found.

### 3.12 Butterick's Practical Typography
- Pages (curl): https://practicaltypography.com/monospaced-fonts.html , /alternate-figures.html , /mixing-fonts.html , /grids-of-numbers.html , /courier-alternatives.html . Authority: medium-strong. One experienced author writing for word-processor and web users; opinionated, and he sells fonts (Triplicate, Equity, Concourse), so treat font recommendations with care.
- Quotes:
  - Monospaced: "Compared to proportional fonts, monospaced fonts are harder to read. And because they take up more horizontal space, you'll always get fewer words per page with a monospaced font." "In standard body text, there are no good reasons to use monospaced fonts. So don't."
  - Code exception: "Do you need to quote software code or HTML in your document? Then use a monospaced font for one of the reasons software engineers do—software code includes compressed syntax like (int i=1; i<111; i++) which is more legible when set in a monospaced font".
  - Numbers: "Do you need monospaced numerals—typographers call them tabular figures—so that columns of numbers will line up? This is such a common need that most proportional fonts include tabular figures by default."
  - Figures: "In body text, proportional figures are preferred because they tend to have more even spacing and a more consistent appearance. But tabular figures are essential for one purpose: vertically aligned columns, like you find in grids of numbers." "the default figures on many fonts—especially system fonts—are tabular lining figures". Test: "type a line of zeroes above a line of ones. If they're the same length, then your font has tabular figures."
  - Grids: "in any column, digits with the same meaning must be vertically aligned with each other." "the figures in your font will only line up with each other if they're tabular figures."
  - Mixing: "Mixing fonts is never a requirement—it's an option." "Most documents can tolerate a second font. Few can tolerate a third. Almost none can tolerate four or more." "You can mix any two fonts that are identifiably different." "lower contrast between fonts can be more effective than higher contrast." "Font mixing is most successful when each font has a consistent role in the document." "combine fonts by the same font designer."
  - Mono for code: "Fira Mono is also very nice, and one of the few free fonts I recommend without reservation."

### 3.13 Google Fonts Knowledge, numerals
- Pages: https://fonts.google.com/knowledge/glossary/numerals_figures and https://fonts.google.com/knowledge/using_type/understanding_numerals (chrome-devtools). Authority: strong (Google Fonts editorial team; CC BY-SA 4.0).
- Quotes:
  - "Tabular lining numerals have uppercase-like glyphs that take up exactly the same horizontal space. Because of this, they're sometimes referred to as monospaced numerals."
  - "If in doubt, use proportional lining numerals: They're the best catch-all for the majority of situations. Type is used for body copy more often than it's used for tables, so it makes the most sense to have the figures proportional by default".
  - "tabular lining numerals work well for tables, charts, timetables, or any scenario where figures are required to line up vertically." "Because each character occupies the exact same width, they're also useful in situations where the numbers might change, but need to stay aligned, such as in an app's countdown timer."
  - "tabular oldstyle numerals... will still come in handy for scenarios that require figures to be lined up but also combined with text. For instance: On a page that lists multiple addresses, all of the zip codes will line up".

### 3.14 MDN Web Docs
- https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric , /font-family , /font-size-adjust . Authority: strong for web platform behaviour.
- Quotes:
  - "tabular-nums activating the set of figures where numbers are all of the same size, allowing them to be easily aligned like in tables. It corresponds to the OpenType values tnum." Also `slashed-zero`, `lining-nums`, `proportional-nums`.
  - font-family: "Typical defaults are 16px for proportional fonts and 13px for monospace fonts." and "If the font-family value includes more than one family, even if the value is monospace, browsers do not apply the monospace font size preference... Declaring font-family: monospace, monospace... therefore renders at the same size as surrounding proportional text. This behavior is not specified in CSS, but it is interoperable across the major browser engines."
  - font-size-adjust: "Legibility of fonts, especially at small font sizes, is determined more by the size of lowercase letters than by the size of uppercase letters." The property "adjusts the size of a font to match a chosen font metric, such as the height of lowercase letters". "The adjustment is applied to each font used to render text, not only to fallback fonts."

### 3.15 Inter (Rasmus Andersson)
- https://rsms.me/inter/ . Authority: strong (the designer's own page).
- Quotes: "The smaller "text" optical-size designs features a tall x-height to aid in legibility of lower-case text, with several contrast-enhancing details like ink traps and bridges. The larger "display" optical-size designs offers clean lines, smooth curves and delicate details for excellent rhythm of large text." Features: `tnum` "Fixed-width numbers are useful for tabular data, where comparing columns across rows is desired."; `zero` "slashed zero for when you need to disambiguate "0" from "o""; `ss02` "Disambiguation"; "tnum enables an entire set of dedicated glyphs that have the same width across all weights."
- Inter has no mono sibling in what I fetched; its pairing partner is not stated.

### 3.16 Source Code Pro announcement (Adobe Typekit blog)
- https://blog.typekit.com/2012/09/24/source-code-pro/ (earliest reader comments dated September 24, 2012; author byline not captured in the text I fetched). Authority: strong for design rationale (Adobe's type team), but 2012 and a first-person blog post.
- Quotes:
  - "we thought it made sense to adapt Source Sans".
  - "many monospaced fonts force lowercase letters with a very large x-height into a single width, resulting in overly condensed letter forms which result in words and text with a monotonous rhythm".
  - "condensing the glyph shapes to fit within the standard monowidth of 60% of the em square." "I also swapped out the simple, single-stroke uppercase I with a serifed version".
  - "Keeping the moderate x-height of the parent family allowed me to retain the salient features of each letter... the greater difference in letter heights between upper and lowercase makes it much simpler to differentiate lowercase o from uppercase O."
  - "The figures of Source Sans were made somewhat smaller than the capital height... I kept this feature in Source Code, where this difference also serves to further distinguish 0 from O, and 1 from l."
  - "Consolas is narrower than most monospaced fonts at 55% of the Em square, where I stuck with 60% for Source Code."

### 3.17 JetBrains Mono
- https://www.jetbrains.com/lp/mono/ . Authority: strong for design intent (foundry/vendor), some marketing tone.
- Quotes: "Characters remain standard in width, but the height of the lowercase is maximized. This approach keeps code lines to the length that developers expect, and it helps improve rendering since each letter occupies more pixels." "Consolas, for example, has slightly wider letters. However, they are still rather small, which forces you to increase the size by one point to make the font more readable." "“1”, “l”, and “I” are all easily distinguishable from each other. The zero has a dot inside." "JetBrains Mono's typeface forms are simple and free from unnecessary details. Rendered in small sizes, the text looks crisper." Italic angle 9 degrees versus a typical 11-12.

### 3.18 Monaspace (GitHub Next)
- https://monaspace.githubnext.com/ . Authority: strong (the makers).
- Quotes: "Monospaced fonts are generally incompatible with one another. Each one uses different metrics, making it impossible to mix different fonts. Each Monaspace font is designed to be seamlessly mixed and matched." Five faces: Neon "Neo-grotesque sans", Argon "Humanist sans", Xenon "Slab serif", Radon "Handwriting", Krypton "Mechanical sans". Texture healing: "Monospaced type suffers from an inherent problem of uneven texture... Texture healing preserves the monospace grid".

### 3.19 Atkinson Hyperlegible
- https://www.brailleinstitute.org/freefont/ . Authority: strong for accessibility intent (Braille Institute), not a peer-reviewed study.
- Quotes: "For low-vision readers, certain letters and numbers can be hard to distinguish from one another. The Atkinson Hyperlegible font uses special design principles to differentiate characters and make each one unique." "Atkinson Hyperlegible Mono is an entirely new typeface inspired by the Atkinson Hyperlegible font. The monospaced font features characters that each occupy the same amount of horizontal space, allowing for them to be scanned quickly in table-based and coding environments."

### 3.20 Legge and Bigelow, Journal of Vision (2011)
- "Does print size matter for reading? A review of findings from vision science and typography", https://pmc.ncbi.nlm.nih.gov/articles/PMC3428264/ . Authority: strong (peer-reviewed; Legge is a vision scientist, Bigelow a type designer).
- Quotes:
  - "faces with larger x-height fractions appear to be bigger than those with smaller fractions". The paper labels this "typographic opinion... and informal observation" ("Although not proven by rigorous laboratory studies"), so it is expert consensus, not a lab result.
  - "Karow (1993) measured the x-heights of 1049 roman typefaces and found that the x-height fraction ranged from 0.28 to 0.58, with a mean of 0.46."
  - "there is a 10-fold range of print size from approximately 0.2° to 2° for which people with normal vision can achieve maximum reading speed." Critical print size "typically lies in the range from about 0.15° to 0.3°".
  - "An aesthetic advantage of proportionally spaced fonts is that the pattern of strokes appears regularly spaced, and at small sizes the texture appears even".
  - Defines fixed-width fonts as "(also termed fixed-pitch or mono-spaced fonts), such as Courier".

### 3.21 Tailwind CSS Typography plugin
- https://raw.githubusercontent.com/tailwindlabs/tailwindcss-typography/main/src/styles.js . Authority: medium (widely used default stylesheet, not a typographic authority).
- Paraphrase: inline `code` is `em(14, 16)` (0.875em) at the base size, `em(12, 14)` at the small size and `em(16, 18)` at the large size, and `h2 code` and `h3 code` use ratios of their heading size.

---

## 4. Where sources disagree

1. **Mono for aligning numbers.**
   - Polaris: "Don't use mono to align numbers for readability. Use tabular numbers instead."
   - Material 3: Roboto Mono is "particularly useful for code and keeping numbers aligned."
   - Primer tokens list `tabular-numbers` under the monospace stack's usage and describe it as for "tabular data".
   - Butterick and Google Fonts Knowledge: use tabular figures in the proportional font.
   - Resolution I would apply: prefer tabular figures in the sans (4 of 5 sources); mono is acceptable when the value is also code-like (IDs, hashes, hex, timestamps).
2. **Matched mono versus system mono.** Geist, Plex, Atlassian, Roboto, Apple, Mona Sans and Source pair a sans with a designed companion mono. Primer and Polaris pair a sans with a system mono stack. Nobody argues that a mismatch is wrong; the sources only show both practices.
3. **Brand/display face: separate or same family.** Atlassian (Charlie Sans), GitHub (Hubot Sans), Mozilla (Headline vs Text) and Material's "brand typeface" slot use a distinct face for display. Primer (same stack for display), Carbon (same family, different type set), Linear (same family, Display optical size), GOV.UK (one face) do not.
4. **Serif in product UI.** Apple and Google document a serif that works with the sans. Carbon lists Plex Serif without a role. Primer, Polaris, GOV.UK, Atlassian, Mozilla (as fetched) document none. Not a contradiction, but evidence that UI serif use is minor in published systems.
5. **Mono in running text.** Butterick: no good reason. Atkinson, JetBrains, Source: for code and tables only. Polaris and GitHub: not for decoration, not for uppercase multiline text. Source consensus: code and technical data only.
6. **Proportional versus tabular as default figures.** Google Fonts says make proportional the default for body copy; Butterick says many system fonts default to tabular lining, which is convenient for spreadsheets. Both agree on role: body proportional, tables tabular.
7. **Geist Sans scope.** The Geist readme describes Sans for "headlines, logos, posters, and other large display sizes", while the Geist design-system typography page sets 13-14px labels and copy in classes that are not named by family. I cannot tell from the pages whether those small classes are Geist Sans; this is a possible tension in Vercel's own descriptions, not a confirmed contradiction.

---

## 5. Gaps and what I could not verify

- **Stripe, Spotify, Notion:** no typographic rules found. Stripe's Apps docs only expose abstract type tokens (heading, subheading, body, caption) with no font names. Spotify's design article URL I tried returned 404. Notion's blog URL returned 404. I do not record any claim about their pairings.
- **Linear:** only one sentence found (Inter Display plus Inter). Mono face: not found.
- **Carbon tabular numerals and Plex Serif usage:** not found.
- **Apple HIG:** nothing on how SF Mono should be sized or weighted next to SF Pro. The HIG typography page lists SF Mono as a variant only.
- **Atlassian tabular numerals:** not found on the typography page.
- **Why inline code is smaller:** Primer, Atlassian and Tailwind state the sizes but not the reason. I did not find a source that explicitly says "mono looks larger than sans at the same size". The supporting facts (x-height governs apparent size; mono fonts are wider; Source and JetBrains discuss maximising or moderating lowercase height) are from Legge and Bigelow, Source Code Pro and JetBrains, but the causal claim is my inference.
- **Weight matching between mono and sans in code blocks:** no source found stating a rule. Primer and Atlassian both set code at Regular weight (400); inline code and code blocks do not inherit bold, which is only an observation from their tokens.
- **Peer-reviewed evidence on mono versus proportional legibility for code, or on confusable glyph sets:** none found. The glyph-disambiguation evidence is design-intent statements from foundries (JetBrains, Adobe, Inter, Braille Institute), which are medium-weight evidence.
- **Small-size performance of typefaces:** Legge and Bigelow give print-size ranges for text; they do not rank typefaces. Apple gives minimum sizes (11 pt iOS, 10 pt macOS). No source I fetched gives UI-size-specific typeface rankings.
- **Material "monospaced numbers" article:** linked from the Material fonts page, not fetched.
- **Polaris currency:** I did not verify whether the Polaris typography docs are still current.
- **Source Code Pro blog:** no byline in the extracted text; the date comes from reader comments.
- Large/dated blog posts (Tailwind defaults) are medium evidence about practice, not about legibility.

---

## 6. Implications for Typeatlas

Each rule is tied to the findings above (F1-F14).

### 6.1 A three-slot pairing model (F1, F11, F13)
- Model every pairing with at most three roles: **text** (UI and body), **display** (headline/brand), **code** (mono and data). A pairing page dictates which typeface plays which slot; no swap. This matches how Primer, Carbon, Atlassian, Material and Apple are organised.
- Cap a pairing at two non-mono typefaces plus one mono (F13: Apple "minimize", Butterick "few can tolerate a third").
- Data field: `roles[]` with values `text | display | code | data-numerals | editorial-text`, and per-typeface `recommendedRoles[]` with `evidence[]` URLs.

### 6.2 Prefer a same-family or same-designer mono, fall back to a system mono (F2, F3, F14)
- When a typeface has a mono sibling in the same family or from the same designer/foundry (Geist/Geist Mono, Plex Sans/Plex Mono, Source Sans/Source Code, Roboto/Roboto Mono, SF Pro/SF Mono, Mona Sans/Mona Sans Mono), pair them and record it as "documented companion" with the URL.
- When no companion exists, pair with any good mono and label it "editorial pairing", not "documented". Primer and Polaris show system-mono fallbacks are normal in published systems.
- Data fields: `monoCompanion` (typeface id, nullable), `companionSource` (URL), `superfamily` (e.g. Monaspace group), `pairingBasis: documented | same-designer | editorial`.

### 6.3 Properties to extract or tag for UI and code typefaces (F6, F7, F9, F10)
- `figures.default`: proportional vs tabular, lining vs oldstyle (Butterick's test: row of zeros over row of ones).
- `figures.tabularAvailable` (OpenType `tnum`) and `figures.tabularDefault`. Required for the `data-numerals` role; proportional default preferred for `text` role.
- `zero`: slashed / dotted / plain (`zero` feature). `disambiguation`: has distinct 0/O, 1/l/I and a stylistic set for it (Inter `ss02`, `zero`). Required for the `code` role. Tag as perceptual characteristic unless read from the font file.
- `monoAdvance`: advance width in em for monos (Plex Mono 600/1000, Source Code 0.60). Objective, from the font file.
- `xHeightRatio`: objective, from OS/2 sxHeight / unitsPerEm. Reference ranges: mean 0.46, 0.28-0.58 (F8).
- `opticalSize` axis present (Inter, SF Pro, New York, Roboto Flex) and `widthAxis` (Mona Sans). Supports "display and text from the same family" pairings (Linear, Apple).
- `ligatures.code` (JetBrains Mono, Monaspace) and `textureHealing` (Monaspace), as optional code characteristics.
- `weights`: record whether 400, 500, 600 exist; Apple and Carbon steer away from Light/Thin for small text.

### 6.4 Pairing rules we can state with sources (F4, F5, F8)
- Mono is only ever assigned the `code` or `data` role. Never assign mono as body text or as decorative display (Butterick, Polaris, GitHub brand).
- For an on-site specimen pairing, set inline code smaller than adjacent text: 0.875em to 0.93em is the range used by Atlassian (0.875), Tailwind (0.875) and Primer (0.9285). Treat this as a **default starting point**, and compute a per-pair correction from the two `xHeightRatio` values instead of a fixed number where we have them. Label the formula as ours, not sourced.
- Use `font-size-adjust` (ex-height) on code if both x-heights are known (MDN). When the mono fallback is a system font, use `font-family: <mono>, monospace` with at least two names so the browser does not shrink the font to 13px (MDN).
- Do not use all-caps multiline mono (GitHub brand).

### 6.5 Numbers and tables (F6, F7)
- Dictate `font-variant-numeric: tabular-nums` for any table, price, counter or timer role in the Playground and pairing previews. Use proportional figures in running text.
- Right-align numeric columns (GOV.UK); keep tabular figures off for very large promotional numerals (Polaris exception).
- Flag typefaces whose `tnum` is missing as "not suitable for data-numerals role".

### 6.6 Display and brand roles (F11)
- Offer two valid display patterns and tag each pairing with one: `same-family-optical-size` (Inter Display + Inter; SF Pro; Carbon's two sets) and `separate-brand-face` (Atlassian/Charlie Sans, GitHub/Hubot Sans, Mozilla Headline).
- Use a size-based role split from Material 3: display/headline slots take the brand/expressive face; body and label slots take the plain/readability face. Mozilla gives example point-size thresholds (24pt+ for condensed headline, 19-23pt subheads, 13-18pt body); record as "example thresholds from Mozilla", not as universal.

### 6.7 Editorial serif with UI sans (F12)
- The only published design-system serif/sans pairings I found are Apple (New York with SF) and Google (Roboto Serif with Roboto). For other serif+sans pairings in this angle, label them "editorial convention, not documented by a design system" unless another research file supplies a source.

### 6.8 Small-size and accessibility guardrails (F8, F9)
- Floor sizes to show in UI previews: Apple's default and minimum text sizes (iOS 17/11 pt, macOS 13/10 pt) and Primer's 14px body.
- Avoid dictating Light/Thin weights for small UI text (Apple).
- Flag typefaces with a documented accessibility focus (Atkinson Hyperlegible and its Mono) as a separate characteristic, citing the foundry statement only.

### 6.9 Honesty and presentation
- Every pairing page should show a badge for evidence type: `documented by [system]`, `same designer`, `editorial convention`. Store `sources[]` with URL, quote or "paraphrase", and authority grade as used in this document.
- Never claim "recommended by Vercel/GitHub/IBM" beyond what is in the table in section 2.
- Re-check the system pages periodically. Observed on 2026-12-02: Primer's main-branch stack starts with Mona Sans VF while the older primer/css SCSS stack starts with system fonts, and the Atlassian page says some apps are still moving to Atlassian Sans/Mono (so the documented state can differ by date).

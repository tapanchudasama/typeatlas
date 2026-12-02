# 05. Legibility, readability and accessibility: body text vs display

Research angle for Typeatlas editorial pairings. Compiled 2 Dec 2026. Read-only research; nothing was run against the Typeatlas code.

How to read this file:
- "Quote" means verbatim text. "Paraphrase" means my wording of what the page says.
- Quotes marked (WebFetch) came back through WebFetch's summariser, which was told to quote verbatim. I trust them but they were not copied by hand from the page. Quotes marked (browser) were extracted from the rendered page with the chrome-devtools MCP and are exact. Quotes marked (abstract) are the published abstract, obtained from the Europe PMC, OpenAlex or Crossref APIs; for those papers I read the abstract only, not the full paper, unless stated.
- "not found" means I looked and could not source it.

---

## 1. Summary of findings

1. **There is no good evidence that serif or sans-serif is inherently more legible, in print or on screen.** The one controlled study that varied only serifs found "no difference in legibility between typefaces that differ only in the presence or absence of serifs" (Arditi & Cho 2005). A literature review of 50+ studies reports "study after study with findings of 'no difference'". NN/g, WebAIM and Butterick all say serif is fine on today's screens. The "serif for print, sans for screen" rule is a rendering-era artefact, not a research result. [strong: peer-reviewed study + medium: Poole review + strong/medium: Butterick, NN/g, WebAIM]
   URLs: https://doi.org/10.1016/j.visres.2005.06.013 ; https://alexpoole.info/blog/which-are-more-legible-serif-or-sans-serif-typefaces/ ; https://practicaltypography.com/body-text.html ; https://www.nngroup.com/articles/legibility-readability-comprehension/ ; https://webaim.org/techniques/fonts/

2. **"Dyslexia fonts" (OpenDyslexic, Dyslexie) have no demonstrated reading benefit.** Two controlled studies found none, and participants preferred Arial / Times New Roman. A third (Galliussi 2020, 128 children) found "failed to show any effect from the letterform". Lexend's own site cites a 20-student internal test, no named authors or journal. Do not label any typeface "dyslexia-friendly" on Typeatlas. [strong: peer-reviewed; the Lexend claim is weak: vendor]
   URLs: https://doi.org/10.1007/s11881-016-0127-1 ; https://doi.org/10.1007/s11881-017-0154-6 ; https://doi.org/10.1007/s11881-020-00194-x ; https://www.lexend.com/

3. **What does have replicated-looking support for dyslexic readers is spacing, not letterform.** Zorzi et al. (PNAS 2012) and Stagg & Kiss (2021) report that extra-large letter spacing improved reading in dyslexic children / adolescents. Caveat: Galliussi 2020 found that letter-spacing increases without a matching word-spacing increase slowed reading; a 2017 JECP paper title says the accuracy gains "are not specific to children with dyslexia" (title only read). [strong for the finding, medium on how general it is]
   URLs: https://doi.org/10.1073/pnas.1205566109 ; https://doi.org/10.1016/j.ridd.2021.104065 ; https://doi.org/10.1007/s11881-020-00194-x

4. **No single font is best for everyone.** Wallace et al. (ACM TOCHI 2022): reading speed rose 35% from slowest to fastest font "without affecting reading comprehension", and "one font does not fit all". WebAIM: "there is not one typeface that will be optimal for all users with dyslexia." Google Fonts: "There is no single answer about which fonts are most accessible for everyone." [strong + medium]
   URLs: https://doi.org/10.1145/3502222 ; https://webaim.org/techniques/fonts/ ; https://fonts.google.com/knowledge/readability_and_accessibility/introducing_accessibility_in_typography

5. **Perceived size depends on x-height, not font-size, and size ranges are well studied.** Legge & Bigelow (J. Vision 2011) measured x-height fractions of 0.28 to 0.58 (mean 0.46) across 1049 roman typefaces, and show text reads at maximum speed over a "fluent" range of angular x-height from about 0.2 to 2 degrees. They also note the claim that x-height drives perceived size is "not proven by rigorous laboratory studies". Google Fonts says a large x-height "will probably be easier to read at small sizes". [strong for the numbers, medium for the causal claim]
   URLs: https://pmc.ncbi.nlm.nih.gov/articles/PMC3428264/ ; https://fonts.google.com/knowledge/choosing_type/exploring_x_height_the_em_square

6. **Body vs display is an optical-size distinction that foundries and design systems both state.** Body optical sizes "tend to have less stroke contrast, larger x-heights, wider characters, and more open spacing"; display versions "have refined features and tighter spacing—characteristics that would hinder their readability at small sizes" (Google Fonts, guest article by Elliot Jay Stocks). Material 3: for body "Avoid expressive or decorative fonts for body text because these can be harder to read at small sizes"; for display "consider choosing a more expressive font". [medium/strong: design-system guidance, no experiment]
   URLs: https://fonts.google.com/knowledge/choosing_type/choosing_typefaces_that_have_optical_sizes ; https://m3.material.io/styles/typography/applying-type

7. **Weight extremes hurt at small sizes.** Apple HIG: "avoid Ultralight, Thin, and Light font weights, which can be difficult to see, especially when text is small." WCAG 1.4.3 notes thin or unusual fonts "are harder to read, especially at lower contrast levels". Two Beier-lab experiments (single-letter recognition, not text reading): thin and extremely bold strokes both reduce recognition, and high stroke contrast in bold fonts impairs letter recognition. [strong for the guidance, medium for experiments since they test letters not paragraphs]
   URLs: https://developer.apple.com/design/human-interface-guidelines/typography ; https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html ; https://doi.org/10.1016/j.actpsy.2019.102904 ; https://doi.org/10.1016/j.apergo.2021.103499

8. **Glyph disambiguation is endorsed by designers and accessibility guidance but I found no controlled experiment proving it improves text reading.** Google Fonts tells designers to check `il1I`, `0O`, `qp`, `db`, `rn`/`m` and says similar-shape pairs should be "made more different". Braille Institute's Atkinson Hyperlegible is built on this (sample pairs 1Iil, O0, B8), but its page cites no study. A bioRxiv preprint on a different design lever ("Lack of regularity between letters impacts word recognition performance") warns that making letters more dissimilar can backfire when it reduces regularity. [medium for guidance; evidence gap for the effect]
   URLs: https://fonts.google.com/knowledge/readability_and_accessibility/introducing_accessibility_in_typography ; https://brailleinstitute.org/freefont ; https://doi.org/10.1101/753038 (abstract only, preprint)

9. **Dyslexic readers: sans serif and monospace fonts did better than serif, proportional and italic in one eye-tracking study (48 participants).** This is the strongest-looking support for the BDA's sans-serif advice, but it is a single abstract-level source (paper is paywalled). Kuster 2018 and Wery 2017 compared a special font against Arial and Times New Roman, not Arial against Times, so they do not test serif vs sans directly. Treat as "some support, not settled". [medium]
   URLs: https://doi.org/10.1145/2513383.2513447 ; https://www.bdadyslexia.org.uk/advice/employers/creating-a-dyslexia-friendly-workplace/dyslexia-friendly-style-guide (archived copy)

10. **WCAG sets what a layout must tolerate, not which typeface to use.** AA 1.4.12: no loss of content when users set line height 1.5x, paragraph spacing 2x, letter spacing 0.12x, word spacing 0.16x the font size. AA 1.4.3: 4.5:1 normal text, 3:1 for 18pt / 14pt bold. AA 1.4.4: resizable to 200%. AAA 1.4.8: lines no more than 80 characters, not justified, line spacing at least 1.5, paragraph spacing at least 1.5x line spacing. [strong: normative standard]
    URLs: https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html ; https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html ; https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html ; https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html

11. **Practical typesetting numbers disagree somewhat but cluster.** Line length: Butterick 45-90 characters; WebAIM "fewer than around 50 or more than around 120 characters per line will likely introduce difficulty"; BDA 60-70; WCAG AAA at most 80. Line height: Butterick 120-145% of point size; Material 1.5 for body and 1.2 for display/headline; WCAG AAA and BDA 1.5. Body size: Butterick 15-25 px web, BDA 12-14 pt (16-19 px), Google Fonts "16px ... as the smallest size for body type". [strong/medium: authorities disagree on exact numbers; none cites an experiment on the page]
    URLs in section 2.

12. **Larger x-height needs more leading, and fonts "set at the same point size won't necessarily appear the same."** Google Fonts: "As x-heights become taller, white space is redistributed from outside the letters to inside letters ... it's usually a good idea to increase the line height." Butterick: "you need to let your eyes be the judge." This matters for pairings: mismatched x-heights change apparent size. [medium]
    URLs: https://fonts.google.com/knowledge/choosing_type/exploring_x_height_the_em_square ; https://practicaltypography.com/point-size.html

13. **For short, glanceable text, typeface design measurably matters.** Dobres et al. (Ergonomics 2016): a humanist face was "significantly more legible" than a square grotesque at glance durations, and black-on-white beat white-on-black, in an experiment with two typefaces only. Do not over-generalise it to "humanist beats grotesque". [medium: peer-reviewed but narrow]
    URL: https://doi.org/10.1080/00140139.2015.1137637

14. **Lowercase is read faster than uppercase and BDA says avoid all-caps and italics in continuous text.** Google Fonts states lowercase outline shapes "are more distinctive" and people "read Latin texts in lowercase faster than in uppercase" (guest article, no citation shown). BDA says avoid all capitals and italics (no citation on the page). [medium/weak: no study cited on either page]
    URLs: https://fonts.google.com/knowledge/readability_and_accessibility/how_type_influences_readability ; archived BDA page.

---

## 2. Detailed notes per source

Authority key: strong = standards body, peer-reviewed research or recognised design system with named authors; medium = reputable practitioner or institution, but claims not backed by a cited study on the page; weak = vendor or unsourced.

### 2.1 W3C WCAG 2.2 Understanding documents

**A. Understanding SC 1.4.12 Text Spacing**
- URL: https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html (page shows "Updated 01 October 2025")
- Authority: strong. Normative standard (Level AA) with explanatory notes.
- Quotes (WebFetch): content must not lose content or functionality when the user sets "Line height (line spacing) to at least 1.5 times the font size"; "Spacing following paragraphs to at least 2 times the font size"; "Letter spacing (tracking) to at least 0.12 times the font size"; "Word spacing to at least 0.16 times the font size".
- Intent: "a user may need to change to a wider font family than the author has set". Research note: "Changing line height did not separate diacritics from characters, nor did it adversely impact ascenders or descenders."
- Scope: applies to languages and scripts that use these properties; Japanese given as an example where paragraph spacing and word spacing do not apply.
- Reading: this tests the layout, not the font. Our pages must not clip or overlap at these values. Not a rule that body text must be set this loose.

**B. Understanding SC 1.4.8 Visual Presentation (Level AAA)**
- URL: https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html
- Authority: strong (normative) but AAA is aspirational.
- Quotes (WebFetch): "Width is no more than 80 characters or glyphs (40 if CJK)."; "Text is not justified (aligned to both the left and the right margins)."; "Line spacing (leading) is at least space-and-a-half within paragraphs,"; "paragraph spacing is at least 1.5 times larger than the line spacing."; "Foreground and background colors can be selected by the user."
- The page does not discuss typefaces. Dyslexia appears only in related-resource titles, not in the explanation. So WCAG itself offers no evidence about dyslexia and fonts.

**C. Understanding SC 1.4.3 Contrast (Minimum)**
- URL: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- Authority: strong.
- Quotes (WebFetch): "a contrast ratio of at least 4.5:1"; large-scale text "at least 3:1" where large is "at least 18 point or 14 point bold". "Fonts with extraordinarily thin strokes or unusual features" "are harder to read, especially at lower contrast levels." "Text that is larger and has wider character strokes is easier to read at lower contrast." "authors are encouraged to choose a font with stronger/thicker lines".
- Paraphrase: thin or unusual fonts can render fainter on screen than their nominal colour, so a technically passing ratio can still be low contrast in practice.

**D. Understanding SC 1.4.4 Resize Text**
- URL: https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html
- Authority: strong.
- Quotes (WebFetch): "Except for captions and images of text, text can be resized without assistive technology up to 200 percent" "without loss of content or functionality." "Some people can only read text when it is bigger."

### 2.2 British Dyslexia Association: Dyslexia friendly style guide
- URL: https://www.bdadyslexia.org.uk/advice/employers/creating-a-dyslexia-friendly-workplace/dyslexia-friendly-style-guide
- Access note: on 2 Dec 2026 this URL returned HTTP 404 (live site). I read the Internet Archive snapshot of 1 July 2025 (`web.archive.org/web/20250701150153/` + the URL above) via curl, because WebFetch cannot fetch archive.org. The page links a "Dyslexia Style Guide 2023 (PDF)" that I did not fetch.
- Authority: medium. The leading UK dyslexia charity, widely cited, but the page cites no studies for any figure.
- Verbatim quotes:
  - "Use sans serif fonts, such as Arial and Comic Sans, as letters can appear less crowded. Alternatives include Verdana, Tahoma, Century Gothic, Trebuchet, Calibri, Open Sans."
  - "Font size should be 12-14 point or equivalent (e.g. 1-1.2em / 16-19 px). Some dyslexic readers may request a larger font."
  - "Larger inter-letter / character spacing (sometimes called tracking) improves readability, ideally around 35% of the average letter width. If letter spacing is excessive it can reduce readability."
  - "Inter-word spacing should be at least 3.5 times the inter-letter spacing."
  - "Some dyslexic people find that larger line spacing improves readability. It should be proportional to inter-word spacing; 1.5/150% is preferable."
  - "Avoid underlining and italics as this can make the text appear to run together and cause crowding. Use bold for emphasis."
  - "Avoid using all capital letters and uppercase letters for continuous text. Lower case letters are easier to read."
  - "Left align text, without justification." "Avoid multiple columns (as used in newspapers)." "Write short simple sentences: 60 to 70 characters is optimal."
  - "Use dark coloured text on a light (not white) background." "Consider alternatives to white backgrounds ... Use cream or a soft pastel colour."
  - It says to consider the guide "in combination with other accessibility guidance such as the Web Accessibility Content Guidelines (WCAG)".
- Reading: Notice it names Comic Sans and Century Gothic as acceptable and gives the reason "letters can appear less crowded" with no evidence. The "35%" and "3.5 times" figures have no source on the page. Our own check: Arditi & Cho found serifs add inter-letter spacing, which is the opposite of the crowding claim (see 2.20).

### 2.3 Butterick's Practical Typography
- Pages: https://practicaltypography.com/body-text.html ; /line-length.html ; /line-spacing.html ; /point-size.html
- Authority: medium-strong. Respected single-author practitioner reference by a typographer-lawyer; opinionated, does not cite experiments on these pages.
- Quotes (WebFetch):
  - Body text: the author "strongly recommend[s] using a serif font" for print body text; "On the web, body text can be in a sans serif or serif font."; "Sans serifs were once preferred for screen text because they rendered better on the lower-resolution screens of the past."; "But on today's screens, serif fonts look equally good." Also "font, point size, line spacing, and line length" are the four decisions that "will largely determine how the body text will look."
  - Line length: "Aim for an average line length of 45-90 characters, including spaces."; "You should be able to fit between two and three alphabets on a line."
  - Line spacing: "optimal line spacing is between 120% and 145% of the point size." Fonts that run small need less line spacing, and vice versa (paraphrase).
  - Point size: "In print, the optimal point size for body text is 10-12 point."; "For websites, I recommend body text of 15-25 pixels."; different fonts at the same size "won't necessarily appear the same on the page", so "you need to let your eyes be the judge."
- Note: the "strongly recommend a serif for print" line is opinion/convention ("the traditional choice and still the best choice"), not evidence. See disagreements.

### 2.4 Nielsen Norman Group: "Legibility, Readability, and Comprehension" (Jakob Nielsen, 15 Nov 2015)
- URL: https://www.nngroup.com/articles/legibility-readability-comprehension/
- Authority: medium. Respected usability firm; short opinion/guidance article.
- Quotes (WebFetch): "Legibility is the lowest-level consideration in content usability" and "it's whether people are able to see, distinguish, and recognize the characters and words in your text." "With today's high-resolution monitors, serif type is fine"; "strangely shaped fonts (e.g., emulating handwriting or gothic style) have reduced legibility."; "Tiny text dooms legibility."; "Have high contrast between characters and background."
- Useful for the legibility / readability / comprehension vocabulary. Does not mention x-height or line length.

### 2.5 WebAIM
- "Typefaces and Fonts", last updated Oct 27, 2020: https://webaim.org/techniques/fonts/ . Authority: medium-strong (WebAIM, Utah State University; accessibility practitioner reference).
  - Quotes (WebFetch): "There is not a best typeface or font." "Use simple, familiar, and easily-parsed fonts." "Similarly, there is not one typeface that will be optimal for all users with dyslexia." "Adequate letter and word spacing can improve readability." It says the serif-for-print/sans-for-screen concern "is decreasing" because of high-resolution displays (paraphrase).
- "Text layout", last updated Oct 22, 2020: https://webaim.org/techniques/textlayout/ . Authority: medium. The page cites no studies (checked).
  - Quotes (WebFetch): "in general, fewer than around 50 or more than around 120 characters per line will likely introduce difficulty." Left alignment is "usually easiest to read"; fully justified text can create "rivers of white" (paraphrase of spacing/rivers point).

### 2.6 GOV.UK Design System
- Type scale: https://design-system.service.gov.uk/styles/type-scale/ ; Typeface: https://design-system.service.gov.uk/styles/typeface/ ; Font override classes: https://design-system.service.gov.uk/styles/font-override-classes/
- Authority: strong as a government accessibility-led system; medium for these pages as legibility evidence (no experiments cited).
- Type scale (WebFetch, table): body 19px with 25px line-height on all screens; small body 16px/20px; headings 24 to 48px on large screens; "Every point uses a line height that is a multiple of 5px", which gives "a consistent vertical rhythm, which makes pages easier to scan and read." Scale "tested and iterated" for readability on different devices. Relative units used so text resizes when zoomed. My arithmetic, not stated on the page: 25/19 is about 1.32 and 20/16 is 1.25.
- Typeface page: "If your service is on the service.gov.uk subdomain you must use the GDS Transport font." No legibility rationale given on the page.
- Font override classes (WebFetch): blocks of body text "should not be justified" and body copy should usually be left-aligned (paraphrase).
- Line-length guidance: not found on the type-scale page.

### 2.7 Google Fonts Knowledge (Creative Commons BY-SA 4.0; articles are guest-written, reviewed)
All text below extracted from the rendered pages (browser).
- "How type influences readability" (guest article, Hilary Palmen): https://fonts.google.com/knowledge/readability_and_accessibility/how_type_influences_readability . Authority: medium.
  - "Legibility is being able to clearly see the structure of the text."
  - "The outline shape of words in lowercase text are more distinctive than the outline in uppercase letters. This may also explain why people read Latin texts in lowercase faster than in uppercase and frequently prefer to read in lowercase." (hedged with "may"; no citation shown)
  - "Some people will experience crowding ... People differ in the extent to which they experience crowding. A crowded text can stop some people from reading at all. Tighter kerning and letter spacing will increase problems with crowding." "Some fonts are designed to have larger letter spacing, such as Lexend."
  - Glance reading: "Larger text size in non-condensed formats ... is better to support glanceable reading."
  - "The best solution for choosing a readable typeface will always be dependent on who your readers are, their motivations, and the message that you want them to take from your type choices."
- "Introducing accessibility in typography" (guest article, Susanna Zaraysky): https://fonts.google.com/knowledge/readability_and_accessibility/introducing_accessibility_in_typography . Authority: medium.
  - "There is no single answer about which fonts are most accessible for everyone, but there are some things that can make a typeface more accessible to some people."
  - Open counters: "When the counters are open, there is more white space inside the letter and the letters may appear larger. Open counters can make it easier for the reader to differentiate similarly shaped letters, such as the 'c' and 'e'."
  - Pairs to check: `qp db 0O nu il1I 69 a8 a6 6g rn, m`. "When selecting a typeface—especially a sans serif—it's useful to assess the similarities or differences between the uppercase 'L,' lowercase 'l,' and numeral '1' ... In addition to structural changes like serifs on the '1' or a tail on the 'l', subtle differences in height or stroke width can also improve legibility."
  - "Lowercase 'b,' 'd,' 'p,' and 'q' are the most commonly confused letters." Mirrored forms (Helvetica, Public Sans are the named examples) vs non-mirrored (Andika, Atkinson Hyperlegible).
  - "a safe bet would be to use 16px or 1em or 1rem as the smallest size for body type." "Employ generous line heights (although not so generous as to detach lines from each other), and don't allow measures (line lengths) to become too wide." Warns not to hard-set line heights so that large system text sizes do not make lines overlap.
  - Contrast: cites WCAG AA 3:1 / 4.5:1 and says "A good middle ground is to aim for a 7:1 contrast ratio" because very high contrast (black on white at 21:1) can cause eye fatigue for some readers (no study cited).
  - Named Lexend and Atkinson Hyperlegible as "created ... with specific designs that are intended to be easier to read", and says Poppins "has also become popular with individuals who have visual or cognitive disabilities". That is intent and popularity, not evidence.
- "Exploring x-height & the em square" (guest article, Elliot Jay Stocks): https://fonts.google.com/knowledge/choosing_type/exploring_x_height_the_em_square . Authority: medium-strong (reviewers include Thomas Phinney, Yves Peters, Mark Boulton).
  - "X-height is an important factor in readability because, at any given font size, it determines how large or small the typeface actually looks. Put simply: When the x-height is large, the typeface will probably be easier to read at small sizes."
  - "As x-heights become taller, white space is redistributed from outside the letters to inside letters (e.g. the counters become larger). To offset or balance this redistribution of white space, it's usually a good idea to increase the line height."
  - "This might not always matter—especially for headline or display type".
  - "metrics offer guidance, but we should trust our eyes".
- "Choosing typefaces that have optical sizes" (Elliot Jay Stocks): https://fonts.google.com/knowledge/choosing_type/choosing_typefaces_that_have_optical_sizes . Authority: medium-strong.
  - "Generally speaking, small (body or caption) optical sizes tend to have less stroke contrast, larger x-heights, wider characters, and more open spacing. Their large (or display) counterparts have refined features and tighter spacing—characteristics that would hinder their readability at small sizes."
  - "The small body type can focus on enhanced legibility; the large display type can show off the intricacies of the letterforms."
  - A TV in a living room has a perceived size "more like a mobile device", so use a body optical size (low contrast, generous spacing).
  - Adding an optical-size axis typically costs 1.2x to 2.6x file size (web performance note).

### 2.8 Material Design 3, "Applying type"
- URL: https://m3.material.io/styles/typography/applying-type
- Authority: strong as a major design system; guidance only, no experiments cited.
- Quotes (browser): "The Material 3 type scale organizes styles into five roles ... display, headline, title, label, body." Display: "For display type, consider choosing a more expressive font, such as a handwritten or script style." Headline: expressive typefaces ok "provided that appropriate line height and letter spacing is also integrated to maintain readability." Title: "use caution when using expressive fonts". Body: "Use typefaces intended for body styles, which are readable at smaller sizes and can be comfortably read in longer passages." "Avoid expressive or decorative fonts for body text because these can be harder to read at small sizes." Label: "Label styles should enable quick reading at small sizes".
- Line height: "For larger type legibility using styles like title, headline, and display, we recommend a line height ratio of 1.2 times the type size"; "For smaller body copy using styles like body and label, we recommend a line height ratio around 1.5 times the type size."
- Contrast: "3:1 for large text; 4.5:1 for small text". "Hyperlinked text must also be underlined."

### 2.9 Apple Human Interface Guidelines, Typography
- URL: https://developer.apple.com/design/human-interface-guidelines/typography
- Authority: strong as platform guidance; no experiments cited.
- Quotes (browser): table of default / minimum sizes: iOS and iPadOS 17 pt / 11 pt; macOS 13 / 10; tvOS 29 / 23; visionOS 17 / 12; watchOS 16 / 12. "If you use a custom font with a thin weight, aim for larger than the recommended sizes to increase legibility." "In general, avoid light font weights ... prefer Regular, Medium, Semibold, or Bold font weights, and avoid Ultralight, Thin, and Light font weights, which can be difficult to see, especially when text is small." "Minimize the number of typefaces you use". "when you display text in wide columns or long passages, more space between lines (loose leading) can make it easier for people to keep their place". Dynamic optical sizes: "adjustment of different typographic designs to fit different sizes".

### 2.10 IBM Carbon Design System, Typography overview
- URL: https://carbondesignsystem.com/elements/typography/overview/
- Authority: strong (design system), minimal evidence content.
- Quotes (WebFetch): "Carbon uses the open-source typeface IBM Plex." Productive vs expressive styles: expressive styles "are excellent for long form reading and scanning, but would be distracting if used in product." "SemiBold suits section headers but shouldn't be used for long text" (paraphrase). Italics reserved for emphasis. "Type color should be carefully considered, with legibility and accessibility as paramount concerns." Line length, line height and minimum size: not found on this page.

### 2.11 Braille Institute: Atkinson Hyperlegible
- URL: https://brailleinstitute.org/freefont
- Authority: medium. Real low-vision institution and design intent, but the page cites no study.
- Paraphrase: six design principles (unambiguous letterforms, clear uprights, distinct pairs, open counters, spurs and tails, special circles). Quote: "Similarly-shaped upright letters are distinctly different." Sample pairs listed: B8, O0, 1Iil, EF/pq, ebgs, gmnr. "Research and testing claims": none cited. Support offered is a testimonial, awards (Cooper Hewitt collection 2024), and usage counts (153K+ downloads, 10K+ websites, 40M+ impressions via Google Fonts). Those measure adoption, not legibility outcomes. Original design dated 2019; Atkinson Hyperlegible Next released 2025.

### 2.12 Lexend (vendor site)
- URL: https://www.lexend.com/
- Authority: weak as evidence (vendor marketing; fine as a statement of intent).
- Paraphrase / quotes (WebFetch): site says Lexend is "empirically shown to significantly improve reading-proficiency"; cites a 20-student test with average words-correct-per-minute 110 in Times New Roman vs 128 in Lexend, reported as "+19.8%" (128/110 is about 16%; the page does not explain the gap), p = 0.014. No named authors, journal or independent replication on the page. Design history: Bonnie Shaver-Troup theorised wider spacing and sans serif would help (2000). Peer-reviewed support for Lexend: not found.

### 2.13 Alex Poole, "Which are more legible: serif or sans serif typefaces?"
- URL: https://alexpoole.info/blog/which-are-more-legible-serif-or-sans-serif-typefaces/ (posted 17 Feb 2008, updated Mar 2012; based on a 2003 master's review of 50+ studies)
- Authority: medium. Single-author UX consultant, but a systematic reading of the literature with named citations. I read the first 100,000 characters of about 162,000; the remainder (mostly bibliography) is unread.
- Quotes (WebFetch): "no one has managed to provide a conclusive answer to this issue." "study after study with findings of 'no difference'." "in almost all legibility studies, reader preference or perceived legibility tends to be inconsistent with user performance." Paraphrase: Tinker's 1932 study had only one sans serif face (Kabel Light) so cannot speak to the categories; Wheildon's pro-serif work "soundly criticised"; x-height, counter size, letter spacing and stroke width likely matter more than serifs; sans-better-on-screen claim is not borne out by recent evidence.

### 2.14 The Readability Consortium
- URL: https://thereadabilityconsortium.org/
- Authority: medium. Academic-led research group (directed by Ben D. Sawyer, University of Central Florida) summarising its own published study.
- Quotes (WebFetch): "One font does not fit all." Across 352 readers the median reader was 25% faster in their fastest of five fonts than their slowest (paraphrase), no comprehension loss. Fonts tested included Arial, Calibri, Helvetica Neue, Times, Roboto.

### 2.15 Peer-reviewed research (abstracts read; Legge & Bigelow read in full text in the browser)

**Legge & Bigelow 2011, "Does print size matter for reading?" J. Vision 11(5):8.** https://pmc.ncbi.nlm.nih.gov/articles/PMC3428264/ ; doi 10.1167/11.5.8. Authority: strong (peer-reviewed review, Legge is a leading vision scientist, Bigelow a type designer).
- (abstract) "The fluent range extends over a factor of 10 in angular print size (x-height) from approximately 0.2° to 2°. Assuming a standard reading distance of 40 cm (16 inches), the corresponding physical x-heights are 1.4 mm (4 points) and 14 mm (40 points)."
- (browser, full text) "Karow (1993) measured the x-heights of 1049 roman typefaces and found that the x-height fraction ranged from 0.28 to 0.58, with a mean of 0.46." In their sample of 51 seriffed text fonts: 0.36 to 0.55, mean 0.45. Three same-body-size faces: Lucida Bright 0.53, Times Roman 0.45, Centaur 0.37.
- (browser) "There is a smallest print size below which reading speed begins to decline sharply, termed the critical print size (CPS). The CPS typically lies in the range from about 0.15° to 0.3° depending on the individual, stimulus factors such as font ..." and speed also declines for big print, starting for letters larger than 1° to 3°.
- (browser) "Although not proven by rigorous laboratory studies, typographic opinion (Williamson, 1966) and informal observation indicate that x-height is a more salient determinant of perceived type size than is body size."
- (browser) "x-height is a close approximation to mean lower-case width" for text faces (ratio of mean width to x-height 0.96 for Times New Roman to 1.09 for Corona).

**Arditi & Cho 2005, "Serifs and font legibility", Vision Research 45:2926.** doi 10.1016/j.visres.2005.06.013 (PMC4612630). Authority: strong.
- (abstract) "Five percentage serif fonts were slightly more legible than sans serif, but the average inter-letter spacing increase that serifs themselves impose, predicts greater enhancement than we observed. RSVP and continuous reading speeds showed no effect of serifs. When text is small or distant, serifs may, then, produce a tiny legibility increase due to the concomitant increase in spacing. However, our data exhibited no difference in legibility between typefaces that differ only in the presence or absence of serifs."

**Bigelow 2019, "Typeface features and legibility research", Vision Research.** doi 10.1016/j.visres.2019.05.003. Authority: strong. (abstract) Says computer typography made legibility experiments easier, "While it is not clear that such innovations will achieve the optimistic goals of a century ago". I read only the abstract; no feature-by-feature conclusions were available to me.

**Wery & Diliberto 2017, Annals of Dyslexia (OpenDyslexic).** doi 10.1007/s11881-016-0127-1. Authority: strong, small single-subject design.
- (abstract) "Results from this alternating treatment experiment show no improvement in reading rate or accuracy for individual students with dyslexia, as well as the group as a whole." "none of the participants reported preferring to read material presented in that font." "These results indicate there may be no benefit for translating print materials to this font."

**Kuster, van Weerdenburg, Gompel & Bosman 2018, Annals of Dyslexia (Dyslexie).** doi 10.1007/s11881-017-0154-6. Authority: strong.
- (abstract) Experiment 1: children with dyslexia (n = 170) "did not read text written in Dyslexie font faster or more accurately than in Arial font. The majority preferred reading in Arial". Experiment 2: 102 children with and 45 without dyslexia, three fonts: "participants showed a preference for the fonts Arial and Times New Roman rather than Dyslexie". "the Dyslexie font neither benefits nor impedes the reading process".

**Galliussi, Perondi, Chia, Gerbino & Bernardis 2020, Annals of Dyslexia.** doi 10.1007/s11881-020-00194-x (PMC7188700). Authority: strong.
- (abstract) 64 children with and 64 without dyslexia read 8 texts. "The data collected failed to show any effect from the letterform. As regards spacing, the data showed that reading speed is impaired by an increase in inter-letter spacing not combined with an adequate increase in inter-word spacing."

**Zorzi et al. 2012, PNAS.** doi 10.1073/pnas.1205566109. Authority: strong (very widely cited).
- (abstract) "a simple manipulation of letter spacing substantially improved text reading performance on the fly (without any training) in a large, unselected sample of Italian and French dyslexic children." "dyslexics are abnormally affected by crowding". The exact spacing values are in the full paper, which I could not fetch (not found). Replies in PNAS by Skottun & Skoyles (2012) exist; I saw only the title.

**Stagg & Kiss 2021, "Room to read", Research in Developmental Disabilities.** doi 10.1016/j.ridd.2021.104065. Authority: strong-medium (n = 32 dyslexic + 27 controls, average age 13).
- (abstract) "Extra-large letter spacing significantly improved reading speed more substantially for the dyslexia group." "coloured overlays did not significantly impact reading speed". Overlay result is useful: colour overlays are not supported.

**Rello & Baeza-Yates 2013, "Good fonts for dyslexia", ASSETS.** doi 10.1145/2513383.2513447. Authority: medium-strong (peer-reviewed, 217 citations per Semantic Scholar, but paper behind a paywall, I read the abstract from OpenAlex only; ACM returned 403).
- (abstract) "Using a within-subject design, 48 subjects with dyslexia read 12 texts with 12 different fonts. Sans serif, monospaced and roman font styles significantly improved the reading performance over serif, proportional and italic fonts."

**Wallace et al. 2022, "Towards Individuated Reading Experiences: Different Fonts Increase Reading Speed for Different Individuals", ACM TOCHI.** doi 10.1145/3502222. Authority: strong (peer-reviewed, hundreds of crowdsourced participants).
- (abstract, via Crossref) "Participants' reading speeds (measured in words-per-minute (WPM)) increased by 35% when comparing fastest and slowest fonts without affecting reading comprehension. High WPM variability across fonts suggests that one font does not fit all."

**Katzir, Hershko & Halamish 2013, PLoS ONE, "bigger is not always better".** doi 10.1371/journal.pone.0074061. Authority: strong, children only.
- (abstract) For second graders "decreasing font size, as well as increasing line length, yielded significantly lower comprehension scores. Line spacing had no effect on performance." For fifth graders "decreasing font size yielded higher comprehension scores" and no line-length / line-spacing effects. Authors interpret via "desirable difficulty". Limit: children, not adults on web pages.

**Schneps et al. 2013, PLoS ONE, "Shorter lines facilitate reading in those who struggle".** doi 10.1371/journal.pone.0071161. Authority: strong, small sample.
- (abstract) For high-school students with dyslexia, reading on a small device "improving reading speeds by 27%, reducing the number of fixations by 11%". "Short lines eliminate crowded text to the left, reducing regression."

**Beier & Oderkerk 2019, Acta Psychologica (letter boldness).** doi 10.1016/j.actpsy.2019.102904. Authority: strong (peer-reviewed), single-letter recognition task.
- (abstract) "fonts of thinner letter strokes and of extreme boldness decreased recognition for all tested font sizes", with a boldness benefit at small visual angles that did not occur at large ones.

**Beier & Oderkerk 2021, "High letter stroke contrast impairs letter recognition of bold fonts", Applied Ergonomics.** doi 10.1016/j.apergo.2021.103499. Authority: strong, single-trigram tasks, custom-designed experimental fonts. (Authors checked in OpenAlex: Sofie Beier, Chiron A. T. Oderkerk.)
- (abstract) "bold fonts with high stroke contrast should not be considered for designs where letter recognition is a priority."

**Dobres, Chahine, Reimer, Gould, Mehler & Coughlin 2016, Ergonomics (glance legibility).** doi 10.1080/00140139.2015.1137637. Authority: strong, two typefaces only. (Authors checked in OpenAlex.)
- (abstract) "humanist-style type is significantly more legible than a square grotesque style, and ... black-on-white text is significantly more legible than white-on-black."

**Lack of regularity between letters (bioRxiv preprint 2019).** doi 10.1101/753038. Authority: weak-medium (preprint, not peer reviewed as seen).
- (abstract) "fonts with low regularity, such as mixed-case letters, should be avoided in the definition of new 'optimal' fonts."

**Dyson & Haselgrove 2001 (line length on screen), Int. J. Human-Computer Studies.** doi 10.1006/ijhc.2001.0458. Only the title came back; abstract not found. Not used.

---

## 3. Where sources disagree

| Topic | Positions | Notes |
|---|---|---|
| Serif vs sans for body | Butterick: "strongly recommend" serif for print body, either is fine on web. BDA: sans, because "letters can appear less crowded". Rello 2013 abstract: sans serif improved dyslexic reading over serif. Arditi & Cho 2005 and Poole: no difference attributable to serifs. NN/g, WebAIM: either is fine now. | Butterick's print rule is convention. BDA gives no study. Rello is one eye-tracking study with 12 fonts that varied in many ways at once (I could not read the method, so I cannot say what was controlled). The only study isolating serifs found no difference. |
| Spacing for dyslexia | BDA: ~35% of letter width and inter-word >= 3.5x inter-letter. Zorzi 2012 / Stagg 2021: extra-large spacing helped. Galliussi 2020: letter spacing alone slowed reading. | BDA's own rule pairs word-spacing with letter-spacing, which matches Galliussi. Numeric values are not comparable across sources (different units, full papers not read). |
| Dyslexia-specific fonts | Vendors (Lexend, Dyslexie, OpenDyslexic) claim benefit; three peer-reviewed tests found none for letterform. | Google Fonts calls Lexend and Atkinson "intended to be easier to read": intent, not outcome. |
| Line length | Butterick 45-90; WebAIM trouble outside ~50-120; BDA 60-70; WCAG AAA <= 80. Katzir 2013: shorter lines helped 2nd graders. | Ranges overlap at 60-80 characters. Nobody cites a decisive experiment on adults. |
| Line height | Butterick 120-145%; Material 1.5 body / 1.2 large; WCAG AAA 1.5; BDA 1.5; GOV.UK about 1.25-1.32 (computed). Katzir 2013: line spacing had no effect on children's comprehension. | Context-dependent. Google Fonts and Butterick both say it depends on the font (x-height). |
| Minimum body size | Butterick 15-25 px; BDA 16-19 px; Google 16 px; Apple 17 pt default / 11 pt min; GOV.UK 19 px (16 px for small). | All similar for the default. Apple's minimum is much smaller than the others' recommended default. |
| Contrast level | WCAG 4.5:1 minimum. Google Fonts article suggests aiming near 7:1 not 21:1 because maximum contrast can tire some readers. BDA: dark on a non-white background. | The "avoid max contrast" claim has no study cited on either page. |
| Dyslexia and italics / caps | BDA: avoid italics and all caps. Rello abstract: italic styles performed worse. Google: lowercase read faster. Carbon: italics for emphasis only. | Mild agreement but thin evidence. |

---

## 4. Gaps and what I could not verify

- **BDA live page is 404** on the date I checked. I used a 2025 archive copy. I did not fetch the 2023 PDF. The BDA numbers (35%, 3.5x, 60-70 characters) have no cited source.
- **Full text not read** for: Zorzi 2012 (PNAS blocked), Wery 2017, Kuster 2018, Galliussi 2020 (PMC blocked WebFetch with a browser check; I used abstracts from the Europe PMC API), Rello 2013 (paywalled), Wallace 2022 (abstract only; the Readability Consortium summary gives 352 readers and 25% median), Beier & Oderkerk papers, Bigelow 2019. Sample sizes beyond those in the abstracts are not recorded.
- **Not found:** a controlled experiment showing that disambiguated I/l/1 or O/0 improves paragraph reading. Not found: any peer-reviewed validation of Lexend or Atkinson Hyperlegible. Not found: a study isolating x-height as the cause of improved reading at constant visual size (Legge & Bigelow say the x-height-size link is "not proven by rigorous laboratory studies"). Not found: a source for a precise "minimum x-height ratio" for body text.
- **Not found:** an authoritative statement of how x-height mismatch between a pair should be measured or what tolerance is acceptable. Google Fonts shows the problem but gives no number.
- **Not fetched:** Google Fonts "A checklist for choosing type" (another agent had it open in the shared browser); WCAG Technique pages; COGA (W3C cognitive accessibility note, the excerpt I received did not reach the font guidance, only 100k of ~470k characters read); Dyson & Haselgrove abstract; Skottun & Skoyles and Hakvoort replies (titles only); Wheildon and Tinker primary sources.
- Author lists for Galliussi 2020, Beier & Oderkerk 2019/2021 and Dobres 2016 were confirmed through OpenAlex records after drafting. Other papers' authors come from the Europe PMC / OpenAlex / Crossref records listed above.
- WebFetch summaries can compress or misattribute; the quotes marked (WebFetch) should be re-checked against the page before they are published verbatim on Typeatlas.

---

## 5. Implications for Typeatlas

Each rule cites the numbered finding (F#) above. Rules are proposals derived from the sources, not facts about the typefaces.

**A. Do not make claims the evidence cannot support (editorial policy)**
1. Never describe a typeface as "dyslexia-friendly", "more readable on screen" or "better for print" as a categorical claim. (F1, F2, F4.) If a Story mentions it, cite Wery 2017, Kuster 2018 and Galliussi 2020, and say "no demonstrated benefit".
2. Do not publish "serif for print, sans for screen" as a rule. Say instead that serif/sans category is not a legibility lever and pick body faces on measurable properties (below). (F1.)
3. Where an editorial claim rests on a design-system or foundry source rather than an experiment (e.g. "body faces have lower stroke contrast"), label it "design guidance" in the pairing note. (F6, F12.)

**B. Role dictation: body vs display (what we can defend)**
4. Add a `readingRole` tag with values `body-capable`, `display-only`, and `either`, assigned by the following checks, with the reasoning shown on the page. Basis: Material 3 and Google Fonts optical-size guidance. (F6.)
   - `display-only` if the family is expressive, decorative, handwritten, script, or its only optical size is a display cut. Basis: Material "Avoid expressive or decorative fonts for body text". (F6.)
   - `display-only` or "large sizes only" if the lightest weights are the only ones available (nothing at Regular 400 or above). Basis: Apple HIG on Ultralight, Thin, Light; WCAG thin-stroke note. (F7.)
   - `body-capable` requires: has a Regular and a bold weight; moderate stroke contrast; open counters; distinguishable glyph pairs (see D).
5. When a typeface has an optical-size axis (opsz), the dictated role pairing should say "use the text optical size for body, display optical size for headings". Basis: Google Fonts optical-size article; Apple HIG dynamic optical sizes. (F6.)
6. For a dictated pairing, assign the display role to the face with higher stroke contrast / tighter spacing and the body role to the face with lower contrast, larger x-height and more open spacing. Where both candidates qualify as body, the lower-contrast, larger-x-height one takes body. Basis: Google optical-size article; Beier & Oderkerk 2021. Flag this as derived, not as a published pairing rule. (F6, F7.)
7. A face that fails the body checks may still be dictated as display; a face that passes is not automatically banned from display. Basis: Material permits "expressive" in display and caution in titles; nothing sourced bans body faces from headings. (F6.)

**C. Data fields we can extract from font files (objective Characteristics)**
8. `xHeightRatio` = OS/2 sxHeight / unitsPerEm. Reference range from Legge & Bigelow: 0.28 to 0.58, mean 0.46 across 1049 roman faces; Lucida Bright 0.53, Times Roman 0.45, Centaur 0.37. Display it, bucket it (low / mid / high relative to the 0.46 mean), and compare within a pair. (F5.) Note: Google Fonts says a large x-height "will probably" help at small sizes; Legge & Bigelow say the perceived-size link is not lab-proven. Word the UI as "tends to", not "is".
9. `xHeightDelta` for a pair = difference between the two ratios. Show a warning when a body/heading pair differs a lot, because Google Fonts shows mismatch shifts apparent size and baseline fit. Threshold: not found; we must choose and label it ours. (F12.)
10. `weightsAvailable`, `hasRegular400`, `lightestWeight`. Used for rule 4. (F7.)
11. `hasOpticalSize` (opsz axis present). Used for rule 5. (F6.)
12. `strokeContrast` (thick vs thin). Cannot be read from a font file reliably; treat as perceptual tag (low / medium / high) from the controlled vocabulary. Feeds rule 6. (F6, F7.)
13. `glyphDisambiguation` as an objective test: render `I l 1`, `O 0`, `b d p q`, `rn m` and record whether they differ in outline (e.g. tailed l, slashed or dotted zero, non-mirrored b/d). Publish as "distinguishes I/l/1: yes/no" rather than "accessible". Basis: Google Fonts list of pairs. (F8.) Caveat: evidence for the reading benefit is guidance only, so describe it as a feature, not a benefit.
14. `counterOpenness` as a perceptual tag (open / moderate / closed). Basis: Google Fonts accessibility article. (F8.)
15. `mirroredBDPQ` perceptual tag. Helvetica and Public Sans are the examples Google gives for mirrored forms; Andika and Atkinson Hyperlegible for non-mirrored. (F8.)

**D. Page and Playground defaults**
16. Specimen and Playground body defaults: at least 16 px (Google Fonts, BDA lower bound), line-height about 1.5 for body and about 1.2 for display (Material 3, WCAG AAA, BDA), left aligned, not justified (WCAG AAA, BDA, WebAIM, GOV.UK). Measure of 45-80 characters (Butterick 45-90; WCAG AAA max 80; BDA 60-70; WebAIM tolerance 50-120). (F10, F11.)
17. Make the line-height value font-aware: when `xHeightRatio` is above about the mean, nudge leading up. Basis: Google Fonts "increase the line height". No numeric rule is sourced, so the nudge size must be our own, labelled as such. (F12.)
18. All Typeatlas text layouts must survive WCAG 1.4.12 overrides (line-height 1.5, paragraph spacing 2x, letter spacing 0.12 em, word spacing 0.16 em) and 200% resize without clipped or overlapping text. Do not hard-set line heights in px. Basis: WCAG 1.4.12, 1.4.4; Google Fonts warning about hard-coded line heights. (F10.)
19. Contrast: body text >= 4.5:1; large text (18 pt, or 14 pt bold) >= 3:1. For thin or light display specimens shown at small size, require more than the minimum (WCAG 1.4.3 notes thin fonts look fainter than their ratio). (F7, F10.)
20. Never show white-on-black as the default for a body specimen; offer it as an alternative state. Basis: Dobres 2016 (black on white more legible in glance conditions, two typefaces only) so keep this as a default preference, not a claim. (F13.)

**E. Pairing copy**
21. Pairing notes may say "the body face has a larger x-height / lower stroke contrast / more open spacing than the display face, which is what foundries describe for text vs display optical sizes" and cite Google Fonts. Do not say "this pairing is more readable" without a test. (F6, F12.)
22. A pair should show both faces at body and display sizes using the same line-height logic, so the x-height difference is visible. (F12.) Include a note: "Metrics offer guidance; trust your eyes" is sourced (Google Fonts, Butterick).
23. Include a short "What research does and does not show" box on typeface pages for body candidates: serif/sans (no difference), dyslexia fonts (no benefit), letter spacing (helps some dyslexic readers, with word spacing), individual differences (no single best font). Cite the sources in sections 2.13, 2.15. (F1-F4.)

**F. Follow-ups worth doing**
24. Decide our own thresholds for `xHeightDelta` and the "low contrast" cut-offs, and record them as editorial choices, since no authority gave numbers (see gaps).
25. Re-verify (WebFetch) quotes before publishing; read full texts of Zorzi 2012, Galliussi 2020 and Rello 2013 before citing specific numbers beyond their abstracts.

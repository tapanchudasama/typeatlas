# Font pairing and roles: how Typeatlas decides

Status: draft guide for editors. Based on seven research notes in `docs/research/font-pairing/` (well over 100 sources fetched, 2 Dec 2026). Sources and their authority ratings are in those files. Where a quote below came through a summarising fetch tool, the research note marks it, and **it must be re-read against the original before this guide is published**.

## 1. The decision

On a pairing, **we dictate which typeface plays which role. Visitors cannot swap them.** The research supports this:

- Butterick, Smashing Magazine and Pangram Pangram all say a mix works when each font has a fixed role. Hische says to choose the body face first as the "anchor". Google's font-matrix process starts the same way.
- Material 3 splits the system the same way: a "brand" typeface for large styles and a "plain" typeface for small ones. Its words: "The brand typeface is used for larger type styles, like Headline and Display, to focus on expression. The plain typeface is used for smaller type styles, like Body and Label, to focus on readability."
- In the one study of automated pairing found, header and body roles were **asymmetric**: the same two fonts do not work interchangeably.

**What is editorial.** Which *direction* (serif heading with sans body, or the reverse) is our choice and must be labelled as ours. Sources disagree (§6).

## 2. Roles

| Role | Used for | Maps to in published systems | Typeface needs |
|---|---|---|---|
| **Display** | Largest, short text: titles, wordmarks | Material 3 Display, Carbon fluid-display | Expressive faces allowed. Fine detail, tight spacing. |
| **Heading** | H1 to H3, short and emphatic | Material Headline/Title, Carbon, Atlassian, Primer Title | Expressive allowed with care. Butterick: at most three heading levels. |
| **Text** (body) | Long reading | Material Body, Carbon body, Primer Body | A face designed for text: lower contrast, larger x-height, open spacing. |
| **Label / caption** | Small, utilitarian: UI, footnotes | Material Label, Primer Caption | Legible small; optional role. |
| **Code** | Code, data, technical labels | Carbon/Primer/Atlassian code | Monospaced only. |

For an editorial pairing: **one face for Display and Heading, one face for Text, plus an optional Code face.** This mirrors Material's brand/plain split. The exact grouping is an editorial decision.

## 3. Rules for assigning roles

Hard rules, because the sources agree and they do not depend on taste:

1. **A display-only face is never Text.** Material: "Avoid expressive or decorative fonts for body text." A face enlarged can head a page, but a display face shrunk cannot read as text (Wikipedia, citing Tracy; Klim sells Tiempos Headline and Tiempos Text as separate cuts).
2. **A monospaced face is only ever Code** (or a technical label). Google's checklist: monospaced faces should "probably be the only ones considered for typesetting code". Polaris: "Don't use mono for decoration."
3. **A face may take Text only if it has Regular, Italic and Bold,** low-to-moderate stroke contrast, large counters, open apertures and a large x-height (Typewolf's body criteria, with Google and Material). Only faces that pass can be Text.
4. **Do not use light weights for small text.** Apple says avoid Ultralight, Thin and Light at small sizes. Disputed point: IBM Carbon uses weight 300 from 42px up, so treat light weights as large-size only.
5. **Optical size decides display versus text.** Text sizes get lower contrast, a larger x-height, wider letters and looser spacing; display sizes get fine detail and tight spacing (Google Fonts Knowledge, MDN). For a face with an `opsz` axis, say "text optical size for body, display optical size for headings".
6. **Default to two faces, plus one mono at most.** Butterick, MyFonts and Apple all say to keep few. Ask first whether one family can do both roles; Carbon, Atlassian (in-app) and Primer do.

Where two faces both qualify as Text, the one with lower contrast and a larger x-height takes Text, and this is flagged as derived, not a published rule.

## 4. Rules for a pairing

1. **A reason is required,** drawn from a small set: shared skeleton or structure, shared character, a role the first face lacks (contrast of role), missing styles or language coverage, or a mono for code. A pairing with no stated reason is not published.
2. **Relation type** is recorded: same family, superfamily, same designer, same foundry, companion, or editorial. Same-family, superfamily and same-designer are the reliable tier (Butterick, Google, Hische, MyFonts agree). Geist (a sans, serif and mono designed together) is an example of the idea.
3. **Google's font matrix** gives checkable rules, using each typeface's skeleton (dynamic, rational, geometric) and flesh (contrast and serif). Same skeleton with different flesh is harmonious. Fully different on both is contrast. **Different skeleton with the same flesh is rejected** ("the same row"). Skeleton and flesh are judgement, so they are editorial tags.
4. **Avoid near-twins from different designers** in the same class (two slabs, two similar grotesques). The counter-view exists (MyFonts "Myths"), so allow it only with an editor's written reason.
5. **Mood and period are soft checks,** flagged for review and never auto-rejected.
6. **Tag every pairing as principle, convention or trend,** with a year for trends. "Display serif headline with grotesque UI face" is a current look, not a law.
7. **Link real use** (Fonts In Use entries naming both faces and roles) as evidence that the combination exists. It is not proof of quality.

## 5. What we measure, and what is judgement

| Fact | From | Use | Caveat |
|---|---|---|---|
| x-height ÷ em | OS/2 `sxHeight` | Show for both faces | Authorities disagree on whether pairs must match. Google: mismatch "might not always matter, especially for headline or display type". No study shows matching improves pairings. **State it as a fact; never as a rule.** |
| Weights, Italic, Bold present | Font file | Gate Text eligibility | |
| `opsz` range | `fvar` | Role hint | Optical size also changes x-height, contrast and width, so measure an instance, not "the font" |
| Monospace, advance width | Font file | Code role | |
| Tabular figures (`tnum`) | OpenType features | Data and tables | Aligned numbers need tabular figures, **not** a mono font (Polaris, GOV.UK, Google Fonts, Butterick) |
| Stroke contrast, apertures | **No file field** | Tagged by an editor | An outline-based contrast metric exists in our research but is experimental |

Two engineering notes: an x-height mismatch can be corrected with CSS `font-size-adjust` (Baseline 2024, W3C Working Draft), so we can show the correction. Axis numbers (`wght`, `wdth`) are not comparable across families.

## 6. Where the sources disagree, and what we do

| Question | Disagreement | Our stance |
|---|---|---|
| Serif head with sans body, or the reverse | Smashing: "sans header, serif body". MyFonts: serif plus sans safest. Butterick: no serif/sans split needed. Pangram: a neutral headline over a characterful body also works. Of 19 examples (14 Fonts In Use entries and 5 Typewolf pairs), the 12 with a clear label split: serif head with sans body 4, sans head with serif body 4, serif with serif 4, sans with sans 0. | Not a rule. Dictate roles from the properties in §3 and state the reason. |
| Must x-heights match | Google shows both views | Show the number; do not rule. |
| Light weights at small sizes | Apple avoids; Carbon uses light from 42px | Large sizes only. |
| Same-class pairs | MyFonts "Myths" allows them | Editor override with a written reason. |

## 7. Claims we will not make

From the legibility research (05):

- Never call a typeface "dyslexia-friendly", or "more readable on screen" or "better for print", as a categorical claim. Studies of OpenDyslexic, Dyslexie and similar found no demonstrated benefit. Spacing has more support than letterform.
- Do not publish "serif for print, sans for screen". Arditi & Cho (2005) and Poole's review found no difference.
- Do not invent numeric thresholds (an x-height gap that is "too big"). None is sourced. Any threshold we choose is ours and is labelled so.
- Where a claim rests on a design-system or foundry source, not an experiment, call it "design guidance".

## 8. Typesetting by role

Starting points from published systems, shown in the tester and the pairing previews:

- **Line height:** about 1.2 for display and headings, about 1.5 for body (Material). Google gives 90 to 100% for display at 72px.
- **Tracking:** display wants slightly negative tracking.
- **Line length:** 60 to 75 characters for text (Butterick; the BDA's figure cites no studies).
- **Inline code:** slightly smaller than the text beside it. Primer 0.9285em, Atlassian 0.875em, Tailwind 0.875em. The x-height link is inference, and where both x-heights are known our correction is computed and labelled ours.
- **Numbers:** proportional figures in text, tabular figures in tables.

## 9. Our catalogue: proposed roles and pairings

All of this is **proposed for editor approval**. Measurements are from the files in `public/fonts/` (research note 07). "Sourced" means the typeface's designers or publisher say so; "inferred" means from measurement.

| Typeface | Proposed roles | Basis |
|---|---|---|
| Bitter | **Text** | Sourced: "slab serif typeface for text". x-height 0.532/em, low contrast |
| Playfair Display | **Display, Heading** | Sourced: "well suited for titling and headlines", a "Display (large size) design". Its publisher names Georgia/Gelasio for body. Not Text |
| Fraunces | **Display, Heading** (at high optical size) | Sourced: "a display … soft-serif typeface". Effectively two faces: contrast 2.6 at opsz 14 to 11.8 at opsz 144. Not Text |
| Inter Tight | **Display, Heading** | Sourced: "for display usage". Spacing tightened by design. Not Text |
| Source Sans 3 | **UI, Text** | UI sourced ("work well in user interfaces"); Text inferred |
| Space Grotesk | **Heading; short Text and UI** | Sourced only as "improved readability at non-display sizes"; long Text inferred |
| JetBrains Mono | **Code** | Sourced: for developers. Monospaced |
| Outfit | **Display, Heading** | **Inferred only.** The publisher gives no typographic-use statement |

Only three candidate Text faces exist (Bitter, Source Sans 3, Space Grotesk), which limits how many honest pairings we can publish.

Proposed pairings (Heading face + Text face), by strength:

| # | Heading / display | Text | Why | Evidence |
|---|---|---|---|---|
| 1 | Playfair Display | Bitter | Closest x-heights of the serif pairs (0.515 and 0.532); strong contrast difference | Roles sourced, pair inferred |
| 2 | Playfair Display | Source Sans 3 | Maximum structural contrast: serif and sans | Role partly sourced, pair inferred |
| 3 | Inter Tight | Bitter | Compact sans over a roomy slab; x-heights 0.546 and 0.532 | Roles sourced, pair inferred |
| 4 | Space Grotesk | Bitter | Sans over slab. Gap 0.043 | Moderate |
| 5 | Source Sans 3 | JetBrains Mono (code) | Documentation. Set inline mono at about 0.88 of the text size to match x-heights (derived) | Roles sourced |
| 6 | Bitter | JetBrains Mono (code) | x-heights 0.532 and 0.550; mono at about 0.97 matches (derived) | Roles sourced |
| – | Fraunces | Source Sans 3 | High-contrast display over a low-contrast sans | Weaker; role inferred |
| – | Outfit | Bitter / Source Sans 3 | Outfit has no sourced role, and gaps differ (0.057 with Bitter, 0.011 with Source Sans 3) | Weak; Outfit with Source Sans 3 risks looking too similar |

Publish 1 to 6 first. **Do not publish:** Playfair Display with Fraunces (two display serifs competing); any pairing with Inter Tight, Playfair Display, Fraunces or Outfit as the Text face; JetBrains Mono as anything but Code; Outfit with Space Grotesk or Inter Tight (three overlapping sans).

## 10. Proposed content model

Replaces the current `pairings: [{ slug, reason }]`:

```yaml
roles: [display, heading]           # roles THIS typeface is approved for; closed vocabulary
roleBasis: sourced                  # sourced | inferred, with a source URL
pairings:
  - with: bitter
    heading: self                   # which face is Display/Heading
    text: other                     # which face is Text; there is no swap
    relation: editorial             # same-family | superfamily | same-designer | companion | editorial
    reason: shared-structure        # from the small controlled set in §4
    note: One sentence, written by an editor.
    sample:                         # written per pairing by an editor (decided)
      heading: A short headline in the heading face
      text: A paragraph or two in the text face, showing how the pair reads together.
    basis: principle                # principle | convention | trend (with year)
    evidence: []                    # Fonts In Use entries naming both faces
```

Validation: a pairing may not put a typeface in a role it isn't approved for (§3 rules 1 to 3), and needs a reason.

### Sample text (implemented)

Each pairing's headline and paragraph are specimen copy written by us, in the mood of the faces: a literary line for Playfair Display, a warm kitchen one for Fraunces, product text for Inter Tight, and so on. The moods are our reading, not sourced, and the copy makes no factual claims.

### Pairing score (implemented)

Each typeface page shows its best three pairings, best first, and tucks the rest away. The score is **ours**, a rule of thumb out of 9, and the page says so. The thresholds are editorial choices (§7).

| Factor | Points | Rule |
|---|---|---|
| Roles are evidenced | 0–4 | 2 for each face whose role is sourced, 1 if inferred, 0 if not approved |
| Structural contrast | 0–3 | 3 serif against sans; 1 two different serifs, or two different sans; 0 the same class or an untagged class. A code face against a text face gets 2 |
| Matching x-height | 0–2 | 2 if the gap is 0.02 em or less, 1 if 0.05 or less, else 0. Measured at the font's default instance |

Ties go to the pairing with sourced roles, then to the partner's name. Known limit: Fraunces' x-height is measured at its default optical size (9), but it is used at display sizes, where it is smaller (0.434 at opsz 144, per research note 07).

## 11. Decisions for the editor

1. Approve the role table (§9), especially Outfit (inferred only) and Space Grotesk (long Text inferred).
2. Approve pairings 1 to 6, and reject or amend any.
3. Confirm "one face for Display and Heading, one for Text" as the grouping.
4. ~~Preview text.~~ Decided: **one written per pairing.** Each pairing carries an editor-written headline and paragraph (`sample` in §10), so the preview shows that pair's intended use. A pairing without its own sample is not published.
5. Decide whether the pairing page also shows the x-height numbers and the `font-size-adjust` correction.

## 12. Known gaps in the research

- No source gives a numeric x-height or weight threshold.
- Robin Williams, Bringhurst, Hische and Tim Brown were not directly readable; they appear only second-hand.
- Typewolf's own pairing reasoning is paywalled. Google Fonts Knowledge was JS-rendered for some agents.
- Foundry guidance came mainly from Klim and Commercial Type. Other foundries returned errors.
- Several papers were read by abstract only; the BDA live page returned 404 and an archive copy was used.
- The Fonts In Use sample is 14 entries and skewed to recent work; some tallies include the agent's own classification labels, marked in note 04.
- Nothing was rendered side by side, so every "looks good" statement is inference.

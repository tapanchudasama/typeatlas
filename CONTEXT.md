# Typeatlas

An independent typography discovery, research and experimentation platform: a place to find typefaces, learn their history, see them used in the real world, and test them before use. It does not sell fonts itself.

## Language

### Type objects

**Typeface**:
A type design as a whole (e.g. a named design by a Designer). Its page is the **typeface page**, shown with a number ("Typeface No. 014").
_Avoid_: Font (for the design), font family, plate (visitor-facing; "plate" survives only in internal code names)

**Family**:
A set of related styles distributed together. A Typeface may ship as more than one Family (e.g. Text, Mono).
_Avoid_: Typeface (when meaning a distribution unit)

**Font**:
One concrete style instance or file within a Family (e.g. a weight and slant).
_Avoid_: Typeface, family

**Designer**:
The person who authored a Typeface. Related to Typefaces many-to-many.
_Avoid_: Creator, author

**Foundry**:
The publisher that releases and licenses a Typeface. Related to Typefaces many-to-many, separate from Designer.
_Avoid_: Vendor, publisher, brand

### Product surfaces

**Explore**:
One of the three destinations (Explore, Fieldnotes, Playground) and the homepage: discovering Typefaces through the Index, Collections and the A–Z Atlas.

**Index**:
The Characteristic-based lookup within Explore, where Typefaces are filtered by visual attributes.
_Avoid_: Search, filters, browse

**Atlas**:
The A–Z directory of every Typeface, Designer and Foundry.
_Avoid_: Catalogue, directory, list

**Fieldnotes**:
The visual record of typography found in the world, shown as photographs with credit and a short observation, published as monthly Issues. Replaces the earlier plan for long-form articles ("Stories").
_Avoid_: Stories, articles, blog, gallery

**Issue**:
One month's set of Fieldnotes. It is shown on the Fieldnotes page from the 1st of its month until the next Issue comes out, then it moves to the Archive. Issues are numbered from the first.
_Avoid_: Edition, volume, week

**Archive** (of Fieldnotes):
Every past Issue, newest first, on one page.

**Playground**:
The surface for testing Fonts with custom text, controls, comparison and realistic contexts. It uses catalogue Fonts, and a visitor's own font file can be previewed in the browser only; it is never uploaded.

**Anatomy**:
One glyph of a Typeface drawn large on its Typeface page, with its parts named, sourced and, where placed, called out on the outline. Formerly the homepage's Letter of the Week, which was retired.
_Avoid_: Letter of the Week

**Collection**:
A curated set of Typefaces inside Explore, built only from what the catalogue really holds. Not a separate section.

### Imagery

**Fieldnote**:
One real-world appearance of typography, shown as one or more photographs, each with photographer, licence and source. It names a Typeface only when a source verifies it for that object.
_Avoid_: Post, entry, sighting

**Usage**:
A Fieldnote whose Typeface is verified and in the catalogue. It is shown on that Typeface's page.
_Avoid_: Example, case study, sighting

**Mockup**:
A generated or composed scene, always labelled as a concept. Never counted as a Usage.
_Avoid_: Usage, photo

### Metadata

**Characteristic**:
A searchable visual attribute of a Typeface, either extracted from the font file (objective) or tagged from a controlled vocabulary (perceptual, e.g. single-storey `a`).
_Avoid_: Tag, attribute, feature (reserved for OpenType)

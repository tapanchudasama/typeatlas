# Typeatlas

An independent typography discovery, research and experimentation platform: a place to find typefaces, learn their history, see them used in the real world, and test them before use. It does not sell fonts itself.

## Language

### Type objects

**Typeface**:
A type design as a whole (e.g. a named design by a Designer), and the subject of a profile page.
_Avoid_: Font (for the design), font family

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
The surface for discovering Typefaces by specimen, category, characteristic or Collection.

**Index**:
The Characteristic-based lookup within Explore, where Typefaces are filtered by visual attributes.
_Avoid_: Search, filters, browse

**Atlas**:
The A–Z directory of every Typeface, Designer and Foundry.
_Avoid_: Catalogue, directory, list

**Stories**:
The editorial surface: histories, interviews, anatomy, comparisons and real-world applications.

**Playground**:
The surface for testing catalogue Fonts with custom text, controls and realistic contexts. Only Fonts hosted by Typeatlas can be tested.

**Plate**:
The profile page of a single Typeface, numbered in the atlas.
_Avoid_: Font page, product page, detail page

**Letter of the Week**:
A weekly editorial feature on one glyph of one Typeface, annotated with its anatomy. It leads the homepage.
_Avoid_: Specimen of the Week, featured font

**Collection**:
A saved or curated set of Typefaces or comparisons.

### Imagery

**Usage**:
A real-world appearance of a Typeface (photo or work), with credit, source link and a verified Typeface identification. The only kind of image shown as "Type in the Wild".
_Avoid_: Example, case study, sighting

**Mockup**:
A generated or composed scene, always labelled as a concept. Never counted as a Usage.
_Avoid_: Usage, photo

### Metadata

**Characteristic**:
A searchable visual attribute of a Typeface, either extracted from the font file (objective) or tagged from a controlled vocabulary (perceptual, e.g. single-storey `a`).
_Avoid_: Tag, attribute, feature (reserved for OpenType)

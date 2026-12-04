# No accounts, no font uploads, and content lives in the repo

Typeatlas has no user accounts, no user-uploaded fonts, no admin UI and no public submissions in v1. Every font in the Playground is hosted by us under an open licence, so we never store or redistribute files we don't control. Saved comparisons live in the browser and are shareable by URL (they only need font IDs and settings). The catalogue and editorial content are authored as files in the repo (MDX, YAML or JSON) and seeded into Postgres, which serves Explore search and the font and image delivery.

## Consequences

- Visitors can't test a font they already own or a commercial one we don't host. Paid fonts need Foundry agreements before they can enter the Playground.
- Publishing requires git, so a non-technical editor can't publish. An admin or submission flow can be added later without changing the data model.
- This deliberately drops "upload local font files" from the original product brief.

## Amendment (December 2026): local font preview in the Playground

The Playground can open a font file from the visitor's own device. The file is read and rendered in the browser with the `FontFace` API, and its variable axes are read in the browser from the `fvar` table (TrueType and OpenType only; WOFF and WOFF2 are compressed and show no axis controls). Nothing is uploaded, stored or included in share links. This reverses only the "upload local font files" exclusion above, and only for in-browser preview; there are still no server uploads or accounts.


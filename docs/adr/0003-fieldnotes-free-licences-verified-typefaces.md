# Fieldnotes replace Stories: free-licensed photographs, typefaces named only when verified

Typeatlas's editorial surface is Fieldnotes, an image-first archive of typography in the world, and not long-form articles. Stories shipped for one day and were removed: the writing was the weakest part of the site and the easiest to get wrong, while photographs of real signs, covers and posters are the content people come for.

Two rules keep the archive credible.

**Images must be free to republish.** Every image carries photographer, licence and a source link. The licence must be one of: public domain, CC0, CC BY or CC BY-SA (versions 2.0 to 4.0). Non-commercial and no-derivative licences are refused, because we crop and republish. Images that are only publicly viewable are not free to redistribute and are not used. Launch images come from Wikimedia Commons, whose API supplies the licence and attribution (`pnpm fieldnote:import`). Photographs we take ourselves, or that contributors license to us, use the same record.

**A typeface is named only when a source names it for that object.** Never from looking at a photograph, and never from a model's guess. A Fieldnote without a verification link is shown as "Typeface not identified". A Fieldnote whose typeface is verified and in our catalogue becomes that typeface's Usage.

## Consequences

- Fewer, better entries. Some categories (Digital Interfaces) start empty because free-licensed screenshots are rare. They show an empty state, not filler.
- Most entries launch unidentified. That is intentional.
- The seed refuses an entry whose image is missing or whose size differs from the record, whose typeface is not in the catalogue, or whose related entry does not exist.
- The old per-typeface `usage` field is removed. Fieldnotes are the only source of Usage.
- `/stories` redirects to `/fieldnotes`.
- Fieldnotes come out as monthly Issues. `/fieldnotes` shows the current Issue as one free-flowing page with no filters or paging; past Issues are on `/fieldnotes/archive`. A future Issue is hidden everywhere (its entries 404) until the 1st of its month, so the next Issue can be prepared in advance and appears without a redeploy.

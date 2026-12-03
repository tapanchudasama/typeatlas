# Adding a Story

A Story is a Markdown file in `content/stories/`. The repo is the source of truth (ADR 0002); `pnpm db:seed` copies it into the database.

1. Create `content/stories/<slug>.md`:

   ```markdown
   ---
   slug: fraunces-at-two-sizes          # lowercase, digits and hyphens; becomes /stories/<slug>
   title: Fraunces at two sizes
   standfirst: One sentence that sets the story up.
   byline: Your Name                     # a real editor
   published: 2026-12-03                 # YYYY-MM-DD
   series: typeface-stories              # anatomy | typeface-stories | type-in-the-wild | pairing-desk
   typefaces: [fraunces]                 # featured typefaces, by slug; each must exist
   ---
   Body in Markdown. Cite every claim with a footnote.[^readme]

   ## A section

   More text.[^mdn]

   [^readme]: Undercase Type, Fraunces README, https://github.com/undercasetype/Fraunces/blob/master/README.md
   [^mdn]: MDN Web Docs, font-optical-sizing, https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-optical-sizing
   ```

2. `pnpm test` checks it. A story is refused when it has no footnotes, cites a footnote that does not exist, has a footnote nobody cites, has a footnote without an https link, is missing a front-matter field, or features an unknown typeface.
3. `pnpm db:seed` to put it in Neon, then commit and push. No redeploy is needed.

Writing rules: primary sources first (the designer's or foundry's own pages and repositories). Write in your own words; quote exactly, and only from the original. If a fact cannot be sourced, leave it out. Raw HTML in the Markdown is not rendered.

The story appears in /stories (newest first), at /stories/<slug>, and on the page of every typeface it features.

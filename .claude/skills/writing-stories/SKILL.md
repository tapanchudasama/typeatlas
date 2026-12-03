---
name: writing-stories
description: Write, edit or rewrite a Typeatlas Story, the site's editorial articles in content/stories/*.md, in the house voice, with every claim sourced. Use this whenever the user asks to write, draft, add, research, edit, fix the tone of, or fact-check a story, article, essay, feature or post for Typeatlas, or says things like "write something about Fraunces", "a piece on the ear of the g", "Pairing Desk story", "Anatomy of Type entry", "this story sounds like AI", even if they don't say the word "story". Not for the short Story paragraphs inside a typeface's YAML file, Letter of the Week notes, or pairing sample text.
---

# Writing a Typeatlas Story

A Story is a Markdown file in `content/stories/<slug>.md`, shown at `/stories/<slug>` and on the page of every typeface it features. The file format and validation rules are in `docs/stories.md`.

Two things make a Typeatlas story worth reading: **it sounds like a person who knows type, not like a machine**, and **nothing in it is made up**. The user has pushed back on AI-sounding copy on this site more than once, so tone is the part to get right. Sourcing is the floor that makes the tone believable: a confident voice is only earned when every fact behind it is checked.

## The voice

**A well-read type designer explaining letters to a curious friend across a desk.** Confident, specific and unhurried. Serious about the subject without being solemn. No humour: no jokes, wordplay or winks at the reader. The interest comes from what the letters do, not from the writing performing. British spelling.

Read `references/tone.md` before writing. It holds the principles with their reasons, the stance for each series, before-and-after rewrites, a model paragraph per series and the read-aloud check. The short version:

- **Point at the letter.** Describe what a reader can see: where a stroke thickens, which letters lean, how wide the n is. Specific description is what makes the rest trustworthy.
- **Plain words, each term defined once** in a clause the first time it appears.
- **Vary sentence length.** One long sentence carrying detail, one short one landing the point. Most under 30 words.
- **Facts flat, opinions owned.** Sourced facts are stated plainly with a footnote. Our judgement says "we".
- **Open on something concrete** (a letter, a measurement, a dated fact), **end on substance** (a fact or a practical point, never a summary or a moral).
- **Earn every adjective.** Replace "beautiful", "elegant", "versatile" with what the face actually does.

Stance by series: `anatomy` is a patient teacher; `typeface-stories` a biographer who follows the sources and says where they are silent; `type-in-the-wild` a field reporter who credits everything; `pairing-desk` an editor with a view, reasoned from `docs/font-pairing.md`.

## Workflow

### 1. Settle the angle

One idea the reader takes away, in a sentence. "Fraunces changes shape as it grows" works; "everything about Fraunces" does not. Pick the series and the featured typefaces (slugs from `content/typefaces/`).

### 2. Gather the facts

The voice can only be confident about what is checked, so research comes before writing:

- Prefer primary sources: the typeface's repository (README, FONTLOG, DESCRIPTION, METADATA in `github.com/google/fonts/tree/main/ofl/<family>` or the designer's repo), then the designer's or foundry's site, then reference docs such as MDN, then secondary sources for general definitions only.
- Fetch raw text so quotes are exact: `curl -sL https://raw.githubusercontent.com/<owner>/<repo>/<branch>/<path>`, saved under `/tmp/story-sources/<slug>/`. A summarising fetch tool paraphrases; never quote from one.
- Measure numbers about our fonts from the files: `node .claude/skills/writing-stories/scripts/measure.cjs "public/fonts/<dir>/<file>.ttf" opsz=9,wght=400` prints x-height, cap height and n and o widths per em.
- Keep a list: claim, the source sentence it rests on, URL. Anything without a line in that list stays out.
- Never claim a face is "dyslexia-friendly", "more readable on screen" or "better for print", or invent a numeric threshold (`docs/font-pairing.md` §7).

### 3. Write

Front matter (`slug`, `title`, `standfirst`, `byline`, `published`, `series`, `typefaces`), then the body with `[^key]` footnote references and lines like `[^key]: Publisher, title, https://…`. The byline is a real editor; if the user hasn't named one, use `Typeatlas` and ask. 300 to 900 words, two to four `##` sections.

The title and standfirst follow the voice too: the title names the subject plainly ("Fraunces at two sizes"), the standfirst says in one sentence what the reader will learn.

### 4. Check the tone, then the facts

```bash
python3 .claude/skills/writing-stories/scripts/tone_lint.py content/stories/<slug>.md
python3 .claude/skills/writing-stories/scripts/check_quotes.py content/stories/<slug>.md /tmp/story-sources/<slug>
pnpm vitest run tests/content/story.test.ts tests/db/stories.test.ts
```

`tone_lint.py` flags the countable tells: banned words, em dashes, "not X, it's Y", rhetorical questions, stock openers and closers, adjective triads, long sentences and American spelling. Fix each one by rewriting the sentence, not by swapping a synonym in. The script cannot hear the voice, so then do the read-aloud check in `references/tone.md` §7 and rewrite any sentence that fails it.

`check_quotes.py` confirms each quotation appears word for word in a saved source. Then run `pnpm test`.

Preview with `DATABASE_URL= pnpm dev` and open `http://127.0.0.1:3000/stories/<slug>` (without the empty `DATABASE_URL`, dev reads Neon, which won't have the story yet).

### 5. Hand over

Tell the user briefly: the angle and file path; a table of claims and sources, marking quotes checked word for word and measurements run; anything left out for lack of a source; whether the byline needs their name. Don't seed, commit or push unless asked; seeding writes to the production database.

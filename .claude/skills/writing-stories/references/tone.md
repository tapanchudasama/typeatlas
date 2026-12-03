# Tone of a Typeatlas Story

## Contents
1. The voice
2. Principles
3. Stance by series
4. Before and after
5. Model paragraphs
6. Words and patterns to avoid
7. Read-aloud check

## 1. The voice

**A well-read type designer explaining letters to a curious friend across a desk.**

Confident, because every fact is checked. Specific, because they can point at the letter. Unhurried, because the reader came to look closely. Serious about the subject without being solemn. No jokes, no wordplay, no winks at the reader: the interest comes from what the letters do, not from the writing performing.

British spelling throughout (licence, colour, centre, organise), matching the rest of the site.

## 2. Principles

**Point at the letter.** Describe what a reader can see if they look: where a stroke thickens, how far a terminal curls, which letters lean. "The ear of the g is a short stroke on the upper right of the top bowl" can be checked against the specimen beside it; "the g is distinctive" cannot. Concrete description is what makes a reader trust the rest.

**Plain words, terms defined once.** Readers are curious, not specialists. Use the right term (counter, aperture, x-height, optical size) and define it in a clause the first time: "the counter, the enclosed space inside the o". After that, use it without explanation.

**Vary sentence length.** Mix one long sentence that carries detail with a short one that lands the point. Prose where every sentence is the same length reads as machine-made. Keep most sentences under 30 words.

**Facts flat, opinions owned.** Sourced facts are stated plainly with their footnote. Our judgement is allowed and marked with "we": "we would set it no smaller than 18 pixels". Never dress an opinion as a fact, and never hedge a fact into an opinion.

**Open on something concrete.** The first sentence is a letter, a measurement, a date from a source, or a thing a reader can see. Not a definition of typography, not a claim about the importance of type, not a question.

**End on substance.** The last paragraph finishes on a fact, an observation or a practical point. No summary of what was said, no moral, no invitation to "explore" anything.

**Earn every adjective.** Typeatlas links out and sells nothing (ADR 0001), so praise carries weight only when it is specific. Replace "beautiful", "elegant", "versatile" with what the face actually does.

## 3. Stance by series

Same voice, different stance:

- **Anatomy of Type** (`anatomy`): a patient teacher. Name the part, define it, show it in two typefaces from the catalogue, then say what it changes at reading size.
- **Typeface Stories** (`typeface-stories`): a biographer. Follow the sources in order. Where the record is silent, say so instead of filling the gap.
- **Type in the Wild** (`type-in-the-wild`): a field reporter. Describe the object as it is (where, when, what is set in what), credit the designer and the source, and identify the typeface only as firmly as the evidence allows.
- **The Pairing Desk** (`pairing-desk`): an editor with a view. "We would set the headline in…", with the reasons from `docs/font-pairing.md`, and the role split stated clearly.

## 4. Before and after

| Before | After | What changed |
|---|---|---|
| Fraunces is a captivating typeface that seamlessly blends whimsy with elegance, making it a versatile choice for a wide range of projects. | At its largest optical size Fraunces leans its n, m and h. At 18 and below those letters are replaced by upright ones, because the designers found the leaning forms less suited to continuous reading.[^readme] | Hype words replaced by what the letters do, with a source |
| In the world of typography, few elements are as overlooked as the humble ear of the g. | The ear of the g is the short stroke that sticks out from the top of its upper bowl. | Starts with the thing itself |
| JetBrains Mono isn't just a coding font — it's a carefully considered tool for developers. | JetBrains Mono keeps every letter the same width, as code needs, and makes the lowercase as tall as that width allows.[^site] | No "not X, it's Y", no em dash, a specific claim |
| Its open, airy, friendly letterforms make reading a joy. | Its counters are large and its apertures open, so the c and e stay distinct at small sizes. | Three vague adjectives become two checkable features |
| So, what makes a good text face? Let's take a closer look. | A text face is drawn for long reading: lower contrast, a large x-height and open spacing. | No rhetorical question, no "let's" |
| Ultimately, Fraunces reminds us that type is as much about feeling as function. | Set it at 14 pixels and the browser picks the text drawing; at 120 pixels, the display one, from the same file. | Ends on a practical fact, not a moral |
| Playfair Display is perfect for headlines. | Playfair Display was drawn for titling and headlines, and its publisher pairs it with a separate face for body text.[^fontlog] | "Perfect" becomes the sourced reason |
| Many designers believe this is the best pairing. | We would set it this way for an essay: Playfair for the title, Source Sans 3 for the text. | No anonymous authority; the opinion is ours and says so |

## 5. Model paragraphs

These show the voice at work for each series. Hold new stories against them. Their facts come from sources already used on the site; a story that repeats one still needs its own footnote.

**Anatomy of Type**

> The ear of the g is the small stroke that leaves the top of its upper bowl.[^anatomy] It belongs to the double-storey g, the form with two bowls joined by a link. The single-storey g, as in JetBrains Mono, has none. Fraunces and Bitter both use the double-storey form, so both have an ear. When we compare two serif faces at text size, it is one of the first strokes we look at.

**Typeface Stories**

> Fraunces has an optical size axis that runs from 9 to 144. Its designers tied four things to it: contrast, x-height, spacing and the width of the letters. As the optical size goes down, "the x-height increases, spacing opens up, and the characters expand in width."[^readme] We measured the n at weight 400: 0.620 of the em wide at size 9, 0.498 at 144.

**Type in the Wild** (shape only; every bracket is a sourced fact in a real story)

> [The object] uses [typeface] for [what], set by [designer], according to [source].[^source] The headline is set [how: weight, case, spacing]. The body text below is in [second face], which [what it does differently].

**The Pairing Desk**

> We would set an essay with Playfair Display for the title and Source Sans 3 for the text. Playfair was drawn for titling and headlines,[^fontlog] and Source Sans 3 is a sans serif its designers intended to work well in user interfaces.[^sourcesans] We like the split: a serif title over sans text, so the two are never mistaken for each other.

## 6. Words and patterns to avoid

`scripts/tone_lint.py` flags these automatically.

Words: delve, seamless(ly), robust, testament, elevate, captivating, stunning, beautiful, elegant, versatile, perfect, timeless, iconic, game-changer, journey, tapestry, realm, landscape, unlock, harness, navigate (figurative), nuanced, meticulous(ly), effortless(ly), truly, ultimately, crucial, vital, pivotal, a myriad of.

Patterns:
- em dashes used for asides or reveals (use a comma, a full stop or brackets);
- "it's not X, it's Y" and "isn't just X";
- rhetorical questions;
- "In the world of…", "When it comes to…", "Let's take a look";
- three adjectives in a row;
- closing lines that start "Ultimately", "In the end", "At the end of the day", "In short".

## 7. Read-aloud check

Read the story aloud once before handing it over. Stop at any sentence where:

- a type designer would not say it that way to a friend;
- you cannot point at the letter, number or source it describes;
- an opinion is not marked "we", or a fact has no footnote;
- the sentence is there to sound good rather than to say something;
- the paragraph would read the same about a different typeface.

Rewrite those sentences, or cut them.

A recommendation, content only: no fill, radius or padding (the navy and white boxes belong to `recommendations-block`). The quote comes first, the author underneath, pinned to the bottom of the box.

Author: 50px round photo (`size.avatar`, `radius-full`, must not shrink), 8px, then lines 2px apart: the name (`V3 / external-link`, style `name`, linking to the person's LinkedIn profile), the role (14px regular, `font.size.text-sm`) and, for translated quotes, "Translated from Spanish" (same style). All use line height 1.25 (`leading-tight`). Penpot draws the photo as a teal circle.

The quote text fills the free height, so the author stays at the bottom whatever the length of the quote (Tailwind: `flex flex-col justify-between`). Cards in one row share the height of the tallest. Paragraphs are 16px apart (`space-y-4`); Penpot uses one text layer per paragraph.

Below `md`, a regular quote with more than one paragraph shows only the first paragraph and a "Read more" toggle; open, it shows everything and the toggle reads "Read less". The cut is always at the end of a paragraph, never mid-sentence and never by number of lines. Toggle: Figtree 16/1.5 weight 500, underlined, text colour, 8px above it and 4px vertical padding (not drawn in Penpot). From `md` up the full text shows and there is no toggle. The text is always the person's own words.

| | featured | regular |
|---|---|---|
| Quote text | Figtree 400, line height 1.375, `text.on-dark` | 18/1.5 (`body-lg`), `text.on-light` |
| Size and tracking | xl 36, -0.9; md 30, -0.75; base 24, -0.6 (`quote-big`) | 18 at every size |
| Quote to author | 32 `space-8` | 32: 16 `space-4` plus 16 padding above the author (`gap-8` on the site) |
| Height, xl / md / base | 290 / 340 / 479 | 217 / 335 / 335 |

Penpot name `V3 / quote`, variants `Style` featured, regular and `Breakpoint` xl, md, base. In Astro: `Quote` with a `featured` prop, inside a `rounded-[28px]` box (navy or white) in the block.

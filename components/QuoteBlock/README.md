Full-width coral block (`surface.quote`) that holds one short quote taken from a recommendation. Made of: the section arrow (root `arrow`, mint, centred on the top edge), two decorative quotation marks behind the text, and the text column, centred. The marks are the SVG `assets/icons/quote-mark.svg` (the “ glyph of Playfair Display SC Bold drawn as a path, so the font is not loaded): an opening mark at the top left and the same mark rotated 180 degrees at the bottom right, in `color.mint` at 30% opacity (`opacity-30`). The author of the Home quote is Jordi Pallarés.

| Breakpoint | Quote | Column | Marks | Mark position (side / past the edge) | Height |
|---|---|---|---|---|---|
| 2xl | 36 `font.size.quote-big` | 896 | 288 (`w-72`) | 24 outside the 1280 container / 16 | 320 |
| xl | 36 | 896 (`max-w-4xl`) | 288 | 40 / 16 | 320 |
| lg | 30 `font.size.quote-big-md` | 768 (`max-w-3xl`) | 224 (`w-56`) | 40 / 12 | 306 |
| md | 30 | 640 (`max-w-160`) | 192 (`w-48`) | 40 / 12 | 344 |
| base | 24 `font.size.quote-big-base` | 326 | 128 (`w-32`) | 16 / 8 | 318 |

The marks go past the top and bottom edges, so the block crops them. From 1280 up they stay 24 outside the container edges and do not move to the edges of the screen.

The quote is `text.on-light`, line height 1.25. 16 below it, the author: the name (18/1.5, weight 600) and, on its own line with no gap, the role (18/1.5). The column is centred in the block; the text inside it is left-aligned. Padding 80 top and bottom (64 on phones), 32 at the sides at md and base.

In Astro the marks are two absolutely positioned inline SVGs with `aria-hidden="true"` and `pointer-events-none`, inside a `relative overflow-hidden` block, with `fill="currentColor"`. In Penpot they are two absolute children of the block with left/top and right/bottom constraints.

Content rules: the quote is a sentence or two from a real recommendation, in the person's own words, without ellipsis tricks. The author is always named. To reuse the block, change the quote, name and role, and override the arrow colour to the colour of the block above.

Penpot name `V3 / quote-block` (asset folder `V3`), variants `Breakpoint` 2xl, xl, lg, md, base. Each variant contains an instance of `arrow`.

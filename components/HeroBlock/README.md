Saffron block (`surface.hero`). Text column, top to bottom: `h1` (Familjen Grotesk bold, line height 0.9), role "with WordPress, WooCommerce, Laravel and Statamic." (24/1.25 bold, `text-2xl`), `lead` (18/1.5, opens with "I'm a senior web developer."), two buttons (root `button primary/default` and `button secondary/default`, gap 16 `space-4`) and the availability, a plain sentence (16px, weight 600): "Open to freelance, contract and full-time work." ("Open to freelance and full-time work." below `md`).

`h1` size and tracking:

| Screen | Size | Tracking |
|---|---|---|
| from 1280 (xl, 2xl) | 96 `font.size.h1` | -2.4 `font.tracking.h1` |
| 640 to 1279 | 72 `font.size.hero-md` | -1.8 `font.tracking.hero-md` |
| below 640 | 56 `font.size.hero-base` | -1.4 `font.tracking.hero-base` |

The buttons stack from 768 to 1023 (to fit the narrower column) and below 640 (at full width). Elsewhere they sit side by side.

| Breakpoint | Text column | Woodcut | Height |
|---|---|---|---|
| 2xl | 592 | 635 x 505, ends at the container edge | 631 |
| xl | 520 | 656 wide, bleeds off the right edge | 661 |
| lg | 520 | 432 wide, bleeds | 604 |
| md | 384 | 312 wide, bleeds | 695 |
| base | 326 | none | 679 |

The gap between column and woodcut is 40 (53 at 2xl, where the whole woodcut is narrower than its 648 box). The column is measured from the container's left edge, so the gap does not change with the width of the screen. The headline's capitals and the top of the woodcut start on the same line, 48 below the header (32 below 640). Bottom padding is 80 (64 below 768).

The woodcut is a blacksmith. Up to 1535 it ends on the last text line's baseline and bleeds off the right edge of the screen, cropped to cover. Below 1280 the crop favours the right side to keep the blacksmith in frame (`object-position: 75% 45%`, 72% below 1024). From 1536 it ends at the container's right edge and shows whole (`object-fit: contain`, `object-position: right top`), level with the header button. It shows from `md`: the blank source that stops the download on phones switches at `md`.

The site trims text boxes to cap height and baseline (`text-box: trim-both cap alphabetic`) and uses a column gap of 32. Penpot cannot trim, so it has no column gap: each item has a top margin of 18 to 26 instead. Do not trim the `h1`: Safari on iOS then overlaps the headline's lines. Keep `-mt-[0.2em] -mb-[0.05em] [text-box:normal]!`.

Claim animation. The `h1` reads "I forge" plus a two-line sentence that cycles through four: "solid web solutions" (default), "web apps that scale", "web shops that sell", "performant websites", then back to the first. Each holds 2 s, then the next decodes in 700 ms: characters turn from random glyphs (a to z and symbols, redrawn every 45 ms) into the final letters, roughly left to right with a little jitter. Spaces never scramble. A scrambled glyph is never wider than the letter it hides, so lines never reflow; every sentence is exactly two lines after "I forge", and the `h1` reserves the height of the tallest. Claim lines never wrap, so each line of a new sentence must fit 296 wide at 56 (a 360 phone). It pauses while off screen or while the tab is hidden (the current sentence shows settled). With `prefers-reduced-motion` there is no cycling and only the first sentence shows. Screen readers always read "I forge solid web solutions" (the animated text is `aria-hidden`). Penpot shows this on the board `spec / hero claim animation`, page "04 v2. Components".

Penpot name `V3 / hero-block` (asset folder `V3`), variants `Breakpoint` 2xl, xl, lg, md, base.

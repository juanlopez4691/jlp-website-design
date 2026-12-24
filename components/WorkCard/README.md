Project card, content only: no fill, border, radius or padding. In `V3 / work-block` each card instance sits in a wrapper board owned by the block (`card` or `outline card`, 32 padding, see the work-block README), which sets the width. The height follows the content. Parts 16 apart.

Variants `Type`:

- primary: ink text on the mint `card`. Head: client name (14/1.5, weight 600, `font.size.text-sm`) then a result headline (Familjen Grotesk 30/1.25 bold, tracking -0.75, `font.size.text-3xl`), 4 apart. Then the title (20/1.25 bold), the description (18/1.625) and up to four `pill` chips, 8 apart (unused ones hidden).
- secondary ("More work"): mint text on the `outline card`. Head: client name then title (24/1.25 bold), 4 apart. Then the description and the chips.

The gap between text and chips is never smaller than the gap between heading and text. Chips stay pinned to the bottom, 32px from the card's edge, and cards in a row take the height of the tallest one. After a copy change in Penpot, see "What Penpot cannot draw" in the main README.

Penpot name `V3 / work-card`, variants `Type` primary, secondary; no `Breakpoint`. In Astro: `WorkCard` with a `type` prop. For the wide featured cards see `work-card-featured`.

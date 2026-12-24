Wide work card for `V3 / work-block`: a result panel and a body panel, content only. The block wraps each instance in a `featured card` board (mint fill, `radius-48` on the top-right and bottom-left corners, clips its content, no padding), which sets the width. The height follows the content. The two panels keep their own padding.

- Result panel: fill `color.saffron` or `color.coral` (part of the card content). Client name (14px, weight 600), then the result (Familjen Grotesk bold, line height 1, tracking -0.025em). Row layouts: padding 40 `space-10` on top and 32 elsewhere, client line height 24, no gap, result 48px (`font.size.text-5xl`, tracking -1.2). The top padding and line height put the client on the baseline of the title and the first line of the result on the baseline of the description. Stacked: padding 32, gap 2, result 36px (`font.size.text-4xl`, tracking -0.9).
- Body panel: padding 32. Title (24/1.25 bold, `font.size.h3-card`) and description (18/1.625), then the chips at the bottom (`pill`, 8 apart). Gap 24 in the row layouts, 16 stacked.

The block picks the layout by breakpoint: row and row-reversed from `lg`, stacked at `md` and `base`.

| Breakpoint | Size |
|---|---|
| 2xl | 1280 x 226 |
| xl | 1152 x 226 |
| lg | 960 x 255 |
| md | 704 x 333 |
| base | 326 x 520 |

These are the heights with the current copy, not fixed values. In the row layouts the body panel sets the height and the result panel stretches to it.

Penpot name `V3 / work-card-featured`, variants `Layout` row (result left, columns 5fr / 7fr), row-reversed (body left, 7fr / 5fr), stacked (result on top) and `Color` saffron, coral.

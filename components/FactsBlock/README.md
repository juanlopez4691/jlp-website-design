Navy block (`surface.stack`), padding 40 (`space-10`) top and bottom, with two `V2 / figure`s (number and label: "25+ years of experience", "15+ companies since 2021") and three `V3 / fact`s: Core stack (PHP, Laravel, Statamic, WordPress, WooCommerce), Based in (Barcelona area, Spain) and Languages (Spanish, Catalan, English). The figure number is 72 with line height 58 (`leading-14.5`) from `md` up, and 60 with line height 48 (`leading-12`) on phones. Fact labels are 14px, weight 600, saffron (`text.accent-on-dark`), sentence case. All items are top-aligned.

| Breakpoint | Layout | Gap (across / down) | Height |
|---|---|---|---|
| 2xl | one row: 159, 179, 281, 188, 281 | 48 `space-12` | 171 |
| xl | one row: 159, 179, 233, 156, 233 | 48 | 171 |
| lg | three columns of 304 | 24 / 32 | 265 |
| md | two columns of 340 | 24 / 32 | 388 |
| base | two columns of 151 | 24 / 32 | 490 |

The one row is the CSS grid `max-content max-content 3fr 2fr 3fr`. At lg, row 1 holds the figures and Core stack, row 2 Based in and Languages. No item has a fixed height. From 768 to 1023 the two columns fill the container, aligned left with the logo and the hero text.

Penpot name `V3 / facts-block` (asset folder `V3`), variants `Breakpoint` 2xl, xl, lg, md, base.

Mint block with a `V3 / section-header` ("How I can help"), six `V3 / service-card`s and the section arrow (root `arrow`) on top. Padding 80 (64 on phones); 48 (`space-12`) from header to cards; grid gap 24 (`space-6`). No card has a fixed height; cards in a row share the height of the tallest.

| Breakpoint | Cards | Height |
|---|---|---|
| 2xl | three columns of 411 | 647 |
| xl | three columns of 368 | 701 |
| lg | three columns of 304 | 746 |
| md | two columns of 340 | 931 |
| base | slider | 731 |

Order and colour: WordPress (saffron), Laravel and Statamic (coral), Migrations (teal), Performance (teal), APIs and integrations (saffron), Maintenance and support (coral).

Below `md` the cards are a slider of two rows, filled column by column (WordPress over Laravel and Statamic, then Migrations over Performance, then APIs and integrations over Maintenance and support), gap 20 across and down, each row as tall as its tallest card, with `V2 / slider-dots` (on-light, 3 at 390) 16 below. One column in view up to 619, two from 620; the behaviour is in `components/SliderDots/README.md`.

Penpot name `V3 / services-block` (asset folder `V3`), variants `Breakpoint` 2xl, xl, lg, md, base.

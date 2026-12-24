Saffron block with a `V3 / section-header` ("What people say about me"), the featured `V3 / quote` in a navy box (`radius-28`) above a grid of four regular `V3 / quote`s in white boxes (`radius-28`), a "Read them all on LinkedIn" link (`V3 / external-link`, style `text`) at the bottom right, and the section arrow (root `arrow`) on top. Padding 80 (64 on phones); 48 from header to quotes; 24 between featured box, grid and link; grid gap 24.

| Breakpoint | Grid | Featured padding | Featured text | Regular padding | Height |
|---|---|---|---|---|---|
| 2xl | two columns | 48 | 36 | 32 | 1355 |
| xl | two columns | 48 | 36 | 32 | 1382 |
| lg | two columns of 468 | 48 | 30 | 32 | 1419 |
| md | two columns of 340 | 32 | 30 | 32 | 1678 |
| base | slider | 24 | 24 | 24 | 1292 |

The featured quote's author is Carlos Alberto García de la Calera Dassi; one of the regular recommendations is by Jordi Pallarés. The role and "Translated from Spanish" go on separate lines. The author photo shows at every breakpoint. No box has a fixed height: it follows its content, and boxes in a row share the height of the tallest.

Below `md` the regular quotes are a slider with gap 20 and `V2 / slider-dots` (on-light, 4 at 390) 16 below; the featured box stays above it, full width, and the LinkedIn link goes 24 below the dots. One card in view up to 679, two from 680; the behaviour is in `components/SliderDots/README.md`. Below `md` a regular quote with more than one paragraph shows only the first, then "Read more" (see `quote`).

Penpot name `V3 / recommendations-block` (asset folder `V3`), variants `Breakpoint` 2xl, xl, lg, md, base.

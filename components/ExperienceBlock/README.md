Mint block with a `V3 / section-header` ("25+ years building for the web") and five `V3 / job-row`s drawn as a git log, newest first, with the section arrow (root `arrow`) on top. Padding 80 (64 on phones); 48 from header to list. Date pills are 14px with line height 16 (`leading-4`), 32 tall.

From `md` up the log is vertical: the rows keep the 176 date column at 2xl, xl, lg and md, 24 from the text.

Below `md` it is a horizontal timeline slider: each job is as wide as the container (326 at 390, so 12 of the next one shows), gap 20, the same as the card sliders, with `V2 / slider-dots` (on-light, 5 at 390) 16 below. One job in view up to 679, two from 680. The behaviour is in `components/SliderDots/README.md`.

Heights: 2xl 954, xl 1008, lg 996, md 1104, base 609.

Penpot name `V3 / experience-block` (asset folder `V3`), variants `Breakpoint` 2xl, xl, lg, md, base.

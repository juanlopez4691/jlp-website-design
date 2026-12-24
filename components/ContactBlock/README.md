Teal block (`surface.work`) meant to be reused on other pages, with the section arrow (root `arrow`) on top. Content: title ("Let's talk about what you're building."), the address in `mail` (saffron), two buttons (Email me: root `button primary-on-dark/default`, saffron fill; LinkedIn: root `button secondary-on-dark/default`, mint outline) and one line of text (16px, "I reply in Spanish, Catalan or English."). Props: title, address, buttons, note. Padding 80 (64 on phones). Title to address 16, buttons 40 below the address, note 16 below the buttons.

| Breakpoint | Title | Title width | Address | Height |
|---|---|---|---|---|
| 2xl | 60 | 620 | 72 | 498 |
| xl | 60 | 620 | 72 | 498 |
| lg | 48 | 496 | 48 | 450 |
| md | 48 | 496 | 48 | 450 |
| base | 36 | full | 30 | 440 |

The title wraps after "what". Buttons side by side from `md` up (gap 16), stacked at full width on phones.

Background: the gentleman with two telephones engraving (see Imagery in the README), dark line on transparent, 628 x 595, anchored to the right: at 2xl and xl its right edge is the container's (64 short of the block edge at xl), at lg and md it is the block edge. It reads as low contrast because the block is dark teal, so the image has no opacity. Shown from `md`, hidden on phones.

Penpot name `V3 / contact-block` (asset folder `V3`), variants `Breakpoint` 2xl, xl, lg, md, base.

The `h2` that opens every block except the hero, facts, quote and footer. Title only, as wide as the container, line height 1, tracking -0.025em. Used by services, work, recommendations, how I work, experience and stack. In Penpot the contact block draws its own title text; in Astro it uses `SectionHeader` with the title limited to 620 wide at xl and 496 at lg and md.

| Variant | Size | Tracking | Height, one line |
|---|---|---|---|
| `xl` (also 2xl) | 60 `font.size.h2` | -1.5 | 60 |
| `md` (also lg) | 48 `font.size.h2-md` | -1.2 | 48 |
| `base` | 36 `font.size.h2-base` | -0.9 | 36 |

Colour is the block's text token: `text.on-light` on light blocks, `text.on-dark` on dark ones (work, stack). The space between the header and the content belongs to the block.

Penpot name `V3 / section-header`, variants `Breakpoint` xl, md, base and `Tone` on-light, on-dark. Astro: `<SectionHeader title="..." />`, text colour inherited from the block.

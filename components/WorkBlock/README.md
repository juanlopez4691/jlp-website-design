Teal block (`surface.work`), padding 80 (64 on phones), with the section arrow (root `arrow`) in coral (from the quote) on top. Content, top to bottom:

- `V3 / section-header` ("Things I've built"): 60px at 2xl and xl, 48 at lg and md, 36 at base.
- 48 below, two `V3 / work-card-featured` (gap 24): Zone Soft (saffron) "Full regulatory compliance." / TicketBAI e-invoicing integration / "A centralized API that bridges TicketBAI e-invoicing for all three Basque provinces (Álava, Bizkaia and Gipuzkoa), with XAdES-T digital signatures." / Slim Framework, SOLID, XAdES-T; and 8Belts (coral) "Load times under 1.5 seconds." / Custom checkout and integrations / "A WooCommerce site with a fully custom sales and checkout flow and integrations with Holded, HubSpot and the 8Belts platform API." / WooCommerce, Holded, HubSpot. `Layout` row then row-reversed at 2xl, xl and lg (with the current copy 226 tall at 2xl and xl, 255 at lg), stacked at md (333) and base (520).
- 24 below, four primary `V3 / work-card`s in two columns (a slider below `md`), gap 24: Efiori "Flowers delivered on time." / Marketplace automation; Vibliotec "A video learning SaaS from scratch." / Video training platform; Play Your Brand "A flawless database migration." / Custom CRM & DB migration; Abacum "From static to CMS driven site." / Website migration to WordPress. Widths 628 (2xl), 564 (xl), 468 (lg), 340 (md), 326 (base).
- 48 below, "More work" (Familjen Grotesk 30/1.25 bold, mint), 16 below it three secondary `V3 / work-card`s: three columns at 2xl, xl and lg (411, 368 and 304), two at md (340), a slider below `md`. Mútua de Propietarios / Websites, portals and agent tools; Timeular (now EARLY) / Website, subscriptions and SaaS link; Verse / Migrate static site to WordPress.

Client names are sentence case, 14px, weight 600. Chips are 14px with line height 16 (`leading-4`), 26 tall. No card has a fixed height: it follows its content, and cards in a row share the height of the tallest; chips stay at the bottom, 32 from the edge.

Both sliders use gap 20 and `V2 / slider-dots` (on-dark) 16 below: 4 dots for the primary cards and 3 for More work at 390. The two featured cards stay stacked above, outside the slider. One card in view up to 679, two from 680; the behaviour is in `components/SliderDots/README.md`.

The cards hold content only (see `work-card`); the block owns their boxes. Each instance sits in a wrapper board that sets the width: `card` (mint fill `color.mint`, `radius-48` on the top-right and bottom-left corners, padding 32 `space-8`) around primary cards, `outline card` (1.5px mint inner border `border.thin`, same radius and padding) around secondary cards, and `featured card` (mint fill, same radius, clips its content, no padding: the featured card's two panels keep their own padding and the result panel keeps its saffron or coral fill) around `work-card-featured`.

Heights in Penpot: 2xl 1877, xl 1935, lg 2136, md 2763, base 2433.

Penpot name `V3 / work-block` (asset folder `V3`), variants `Breakpoint` 2xl, xl, lg, md, base.

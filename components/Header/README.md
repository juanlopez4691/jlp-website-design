Saffron bar (`surface.hero`) at the top of every page. 73px high at every breakpoint: 16 `space-4` padding top and bottom around a 40px row, and a 1px bottom border. The row sits in the breakpoint container: 1280 (2xl), 1152 (xl), 960 (lg), 704 (md), 326 (base).

From `lg` (1024px), the `2xl`, `xl` and `lg` variants:

- Left: `brand` (mark and name), 56px, then `nav-menu` ("On this page") and the "Blog" `nav-link`, 32px apart.
- Right: `nav-lang`, 32px, then the small "Let's talk" button (see `Button`).

Below `lg`, the `md` and `base` variants: `brand` on the left (mark and name at `md`, mark only at `base`), `nav-lang` and `menu-button` on the right, 28px apart. The button is 48px with -8px margins, so the bar keeps its height.

`nav-lang` reads "ES / EN" (Spanish first) with the current language underlined (variant `Lang` en or es). Navigation text uses the `nav` style (16px, weight 600). The text links get a 2px underline on hover, and "Blog" keeps it on the blog page. The brand links to the top. The open menu is a separate component, `menu-panel`.

The header is sticky and keeps its size. Once the page scrolls it gets a 1px `ink` bottom border, a soft `ink` shadow at 15% (`0 4px 6px -1px` and `0 2px 4px -2px`) and a 4px `ink` progress bar on the bottom edge, which grows from left to right as the page scrolls (CSS scroll-driven animation, or a script where the browser has none). The bar is decorative. At the top of the page there is no border, shadow or bar. In Penpot the `pinned` variants differ from `default` by the `ink` bottom border and the shadow; the progress bar is not drawn.

Penpot name `V3 / header`, variants `Breakpoint` 2xl, xl, lg, md, base and `State` default, pinned.

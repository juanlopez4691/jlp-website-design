Menu button below `lg` (1024px), at the right of the header after "ES / EN". 48 x 48 touch target with a 32px icon and -8px margins (Astro: `size-12 -m-2`), so the header keeps its 73px height. Bars are 32 x 2.7 in `text.on-light`.

- `menu`: three bars (hamburger). In the header.
- `close`: two bars crossed (X). In the open menu, in the same place and at the same size, so nothing moves.

From `lg` up it is replaced by `nav-menu` in the header and the "Close" button in the menu (see `Button`).

Astro: a `<button>` with the bars as inline SVG. The one in the header has `aria-expanded` and the label "Open menu" ("Abrir menú"). The one in the menu is named "Close" ("Cerrar") for screen readers. Behaviour of the menu: see `MenuPanel`.

Penpot name `V3 / menu-button`, variants `State` menu, close.

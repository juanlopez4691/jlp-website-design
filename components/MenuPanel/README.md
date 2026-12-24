The open menu: a full-screen saffron panel (`surface.hero`) with every section, the blog and the contact details. It opens from "On this page" (`nav-menu`) from `lg` up and from `menu-button` below.

## Layout

16 `space-4` padding on top, then the top row and the content 48 apart (`space-12`), in the breakpoint container.

Top row (40 high), as in the header so nothing moves: `brand` on the left; on the right `nav-lang` and, from `lg`, the "Close" button (32 apart, see `Button`), or below `lg` `menu-button` in its close state (28 apart).

The content has three groups:

1. Section links: Home, Services, Work, Recommendations, Process, Experience, Stack, Contact, 4 apart (`space-1`). Familjen Grotesk bold, 40/1.25, tracking -1 (`font.size.menu`); at `base` 32, tracking -0.6 (`font.size.menu-base`).
2. Blog: the "Blog" link (same style as the section links), 16, the latest posts 16 apart (Figtree 24/1.25 weight 600, `font.size.text-2xl`), then "All posts" (18/1.5 bold, `font.size.text-lg`) with a 7 x 12 chevron 10 to its right. "All posts" is also 16 below the posts. Three posts from `md`, two at `base`. The posts are samples.
3. Contact band: a 2px `text.on-light` rule, then 40 padding (`space-10`) above and below. The email (30, at `base` 24, tracking -0.6) over the availability line (16/1.5, 4 apart at `base`), and two `button`s 16 apart: "Let's talk" (primary) and "Download my CV" (secondary). Email and buttons are on one row from `md` (at least 32 apart, at opposite ends); at `base` they stack, 24 apart, with full-width buttons.

From `md`, section links and blog are two equal columns with no gap between them. The blog column has a 2px divider on its left edge, in the middle of the container, and its text starts 42 from it. At `base` they stack and the divider becomes a rule above the blog. Both rules have 40 (`space-10`) above and below.

The two columns take the free height, so the contact band sits at the bottom of the screen and the rules meet. From `md`, trim the email and availability text boxes to cap height and baseline, so the text lines up with the buttons. At `base`, where they stack, do not trim (see "What Penpot cannot draw" in the main README).

Text links are underlined on hover and when current (browser default thickness, `underline-offset-4`).

## Behaviour

- A modal `<dialog>`. It closes with the close button, Escape, or any link inside it. Switching language also closes it.
- Focus goes to the close button. The header button that opened it has `aria-expanded`.
- The current section is marked (`aria-current`).
- The page behind does not scroll. The panel scrolls when its content is taller than the screen: one scrollbar at a time. If the page scrollbar takes width, the panel keeps room for it, so the header does not move.

Penpot name `V3 / menu-panel`, variants `Breakpoint` xl (1280 x 900), md (768 x 1024), base (390 x 1139). `lg` and `2xl` use the `xl` layout in their container.

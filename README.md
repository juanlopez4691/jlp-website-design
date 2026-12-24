# lojopez.dev

Color blocks: a bright, flat system for the portfolio of Joan López, a senior full stack developer. Full-width blocks in saffron, coral, teal and navy, pill-shaped labels, square buttons and engravings, among them a woodcut of a blacksmith.

## Implementation

The site is built in Astro in a separate repository, [jlp-website](https://github.com/juanlopez4691/jlp-website). Its components use the names in this repository, and each spec here describes the matching component there. Until v3 is built, the live site shows v2 (tag `v2`), so the differences between the two are planned.

## Content fundamentals

- First person, direct. "I'm a senior web developer." "I take care of the technical side, from architecture to launch, so your project works on day one and stays fast, secure and easy to maintain."
- Short sentences with concrete nouns: Statamic, WooCommerce, Laravel, TicketBAI. No sales language, no superlatives.
- No em dashes or en dashes. Dates read "Jan 2021 to Present".
- Sentence case everywhere: titles, buttons, labels and client names. Nothing is set in uppercase.
- Each work card leads with the client and one line of result, then says what was built.
- Every section has one title and no label above it: "How I can help", "Things I've built", "What people say about me", "How I work", "25+ years building for the web", "Tools I work with".
- Quotes on the page are fragments taken from real recommendations, with the author named.

## Visual foundations

**Color.** Mint is the ground. Each block takes one color: saffron (hero and recommendations), mint (services and experience), teal (work and contact), coral (quote and how I work), navy (facts and stack), ink (footer). Text on saffron, coral and mint is `ink`. Text on teal, navy and ink is `mint`. `saffron` is also the accent on navy and teal: core chips, the figures and fact labels, the contact address, the stack labels.

**Shape.** Small labels are pills (`radius-full`): technology chips and date pills. The client name on a work card is plain text in the `tag` style, not a pill. Buttons are square (`radius-none`, 0) so they never read as labels. Service cards and work cards round two opposite corners (`radius-48`, 48px, top right and bottom left). All recommendation cards, featured or regular, share one radius (`radius-28`, 28px). Each block after a block of a different colour starts with a pointed arrow in the previous block's colour (the Section arrow), so one block points into the next. Radius token names follow Tailwind: `radius-lg` is `rounded-lg`, `radius-full` is `rounded-full`, `radius-none` is `rounded-none`. The two values Tailwind has no class for are written as `rounded-[28px]` (`radius-28`) and `rounded-[48px]` (`radius-48`).

**Type.** Familjen Grotesk (700, tight tracking) for display and titles. Figtree for text, labels and buttons, for the contact address at weight 400 (`mail`) and for the featured quote at weight 400 (`quote-big`). Both from Google Fonts. The headline, "I forge" plus a cycling two-line sentence, is 96px from xl (`font.size.h1`), the biggest title size, 72 from 640 to 1279 (`hero-md`) and 56 below (`hero-base`), with line height 0.9 and tracking -0.025em. h2 is `text-6xl` (60px), role and card titles `text-2xl` (24px; `text-xl`, 20px, on primary work cards), hero lead `text-lg` (18px). The menu links are 40px (`font.size.menu`), 32 on phones (`menu-base`). The step numbers of How I work are 176px (`font.size.step-number`, tracking -7.04). Labels and pills are always 14px (`pill`, `label`, `tag`); navigation text in the header is always 16px (`nav`). Titles tighten as they grow. All styles are in `text-styles.md`.

**Long-form pages.** Blog, case studies and legal pages use the `Content` styles: h1 to h6 in Familjen Grotesk 700, body in Figtree 18px with line height 1.5, a 65ch reading column at the left of the container, and the prose rules below. Everything maps to default Tailwind classes (`text-lg leading-normal`, `max-w-prose`, `space-y-6`).

**Breakpoints.** Five frames: 1536 (`2xl`, container 1280), 1280 (`xl`, 1152), 1024 (`lg`, 960), 768 (`md`, 704) and 390 (`base`, 326). Sizes step at breakpoints instead of scaling fluidly. Most are Tailwind defaults; the headline on phones, the menu links and the step numbers are not. Only the Display styles change size, and each step has a `font.size.*` and `font.tracking.*` token: desktop sizes from `xl`, tablet sizes at `md` and `lg`, phone sizes below. The headline's tablet size starts at 640 (`sm`).

**Spacing.** Spacing and line heights use Tailwind's standard values, as `spacing.space-*` tokens in Penpot. Penpot cannot store a line height as a token of its own, so `text-styles.md` is the reference for those. The gap between a heading and its text, and between that text and what follows, is the same inside a card: 16px (`space-4`), or 24 (`space-6`) in the featured work cards from `lg`.

**Prose rules**, as Tailwind classes:

- **reading-column**: `max-w-prose`. 65 characters per line, at the left of the page container.
- **paragraphs**: `space-y-6`. 24px between paragraphs.
- **heading-spacing**: `h2 mt-10 mb-4; h3 mt-8 mb-3; h4, h5, h6 mt-6 mb-2`. More space above than below.
- **links**: `underline underline-offset-4 rounded px-1 py-0.5 -mx-1 box-decoration-clone; visited text-teal; hover bg-saffron; focus outline-2 -outline-offset-2 outline-navy`. Ink, teal once visited, on light backgrounds.
- **lists**: `pl-5 space-y-2, nested space-y-1; 16px marker box, 8px circle or "1.", nested "a."`. Body style.
- **blockquote**: `border-l-4 border-saffron bg-white p-4 text-xl xl:text-2xl font-light leading-snug; attribution mt-3 text-sm font-normal`. Content blockquote style.
- **inline-code**: `font-mono`, the size of the text around it.
- **code-block**: `bg-navy text-mint text-sm p-6 rounded-lg overflow-x-auto; 40px navy fade at the right edge`. The site uses the system monospace font; Penpot draws Roboto Mono.
- **footnotes**: `sup 75%; section: mt-8 border-t border-ink pt-8 text-sm leading-normal; list pl-5 space-y-2`. List at the end of the article.
- **tables**: `text-lg leading-normal table-fixed min-w-160 (min-w-200 with 5 columns, 240 with 6, 280 with 7, 320 with 8 or more); th font-semibold; cells px-4 py-3; rows border-b border-ink; caption text-sm font-semibold pb-2; overflow-x-auto with a 32px mint fade at the right edge`.
- **figures**: `img w-full rounded-lg; figcaption text-sm leading-normal mt-2`.
- **accessibility**: `No fixed heights on text`. WCAG 1.4.12: line height 1.5, paragraph spacing 2x, letter spacing 0.12em must not break the layout.

**Layout.** One container inside full-bleed blocks, with `space-20` vertical padding (`space-16` on phones). Cards sit in grids with a `space-6` gap. Hero: text left and woodcut right from `md`. Under it, a full-width navy stripe holds the key facts: two figures and three facts. Below `md` the services, the non-featured work cards (selected and more, two sliders), the regular recommendations and experience are sliders with `slider-dots`, so the page stays short; services show two columns from 620 and the rest two from 680 (the only two widths outside the Tailwind defaults, see `components/SliderDots/README.md`). Cards in one row take the height of the tallest one in that row, and the last part of every card stays pinned to the bottom: the chips of a work card and the author of a recommendation. The text above takes the free height (`flex flex-col`, body `flex-1`), so the space above the chips can grow but is never smaller than the space between the heading and the text.

**Imagery.** Three engravings, all dark line on transparent, never inverted, all from Wikimedia Commons. The hero (from `md`, cropped to cover, whole at `2xl`) uses a woodcut of a blacksmith at the anvil: [Blacksmith at the anvil (Wellcome L0005875)](https://commons.wikimedia.org/wiki/File:Blacksmith_at_the_anvil._Wellcome_L0005875.jpg), from William Gilbert's De Magnete (1600), licensed CC BY 4.0. The contact block (desktop and tablet, hidden on phones) uses [Fig 25 Gentleman with two telephones 1880](https://commons.wikimedia.org/wiki/File:Fig_25_Gentleman_with_two_telephones_1880.jpg), an illustration by B. Bonnafoux from Théodose du Moncel's Le téléphone, le microphone et le phonographe (1880), in the public domain. It looks faint because the contact block is dark teal, not because of any opacity. Edits to the originals: the blacksmith is trimmed to the figure and both have the solid background removed, nothing else. The edited files live in `jlp-website/src/assets/`: the blacksmith file is 1314x1044 and the telephones file is 1256x1190, both 2x their display boxes. The blacksmith is CC BY 4.0, so the site must credit it, link the licence and say that it was trimmed and had its background removed. The telephones image needs no credit, but the credits page names its author and book anyway. The third engraving is the workshop, used by the how block from `lg`: [Fig. 248 "Glaspuster ved Lampen"](https://commons.wikimedia.org/wiki/File:Opfindelsernes_bog5_fig248.png) (a glassblower at the lamp) from André Lütken's Opfindelsernes Bog, vol. V (1880), scan uploaded by Morten Bisgaard. It is in the public domain (Public Domain Mark 1.0), so no credit is required, but the credits page lists it with the other engravings. The site file `workshop.webp` is 912x1392, 3x its 304x464 display box, cropped from the 3500x3500 original; dark line, not inverted.

**No** gradients (the one exception is the scroll fade of long-form tables and code blocks), shadows (the one exception is the pinned header, once the page has scrolled) or emoji. Depth comes from color fields and borders (`2px` ink outlines, `1.5px` mint on dark blocks).

## What Penpot cannot draw

Penpot shows the design, but these rules live here because it cannot hold them. If the two differ, follow this list and the component specs.

- **Equal card heights.** The rule: no card has a fixed height. It follows its content, and all cards in a row, grid or slider, take the height of the tallest one. On the site the grid does this alone (`items-stretch`, the default). Penpot has no such setting, so in each row the tallest card has its height on "Fit content" and the others on "Fill". Longer text in the tallest card works without changes. If another card becomes the tallest, swap the two settings.
- **Line breaks.** On the site text wraps by itself. In Penpot most line breaks are set by hand for each breakpoint, so check them after a copy change.
- **Line heights.** Penpot has no token for a line height alone. The values are in `text-styles.md`.
- **Trimmed text.** The site trims some text boxes to cap height and baseline (`text-box: trim-both cap alphabetic`). Penpot cannot, so two places have margins that are not on the Tailwind scale and only copy the look: the hero (18 to 26) and the contact band of the menu from `md` (-8 and -6). Do not take those numbers to code.
- **Divider space.** A CSS border takes space and a Penpot line does not. The blog column of the menu from `md` has 42 on its left: the 2px border plus 40 (`pl-10`).
- **Behaviour.** Animations, hover and focus states, slider movement and the "Read more" toggle are only described in the component specs.
- **Copies with an old size.** A copy on "07 v3. Home" can keep an old height after its component moves or changes, mostly `footer` at `base`. Compare it with the block heights in `home-layout.md`, and replace the copy if it differs.

## Iconography

Few icons, always in the colour of the text beside them:

- `icon-external-link` (12px, 1.5px stroke) after a link that leaves the site: the author names, "Read them all on LinkedIn", LinkedIn and GitHub. Always 8px after the text, with its bottom on the text baseline. Text and icon together are the `external-link` component.
- A chevron after "On this page" (down) and "All posts" (right).
- The menu icon and the X that closes the menu.

The JL mark in the header is the brand, not an icon. No other icons: chips do that job elsewhere.


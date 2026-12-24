# Home layout

Five frames, desktop first. The current Home is the page "07 v3. Home". Page order: header, hero, facts, Services, quote, Selected work, Recommendations, How I work, Experience, Stack, Contact, footer.

| Board | Breakpoint | Container | Side padding | Height |
| --- | --- | --- | --- | --- |
| `Home V3 / 2xl 1536` | `2xl` | 1280 | 128 | 8552 |
| `Home V3 / xl 1280` | `xl` | 1152 | 64 | 8836 |
| `Home V3 / lg 1024` | `lg` | 960 | 32 | 9183 |
| `Home V3 / md 768` | `md` | 704 | 32 | 10826 |
| `Home V3 / base 390` | `base` | 326 | 32 | 10906 |

Next to them, the open menu: `Menu / xl 1280 (open)`, `Menu / md 768 (open)` and `Menu / base 390 (open)`. Nothing grows past `2xl`: wider screens only get wider side margins.

This page covers how the blocks fit together and what changes per breakpoint. Each block has its full spec in `components/<Name>/README.md`.

## Block structure and surfaces
Every block is the same shell: full-width vertical auto layout, 80px padding top and bottom (`space-20`; 64, `space-16`, on phones), one centred `container` inside, and the Section arrow as an absolute child. The facts stripe uses 40 (`space-10`), the footer 32 (`space-8`) and the header 16 (`space-4`); the hero has its own (see Hero). The fill is bound to a `surface.*` token, never a raw colour: `surface.hero` (saffron: header, menu panel, hero, recommendations), `surface.stack` (navy: facts, stack), `surface.ground` (mint: services, experience), `surface.quote` (coral: quote), `surface.how` (coral: how I work), `surface.work` (teal: work, contact), `surface.footer` (ink: footer). Each block is a component and a Home board is a stack of block instances. The shell is not a component of its own, because Penpot has no slots; in Astro it is one `Block` wrapper with a `surface` prop and a slot that each block component uses.

**Section headers.** Services, work, recommendations, how I work, experience and stack open with `V3 / section-header`: the `h2` alone, with no label above it. The content starts 48 below the title. How I work is the exception: the steps box starts 22 below, because the digits start about 26 into it, so they also read 48 below the title. Contact draws its title inside the block.

**Layer names.** Inside a board, every block instance is named `block / <name>` (hero, facts, services, quote, work, recommendations, how, experience, stack, contact), plus `header` and `footer`. The `container` holds the content directly. Text layers carry their role (`h1`, `role`, `lead`, `title`, `address`, `note`, `copyright`) and arrows are `arrow / from <previous block>`. Tech stack groups are plain boards named `stack / <name>`, not components, because a component copy cannot change its number of chips. Boards that hold a heading with tight leading do not clip their content, so descenders are never cut; only the blocks clip. Each block has a text label named `label / <component>` outside the boards, so it can be referenced by name; labels are not part of the design. Hidden layers are only used on purpose, for chips or lines that a given card does not show.

**Card heights.** No card has a fixed height: it follows its content, and every card in a row, grid or slider, is as tall as the tallest one. How to keep that in Penpot after a copy change is in the README, under "What Penpot cannot draw".

## Components
"06 v3. Components" holds the V3 set, in the asset folder `V3`:

- **Atoms:** `brand`, `nav-menu`, `menu-button`, `button-small`, `button-close`, `external-link`.
- **Molecules:** `section-header`, `fact`, `service-card`, `work-card`, `work-card-featured`, `quote`, `job-row`. They hold content only. The box around a work card or a quote (fill or border, radius, padding) belongs to the block that uses it, so the same content can sit on another surface.
- **Blocks:** `header`, `menu-panel`, `hero-block`, `facts-block`, `services-block`, `quote-block`, `work-block`, `recommendations-block`, `how-block`, `experience-block`, `stack-block`, `contact-block` and `footer`.

The V3 blocks reuse some older components as they are, so those stay in the file: from the root, `button`, `pill`, `nav-link`, `nav-lang`, `principle`, `arrow` (the Section arrow) and `icon-external-link` (page "01 v1. Components"); from the folder `V2`, `figure`, `step`, `step-arrow` and `slider-dots` (page "04 v2. Components"). A future version would use a `V4` folder.

Every block has a `Breakpoint` property with `2xl`, `xl`, `lg`, `md` and `base`, except `menu-panel`, which has `xl`, `md` and `base`. Smaller components only have it where the look changes with the screen; the rest take their width from the block. Colour or kind variants use `Style`, `Tone`, `Type`, `Color`, `Layout`, `Position` or `State`. Each component maps to one Astro component of the same name in PascalCase (`HeroBlock`, `SectionHeader`, `Quote`), so the Home page is a list of block components. Text overrides on an instance are the page content (the component defaults may hold other copy); structure only changes in the main component.

## Section arrow
A pointed arrow (96 x 40, concave quarter-ellipse sides) hangs from the top edge of a block, centred, in the colour of the block above, so it reads as the previous block pointing into the next. Used on every block that follows a block of a different colour, except the facts stripe and the footer. Absolute positioned, so it does not move the content.

## Header and menu (saffron)
A separate full-width block above the hero, 72px plus a 1px border line that only shows once the page has scrolled. From `lg`: `brand` (the JL mark and "Joan López"), then "On this page" (`nav-menu`) and Blog on the left; `nav-lang` and "Let's talk" (`button-small`) on the right. Below `lg`: `brand` on the left (only the mark on phones), `nav-lang` and `menu-button` on the right.

"On this page" and the menu button open the same full-screen panel, `V3 / menu-panel`, with three groups: the section links, the blog (latest posts and "All posts") and a contact band along the bottom. While it is open, "Close" takes the place of "Let's talk" from `lg` up, and the X takes the place of the menu icon below, at the same size, so nothing in the header moves. See `components/Header` and `components/MenuPanel`.

## Hero (saffron)
Headline, role, lead, two buttons and one line of availability on the left; the blacksmith woodcut on the right from `md`. The headline and the woodcut start on the same line, 48 below the header (32 on phones).

| | 2xl | xl | lg | md | base |
| --- | --- | --- | --- | --- | --- |
| Headline | 96 (`h1`) | 96 (`h1`) | 72 (`hero-md`) | 72 (`hero-md`) | 56 (`hero-base`) |
| Text column | 592 | 520 | 520 | 384 | 326 |
| Woodcut | 635, whole | 656 | 432 | 312 | none |
| Buttons | in a row | in a row | in a row | stacked | stacked, full width |

From `md` to `xl` the woodcut runs off the right edge of the screen; at `2xl` it ends at the container and shows whole. The headline is animated: see `components/HeroBlock`.

## Facts (navy)
Two `figure`s and three `fact`s, top-aligned. One row at `2xl` and `xl` (gap 48), three columns at `lg`, two at `md` and `base` (gap 24 across, 32 down).

## Services (mint)
"How I can help" and six `service-card`s, gap 24: three columns from `lg`, two at `md`. Fills: saffron, coral, teal / teal, saffron, coral, so equal colours never touch in three columns. Phones: a slider of two rows and three columns.

## Quote (coral)
One quote taken from a recommendation, with two large decorative quotation marks behind it. Text column 896 at `2xl` and `xl`, 768 at `lg`, 640 at `md`, 326 on phones. The author's name and role are on separate lines.

## Work (teal)
"Things I've built". 48 below the title, two `work-card-featured` (gap 24): Zone Soft on saffron, 8Belts on coral, side by side panels from `lg` (mirrored in the second card) and stacked below. 24 below, four primary `work-card`s in two columns. 48 below, "More work", and 16 below it three secondary cards: three columns from `lg`, two at `md`. On phones the primary and the secondary cards are two sliders.

In every card the space between text and chips is never smaller than the space between heading and text (24 in the featured cards from `lg`, 16 everywhere else). The chips stay at the bottom, 32 from the edge, and the cards of a row take the height of the tallest one in that row.

## Recommendations (saffron)
"What people say about me". The featured quote in a navy box, then four white boxes in two columns (gap 24), all with `radius-28`. The author stays at the bottom of the box. "Read them all on LinkedIn" at the bottom right. On phones the four boxes are a slider.

## How I work (coral)
Four `step`s: one row at `2xl` (290 each), `xl` (258) and `lg` (210) with gap 40, two by two at `md` (336, gap 32 across and 40 down), stacked on phones (gap 32). 64 below, the workshop engraving (304 x 464, from `lg`) and, 48 to its right, the four `principle`s (gap 32). The step animation is described in `components/HowBlock`.

## Experience (mint)
"25+ years building for the web". `job-row`s drawn as a git log, newest first: a continuous 2px line, a node per job and a 176px date column. On phones it is a horizontal timeline: jobs as wide as the container (326), gap 20.

## Stack (navy)
"Tools I work with". Ten groups of chips: three columns from `lg` (gap 40), two at `md` (gap 24 across, 32 down), stacked on phones (gap 32). Core groups (CMS, Backend) have saffron chips; the rest a mint outline.

## Contact (teal)
"Let's talk about what you're building.", the address in `mail`, two buttons and one line of text, over a low-contrast engraving that is hidden on phones. The title is 620 wide at `2xl` and `xl` and 496 at `lg` and `md`, so it wraps after "what". Buttons stack on phones.

## Footer (ink)
Two rows, 32 apart. On top, the site links on the left (the eight sections and Blog, two columns) and LinkedIn, GitHub and Download my CV on the right; below, the legal links and the copyright. On phones everything stacks.

## Block heights
Penpot, in px, with the English copy. The site can differ by a few px, because Penpot rounds text heights.

| Block | 2xl | xl | lg | md | base |
| --- | --- | --- | --- | --- | --- |
| `header` | 73 | 73 | 73 | 73 | 73 |
| `hero-block` | 631 | 661 | 604 | 695 | 679 |
| `facts-block` | 171 | 171 | 265 | 388 | 490 |
| `services-block` | 647 | 701 | 746 | 931 | 731 |
| `quote-block` | 320 | 320 | 306 | 344 | 318 |
| `work-block` | 1877 | 1935 | 2136 | 2763 | 2433 |
| `recommendations-block` | 1355 | 1382 | 1419 | 1678 | 1292 |
| `how-block` | 1020 | 1047 | 1092 | 1271 | 1978 |
| `experience-block` | 954 | 1008 | 996 | 1104 | 609 |
| `stack-block` | 726 | 760 | 816 | 849 | 1430 |
| `contact-block` | 498 | 498 | 450 | 450 | 440 |
| `footer` | 280 | 280 | 280 | 280 | 433 |

## Text sizes per breakpoint
Only the Display styles change size (tokens `font.size.*` and `font.tracking.*`); everything else keeps one size. `h2` is 60 at `2xl` and `xl`, 48 at `lg` and `md`, 36 on phones. `mail` is 72, 48 and 30, `quote-big` 36, 30 and 24, at the same steps. The figure number is 72, and 60 on phones; the featured result is 48, and 36 at `md` and on phones. See `text-styles.md`.

## Between the frames
There is no frame between 390 and 768. The headline grows to 72 at 640 (`sm`) and keeps that size up to `xl`; `h2` stays at 36 up to 768. Below 768 services, both sets of work cards, recommendations and experience are sliders, with two columns from 620 for services and from 680 for the rest: see `components/SliderDots`.

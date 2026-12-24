A link that leaves the site: the text and the root `icon-external-link` (12px), in the same colour. Use it for every external link with an icon, so the gap and the alignment are the same everywhere.

Layout: a row, 8 `space-2` between text and icon, the bottom of the icon on the text baseline (Astro: `inline-flex items-baseline gap-2`). Penpot has no baseline alignment, so there the row is centred, which gives the same result within half a pixel.

| `Style` | Text | Used in |
|---|---|---|
| `name` | 18px, weight 600, line height 1.25 (`font.size.text-lg`) | Author names in `quote` |
| `text` | 16px, weight 400, line height 1.5 (`font.size.text-base`) | "Read them all on LinkedIn" in `recommendations-block`, LinkedIn and GitHub in `footer` |

`Tone`: `on-light` is `text.on-light` (ink), `on-dark` is `text.on-dark` (mint), for text and icon.

When the text wraps, the icon follows the last word (Astro: a plain inline link with `ml-2` on the icon, not a flex row). Penpot cannot draw that, so the name in the featured `quote` at `base`, which takes two lines, is not an instance of this component: its icon is placed by hand.

Opens in a new tab (`target="_blank" rel="noopener noreferrer"`), with a hidden note for screen readers after the text. Underlined on hover.

Penpot name `V3 / external-link`, Atoms section, variants `Style` name, text and `Tone` on-light, on-dark.

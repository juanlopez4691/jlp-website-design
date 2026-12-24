# Text styles

The text styles of the design, by group. They match the text on the Penpot
boards and the site. Penpot has no library text styles: each text on the boards
carries its own values, so this file is the reference. Sizes and tracking that change
per breakpoint also have `font.size.*` and `font.tracking.*` tokens in
`tokens.json`. Line heights are in pixels.

## Font stacks

- Display: `"Familjen Grotesk", "Figtree", system-ui, sans-serif`
- Text: `Figtree, system-ui, sans-serif`
- Code: `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`

## Display

Familjen Grotesk unless a style says otherwise.

| Style | Size | Line height | Weight | Tracking | Use |
| --- | --- | --- | --- | --- | --- |
| `hero` | 80px | 72px | 700 | -2px | V2 hero title at xl. Leading 0.9, tracking -2px. Only the V2 hero uses it; h1 is for the V1 hero and the Foundations specimen. |
| `step-number` | 176px | 140.8px | 700 | -7.04px | V2 step number in How I work, clipped by the rule. Leading 0.8, tracking -7.04px. |
| `h1` | 96px | 91.2px | 700 | -2.4px | V1 hero title and the Foundations specimen. The V2 hero uses `hero`. Tailwind text-8xl (96px), leading 0.95, tracking -2.4px. 48px on phones (see Display mobile). |
| `h2` | 60px | 60px | 700 | -1.5px | Section title. Tailwind text-6xl (60px), leading none, tracking -1.5px. Max 18ch. |
| `mail` | 72px | 72px | 400 | -1.8px | Figtree. Contact address in saffron. Figtree 400, not the display face. Tailwind text-7xl (72px), leading none. |
| `quote-big` | 36px | 49.5px | 400 | -0.9px | Figtree. Featured recommendation. Figtree 400. Tailwind text-4xl (36px), leading snug (1.375). |
| `sub` | 30px | 37.5px | 700 | 0 | Sub-heading inside a block (More work). Tailwind text-3xl (30px). |
| `role` | 24px | 30px | 500 | 0 | Role line under the hero title. Tailwind text-2xl (24px), weight 500. Max 26ch. |
| `h3-service` | 24px | 30px | 700 | 0 | Service card title. Tailwind text-2xl (24px). |
| `h3-card` | 24px | 30px | 700 | 0 | Work card title. Tailwind text-2xl (24px). |
| `h3-job` | 24px | 30px | 700 | 0 | Experience role title. Tailwind text-2xl (24px). |
| `brand` | 20px | 25px | 700 | 0 | Name in the header. Tailwind text-xl (20px). |

## Display mobile

Familjen Grotesk unless a style says otherwise. Phone sizes (below md) for the Display styles that shrink. Everything else keeps its desktop size.

| Style | Size | Line height | Weight | Tracking | Use |
| --- | --- | --- | --- | --- | --- |
| `hero` | 56px | 50.4px | 700 | -1.4px | V2 hero title on phones, below 640 (sm); from 640 it takes the tablet size. Leading 0.9. Each claim line fits 296 wide at this size (a 360 phone). |
| `h1` | 48px | 48px | 700 | -1.2px | Hero title on phones. Tailwind text-5xl (48px), leading none. |
| `h2` | 36px | 36px | 700 | -0.9px | Section title on phones. Tailwind text-4xl (36px), leading none. |
| `mail` | 30px | 30px | 400 | -0.75px | Figtree. Contact address on phones. Figtree 400. Tailwind text-3xl (30px), leading none. |
| `quote-big` | 24px | 33px | 400 | -0.6px | Figtree. Featured quote and quote block on phones. Figtree 400. Tailwind text-2xl (24px), leading snug. |

## Display tablet

Familjen Grotesk unless a style says otherwise. Tablet sizes (md, 768px up to xl) for the Display styles that shrink.

| Style | Size | Line height | Weight | Tracking | Use |
| --- | --- | --- | --- | --- | --- |
| `hero` | 72px | 64.8px | 700 | -1.8px | V2 hero title from 640 (sm) up to xl, so at md and lg. Leading 0.9. |
| `h1` | 60px | 60px | 700 | -1.5px | Hero title at md. Tailwind text-6xl (60px), leading none. |
| `h2` | 48px | 48px | 700 | -1.2px | Section title at md. Tailwind text-5xl (48px), leading none. |
| `mail` | 48px | 48px | 400 | -1.2px | Figtree. Contact address at md. Figtree 400. Tailwind text-5xl (48px), leading none. |
| `quote-big` | 30px | 41.25px | 400 | -0.75px | Figtree. Featured quote and quote block at md. Figtree 400. Tailwind text-3xl (30px), leading snug. |

## Text

Figtree unless a style says otherwise.

| Style | Size | Line height | Weight | Tracking | Use |
| --- | --- | --- | --- | --- | --- |
| `body-lg` | 18px | 27px | 400 | 0 | Descriptions in cards and blocks: service card, step, principle, job row, regular quote and the hero paragraph. Tailwind text-lg (18px), leading normal (1.5). |
| `lead` | 18px | 29.25px | 400 | 0 | Work card body. Tailwind text-lg (18px), leading relaxed. |
| `body` | 16px | 26px | 400 | 0 | Default text. Tailwind text-base (16px), leading relaxed. |
| `result` | 16px | 24px | 600 | 0 | Result line at the end of a work card. Tailwind text-base, weight 600. |
| `nav` | 16px | 24px | 600 | 0 | Header links and the language switcher. Tailwind text-base, weight 600. |

## Labels

Figtree unless a style says otherwise.

| Style | Size | Line height | Weight | Tracking | Use |
| --- | --- | --- | --- | --- | --- |
| `button` | 16px | 24px | 600 | 0 | Button label. Sentence case. |
| `eyebrow` | 14px | 21px | 600 | 1.84px | Section label. Tailwind text-sm (14px). Uppercase. |
| `tag` | 14px | 21px | 600 | 1px | Uppercase tag: the client name on a work card and the label inside a fact pill. Tailwind text-sm (14px). |
| `pill` | 14px | 16.8px | 500 | 0 | Text in a pill: chips and the fact value. Tailwind text-sm (14px). |
| `label` | 14px | 21px | 600 | 0 | Bold pill text: date and availability pills. Tailwind text-sm (14px). |

## Content

Figtree unless a style says otherwise. Blog, case studies, legal pages. Tailwind default sizes only; sizes step at xl (1280px). Headings use the display family. Body 18px.

| Style | Size | Line height | Weight | Tracking | Use |
| --- | --- | --- | --- | --- | --- |
| `h1` | 48px | 60px | 700 | -1.2px | Familjen Grotesk. Article title. text-4xl xl:text-5xl leading-tight tracking-tight. 36px below xl. |
| `h2` | 36px | 45px | 700 | -0.9px | Familjen Grotesk. text-3xl xl:text-4xl leading-tight tracking-tight. 30px below xl. |
| `h3` | 30px | 37.5px | 700 | -0.75px | Familjen Grotesk. text-2xl xl:text-3xl leading-tight xl:tracking-tight. 24px below xl. |
| `h4` | 24px | 33px | 700 | 0 | Familjen Grotesk. text-xl xl:text-2xl leading-snug. 20px below xl. |
| `h5` | 20px | 27.5px | 700 | 0 | Familjen Grotesk. text-xl leading-snug. Same at every size. |
| `h6` | 18px | 24.75px | 700 | 0 | Familjen Grotesk. text-lg leading-snug. Same at every size. |
| `lead` | 24px | 36px | 400 | 0 | Intro paragraph. text-xl xl:text-2xl leading-normal. 20px below xl. Proposal: not in Penpot or on the site yet. |
| `body` | 18px | 27px | 400 | 0 | Long text. text-lg leading-normal, max-w-prose (65ch). |
| `small` | 14px | 21px | 400 | 0 | Captions, footnotes, meta. text-sm leading-normal. |
| `blockquote` | 24px | 33px | 300 | 0 | Figtree 300. text-xl xl:text-2xl leading-snug font-light. 20px below xl. border-l-4 border-saffron bg-white p-4. |
| `code` | 18px | 27px | 400 | 0 | System monospace. Inline code. font-mono, same size as the text around it. |
| `code-block` | 14px | 21px | 400 | 0 | System monospace. Code block. font-mono text-sm leading-normal. |

## Content mobile

Figtree unless a style says otherwise. Sizes below xl for the Content styles that shrink, so tablets use them too.

| Style | Size | Line height | Weight | Tracking | Use |
| --- | --- | --- | --- | --- | --- |
| `h1` | 36px | 45px | 700 | -0.9px | Familjen Grotesk. Below xl. |
| `h2` | 30px | 37.5px | 700 | -0.75px | Familjen Grotesk. Below xl. |
| `h3` | 24px | 30px | 700 | 0 | Familjen Grotesk. Below xl. |
| `h4` | 20px | 27.5px | 700 | 0 | Familjen Grotesk. Below xl. |
| `lead` | 20px | 30px | 400 | 0 | Below xl. |
| `blockquote` | 20px | 27.5px | 300 | 0 | Below xl. |

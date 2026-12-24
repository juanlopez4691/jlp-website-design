# Text styles

The text styles of the design, by group. They match the text on the Penpot
boards and the site. Penpot has no library text styles: each text on the boards
carries its own values, so this file is the reference. Sizes and tracking that change
per breakpoint also have `font.size.*` and `font.tracking.*` tokens in
`tokens.json`. Line heights are in pixels.

## Font stacks

- Display: `"Familjen Grotesk Variable", "Familjen Grotesk Fallback", sans-serif`
- Text: `"Figtree Variable", "Figtree Fallback", sans-serif`
- Code: `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`

## Display

Familjen Grotesk unless a style says otherwise.

| Style | Size | Line height | Weight | Tracking | Use |
| --- | --- | --- | --- | --- | --- |
| `h1` | 96px | 86.4px | 700 | -2.4px | Headline from xl (`h1` tokens). Tailwind text-8xl (96px), leading 0.9. |
| `step-number` | 176px | 140px | 700 | -7.04px | Step number in How I work, clipped by the rule. Tailwind leading-35. |
| `h2` | 60px | 60px | 700 | -1.5px | Section title. Tailwind text-6xl (60px), leading none, tracking -1.5px. |
| `mail` | 72px | 72px | 400 | -1.8px | Figtree. Contact address in saffron. Figtree 400, not the display face. Tailwind text-7xl (72px), leading none. |
| `quote-big` | 36px | 49.5px | 400 | -0.9px | Figtree. Featured recommendation. Tailwind text-4xl (36px), leading snug (1.375). The quote block uses the same size with leading tight (1.25, 45px). |
| `figure` | 72px | 58px | 700 | -1.8px | Number in the facts block. Tailwind text-7xl (72px), leading-14.5. |
| `result-featured` | 48px | 48px | 700 | -1.2px | Result on a featured work card, from lg. Tailwind text-5xl (48px), leading none. |
| `result-card` | 30px | 37.5px | 700 | -0.75px | Result on a primary work card. Tailwind text-3xl (30px), leading tight. |
| `sub` | 30px | 37.5px | 700 | 0 | Sub-heading inside a block (More work). Tailwind text-3xl (30px). |
| `role` | 24px | 30px | 700 | 0 | Role line under the headline. Tailwind text-2xl (24px), leading tight. |
| `h3-service` | 24px | 30px | 700 | 0 | Service card title. Tailwind text-2xl (24px). |
| `h3-card` | 24px | 30px | 700 | 0 | Title of the featured and secondary work cards. Tailwind text-2xl (24px). Primary cards use 20px on a 25px line (text-xl). |
| `h3-job` | 24px | 30px | 700 | 0 | Experience role title. Tailwind text-2xl (24px). |
| `brand` | 20px | 20px | 700 | -0.3px | Name beside the JL mark in the header. Tailwind text-xl (20px), leading none. |
| `menu` | 40px | 50px | 700 | -1px | Links in the menu panel, Blog included. Tailwind text-4xl is 36px, so this is `text-[2.5rem]`, leading tight. |

## Display mobile

Familjen Grotesk unless a style says otherwise. Phone sizes (below md) for the Display styles that shrink. Everything else keeps its desktop size.

| Style | Size | Line height | Weight | Tracking | Use |
| --- | --- | --- | --- | --- | --- |
| `hero` | 56px | 50.4px | 700 | -1.4px | Headline on phones, below 640 (sm). Leading 0.9. Each claim line fits 296 wide at this size (a 360 phone). |
| `h2` | 36px | 36px | 700 | -0.9px | Section title on phones. Tailwind text-4xl (36px), leading none. |
| `mail` | 30px | 30px | 400 | -0.75px | Figtree. Contact address on phones. Figtree 400. Tailwind text-3xl (30px), leading none. |
| `menu` | 32px | 40px | 700 | -0.6px | Links in the menu panel on phones. Tailwind text-[2rem], leading tight. |
| `quote-big` | 24px | 33px | 400 | -0.6px | Figtree. Featured quote on phones. Tailwind text-2xl (24px), leading snug. The quote block uses leading tight (30px). |
| `figure` | 60px | 48px | 700 | -1.5px | Number in the facts block on phones (`h2` tokens). Tailwind text-6xl (60px), leading-12. |
| `result-featured` | 36px | 36px | 700 | -0.9px | Result on a featured work card on phones. Tailwind text-4xl (36px), leading none. |

## Display tablet

Familjen Grotesk unless a style says otherwise. Tablet sizes (md and lg, 768px up to xl) for the Display styles that shrink.

| Style | Size | Line height | Weight | Tracking | Use |
| --- | --- | --- | --- | --- | --- |
| `hero` | 72px | 64.8px | 700 | -1.8px | Headline from 640 (sm) up to xl. Leading 0.9. Tailwind text-7xl. |
| `h2` | 48px | 48px | 700 | -1.2px | Section title at md. Tailwind text-5xl (48px), leading none. |
| `mail` | 48px | 48px | 400 | -1.2px | Figtree. Contact address at md. Figtree 400. Tailwind text-5xl (48px), leading none. |
| `quote-big` | 30px | 41.25px | 400 | -0.75px | Figtree. Featured quote at md and lg. Tailwind text-3xl (30px), leading snug. The quote block uses leading tight (37.5px). |
| `result-featured` | 36px | 36px | 700 | -0.9px | Result on a featured work card at md only; lg keeps 48px. Tailwind text-4xl (36px), leading none. |

## Text

Figtree unless a style says otherwise.

| Style | Size | Line height | Weight | Tracking | Use |
| --- | --- | --- | --- | --- | --- |
| `body-lg` | 18px | 27px | 400 | 0 | Descriptions in cards and blocks: service card, step, principle, job row, regular quote and the hero paragraph. Tailwind text-lg (18px), leading normal (1.5). |
| `lead` | 18px | 29.25px | 400 | 0 | Work card body. Tailwind text-lg (18px), leading relaxed. |
| `body` | 16px | 26px | 400 | 0 | Line of text under the contact buttons. Tailwind text-base (16px), leading relaxed. Other 16px text has leading normal (24px). |
| `result` | 16px | 24px | 600 | 0 | Availability line under the hero buttons. Tailwind text-base, weight 600. |
| `nav` | 16px | 24px | 600 | 0 | Header links, "On this page" and the language switcher. Tailwind text-base, weight 600. |

## Labels

Figtree unless a style says otherwise.

| Style | Size | Line height | Weight | Tracking | Use |
| --- | --- | --- | --- | --- | --- |
| `button` | 16px | 24px | 600 | 0 | Button label. Sentence case. |
| `tag` | 14px | 21px | 600 | 0 | Client name on a work card and label of a fact or a stack group. Sentence case. Tailwind text-sm (14px). |
| `pill` | 14px | 16px | 500 | 0 | Text in a chip. Tailwind text-sm (14px), leading-4. |
| `label` | 14px | 16px | 600 | 0 | Bold pill text: date pills. Tailwind text-sm (14px), leading-4. |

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

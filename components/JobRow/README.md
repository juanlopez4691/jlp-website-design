Experience entry drawn as a git log. A 32px graph column on the left holds a 2px ink line and a 14px node (`size.tick`), with a short tick that ends at the date pill. The date pill (32 high, 14px on a 16px line, `leading-4`) sits in a 176px column (`size.date-column`), then a 24px gap, then the text. The company goes on its own line under the role title (16px, line height 1.25, 4px below), no bullet. The role title is 24/1.25 bold (`font.size.h3-job`). The description is 8px below, in `body-lg` (18px, line height 1.5).

Variants `Position`: `first` (saffron node, line only below), `middle` (line through) and `last` (line stops at the node). Stack them with no gap; each row keeps 40px of space at the bottom, except `last`. Newest entry first, so the line reads like `git log`.

The timeline line is continuous: the first row draws it from the node down, middle rows draw it over their full height, the last row stops at its node. Row height follows its content, so the line never breaks. Component heights at `xl`: 156, `last` 116. The `xl` variants serve every width from `md` up, where only the width and the text wrapping change.

## Below `md`: `base`

A stop of a horizontal timeline, in one column: graph, date pill (32 high), 12px, then the text. Same text styles.

- Graph: 30px tall, over the pill. A 2px ink line with its centre 7px from the top, the 14px node on it, and a 1.5px connector from the node to the pill (16px).
- Node and connector are centred over the date pill, whatever its width. The pill is as wide as its text plus padding and starts at the left edge of the job.
- The line is continuous across the 20px gaps: each rail reaches into the gap up to the next job. It starts at the first node and stops at the last one.
- The newest job comes first and its node is saffron; the others are ink.
- Jobs have no box. Their height follows the content, top-aligned (component 293 x 301).

Penpot name `V3 / job-row`, variants `Position` first, middle, last and `Breakpoint` xl, base.

Navy block (`surface.stack`) with a `V3 / section-header` ("Tools I work with"), the tech stack groups (plain `stack / <name>` boards, see `StackGroup`) and the section arrow (root `arrow`) on top. Padding 80 (64 on phones); 48 from header to groups. Groups, in order: CMS, Backend, Databases, Architecture and testing, Code quality, Performance, Infrastructure, Dev tools, Project management, AI. Every chip is as wide as its label plus padding and never clips (no fixed widths on `pill`).

| Breakpoint | Columns | Gap (across / down) | Height |
|---|---|---|---|
| 2xl | three of 400 | 40 / 40 | 726 |
| xl | three of 357 | 40 / 40 | 760 |
| lg | three of 293 | 40 / 40 | 816 |
| md | two of 340 | 24 / 32 | 849 |
| base | one of 326 | 32 down | 1430 |

Penpot name `V3 / stack-block` (asset folder `V3`), variants `Breakpoint` 2xl, xl, lg, md, base.

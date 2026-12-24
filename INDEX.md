# lojopez.dev design system

Source of truth for visuals: the Penpot file. V3 is the design to implement. Pages:

- "06 v3. Components": the components of the current design, in the asset folder `V3`.
- "07 v3. Home": the current Home, boards `Home V3 / 2xl 1536`, `xl 1280`, `lg 1024`, `md 768` and `base 390`, each a stack of block instances, and the open menu at three sizes.
- "00 Foundations" and "03 Content" (long-form pages): shared by every version.
- "01 v1. Components" and "04 v2. Components": older versions. V3 still uses some of their components (see Components in `home-layout.md`), so do not delete them.
- "02 v1. Home" and "05 v2. Home": the previous Homes, for reference.

The Blog listing page is not drawn in Penpot.

This repo is the written copy of the design, kept apart from the code repo (`jlp-website`). It describes the current version only. Git tags mark where each earlier one ended: `v1` and `v2` (`git show v2:home-layout.md`).

- `tokens.json`: the design tokens of the Penpot file, exported by `scripts/export-tokens.js` in the format Penpot imports.
- `README.md`: content and visual foundations.
- `text-styles.md`: the text styles, by group.
- `home-layout.md`: layout of the Home page, block by block.
- `components/<Name>/2xl.png`, `xl.png`, `lg.png`, `md.png`, `base.png`: reference exports of each block from Penpot at 1536, 1280, 1024, 768 and 390 wide (`MenuPanel` has `xl`, `md` and `base`). Linked from the build issues in `jlp-website`. Re-export them when the layout changes.
- `components/<Name>/README.md`: spec per component. `preview.html` is a live example and expects the CSS variables from `tokens.json`.

After a token changes in Penpot, run `scripts/export-tokens.js` (see its first lines) and commit `tokens.json`.

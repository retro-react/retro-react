---
'retro-react': patch
---

Accessibility fixes found by running axe on every story.

- `Tree` names each item through `aria-labelledby` pointing at its label, in place of an `aria-label` copy of the label. The name is unchanged. The tree and its items are now `div` elements instead of `section`, which may not take the `tree` and `treeitem` roles.
- `Table` with `maxHeight`: while the rows overflow, the scrolling wrapper is a tab stop, so keyboard users can scroll it. When the table has an `aria-label` or `aria-labelledby`, the wrapper is also a region with that name.
- `Avatar`, `Chip` and `Badge` with `color="greyscale-dark"` use black text. White on the 50% grey was below a 4.5:1 contrast.
- `Text` with `color="warn"` is a little darker (#707000 instead of #808000) so that it reaches 4.5:1 on white.
- Stories now label every field, slider and progress bar, and the Scrollbar examples make their scrolling area focusable.

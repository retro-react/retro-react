---
'retro-react': minor
---

Add `retro-react/icons`, a set of 81 pixel icons drawn for this library and released under MIT: folders, files, drives, printer, recycle bin, toolbar actions (new, open, save, cut, copy, paste, undo, find and more), dialog symbols (information, warning, error, question), media controls and application icons.

Every icon has a 16 pixel drawing, and 37 of the desktop icons also have their own 32 pixel drawing. Each is a separate named export, so a bundler keeps only the ones you import.

```tsx
import { FolderIcon, SaveIcon } from 'retro-react/icons';

<FolderIcon size={32} />
<SaveIcon title="Save" />
```

`size` takes 16, 32 or a whole multiple of them. With `title` the icon gets `role="img"` and that accessible name; without it the icon is `aria-hidden`. Toolbar glyphs such as `BackIcon`, `UndoIcon` and the media controls use `currentColor`, so they grey out with a disabled button. `createIcon` builds your own icons from the same pixel map format.

---
'retro-react': minor
---

Menus and lists.

- `MenuItem` has new props: `shortcut` for a key hint on the right, `checked` for a check mark, `radio` for a bullet, `icon` for a 16px picture, and `mnemonic` for an underlined access key that chooses the item when you press its letter. Checked items use the `menuitemcheckbox` and `menuitemradio` roles with `aria-checked`. The check mark, bullet and arrow are drawn in the text colour, so they follow the colour scheme.
- `MenuItem` and `StartMenuItem` take a `submenu`, which is the nested items. A submenu opens to the side after a short hover, or on click, Right or Enter. Left or Escape closes only that level and puts focus back on its item. A submenu opens to the left when there is no room on the right. Submenus work in `Menu`, `Menubar`, `ContextMenu` and `StartMenu`, and can be nested to any depth.
- `Menu` keyboard navigation now includes check box and radio items, and typing a letter moves to the next item that starts with it.
- `Menubar` only answers Alt plus a mnemonic while focus is inside its window, or inside the element you pass as `mnemonicScope`. When nothing has focus, it only answers if it is the only menubar on the page. The new `returnFocus` prop decides where focus goes after an item is chosen: the menu title (the default), the element that had focus before, or an element you pass as a ref.
- `StartMenu` moves focus to its first item when a controlled `open` changes to true. If `open` changes to false while focus is inside the menu, focus goes back to the Start button.
- `ListView`: a right click, Shift+F10 or the ContextMenu key selects the item under it and calls the new `onItemContextMenu(item, event)`. If the item is already part of a multiple selection, the selection is kept. A right click on the empty background clears the selection.
- `Tree` nodes accept an optional `id`. When a node has one, it is used for selection, expansion and the callbacks in place of the label, so two nodes with the same name no longer collide. Each node can also have its own `icon` and `expandedIcon`.
- `Tabs` accepts arrays and fragments of `Tab` and `TabContent`, such as the result of `.map()`.
- `Input`: a background set through `sx` now wins over the grey background of a read-only field.
- `Slider` has a new `label` prop that renders a label naming the slider.

import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n}from"./react-Bxmd4IEy.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{c as i,d as a,h as o,l as s,n as c}from"./blocks-DDjIjezr.js";import{r as l,t as u}from"./Icons.stories-DzQsQ6L6.js";function d(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...t(),...e.components};return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(s,{title:`Overview/Icons`,id:`icons-guide`}),`
`,(0,p.jsx)(n.h1,{id:`icons`,children:`Icons`}),`
`,(0,p.jsxs)(n.p,{children:[(0,p.jsx)(n.code,{children:`retro-react/icons`}),` has 81 pixel icons for files, toolbar actions, dialogs, media controls and applications. They were drawn for this project on 16 and 32 pixel grids with the 16 VGA colours, and are MIT licensed like the rest of the package.`]}),`
`,(0,p.jsx)(c,{of:u}),`
`,(0,p.jsx)(n.h2,{id:`import`,children:`Import`}),`
`,(0,p.jsx)(n.p,{children:`Each icon is a named export, so your bundler only keeps the ones you use.`}),`
`,(0,p.jsx)(a,{dark:!0,language:`tsx`,code:`import { FolderIcon, SaveIcon } from 'retro-react/icons';

<FolderIcon />                      // 16 by 16
<FolderIcon size={32} />            // the 32 pixel drawing
<SaveIcon title="Save" />           // role="img" with an accessible name
<FolderIcon className="my-icon" />  // any SVG attribute is passed through`}),`
`,(0,p.jsx)(n.h2,{id:`sizes`,children:`Sizes`}),`
`,(0,p.jsxs)(n.ul,{children:[`
`,(0,p.jsxs)(n.li,{children:[(0,p.jsx)(n.code,{children:`size`}),` defaults to 16. Every icon has a 16 pixel drawing. 37 of them, mostly desktop icons, also have their own 32 pixel drawing; the others show the 16 pixel drawing at twice the size.`]}),`
`,(0,p.jsx)(n.li,{children:`Other sizes scale the closest drawing. Whole multiples stay sharp: 48 uses the 16 pixel drawing at three times, 64 uses the 32 pixel drawing at twice. A size like 24 still renders but the pixels come out uneven.`}),`
`,(0,p.jsxs)(n.li,{children:[`Each component has a `,(0,p.jsx)(n.code,{children:`sizes`}),` property that lists the sizes it was drawn at, for example `,(0,p.jsx)(n.code,{children:`FolderIcon.sizes`}),` is `,(0,p.jsx)(n.code,{children:`[16, 32]`}),`.`]}),`
`]}),`
`,(0,p.jsx)(n.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,p.jsxs)(n.p,{children:[`Without `,(0,p.jsx)(n.code,{children:`title`}),` the icon is decorative: it gets `,(0,p.jsx)(n.code,{children:`aria-hidden="true"`}),`, which is right when it sits next to a text label. Give it a `,(0,p.jsx)(n.code,{children:`title`}),` when it stands alone, for example in a toolbar button without a label, or put the name on the button with `,(0,p.jsx)(n.code,{children:`aria-label`}),` instead.`]}),`
`,(0,p.jsx)(n.h2,{id:`colour`,children:`Colour`}),`
`,(0,p.jsxs)(n.p,{children:[`Toolbar glyphs such as `,(0,p.jsx)(n.code,{children:`BackIcon`}),`, `,(0,p.jsx)(n.code,{children:`UndoIcon`}),`, `,(0,p.jsx)(n.code,{children:`CloseIcon`}),` and the media controls are drawn in `,(0,p.jsx)(n.code,{children:`currentColor`}),`. They follow the text colour, so a disabled button greys them out. The other icons keep their fixed colours.`]}),`
`,(0,p.jsx)(n.h2,{id:`shortcut-overlay`,children:`Shortcut overlay`}),`
`,(0,p.jsxs)(n.p,{children:[(0,p.jsx)(n.code,{children:`ShortcutIcon`}),` is only the arrow in its corner box. Stack it on top of another icon of the same size:`]}),`
`,(0,p.jsx)(a,{dark:!0,language:`tsx`,code:`<span style={{ position: 'relative', display: 'inline-flex' }}>
<NotepadIcon size={32} />
<ShortcutIcon size={32} style={{ position: 'absolute', inset: 0 }} />
</span>`}),`
`,(0,p.jsx)(n.h2,{id:`making-your-own`,children:`Making your own`}),`
`,(0,p.jsxs)(n.p,{children:[(0,p.jsx)(n.code,{children:`createIcon`}),` builds an icon in the same format. Give it a name and a pixel map: one string per row, one character per pixel. `,(0,p.jsx)(n.code,{children:`.`}),` is transparent and the other characters pick a colour from `,(0,p.jsx)(n.code,{children:`ICON_PALETTE`}),`.`]}),`
`,(0,p.jsx)(i,{children:`
| Character | Colour  | Character | Colour         |
| --------- | ------- | --------- | -------------- |
| k         | black   | w         | white          |
| d         | grey    | s         | silver         |
| n         | navy    | b         | blue           |
| t         | teal    | c         | cyan           |
| g         | green   | l         | lime           |
| o         | olive   | y         | yellow         |
| m         | maroon  | r         | red            |
| p         | purple  | f         | magenta        |
| .         | none    | x         | currentColor   |
`}),`
`,(0,p.jsx)(a,{dark:!0,language:`tsx`,code:`import { createIcon } from 'retro-react/icons';

export const DiamondIcon = createIcon('DiamondIcon', {
16: [
  '................',
  '.......kk.......',
  '......kwrk......',
  '.....kwrrrk.....',
  '....kwrrrrrk....',
  '...kwrrrrrrrk...',
  '..kwrrrrrrrrrk..',
  '.kwrrrrrrrrrrmk.',
  '.krrrrrrrrrrrmk.',
  '..krrrrrrrrrmk..',
  '...krrrrrrrmk...',
  '....krrrrrmk....',
  '.....krrrmk.....',
  '......krmk......',
  '.......kk.......',
  '................',
],
// Optional: a separate 32 by 32 drawing for the large size.
});`}),`
`,(0,p.jsxs)(n.p,{children:[`A third argument replaces the palette, for example `,(0,p.jsx)(n.code,{children:`{ ...ICON_PALETTE, a: '#ff8000' }`}),`. Every row must be as long as the map is tall. Runs of the same colour are merged into rectangles and each colour becomes one `,(0,p.jsx)(n.code,{children:`<path>`}),`, so a 16 pixel icon usually renders as a few hundred bytes of SVG.`]}),`
`,(0,p.jsx)(n.p,{children:`To keep the look consistent: a 1 pixel black outline, light from the top left (white on the top and left inside edges, grey or a darker shade on the bottom and right), no anti-aliasing, and draw the 32 pixel version on its own grid rather than doubling the 16.`})]})}function f(e={}){let{wrapper:n}={...t(),...e.components};return n?(0,p.jsx)(n,{...e,children:(0,p.jsx)(d,{...e})}):d(e)}var p;function m(){return(m=e((()=>{p=r(),n(),o(),l()})))()}m();export{f as default};
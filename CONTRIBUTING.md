# Contributing

Issues and pull requests are welcome. For anything bigger than a small fix, open an issue first so we can agree on the approach.

## Setup

You need Node 24 for development (`nvm use` reads `.nvmrc`). The published package itself supports Node 18 and up.

```bash
npm ci
npm run storybook   # component workbench on http://localhost:6006
npm test            # Vitest
npm run lint
npm run typecheck
npm run build       # tsup, writes dist/
```

CI runs all of these on every pull request, plus `publint` and `@arethetypeswrong/cli` against the packed tarball.

## Where things live

Each component has its own directory under `src/components/<name>/`:

- `Name.tsx` is the component and its exported props type
- `Name.styled.tsx` holds the Emotion styled parts
- `index.tsx` re-exports the component
- `__stories__/` has the Storybook stories
- `__tests__/` has the tests

Shared building blocks are in `src/constants`: bevels in `bevels.ts`, colours in `colors.ts`, fonts in `fonts.ts`, and the focus ring, disabled text, selection highlight and reduced-motion helpers in `states.ts`. Use them instead of writing the CSS again.

A new component also needs an export line in `src/index.tsx` and an entry in `GROUPS` in `scripts/generate-llms.mjs`, which writes the `llms.txt` files that ship in the package. The JSDoc on a component and its props ends up in those files and in Storybook, so write it for someone who has never seen the component.

## What every component does

- Forwards its ref to the root element and sets a `displayName`.
- Puts `<name>-root` and `retro-ui` on the root, accepts `className` and `sx`, and spreads the remaining props onto the root.
- Calls a consumer's event handler before its own, and skips its own handling when the consumer called `preventDefault()`.
- Supports controlled and uncontrolled use with `value` / `defaultValue` / `onChange`, or `open` / `defaultOpen` / `onOpenChange`.
- Works with the keyboard and carries the ARIA roles for its pattern. The [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/patterns/) are the reference.
- Gets ids from `useId`, and sets `type="button"` on buttons that don't submit.
- Touches `window` and `document` only inside effects, so it renders on the server.

## How it should look

The target is Windows 95 and 98.

- Surfaces are `#c0c0c0`. Text fields are white and sunken.
- Edges come from `raised`, `sunken` and `pressed` in `bevels.ts`. No rounded corners, soft shadows or gradients.
- Selection is navy `#000080` with white text (`selectedHighlight`).
- Keyboard focus is a 1px dotted rectangle (`focusVisible()`).
- Disabled labels are grey with a white 1px offset (`disabledText`).
- A pressed button moves its content one pixel down and right.
- Plain controls don't change colour on hover.
- Anything that moves respects `prefers-reduced-motion` (`reducedMotion`, or the `usePrefersReducedMotion` hook for timers and canvas).

The retro extras (CRT, Terminal, WordArt, Pager and friends) have their own looks and are exempt from the grey-chrome rules.

## Tests

Write tests for behaviour: keyboard handling, focus, callbacks, ARIA state. A bug fix should come with a test that fails without the fix. Skip snapshot tests and tests that only assert CSS.

## Commits and releases

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/) and a commit hook checks them.

If your change affects what users get from npm, add a changeset:

```bash
npx changeset
```

Pick `patch` for a fix, `minor` for a new component or prop, `major` for a breaking change. The summary you type becomes the changelog entry, so write it for users of the library.

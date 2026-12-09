# Notes for coding agents

This file is for agents working in this repository. If you are using `retro-react` in an app, read `llms.txt` in the package.

Read [CONTRIBUTING.md](./CONTRIBUTING.md) before changing a component. It has the file layout, the rules every component follows, and how the Windows 95 look is built from the shared helpers in `src/constants`.

## Commands

Development needs Node 24 (`nvm use`). Vitest and Storybook do not start on Node 20.

```bash
npm ci
npm run lint
npm run typecheck
npm test                # all tests
npx vitest run src/components/button   # one component
npm run build           # dist/ plus llms.txt and llms-full.txt
npm run storybook       # http://localhost:6006
```

Run lint, typecheck and the tests for the components you touched before you call a change done. CI runs all of them, builds the package, and checks it with `publint` and `@arethetypeswrong/cli`.

## Rules that are easy to break

- Releases follow semver. In a minor or patch, do not rename or remove a prop, export or class name, change a default, narrow a type, or move where `ref`, `className`, `sx`, `id` or `style` land.
- A consumer's `style` and `sx` win over internal styles. A consumer's event handler runs first, and internal handling is skipped when it calls `preventDefault()`.
- New components go in their own directory under `src/components`, get an export line in `src/index.tsx`, and get an entry in `GROUPS` in `scripts/generate-llms.mjs` (the build fails until they do).
- Use the helpers in `src/constants/bevels.ts` and `src/constants/states.ts` for edges, focus rings, disabled text and selection. Do not write those styles by hand.
- Fix a bug together with a test that fails without the fix.
- Text that users read (README, JSDoc, story descriptions, changesets) is plain and factual. No em dashes, no emoji, no marketing adjectives.
- Add a changeset (`npx changeset`) for anything that changes what npm users get.
- Do not commit generated output: `dist/`, `docs-build/`, `llms.txt`, `llms-full.txt`.

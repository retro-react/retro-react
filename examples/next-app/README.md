# retro-react in the Next.js App Router

A minimal Next.js App Router project (TypeScript) that uses `retro-react` with no extra setup. CI builds it against the packed tarball, so it checks the package as users receive it.

## What it shows

- `app/layout.tsx` is a Server Component. It loads the optional bitmap font through `app/globals.css`, as described in the "Fonts" section of the main README.
- `app/page.tsx` is a Server Component with no `"use client"`. It imports `Window`, `GroupBox`, `Input`, `Checkbox` and `Text` straight from `retro-react` and they render to HTML on the server.
- `app/about-button.tsx` is a Client Component. It holds state and opens a `MessageBox` from a `Button`. Only code that needs state or event handlers has to be a Client Component.

## Run it

From the repository root:

```bash
npm install
npm run build
npm pack --pack-destination examples/next-app
mv examples/next-app/retro-react-*.tgz examples/next-app/retro-react.tgz
cd examples/next-app
npm install
npm run build
npm start
```

Then open http://localhost:3000.

To use a published version in your own project, run `npm install retro-react` instead of the tarball.

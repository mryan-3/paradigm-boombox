# Paradigm Boombox app

Next.js 16, React 19, Three.js and ui-sdk. Use pnpm.

```sh
pnpm install
pnpm dev      # http://localhost:3000
pnpm test     # logic tests on Node's built-in runner
pnpm lint
pnpm build
```

Audio comes through `/api/stream` so it plays on https and the speakers can read it, so the radio needs the server running. Opening the built page from disk shows the boombox but plays nothing.

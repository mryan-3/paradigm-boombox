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

## Deploy

The site is split in two:

- **Page**: static files on Cloudflare Pages at https://paradigm-boombox.pages.dev. `pnpm deploy:pages` builds it with `PAGES_BUILD=1` (static export, no API routes) and uploads it with wrangler.
- **Radio routes** (`/api/stream`, `/api/now-playing`): the normal `next start` build on the VPS at https://109-199-126-20.sslip.io. The Pages build points at it through `NEXT_PUBLIC_API_BASE`.

On the VPS the app lives in `/var/www/paradigm-boombox/app` and runs as the `paradigm-boombox` systemd service on `127.0.0.1:3060`, behind nginx with a Let's Encrypt certificate. To update it, copy the new `app/` there, run `pnpm install && pnpm build`, then `systemctl restart paradigm-boombox`.

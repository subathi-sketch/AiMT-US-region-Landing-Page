# AIMT site preview

Run with Node.js 20.9 or newer.

```powershell
npm ci
npm run dev
```

Open the [English homepage](http://127.0.0.1:4173/en) or the
[French homepage](http://127.0.0.1:4173/fr).

For a production build and local preview:

```powershell
npm run build
npm start
```

Edit the 28 English and French pages in `content/**/*.tsx`. Each page uses
JSX tags for its document markup. Next.js renders the TSX through the
document renderer in `lib/document/` and serves both the clean URLs and
their `.html` aliases.

The existing browser bundles in `public/` still run the interactions and
animations. Keep the `<Comment>` markers, element order, and script tags
intact when editing sections that the bundles hydrate. The TSX runs on
the server, and the captured SvelteKit runtime controls the interactive
elements in the browser.

The free-call form saves requests as individual JSON files in
`.data/call-requests/`. Set `AIMT_CALL_REQUESTS_DIR` to a private,
persistent writable directory to store them elsewhere. Requests are
available there for manual follow-up.

Authentication, payments, live scheduling, and promo validation require
service integrations.

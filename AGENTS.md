# Astro site

Started from
[`astro-template-fullstack`](https://github.com/teo-garcia/astro-template-fullstack).
Setup, commands, and settings are in the README.

## Done means

- `pnpm check` passes. The browser tests need Chromium once:
  `pnpm exec playwright install chromium`.
- `pnpm test:e2e` passes after a visual or routing change. It runs axe on the
  home and not-found pages in light and dark; add each new page to that list.

## Gotchas

- Output is static. `src/middleware.ts` and API routes run only at build time,
  so nothing may depend on a request.
- A new external script, font, image, or API host must be added to
  `src/lib/security-headers.ts` and to the hosting layer, or the browser blocks
  it.
- There is no forwarding to a backend here, unlike the server-rendered
  templates. A site that calls an API does so from the browser, and that backend
  must allow this origin through CORS.
- Use a React island only for something interactive; the rest stays `.astro`.

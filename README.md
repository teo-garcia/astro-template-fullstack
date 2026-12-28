<div align="center">

# Astro Template Fullstack

**Production-ready Astro starter with React islands, Tailwind CSS, and modern
testing**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/Node-24+-339933?logo=node.js&logoColor=white)](https://nodejs.org)
[![pnpm](https://img.shields.io/badge/pnpm-11+-F69220?logo=pnpm&logoColor=white)](https://pnpm.io)
[![Astro](https://img.shields.io/badge/Astro-7-FF5D01?logo=astro&logoColor=white)](https://astro.build)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)

Part of the [@teo-garcia/stack](https://github.com/teo-garcia/stack) ecosystem

</div>

---

## Features

| Category         | Technologies                               |
| ---------------- | ------------------------------------------ |
| **Framework**    | Astro 7 with React islands, static output  |
| **UI**           | React 19, Tailwind CSS 4, Lucide Icons     |
| **Data**         | TanStack Query for client-side data flows  |
| **Type Safety**  | TypeScript with shared config presets      |
| **Testing**      | Vitest, Testing Library, Playwright, MSW   |
| **Code Quality** | ESLint, Prettier, Husky, lint-staged       |
| **Deploy**       | AWS static-web profile and container image |

---

## Requirements

- Node.js 24+
- pnpm 11+

---

## Quick Start

```bash
pnpm install --frozen-lockfile
cp .env.example .env
pnpm dev
```

Open `http://localhost:3000`. The site works independently of any backend. For a
production build, set `PUBLIC_SITE_URL` in the build environment so canonical
links and the sitemap use the same origin.

```bash
PUBLIC_SITE_URL=https://example.org pnpm build
```

Deploy the contents of `dist/`. The build generates `/api/health` as a static
file. It reports the build timestamp and makes no live service checks.

### Production image

The production image serves `dist/` with nginx on port 3000. Set
`PUBLIC_SITE_URL` at build time to use your site's origin in the canonical links
and sitemap. Use `pnpm preview` to check a local build.

```bash
docker build -f docker/Dockerfile --build-arg PUBLIC_SITE_URL=https://example.org -t astro-site .
docker run --rm -p 127.0.0.1:3000:3000 astro-site
```

### Development with Docker Compose

Run `docker compose up --build` to start only Astro. Use
`APP_PORT=3100 docker compose up --build` for `http://localhost:3100`. Compose
uses `APP_PORT`, then `PORT`, then 3000. The container listens on 3000. With a
numeric host port, `PUBLIC_SITE_URL` defaults to `http://localhost:<port>`. To
bind to loopback, set the matching public URL explicitly.

```bash
APP_PORT=127.0.0.1:3100 PUBLIC_SITE_URL=http://127.0.0.1:3100 docker compose up --build
```

When upgrading, comment out the old `APP_PORT` default in `.env` to use the
`PORT` fallback. For an automatic public URL with a numeric port, comment out
the old `PUBLIC_SITE_URL` default. If the previous database and Redis services
are unused, run `docker compose down` with the old file before upgrading. This
preserves their named volumes.

---

Run `make help` to list the available shortcuts for the pnpm scripts.

---

## Scripts

| Command             | Description                            |
| ------------------- | -------------------------------------- |
| `pnpm dev`          | Start Astro development server         |
| `pnpm build`        | Type check and create production build |
| `pnpm preview`      | Preview the built app locally          |
| `pnpm test`         | Run unit tests                         |
| `pnpm test:browser` | Run browser-mode tests                 |
| `pnpm test:e2e`     | Run Playwright E2E tests               |
| `pnpm coverage`     | Run tests with coverage                |
| `pnpm check`        | Run lint, typecheck, format, and tests |
| `pnpm lint:es`      | Lint and fix with ESLint               |
| `pnpm lint:ts`      | Run Astro type checks                  |
| `pnpm format`       | Format with Prettier                   |

---

## Project Structure

| Path              | Purpose                          |
| ----------------- | -------------------------------- |
| `src/pages/`      | Astro routes and page entries    |
| `src/components/` | Shared React and Astro UI pieces |
| `src/lib/`        | Utilities, config, and adapters  |
| `public/`         | Static assets                    |
| `e2e/`            | Playwright E2E tests             |

---

## Route States

Astro page conventions own route-state wiring:

| File                                     | Purpose               |
| ---------------------------------------- | --------------------- |
| `src/pages/404.astro`                    | Unmatched route UI    |
| `src/pages/500.astro`                    | Static error fallback |
| `src/components/route-state/route-state` | Shared local state UI |

---

## Security Headers

`src/lib/security-headers.ts` is the header baseline. The production image
applies these headers to pages, assets, health responses and error pages. For
other static hosting, configure the host to send the same headers, including
Content Security Policy, Cross-Origin-Opener-Policy, Permissions-Policy,
Referrer-Policy, X-Content-Type-Options, and X-Frame-Options.

HSTS is intentionally deployment-owned because TLS termination and domain
preload policy belong to the hosting layer.

`pnpm test:e2e` also runs an axe-core accessibility check (serious and critical
violations fail) on the home and not-found pages in light and dark mode.

---

## Shared Configs

| Package                              | Role                |
| ------------------------------------ | ------------------- |
| `@teo-garcia/eslint-config-shared`   | ESLint rules        |
| `@teo-garcia/prettier-config-shared` | Prettier formatting |
| `@teo-garcia/tsconfig-shared`        | TypeScript settings |
| `@teo-garcia/vitest-config-shared`   | Test configuration  |

---

## Related Templates

| Template                          | Description                   |
| --------------------------------- | ----------------------------- |
| `next-template-fullstack`         | Next.js full-stack app        |
| `react-router-template-fullstack` | React Router full-stack app   |
| `tanstack-template-fullstack`     | TanStack Start full-stack app |

---

## License

MIT

---

<div align="center">
  <sub>Built by <a href="https://github.com/teo-garcia">teo-garcia</a></sub>
</div>

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Purpose

Personal portfolio of Tiago Rodrigues, Software Engineer. The site should present:

- Backend engineering (core focus), software architecture, and cloud
- Observability and operating systems in production
- Applied AI in the development workflow
- Career narrative: growth toward a senior engineering role (projects, impact, learning trajectory)

Content decisions should serve that positioning — favor substance (real projects, decisions, trade-offs) over visual gimmicks. Keep the site fast, accessible, and content-first.

## Commands

- `npm run dev` — start dev server at http://localhost:3000
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — ESLint (flat config in `eslint.config.mjs`, extends `eslint-config-next` core-web-vitals + typescript)

There is no test setup.

## Architecture

Next.js **16.2** App Router with TypeScript (strict), Tailwind CSS **v4** (configured via `@tailwindcss/postcss`; no `tailwind.config` file — theme lives in CSS in `src/app/globals.css`), and React 19.

- One-page site, bilingual PT/EN: root layout and page live in `src/app/[locale]/` (locales `pt`/`en`, SSG via `generateStaticParams`, `dynamicParams = false`). `src/proxy.ts` redirects `/` to a locale using the `locale` cookie, then `Accept-Language`.
- All copy lives in typed dictionaries: `src/content/{pt,en}.ts` (shape in `types.ts`, locale-independent facts in `profile.ts`). Never hardcode user-facing text in components.
- Sections are composed in `src/app/[locale]/page.tsx` from `src/components/` (server components; `"use client"` only where there's animation/interaction: `Reveal`, `TraceLine`, `LocaleToggle`, `Contact`).
- Animations use the `motion` package + SVG/SMIL; everything must respect `prefers-reduced-motion` (see `Reveal.tsx`, `HeroSchematic.tsx`).
- Design tokens (colors, fonts) are Tailwind v4 `@theme` variables in `src/app/globals.css` — use utilities like `bg-bg`, `text-muted`, `border-line`, `text-accent`.
- Path alias: `@/*` → `./src/*`.

The visual identity ("Trace" concept — the page as a distributed trace, mono span labels, amber accent) and its hard constraints (no blog, no projects section, no terminal/code-decoration clichés) are documented in the approved plan; keep new work consistent with it.

## Next.js 16 — differs from older versions

As AGENTS.md says, consult `node_modules/next/dist/docs/` (App Router docs under `01-app/`) before writing framework-touching code. Concrete examples of changes from pre-16 conventions:

- Middleware is renamed **Proxy**: the file is `proxy.ts` (not `middleware.ts`), exporting a `proxy` function. See `01-app/01-getting-started/16-proxy.md`.
- Caching is directive-based (`use cache`) rather than fetch-option based; several `fetch`/route-segment caching options from earlier versions are deprecated. See `01-app/01-getting-started/08-caching.md` and `01-app/03-api-reference/01-directives/`.
- Dynamic APIs (`params`, `searchParams`, `cookies()`, `headers()`) are async and must be awaited.

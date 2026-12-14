# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Rage Kage, a searchable archive of animated gifs, built with Nuxt 4 (statically generated), `@nuxt/content` v3, and Tailwind CSS v4. Uses Yarn 1 (`yarn.lock`). Requires Node `^22.22.3 || >=24.15.0` (Nuxt's own engine range); `.nvmrc` pins 24.

## Commands

```bash
yarn install    # also runs `nuxt prepare` (generates .nuxt/ types and ESLint config)
yarn dev        # dev server at localhost:3000
yarn generate   # static build to .output/public (dist/ is a symlink to it)
yarn lint       # eslint (flat config from @nuxt/eslint)
yarn typecheck  # vue-tsc via nuxt typecheck
```

There is no test suite. TypeScript is pinned to v6 because typescript-eslint and vue-tsc don't support TS 7 yet.

## Architecture

Nuxt 4 layout: app code is in `app/`, YAML in `content/`, static files (the gifs themselves) in `public/`.

- **Adding a gif**: drop the file in `public/` and add its filename to `content/images.yaml`. The list in that file is what the homepage shows and searches, in that order; files in `public/` that aren't listed don't appear. Each gif is served from the site root (`/<filename>`).
- **Content collection** `images` is defined in `content.config.ts` (`type: 'data'`, a single `images: string[]` field). `app/pages/index.vue` reads it with `queryCollection('images').first()` inside `useAsyncData`.
- **Search** is client-side fuzzy matching on filenames with the `fuzzy` package (`app/pages/index.vue`). `SearchForm` uses `v-model` (`defineModel`).
- **Copy URL**: `SingleImage` shows a copy button on hover when `navigator.clipboard` exists, and copies the gif's absolute URL.
- **Head/SEO**: global defaults and the `<body>` classes are in `app.head` in `nuxt.config.ts`; pages override with `useHead`/`useSeoMeta`. Body classes live in the config rather than `app.vue` because `error.vue` replaces `app.vue` entirely. For that reason `main.css` has an `@source` pointing at `nuxt.config.ts`, so Tailwind generates those classes.
- **Styling**: `app/assets/css/main.css`. Dark mode is Tailwind v4's default `dark:` variant (`prefers-color-scheme`). Custom element styles must stay inside `@layer base`/`@layer components`; unlayered CSS would override utility classes in v4.
- `app/error.vue` wraps itself in `<NuxtLayout>` so error pages keep the site header.

## Deployment

Netlify builds and hosts the site. Build settings are in the Netlify UI, since there's no `netlify.toml`. On Netlify, Nitro auto-selects the `netlify-static` preset, so `yarn generate` outputs to `dist/` (not `.output/public`): publish directory must be `dist`. The preset also writes cache headers for `/_nuxt/*` into `_headers`. Everything in `public/` (the gifs, favicon) is copied into the output as-is.

## Code style

The ESLint stylistic config (in `nuxt.config.ts` → `eslint.config`) requires semicolons, single quotes, and always-multiline trailing commas. `eslint.config.mjs` adds `space-before-function-paren` (no space for named functions, a space for anonymous functions and async arrows). `yarn lint --fix` resolves most formatting issues.

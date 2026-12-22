# @m11g/library

A Vue 3 component library for building interfaces with shared styles and theme tokens. It includes buttons, dialogs, popovers, notifications, navigation components, carousels, and form controls. The components are written in TypeScript. The repository also includes a Vite demo app for trying components and inspecting the color palette.

## Use in a Vue app

```sh
pnpm add @m11g/library
```

Import the components you need and load the base stylesheet once in your app. You can also load the bundled WDT theme for its colors and typography.

```vue
<script setup lang="ts">
import { AppButton } from '@m11g/library'
import '@m11g/library/style.css'
import '@m11g/library/wdt.css'
</script>

<template>
  <AppButton title="Learn more" href="/about" />
</template>
```

## Run the demo locally

Use Node.js 22.18 or later in the 22.x series, or Node.js 24.12 or later. From the repository root, run these commands with pnpm.

```sh
pnpm install
pnpm dev
```

Open the URL Vite prints. The demo has dedicated pages for forms, carousels, scroll spy, and colors.

## Development commands

| Command | What it does |
| --- | --- |
| `pnpm test` | Runs the Vitest suite once. |
| `pnpm test:coverage` | Reports coverage for every Vue component under `src/components/`, including untested files. Open `coverage/index.html` to inspect uncovered lines. |
| `pnpm test:watch` | Reruns affected tests as files change. |
| `pnpm type-check` | Checks Vue and TypeScript types. |
| `pnpm build` | Runs type checking and builds the library into `dist/`. |
| `pnpm lint` | Runs Oxlint, ESLint, and Stylelint with automatic fixes enabled. |
| `pnpm format` | Formats files in `src/`. |

Component tests use Vue Test Utils and jsdom. Keep each component and its test together, for example `src/components/AppButton/AppButton.vue` and `src/components/AppButton/AppButton.test.ts`. Run a single component's tests with `pnpm test AppButton`.

Public component exports are defined in `src/index.ts`. Component source lives in `src/components/`, shared CSS and themes in `src/assets/css/`, and demo pages in `src/views/`.

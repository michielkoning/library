# @m11g/library

A Vue 3 component library for building interfaces with shared styles and theme tokens. It includes buttons, dialogs, popovers, notifications, navigation components, carousels, and form controls. The components are written in TypeScript. The repository also includes a Vite demo app for trying components and inspecting the color palette.

## Use in a Vue app

The library supports ES modules only. Replace CommonJS `require()` calls with named imports. Your app must provide Vue `^3.5.48` as a peer dependency. Use a bundler that supports CSS imports and tree shaking.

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

`style.css` now contains only shared element styles and variables. Keep that import when upgrading. Each component imports its own CSS, including styles for any child components it uses. For example, a Vite production build using only `AppButton` leaves out the carousel and form component styles. Loading `style.css` alone no longer provides component styles.

## Server-side rendering

Use the same named imports on the server and in the browser. Node resolves `@m11g/library` to an SSR build without CSS imports. Vite SSR no longer needs `ssr.noExternal` for this package.

The browser build loads component CSS. Import `@m11g/library/style.css` and the optional `@m11g/library/wdt.css` in your client entry. Include the client build’s stylesheets in the server-rendered HTML so styles are available before hydration.

## Browser support

Use current versions of Chrome, Edge, Firefox or Safari, including Chrome and Firefox on Android and Safari on iOS. [PostCSS](./postcss.config.ts) targets [Baseline Newly Available](https://web.dev/baseline) with the Browserslist query `baseline newly available`. This target moves as browsers release new versions. [Vite](./vite.config.ts) emits ES modules targeting `esnext`.

The library relies on native browser features and does not install global polyfills. The build targets alone do not guarantee that every component feature works in each browser. Check the following interactions in your supported browsers, especially if you support older versions.

| Component | Browser features and limitations |
| --- | --- |
| AppDialog | The demo opener and built-in close button require `commandfor` and `command`. Backdrop dismissal depends on `closedby="any"`. |
| AppPopover | Click activation uses `popovertarget`. Check `popover="hint"` for dismissal behavior, `interestfor` for hover previews and CSS anchor positioning for placement. |
| AppTabs | Keyboard navigation uses Vue. The moving selection indicator requires CSS anchor positioning. |
| AppCarousel | The list scrolls horizontally with CSS scroll snapping. Arrow buttons and slide markers require `::scroll-button()` and `::scroll-marker`. |
| ScrollSpy | Section links use standard URL fragments. Automatic highlighting depends on `scroll-target-group` and `:target-current`. |
| SelectField | The native select provides the options. Custom picker styling depends on `appearance: base-select` and `::picker(select)`. |

## Run the demo locally

Use Node.js 22.18 or later in the 22.x series, or Node.js 24.12 or later. From the repository root, run these commands with pnpm.

```sh
pnpm install
pnpm dev
```

Open the URL Vite prints. The demo has dedicated pages for forms, carousels, scroll spy, and colors.

## Explore components in Storybook

After installing dependencies, run `pnpm storybook` and open [localhost:6006](http://localhost:6006). Select **AppButton → Default** and change the title or variant in Controls. Try **AppTabs** to check keyboard navigation or **Forms → AppForm** to test validation and submission locally.

The [preview](.storybook/preview.ts) loads the base styles, WDT theme, and fonts. It uses an in-memory Vue Router so you can try links and pagination without leaving the story.

## Development commands

| Command | What it does |
| --- | --- |
| `pnpm storybook` | Starts Storybook on port 6006. |
| `pnpm build-storybook` | Builds the static Storybook site in `storybook-static/`, separate from the published library. |
| `pnpm test` | Runs the Vitest suite once. |
| `pnpm test:coverage` | Reports coverage for every Vue component under `src/components/`, including untested files. Open `coverage/index.html` to inspect uncovered lines. |
| `pnpm test:watch` | Reruns affected tests as files change. |
| `pnpm type-check` | Checks Vue and TypeScript types. |
| `pnpm build` | Runs type checking and builds browser and SSR entries into `dist/` and `dist/ssr/`. |
| `pnpm lint` | Applies Oxlint, ESLint, and Stylelint fixes, then runs `pnpm format`. |
| `pnpm format` | Formats files in `src/` with Oxfmt. |

## Adding and testing components

Keep each component, its story, and its Vitest file together. Form components follow the same convention under `Forms/`.

```text
src/components/
├── AppButton/
│   ├── AppButton.vue
│   ├── AppButton.stories.ts
│   └── AppButton.test.ts
└── Forms/
    └── TextField/
        ├── TextField.vue
        ├── TextField.stories.ts
        └── TextField.test.ts
```

Export public components from [src/index.ts](src/index.ts). Shared styles and themes live in [src/assets/css/](src/assets/css/) and demo pages in [src/views/](src/views/).

Storybook discovers `src/components/**/*.stories.ts` automatically. Start with a small `Default` story using typed args like [AppButton](src/components/AppButton/AppButton.stories.ts). For named slots or extra markup, use a custom render function like [AppTabs](src/components/AppTabs/AppTabs.stories.ts). Run `pnpm build-storybook` to check the static build.

Run `pnpm test AppButton` while working on [AppButton](src/components/AppButton/AppButton.test.ts). Tests use Vue Test Utils and jsdom. Check behavior such as keyboard navigation, disabled states, and emitted events. Use the demo in a browser to verify layout and native browser interactions that jsdom cannot reproduce.

`pnpm test:coverage` generates a V8 report for every component, including files that no test imports. Open `coverage/index.html` to inspect missed branches, or read `coverage/coverage-summary.json` for per-file totals. A component can execute every line while still missing a branch, such as a disabled state.

## Before pushing to main

**A push or merge to `main` can publish a patch release, including a documentation-only change.** The [Release workflow](.github/workflows/release.yml) runs these checks before it bumps the version, publishes to npm, pushes the version commit and tag, and creates a GitHub release.

```sh
pnpm install --frozen-lockfile
pnpm test
pnpm lint
pnpm build
git status --short
```

Review and commit any intended formatting fixes before pushing. If lint changes files in CI, `pnpm publish` can fail with `ERR_PNPM_GIT_UNCLEAN` even when tests, lint, and build pass. After committing, rerun `pnpm lint` and confirm `git status --short` is empty.

Check the [Release run](https://github.com/michielkoning/library/actions/workflows/release.yml) for your commit. The automated version commit includes `[skip ci]` to prevent another release. If publication succeeds but `npm view @m11g/library version --prefer-online` still reports the previous version, allow time for registry updates before checking again.

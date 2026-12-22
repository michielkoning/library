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

## Migrate forms to Regle

Install the validation packages in your app with `pnpm add @regle/core @regle/schemas zod`. Replace VeeValidate's `useForm` and `toTypedSchema` with `useRegleSchema` and pass the Zod schema directly. Remove the old packages once no other forms use them.

Each field now needs a `field` prop pointing to its Regle state. Keep `name` for the native control. Use `autoDirty: false` so text errors appear on blur or change and update as you correct them. Choices update on change.

`AppForm` now accepts an array of error messages. Its `submit-form` event still has no payload. Validate in the listener and use `result.data` only when `result.valid` is true.

```vue
<script setup lang="ts">
import { AppForm, TextField } from '@m11g/library'
import { flatErrors } from '@regle/core'
import { useRegleSchema } from '@regle/schemas'
import { computed, ref } from 'vue'
import { z } from 'zod'

const schema = z.object({ name: z.string().min(1, 'Enter your name') })
const { r$ } = useRegleSchema({ name: '' }, schema, { autoDirty: false })
const errors = computed(() => flatErrors(r$.$errors, { includePath: true }).map(issue => issue.message))
const greeting = ref('')

async function submit() {
  const result = await r$.$validate()
  if (result.valid) greeting.value = `Hello, ${result.data.name}`
}
</script>

<template>
  <AppForm
    button-title="Submit"
    :success-text="greeting"
    :status="greeting ? 'success' : 'idle'"
    :errors="errors"
    toolname="greeting"
    tooldescription="Greeting"
    @submit-form="submit"
  >
    <TextField name="name" :field="r$.name" title="Name" toolparamdescription="Name" />
  </AppForm>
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
| `pnpm type-check` | Checks Vue and TypeScript types. |
| `pnpm build` | Runs type checking and builds the library into `dist/`. |
| `pnpm lint` | Runs Oxlint, ESLint, and Stylelint with automatic fixes enabled. |
| `pnpm format` | Formats files in `src/`. |

Public component exports are defined in `src/index.ts`. Component source lives in `src/components/`, shared CSS and themes in `src/assets/css/`, and demo pages in `src/views/`.

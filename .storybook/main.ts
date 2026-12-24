import type { StorybookConfig } from '@storybook/vue3-vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath } from 'node:url'
import { mergeConfig } from 'vite'
import { filterKnownWarnings } from '../vite-plugin-filter-warnings.ts'

export default {
  stories: ['../src/components/**/*.stories.ts', './pages/*.stories.ts'],
  storySorts: [
    { order: ['Core', 'Wrappers', 'Buttons', 'Forms', 'Overlays', 'Disclosure', 'Feedback'] },
  ],
  framework: {
    name: '@storybook/vue3-vite',
    // Skip the library build and declaration plugins.
    options: { builder: { viteConfigPath: null } },
  },
  viteFinal(config) {
    return mergeConfig(config, {
      resolve: { alias: { '@': fileURLToPath(new URL('../src', import.meta.url)) } },
      plugins: [
        filterKnownWarnings,
        vue({
          template: {
            compilerOptions: { isCustomElement: (tag: string) => tag === 'selectedcontent' },
          },
        }),
      ],
    })
  },
} satisfies StorybookConfig

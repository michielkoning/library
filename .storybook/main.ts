import type { StorybookConfig } from '@storybook/vue3-vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath } from 'node:url'
import { loadEnv, mergeConfig } from 'vite'
import { filterKnownWarnings } from '../vite-plugin-filter-warnings.ts'
import { themes } from './themes.ts'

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
  viteFinal(config, { configType }) {
    const mode = configType === 'PRODUCTION' ? 'production' : 'development'
    const { THEME = themes[0] } = loadEnv(mode, process.cwd(), 'THEME')
    const theme = themes.find((name) => name === THEME)
    if (!theme) {
      throw new Error(`THEME must be one of: ${themes.join(', ')}`)
    }

    return mergeConfig(config, {
      define: { 'import.meta.env.THEME': JSON.stringify(theme) },
      resolve: {
        alias: {
          '@': fileURLToPath(new URL('../src', import.meta.url)),
          'storybook-theme.css': fileURLToPath(
            new URL(`../src/assets/css/themes/${theme}/_base.css`, import.meta.url),
          ),
        },
      },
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

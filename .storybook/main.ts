import type { StorybookConfig } from '@storybook/vue3-vite'
import vue from '@vitejs/plugin-vue'

export default {
  stories: ['../src/components/**/*.stories.ts'],
  framework: {
    name: '@storybook/vue3-vite',
    // Skip the library build and declaration plugins.
    options: { builder: { viteConfigPath: null } },
  },
  viteFinal(config) {
    config.plugins?.push(vue())
    return config
  },
} satisfies StorybookConfig

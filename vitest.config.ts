import { defineConfig, mergeConfig } from 'vitest/config'
import viteConfig from './vite.config.ts'

export default defineConfig((env) =>
  mergeConfig(
    viteConfig(env),
    defineConfig({
      test: {
        environment: 'jsdom',
        pool: 'vmThreads',
        coverage: {
          provider: 'v8',
          include: ['src/components/**/*.vue'],
          reporter: ['text', 'html', 'json-summary'],
        },
      },
    }),
  ),
)

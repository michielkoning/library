import type { Preview } from '@storybook/vue3-vite'
import { setup } from '@storybook/vue3-vite'
import { createMemoryHistory, createRouter } from 'vue-router'
import '../src/assets/css/base.css'
import 'storybook-theme.css'
// All three themes use Domine and Sora.
import '../src/assets/css/themes/wdt/fonts.css'

setup((app) => {
  app.use(
    createRouter({
      history: createMemoryHistory(),
      routes: [{ path: '/:pathMatch(.*)*', component: { render: () => null } }],
    }),
  )
})

export default {
  initialGlobals: { colorMode: 'system' },
  globalTypes: {
    colorMode: {
      description: 'Color mode',
      toolbar: {
        icon: 'mirror',
        dynamicTitle: true,
        items: [
          { value: 'system', title: 'System' },
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
      },
    },
  },
  decorators: [
    (story, { globals }) => {
      document.documentElement.style.colorScheme =
        globals.colorMode === 'system' ? '' : globals.colorMode
      return story()
    },
  ],
} satisfies Preview

import { setup } from '@storybook/vue3-vite'
import { createMemoryHistory, createRouter } from 'vue-router'
import '../src/assets/css/base.css'
import '../src/assets/css/themes/wdt/_base.css'
import '../src/assets/css/themes/wdt/fonts.css'

setup((app) => {
  app.use(
    createRouter({
      history: createMemoryHistory(),
      routes: [{ path: '/:pathMatch(.*)*', component: { render: () => null } }],
    }),
  )
})

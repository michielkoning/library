import type { Meta, StoryObj } from '@storybook/vue3-vite'
import AppBreadcrumb from './AppBreadcrumb.vue'

const meta = {
  title: 'Disclosure/AppBreadcrumb',
  id: 'appbreadcrumb',
  component: AppBreadcrumb,
} satisfies Meta<typeof AppBreadcrumb>

export default meta

export const Default: StoryObj<typeof meta> = {
  args: {
    pages: [
      { title: 'Home', to: '/' },
      { title: 'Events', to: '/events' },
      { title: 'Workshops', to: '/events/workshops' },
    ],
  },
}

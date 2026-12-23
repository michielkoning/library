import type { Meta, StoryObj } from '@storybook/vue3-vite'
import AppNotification from './AppNotification.vue'

const meta = {
  component: AppNotification,
} satisfies Meta<typeof AppNotification>

export default meta

export const Default: StoryObj<typeof meta> = {
  args: { title: 'Your changes have been saved.', variant: 'success' },
}

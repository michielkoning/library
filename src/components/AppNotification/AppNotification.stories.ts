import type { Meta, StoryObj } from '@storybook/vue3-vite'
import AppNotification from './AppNotification.vue'

const meta = {
  title: 'Feedback/AppNotification',
  id: 'appnotification',
  component: AppNotification,
  args: { title: 'Workshop schedule update' },
} satisfies Meta<typeof AppNotification>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { variant: 'success' },
}

export const Info: Story = {
  args: { variant: 'info' },
}

export const Success: Story = {
  args: { variant: 'success' },
}

export const Warning: Story = {
  args: { variant: 'warning' },
}

export const Error: Story = {
  args: { variant: 'error' },
}

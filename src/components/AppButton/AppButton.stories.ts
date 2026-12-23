import type { Meta, StoryObj } from '@storybook/vue3-vite'
import AppButton from './AppButton.vue'

const meta = {
  component: AppButton,
} satisfies Meta<typeof AppButton>

export default meta

export const Default: StoryObj<typeof meta> = {
  args: { title: 'Save changes' },
}

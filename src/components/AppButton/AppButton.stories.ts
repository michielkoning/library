import type { Meta, StoryObj } from '@storybook/vue3-vite'
import AppButton from './AppButton.vue'

const meta = {
  title: 'Buttons/AppButton',
  id: 'appbutton',
  component: AppButton,
  args: { title: 'Save changes' },
} satisfies Meta<typeof AppButton>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Solid: Story = {}

export const Outline: Story = {
  args: { variant: 'outline' },
}

export const Subtle: Story = {
  args: { variant: 'subtle' },
}

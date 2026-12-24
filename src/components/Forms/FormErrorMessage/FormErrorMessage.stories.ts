import type { Meta, StoryObj } from '@storybook/vue3-vite'
import FormErrorMessage from './FormErrorMessage.vue'

const meta = {
  component: FormErrorMessage,
} satisfies Meta<typeof FormErrorMessage>

export default meta

export const Default: StoryObj<typeof meta> = {
  args: { errorMessage: 'Enter a valid email address.' },
}

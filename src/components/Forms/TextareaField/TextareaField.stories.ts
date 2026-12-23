import type { Meta, StoryObj } from '@storybook/vue3-vite'
import TextareaField from './TextareaField.vue'

const meta = {
  component: TextareaField,
} satisfies Meta<typeof TextareaField>

export default meta

export const Default: StoryObj<typeof meta> = {
  args: {
    name: 'message',
    title: 'Message',
    placeholder: 'How can we help?',
    toolparamdescription: 'Your message',
  },
}

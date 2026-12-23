import type { Meta, StoryObj } from '@storybook/vue3-vite'
import TextField from './TextField.vue'

const meta = {
  component: TextField,
} satisfies Meta<typeof TextField>

export default meta

export const Default: StoryObj<typeof meta> = {
  args: {
    name: 'email',
    title: 'Email address',
    type: 'email',
    autocomplete: 'email',
    placeholder: 'you@example.com',
    toolparamdescription: 'Your email address',
  },
}

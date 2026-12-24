import type { Meta, StoryObj } from '@storybook/vue3-vite'
import TextField from './TextField.vue'

const meta = {
  component: TextField,
} satisfies Meta<typeof TextField>

export default meta

export const Default: StoryObj<typeof meta> = {
  args: {
    name: 'name',
    title: 'Full name',
    toolparamdescription: 'Your full name',
  },
}

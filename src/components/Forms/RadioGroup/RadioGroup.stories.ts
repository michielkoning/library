import type { Meta, StoryObj } from '@storybook/vue3-vite'
import RadioGroup from './RadioGroup.vue'

const meta = {
  component: RadioGroup,
} satisfies Meta<typeof RadioGroup>

export default meta

export const Default: StoryObj<typeof meta> = {
  args: {
    name: 'contact',
    title: 'Preferred contact method',
    options: [
      { title: 'Email', value: 'email' },
      { title: 'Phone', value: 'phone' },
    ],
  },
}

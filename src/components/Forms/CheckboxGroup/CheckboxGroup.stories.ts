import type { Meta, StoryObj } from '@storybook/vue3-vite'
import CheckboxGroup from './CheckboxGroup.vue'

const meta = {
  component: CheckboxGroup,
} satisfies Meta<typeof CheckboxGroup>

export default meta

export const Default: StoryObj<typeof meta> = {
  args: {
    name: 'topics',
    title: 'Interests',
    options: [
      { title: 'Art', value: 'art' },
      { title: 'Music', value: 'music' },
      { title: 'Film', value: 'film' },
    ],
  },
}

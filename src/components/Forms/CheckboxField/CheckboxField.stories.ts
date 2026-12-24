import type { Meta, StoryObj } from '@storybook/vue3-vite'
import CheckboxField from './CheckboxField.vue'

const meta = {
  component: CheckboxField,
} satisfies Meta<typeof CheckboxField>

export default meta

export const Default: StoryObj<typeof meta> = {
  args: { name: 'newsletter', value: 'yes', title: 'Send me the monthly newsletter' },
}

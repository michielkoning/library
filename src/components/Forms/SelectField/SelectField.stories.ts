import type { Meta, StoryObj } from '@storybook/vue3-vite'
import SelectField from './SelectField.vue'

const meta = {
  component: SelectField,
} satisfies Meta<typeof SelectField>

export default meta

export const Default: StoryObj<typeof meta> = {
  args: {
    name: 'day',
    title: 'Workshop day',
    toolparamdescription: 'Preferred workshop day',
    options: [
      { title: 'Choose a day', value: '' },
      { title: 'Saturday', value: 'sat' },
      { title: 'Sunday', value: 'sun' },
    ],
  },
}

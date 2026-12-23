import type { Meta, StoryObj } from '@storybook/vue3-vite'
import TextField from '../TextField/TextField.vue'
import FormFieldset from './FormFieldset.vue'

const meta = {
  component: FormFieldset,
} satisfies Meta<typeof FormFieldset>

export default meta

export const Default: StoryObj<typeof meta> = {
  args: { title: 'Your name', columns: 2 },
  render: (args) => ({
    components: { FormFieldset, TextField },
    setup() {
      return { args }
    },
    template: `
    <form-fieldset v-bind="args">
      <text-field name="first" title="First name" toolparamdescription="First name" />
      <text-field name="last" title="Last name" toolparamdescription="Last name" />
    </form-fieldset>
  `,
  }),
}

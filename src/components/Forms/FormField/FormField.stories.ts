import type { Meta, StoryObj } from '@storybook/vue3-vite'
import FormField from './FormField.vue'

const meta = {
  component: FormField,
} satisfies Meta<typeof FormField>

export default meta

export const Default: StoryObj<typeof meta> = {
  args: { id: 'guests', title: 'Number of guests' },
  render: (args) => ({
    components: { FormField },
    setup() {
      return { args }
    },
    template: `
    <form-field v-bind="args">
      <input :id="args.id" type="number" min="1" value="1" />
    </form-field>
  `,
  }),
}

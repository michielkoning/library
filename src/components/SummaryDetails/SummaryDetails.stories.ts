import type { Meta, StoryObj } from '@storybook/vue3-vite'
import SummaryDetails from './SummaryDetails.vue'

const meta = {
  component: SummaryDetails,
} satisfies Meta<typeof SummaryDetails>

export default meta

export const Default: StoryObj<typeof meta> = {
  args: { title: 'Can I change my booking?' },
  render: (args) => ({
    components: { SummaryDetails },
    setup() {
      return { args }
    },
    template: `
    <summary-details v-bind="args">You can change your booking up to 24 hours before the event.</summary-details>
  `,
  }),
}

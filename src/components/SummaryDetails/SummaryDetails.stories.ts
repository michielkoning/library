import type { Meta, StoryObj } from '@storybook/vue3-vite'
import SummaryDetails from './SummaryDetails.vue'

const meta = {
  title: 'Disclosure/SummaryDetails',
  id: 'summarydetails',
  component: SummaryDetails,
} satisfies Meta<typeof SummaryDetails>

export default meta

export const Default: StoryObj<typeof meta> = {
  args: { title: 'Do I need any experience to join the workshop?' },
  render: (args) => ({
    components: { SummaryDetails },
    setup() {
      return { args }
    },
    template: `
    <summary-details v-bind="args">
      <p>No experience is needed. The instructor will show you how to cut a stencil, spread ink across the screen and make your first print.</p>
      <p>If you’ve tried screen printing before, bring a design you’d like to develop. You’ll have time to experiment with layering colours.</p>
    </summary-details>
  `,
  }),
}

export const Accordion: StoryObj<typeof meta> = {
  args: { title: 'What should I bring?', name: 'workshop-faq' },
  render: (args) => ({
    components: { SummaryDetails },
    setup() {
      return { args }
    },
    template: `
    <div>
      <summary-details v-bind="args">
        <p>We provide paper, ink and screens. Bring a sketch if you have a design in mind.</p>
      </summary-details>
      <summary-details :name="args.name" title="Where do we meet?">
        <p>Meet at the main entrance at 9:45 am. We’ll walk to Studio 2 together.</p>
      </summary-details>
      <summary-details :name="args.name" title="Can I take my prints home?">
        <p>Yes. We’ll give you a folder to carry your prints home once the ink is dry.</p>
      </summary-details>
    </div>
  `,
  }),
}

import type { Meta, StoryObj } from '@storybook/vue3-vite'
import './sections.css'
import ScrollSpy from './ScrollSpy.vue'

const meta = {
  title: 'Disclosure/ScrollSpy',
  id: 'scrollspy',
  component: ScrollSpy,
} satisfies Meta<typeof ScrollSpy>

export default meta

export const Default: StoryObj<typeof meta> = {
  args: {
    pages: [
      { id: 'arrival', title: 'Arrival' },
      { id: 'workshop', title: 'Workshop' },
      { id: 'lunch', title: 'Lunch' },
    ],
  },
  render: (args) => ({
    components: { ScrollSpy },
    setup() {
      return { args }
    },
    template: `
    <scroll-spy v-bind="args">
      <template #arrival><p class="story-section">Meet at the main entrance at 9:45 am.</p></template>
      <template #workshop><p class="story-section">Printing starts at 10 am in Studio 2.</p></template>
      <template #lunch><p class="story-section">Join us in the courtyard at noon.</p></template>
    </scroll-spy>
  `,
  }),
}

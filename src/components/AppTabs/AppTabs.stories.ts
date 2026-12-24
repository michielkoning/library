import type { Meta, StoryObj } from '@storybook/vue3-vite'
import AppTabs from './AppTabs.vue'

const meta = {
  title: 'Disclosure/AppTabs',
  id: 'apptabs',
  component: AppTabs,
} satisfies Meta<typeof AppTabs>

export default meta

export const Default: StoryObj<typeof meta> = {
  args: {
    tabs: [
      { id: 'overview', title: 'Overview' },
      { id: 'schedule', title: 'Schedule' },
    ],
  },
  render: (args) => ({
    components: { AppTabs },
    setup() {
      return { args }
    },
    template: `
    <app-tabs v-bind="args">
      <template #overview>
        <p>Learn the basics of screen printing by making your own set of postcards. You’ll cut a paper stencil, mix inks and pull your first print by hand.</p>
        <p>We’ll provide all the materials. Bring a simple sketch for inspiration and wear clothes you don’t mind getting ink on.</p>
      </template>
      <template #schedule>
        <p>Join us on Saturday from 10 am to noon in Studio 2.</p>
        <ul>
          <li>10 am — Watch a printing demonstration and sketch your design.</li>
          <li>10:30 am — Cut your stencil and mix your colours.</li>
          <li>11 am — Print your postcards and hang them up to dry.</li>
          <li>11:45 am — Clean your screen and pack up your prints.</li>
        </ul>
      </template>
    </app-tabs>
  `,
  }),
}

import type { Meta, StoryObj } from '@storybook/vue3-vite'
import AppTabs from './AppTabs.vue'

const meta = {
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
      <template #overview>Learn the basics of screen printing.</template>
      <template #schedule>Saturday from 10 am to noon.</template>
    </app-tabs>
  `,
  }),
}

import type { Meta, StoryObj } from '@storybook/vue3-vite'
import AppPopover from './AppPopover.vue'

const meta = {
  component: AppPopover,
} satisfies Meta<typeof AppPopover>

export default meta

export const Default: StoryObj<typeof meta> = {
  render: (args) => ({
    components: { AppPopover },
    setup() {
      return { args }
    },
    template: `
    <app-popover v-bind="args">
      <template #anchor>Where is my order number?</template>
      Check the top of your confirmation email.
    </app-popover>
  `,
  }),
}

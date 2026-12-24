import type { Meta, StoryObj } from '@storybook/vue3-vite'
import AppPopover from './AppPopover.vue'

const meta = {
  title: 'Overlays/AppPopover',
  id: 'apppopover',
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
      <template #anchor>Where is Studio 2?</template>
      Follow the blue signs from the main entrance to the courtyard. Studio 2 is on the left.
    </app-popover>
  `,
  }),
}

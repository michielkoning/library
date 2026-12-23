import type { Meta, StoryObj } from '@storybook/vue3-vite'
import AppDialog from './AppDialog.vue'

const meta = {
  component: AppDialog,
} satisfies Meta<typeof AppDialog>

export default meta

export const Default: StoryObj<typeof meta> = {
  args: { id: 'delivery', title: 'Delivery details', size: 'sm' },
  render: (args) => ({
    components: { AppDialog },
    setup() {
      return { args }
    },
    template: `
    <button type="button" :commandfor="args.id" command="show-modal">View delivery details</button>
    <app-dialog v-bind="args">Orders arrive within three working days.</app-dialog>
  `,
  }),
}

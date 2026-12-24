import type { Meta, StoryObj } from '@storybook/vue3-vite'
import AppButton from '../AppButton/AppButton.vue'
import AppDialog from './AppDialog.vue'

const meta = {
  title: 'Overlays/AppDialog',
  id: 'appdialog',
  component: AppDialog,
} satisfies Meta<typeof AppDialog>

export default meta

export const Default: StoryObj<typeof meta> = {
  args: { id: 'terms', title: 'Terms and conditions' },
  render: (args) => ({
    components: { AppButton, AppDialog },
    setup() {
      return { args }
    },
    template: `
    <app-button title="Read terms and conditions" :commandfor="args.id" command="show-modal" />
    <app-dialog v-bind="args">
      <p>Everyone who uses the community studio shares the tools and workspaces. Please clean your work area and return tools to the shelves before you leave.</p>
      <p>You’re welcome to photograph your own work. Ask permission before photographing other people or sharing images of their artwork.</p>
    </app-dialog>
  `,
  }),
}

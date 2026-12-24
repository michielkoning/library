import type { Meta, StoryObj } from '@storybook/vue3-vite'
import CenterWrapper from './CenterWrapper.vue'

const meta = {
  title: 'Wrappers/CenterWrapper',
  id: 'centerwrapper',
  component: CenterWrapper,
} satisfies Meta<typeof CenterWrapper>

export default meta

export const Default: StoryObj<typeof meta> = {
  render: (args) => ({
    components: { CenterWrapper },
    setup() {
      return { args }
    },
    template: `
    <center-wrapper v-bind="args">
      <h2>Visitor information</h2>
      <p>The gallery is open Tuesday through Sunday from 10 am to 5 pm.</p>
    </center-wrapper>
  `,
  }),
}

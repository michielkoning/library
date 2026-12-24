import type { Meta, StoryObj } from '@storybook/vue3-vite'
import ClickableWrapper from './ClickableWrapper.vue'

const meta = {
  title: 'Wrappers/ClickableWrapper',
  id: 'clickablewrapper',
  component: ClickableWrapper,
} satisfies Meta<typeof ClickableWrapper>

export default meta

export const Default: StoryObj<typeof meta> = {
  args: { to: '/workshops' },
  render: (args) => ({
    components: { ClickableWrapper },
    setup() {
      return { args }
    },
    template: `
    <ul>
      <clickable-wrapper v-bind="args">
        <router-link :to="args.to">Weekend workshops</router-link>
        <p>Explore drawing, painting and printmaking.</p>
      </clickable-wrapper>
    </ul>
    <p>Current route: {{ $route.path }}</p>
  `,
  }),
}

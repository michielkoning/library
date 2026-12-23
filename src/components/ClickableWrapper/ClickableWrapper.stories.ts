import type { Meta, StoryObj } from '@storybook/vue3-vite'
import ClickableWrapper from './ClickableWrapper.vue'

const meta = {
  component: ClickableWrapper,
} satisfies Meta<typeof ClickableWrapper>

export default meta

export const Default: StoryObj<typeof meta> = {
  args: { tag: 'div', to: '/workshops' },
  render: (args) => ({
    components: { ClickableWrapper },
    setup() {
      return { args }
    },
    template: `
    <clickable-wrapper v-bind="args">
      <router-link :to="args.to">Weekend workshops</router-link>
      <p>Explore drawing, painting and printmaking.</p>
    </clickable-wrapper>
    <p>Current route: {{ $route.path }}</p>
  `,
  }),
}

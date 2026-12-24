import type { Meta, StoryObj } from '@storybook/vue3-vite'
import './slides.css'
import AppCarousel from './AppCarousel.vue'

const meta = {
  title: 'Disclosure/AppCarousel',
  id: 'appcarousel',
  component: AppCarousel,
} satisfies Meta<typeof AppCarousel>

export default meta

export const Default: StoryObj<typeof meta> = {
  args: { items: ['Drawing', 'Painting', 'Printmaking'] },
  render: (args) => ({
    components: { AppCarousel },
    setup() {
      return { args }
    },
    template: `
    <app-carousel v-bind="args">
      <template v-for="item in args.items" #[item] :key="item">
        <h2 class="story-slide">{{ item }}</h2>
      </template>
    </app-carousel>
  `,
  }),
}

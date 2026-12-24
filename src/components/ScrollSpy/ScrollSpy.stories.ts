import CenterWrapper from '@/components/CenterWrapper/CenterWrapper.vue'
import type { Meta, StoryObj } from '@storybook/vue3-vite'
import ScrollSpy from './ScrollSpy.vue'

const meta = {
  title: 'Disclosure/ScrollSpy',
  id: 'scrollspy',
  component: ScrollSpy,
} satisfies Meta<typeof ScrollSpy>

export default meta

export const Default: StoryObj<typeof meta> = {
  args: {
    pages: Array.from({ length: 5 }, (_, index) => ({
      id: `section-${index + 1}`,
      title: `Section ${index + 1}`,
    })),
  },
  render: (args) => ({
    components: { CenterWrapper, ScrollSpy },
    setup() {
      return { args }
    },
    template: `
      <center-wrapper>
        <scroll-spy v-bind="args">
          <template v-for="page in args.pages" #[page.id] :key="page.id">
            <p v-for="n in 3" :key="n">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aperiam voluptatum vitae
              fugiat dolor amet rem ab tempore aspernatur, dolore nostrum laboriosam ratione sequi
              quidem autem libero. Molestias placeat omnis explicabo. Lorem ipsum dolor sit amet
              consectetur adipisicing elit. Asperiores veniam sint quidem, ut corporis fuga impedit,
              obcaecati neque, dolor earum unde maiores nesciunt atque. Atque adipisci nemo
              temporibus optio est!
            </p>
          </template>
        </scroll-spy>
      </center-wrapper>
    `,
  }),
}

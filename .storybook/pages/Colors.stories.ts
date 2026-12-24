import type { Meta, StoryObj } from '@storybook/vue3-vite'
import ColorsPage from './ColorsPage.vue'

const meta = {
  title: 'Core/Colors',
  component: ColorsPage,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof ColorsPage>

export default meta

export const Colors: StoryObj<typeof meta> = {}

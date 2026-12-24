import type { Meta, StoryObj } from '@storybook/vue3-vite'
import TypographyPage from './TypographyPage.vue'

const meta = {
  title: 'Core/Typography',
  component: TypographyPage,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof TypographyPage>

export default meta

export const Typography: StoryObj<typeof meta> = {}

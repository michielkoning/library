import type { Meta, StoryObj } from '@storybook/vue3-vite'
import ButtonsPage from './ButtonsPage.vue'

const meta = {
  title: 'Core/Buttons',
  component: ButtonsPage,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof ButtonsPage>

export default meta

export const Buttons: StoryObj<typeof meta> = {}

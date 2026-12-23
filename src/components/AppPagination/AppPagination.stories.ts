import type { Meta, StoryObj } from '@storybook/vue3-vite'
import AppPagination from './AppPagination.vue'

const meta = {
  component: AppPagination,
} satisfies Meta<typeof AppPagination>

export default meta

export const Default: StoryObj<typeof meta> = {
  args: { totalPages: 5 },
}

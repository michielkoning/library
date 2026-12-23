import type { Meta, StoryObj } from '@storybook/vue3-vite'
import SearchField from './SearchField.vue'

const meta = {
  component: SearchField,
} satisfies Meta<typeof SearchField>

export default meta

export const Default: StoryObj<typeof meta> = {
  args: {
    name: 'search',
    title: 'Search events',
    placeholder: 'Event name',
    labelSearch: 'Search',
    toolparamdescription: 'Event search terms',
  },
}

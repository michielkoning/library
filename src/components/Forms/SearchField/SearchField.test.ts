import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'

import SearchField from './SearchField.vue'

it('uses the supplied accessible search label', () => {
  const wrapper = mount(SearchField, {
    props: {
      name: 'color',
      title: 'Color',
      toolparamdescription: 'Choose a color',
      labelSearch: 'Find colors',
    },
    global: { stubs: { Icon: true } },
  })
  expect(wrapper.get('button[type="submit"]').attributes('aria-label')).toBe('Find colors')
})

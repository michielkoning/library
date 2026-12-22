import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'

import AppCarousel from './AppCarousel.vue'

it('renders slides in the requested order', () => {
  const wrapper = mount(AppCarousel, {
    props: { items: ['b', 'a'] },
    slots: { a: 'First', b: 'Second' },
  })
  expect(wrapper.findAll('li').map((item) => item.text())).toEqual(['Second', 'First'])
})

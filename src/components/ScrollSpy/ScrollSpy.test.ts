import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'

import ScrollSpy from './ScrollSpy.vue'

it('links navigation to the matching section', () => {
  const wrapper = mount(ScrollSpy, {
    props: { pages: [{ title: 'Intro', id: 'intro' }] },
    slots: { intro: 'Welcome' },
  })
  expect(wrapper.get('nav a').attributes('href')).toBe('#intro')
  expect(wrapper.find('section #intro').exists()).toBe(true)
})

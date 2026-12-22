import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'

import CenterWrapper from './CenterWrapper.vue'

it('keeps its content when switching widths', async () => {
  const wrapper = mount(CenterWrapper, { props: { size: 'sm' }, slots: { default: 'Content' } })
  expect(wrapper.get('.center-wrapper-sm').text()).toBe('Content')
  await wrapper.setProps({ size: 'full' })
  expect(wrapper.get('.center-wrapper-full').text()).toBe('Content')
})

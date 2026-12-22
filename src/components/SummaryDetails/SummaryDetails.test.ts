import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'

import SummaryDetails from './SummaryDetails.vue'

it('closes an initially expanded disclosure', async () => {
  const wrapper = mount(SummaryDetails, { props: { title: 'More', open: true } })
  expect(wrapper.get('details').element.open).toBe(true)
  await wrapper.setProps({ open: false })
  expect(wrapper.get('details').element.open).toBe(false)
})

import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'

import FormFieldset from './FormFieldset.vue'

it('groups its fields under a legend', () => {
  const wrapper = mount(FormFieldset, {
    props: { title: 'Contact' },
    slots: { default: '<input name="email">' },
  })
  expect(wrapper.get('fieldset legend').text()).toBe('Contact')
  expect(wrapper.find('fieldset input[name="email"]').exists()).toBe(true)
})

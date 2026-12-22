import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'

import FormField from './FormField.vue'

it('links its label and renders the field error', () => {
  const wrapper = mount(FormField, {
    props: { title: 'Color', id: 'color', errorId: 'problem', errorMessage: 'Required' },
    slots: { default: '<input id="color">' },
  })
  expect(wrapper.get('label').element.htmlFor).toBe(wrapper.get('input').element.id)
  expect(wrapper.get('#problem').text()).toBe('Required')
})

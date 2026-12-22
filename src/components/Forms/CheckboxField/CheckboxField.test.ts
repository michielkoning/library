import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'

import CheckboxField from './CheckboxField.vue'

it('connects the checkbox to its label', () => {
  const wrapper = mount(CheckboxField, { props: { name: 'color', title: 'Red', value: 'red' } })
  expect(wrapper.get('label').element.htmlFor).toBe(wrapper.get('input').element.id)
  expect(wrapper.get('input').element.value).toBe('red')
})

import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'

import CheckboxGroup from './CheckboxGroup.vue'

it('renders an independently selectable checkbox for each option', () => {
  const wrapper = mount(CheckboxGroup, {
    props: {
      name: 'color',
      title: 'Color',
      options: [
        { title: 'Red', value: 'red' },
        { title: 'Blue', value: 'blue' },
      ],
    },
  })
  expect(
    wrapper.findAll('input[type="checkbox"]').map((input) => input.attributes('value')),
  ).toEqual(['red', 'blue'])
})

import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'

import RadioGroup from './RadioGroup.vue'

it('allows only one selected option', async () => {
  const wrapper = mount(RadioGroup, {
    props: {
      name: 'color',
      title: 'Color',
      options: [
        { title: 'Red', value: 'red' },
        { title: 'Blue', value: 'blue' },
      ],
    },
  })
  await wrapper.get('input[value="red"]').setValue(true)
  await wrapper.get('input[value="blue"]').setValue(true)
  expect(wrapper.findAll('input:checked').map((input) => input.attributes('value'))).toEqual([
    'blue',
  ])
})

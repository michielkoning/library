import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'

import SelectField from './SelectField.vue'

it('pairs option titles with submitted values', async () => {
  const wrapper = mount(SelectField, {
    props: {
      name: 'color',
      title: 'Color',
      toolparamdescription: 'Choose a color',
      options: [
        { title: 'Red', value: 'red' },
        { title: 'Blue', value: 'blue' },
      ],
    },
    global: { stubs: { Icon: true } },
  })
  const select = wrapper.get('select')
  expect(select.find(':scope > button:first-child > selectedcontent').exists()).toBe(true)
  await select.setValue('blue')
  expect(select.element.value).toBe('blue')
  expect(wrapper.get('option:checked').text()).toBe('Blue')
})

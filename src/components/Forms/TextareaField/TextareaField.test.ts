import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'

import TextareaField from './TextareaField.vue'

it('labels the multiline input and shows its placeholder', () => {
  const wrapper = mount(TextareaField, {
    props: {
      name: 'color',
      title: 'Color',
      toolparamdescription: 'Choose a color',
      placeholder: 'Describe the shade',
    },
  })
  const textarea = wrapper.get('textarea').element
  expect(wrapper.get('label').element.htmlFor).toBe(textarea.id)
  expect(textarea.placeholder).toBe('Describe the shade')
})

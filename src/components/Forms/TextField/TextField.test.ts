import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'

import TextField from './TextField.vue'

it('applies the requested input type and autocomplete hint', () => {
  const wrapper = mount(TextField, {
    props: {
      title: 'Email',
      name: 'email',
      toolparamdescription: 'Email address',
      type: 'email',
      autocomplete: 'email',
    },
  })
  const input = wrapper.get('input').element
  expect(input.type).toBe('email')
  expect(input.autocomplete).toBe('email')
})

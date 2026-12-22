import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'

import FormErrorMessage from './FormErrorMessage.vue'

it('clears the announcement when the error is resolved', async () => {
  const wrapper = mount(FormErrorMessage, { props: { errorMessage: 'Required' } })
  const region = wrapper.get('[aria-live="assertive"]')
  expect(region.text()).toBe('Required')
  await wrapper.setProps({ errorMessage: undefined })
  expect(region.text()).toBe('')
})

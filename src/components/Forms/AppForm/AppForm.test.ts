import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'

import AppForm from './AppForm.vue'

it('emits a submission and disables the button while pending', async () => {
  const wrapper = mount(AppForm, {
    props: {
      buttonTitle: 'Save',
      successText: 'Saved',
      status: 'idle',
      errors: {},
      toolname: 'save',
      tooldescription: 'Save changes',
    },
    global: { stubs: { RouterLink: true } },
  })
  await wrapper.get('form').trigger('submit')
  expect(wrapper.emitted('submit-form')).toHaveLength(1)
  await wrapper.setProps({ status: 'pending' })
  expect(wrapper.get('button').element.disabled).toBe(true)
})

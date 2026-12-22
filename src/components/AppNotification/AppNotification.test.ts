import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'

import AppNotification from './AppNotification.vue'

it('keeps the message when the title is removed', async () => {
  const wrapper = mount(AppNotification, {
    props: { variant: 'info', title: 'Update' },
    slots: { default: 'Saved' },
    global: { stubs: { Icon: true } },
  })
  expect(wrapper.text()).toContain('Update')
  await wrapper.setProps({ title: undefined })
  expect(wrapper.text()).toBe('Saved')
})

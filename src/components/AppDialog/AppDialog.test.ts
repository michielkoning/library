import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'

import AppDialog from './AppDialog.vue'

it('targets its own dialog with the close command', () => {
  const wrapper = mount(AppDialog, {
    props: { id: 'settings', title: 'Settings' },
    global: { stubs: { Icon: true } },
  })
  expect(wrapper.get('button[command="close"]').attributes('commandfor')).toBe(
    wrapper.get('dialog').element.id,
  )
})

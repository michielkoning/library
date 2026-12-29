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

it('is named by its visible heading, uniquely per dialog', async () => {
  const wrapper = mount(AppDialog, {
    props: { id: 'settings', title: 'Settings' },
    global: { stubs: { Icon: true } },
  })
  const heading = wrapper.get('h2')
  expect(heading.text()).toBe('Settings')
  expect(wrapper.get('dialog').attributes('aria-labelledby')).toBe(heading.attributes('id'))
  expect(wrapper.get('dialog').attributes('aria-label')).toBeUndefined()
  await wrapper.setProps({ title: 'Preferences' })
  expect(wrapper.get('h2').text()).toBe('Preferences')
  expect(wrapper.get('dialog').attributes('aria-labelledby')).toBe(heading.attributes('id'))
})

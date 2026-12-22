import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'

import AppPopover from './AppPopover.vue'

it('connects the trigger to its popover', () => {
  const wrapper = mount(AppPopover, { slots: { anchor: 'Help', default: 'More information' } })
  const target = wrapper.get('[popover]').element.id
  expect(target).toBeTruthy()
  expect(wrapper.get('button').attributes('popovertarget')).toBe(target)
})

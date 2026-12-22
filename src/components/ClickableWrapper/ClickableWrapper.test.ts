import { mount } from '@vue/test-utils'
import { expect, it, vi } from 'vitest'
import { routerKey } from 'vue-router'
import ClickableWrapper from './ClickableWrapper.vue'

it('leaves navigation to nested links', async () => {
  const push = vi.fn()
  const wrapper = mount(ClickableWrapper, {
    props: { to: '/card' },
    slots: { default: '<a href="/more">More</a>' },
    global: { provide: { [routerKey]: { push } } },
  })
  const link = wrapper.get('a')
  await link.trigger('mousedown', { button: 0 })
  await link.trigger('mouseup', { button: 0 })
  expect(push).not.toHaveBeenCalled()
})

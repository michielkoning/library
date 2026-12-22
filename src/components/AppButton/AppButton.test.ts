import { enableAutoUnmount, mount, RouterLinkStub } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import AppButton from './AppButton.vue'

enableAutoUnmount(afterEach)

describe('AppButton', () => {
  const global = { stubs: { RouterLink: RouterLinkStub } }

  it('defaults to a button that does not submit a form', () => {
    const wrapper = mount(AppButton, { global, props: { title: 'Preview' } })
    const button = wrapper.get('button')

    expect(button.text()).toBe('Preview')
    expect(button.element.type).toBe('button')
  })

  it('blocks clicks until the button is enabled', async () => {
    const onClick = vi.fn()
    const wrapper = mount(AppButton, {
      global,
      props: { title: 'Save', disabled: true },
      attrs: { onClick },
    })

    wrapper.get('button').element.click()
    expect(onClick).not.toHaveBeenCalled()

    await wrapper.setProps({ disabled: false })
    wrapper.get('button').element.click()
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('renders a link for an href', () => {
    const wrapper = mount(AppButton, { global, props: { title: 'About', href: '/about' } })

    expect(wrapper.get('a').attributes('href')).toBe('/about')
  })

  it('passes a named destination to Vue Router', () => {
    const wrapper = mount(AppButton, {
      global,
      props: { title: 'Home', to: { name: 'home' } },
    })

    expect(wrapper.getComponent(RouterLinkStub).props('to')).toEqual({ name: 'home' })
  })
})

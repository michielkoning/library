import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, expect, it } from 'vitest'
import { nextTick } from 'vue'
import AppTabs from './AppTabs.vue'

enableAutoUnmount(afterEach)

const one = { id: 'one', title: 'One' }
const two = { id: 'two', title: 'Two' }
const three = { id: 'three', title: 'Three' }

function mountTabs(tabs = [one, two]) {
  const wrapper = mount(AppTabs, {
    attachTo: document.body,
    props: { tabs },
    slots: { one: 'First', two: 'Second', three: 'Third' },
  })

  const selected = () => wrapper.get<HTMLButtonElement>('[role="tab"][aria-selected="true"]')
  async function press(key: string) {
    await selected().trigger('keydown', { key })
  }
  async function update(tabs: (typeof one)[]) {
    await wrapper.setProps({ tabs })
    await nextTick()
  }
  function checkSelection(title: string, content: string) {
    expect(wrapper.findAll('[aria-selected="true"]')).toHaveLength(1)
    expect(selected().text()).toBe(title)
    const stops = wrapper
      .findAll<HTMLButtonElement>('[role="tab"]')
      .filter((tab) => tab.element.tabIndex === 0)
    expect(stops.map((tab) => tab.text())).toEqual([title])
    const panels = wrapper.findAll('[role="tabpanel"]:not([hidden])')
    expect(panels.map((panel) => panel.text())).toEqual([content])
    expect(panels[0]?.attributes('id')).toBe(selected().attributes('aria-controls'))
    expect(panels[0]?.attributes('aria-labelledby')).toBe(selected().attributes('id'))
  }
  return { wrapper, selected, press, update, checkSelection }
}

it('keeps the active tab through reorder and navigates in the new order', async () => {
  const { selected, press, update, checkSelection } = mountTabs([one, two, three])
  selected().element.focus()
  await press('ArrowRight')
  await update([{ ...two }, three, one])
  checkSelection('Two', 'Second')
  expect(document.activeElement).toBe(selected().element)
  for (const [key, title] of [
    ['ArrowRight', 'Three'],
    ['End', 'One'],
    ['ArrowRight', 'Two'],
    ['ArrowLeft', 'One'],
    ['Home', 'Two'],
  ] as const) {
    await press(key)
    expect(selected().text()).toBe(title)
    expect(document.activeElement).toBe(selected().element)
  }
})

it('moves focus to the previous tab when the last tab is removed', async () => {
  const { selected, press, update, checkSelection } = mountTabs()
  selected().element.focus()
  await press('ArrowRight')
  await update([one])
  checkSelection('One', 'First')
  expect(document.activeElement).toBe(selected().element)
})

it('selects the next tab on removal without taking external focus', async () => {
  const { wrapper, update, checkSelection } = mountTabs([one, two, three])
  await wrapper.get('[aria-selected="false"]').trigger('click')
  const outside = document.body.appendChild(document.createElement('button'))
  try {
    outside.focus()
    await update([one, three])
    checkSelection('Three', 'Third')
    expect(document.activeElement).toBe(outside)
  } finally {
    outside.remove()
  }
})

it('starts empty and selects the first tab on each refill without moving focus', async () => {
  const { wrapper, press, update, checkSelection } = mountTabs([])
  expect(wrapper.find('[role="tab"]').exists()).toBe(false)
  await update([one, two])
  checkSelection('One', 'First')
  await press('End')
  await update([])
  expect(wrapper.find('[role="tab"]').exists()).toBe(false)
  expect(wrapper.find('[role="tabpanel"]').exists()).toBe(false)
  const focus = document.activeElement
  await update([three, two])
  checkSelection('Three', 'Third')
  expect(document.activeElement).toBe(focus)
})

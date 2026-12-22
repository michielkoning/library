import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'

import AppTabs from './AppTabs.vue'

it('moves selection to the last tab on End', async () => {
  const wrapper = mount(AppTabs, {
    props: {
      tabs: [
        { id: 'one', title: 'One' },
        { id: 'two', title: 'Two' },
      ],
    },
  })
  await wrapper.get('[aria-selected="true"]').trigger('keydown', { key: 'End' })
  expect(wrapper.get('[aria-selected="true"]').text()).toBe('Two')
})

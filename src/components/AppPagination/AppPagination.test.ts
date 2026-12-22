import { mount, RouterLinkStub } from '@vue/test-utils'
import { expect, it } from 'vitest'
import { routeLocationKey } from 'vue-router'
import AppPagination from './AppPagination.vue'

it('preserves filters when navigating to the previous page', () => {
  const wrapper = mount(AppPagination, {
    props: { totalPages: 3 },
    global: {
      provide: { [routeLocationKey]: { query: { page: '2', filter: 'new' } } },
      stubs: { RouterLink: RouterLinkStub },
    },
  })
  expect(wrapper.getComponent(RouterLinkStub).props('to')).toEqual({
    query: { page: 1, filter: 'new' },
  })
})

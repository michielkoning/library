import { mount, RouterLinkStub } from '@vue/test-utils'
import { expect, it } from 'vitest'
import { createMemoryHistory, createRouter, routeLocationKey } from 'vue-router'
import AppPagination from './AppPagination.vue'

it('marks only the current page when the query changes', async () => {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/', component: {} }],
  })
  await router.push('/')
  const wrapper = mount(AppPagination, {
    props: { totalPages: 3 },
    global: { plugins: [router] },
  })

  const currentLinks = () => wrapper.findAll('a[aria-current="page"]').map((link) => link.text())
  expect(currentLinks()).toEqual(['1'])
  await router.push({ query: { page: '2' } })
  expect(currentLinks()).toEqual(['2'])
  await router.push({ query: { page: '3' } })
  expect(currentLinks()).toEqual(['3'])
})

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

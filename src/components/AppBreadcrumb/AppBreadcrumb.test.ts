import { mount, RouterLinkStub } from '@vue/test-utils'
import { expect, it } from 'vitest'

import AppBreadcrumb from './AppBreadcrumb.vue'

it('marks only the last page as current', () => {
  const wrapper = mount(AppBreadcrumb, {
    props: {
      pages: [
        { title: 'Home', to: '/' },
        { title: 'News', to: '/news' },
      ],
    },
    global: { stubs: { RouterLink: RouterLinkStub } },
  })
  expect(wrapper.findAll('[aria-current="page"]').map((link) => link.text())).toEqual(['News'])
})

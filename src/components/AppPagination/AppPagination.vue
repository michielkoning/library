<script lang="ts" setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

defineProps<{
  totalPages: number
}>()

const route = useRoute()

const currentPage = computed(() => (route.query.page ? Number(route.query.page) : 1))
</script>

<template>
  <div v-if="totalPages > 1" class="paging">
    <!-- RouterLink ignores query changes when deciding which links are current. -->
    <router-link
      v-if="currentPage > 1"
      :aria-current="undefined"
      :to="{
        query: {
          ...route.query,
          page: currentPage - 1,
        },
      }"
    >
      Vorige pagina
    </router-link>
    <span v-else>Vorige pagina</span>
    <ul>
      <li v-for="page in totalPages" :key="page" :class="{ current: page === currentPage }">
        <router-link
          :aria-current="page === currentPage ? 'page' : undefined"
          :to="{
            query: {
              ...route.query,
              page,
            },
          }"
        >
          {{ page }}
        </router-link>
      </li>
    </ul>
    <router-link
      v-if="currentPage < totalPages"
      :aria-current="undefined"
      :to="{
        query: {
          ...route.query,
          page: currentPage + 1,
        },
      }"
    >
      Volgende pagina
    </router-link>
    <span v-else>Volgende pagina</span>
  </div>
</template>

<style lang="css" scoped>
.paging {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-2);
  align-items: start;
  justify-content: space-between;
  font-family: var(--font-family-heading);
  font-weight: var(--font-weight-medium);
  line-height: var(--line-height-heading);
}

ul {
  display: flex;
  gap: var(--spacing-2);
  align-items: center;
  justify-content: center;
  padding-inline-start: 0;
  margin-block-end: 0;
  list-style: none;
}

li {
  display: none;

  &:first-child,
  &:last-child {
    display: block;
  }

  &:has(+ .current),
  &:has(+ li + .current),
  &.current {
    &,
    + li,
    + li + li {
      display: block;
    }
  }
}

span,
a {
  display: block;
  padding: var(--spacing-1) var(--spacing-3);
  text-decoration: none;
  border: 1px solid currentcolor;

  &:hover {
    color: var(--color-black);
    background-color: var(--color-white);
  }
}

span {
  display: none;
  visibility: hidden;

  @media (--md) {
    display: block;
  }
}

a {
  display: block;
}

.current a {
  color: var(--color-black);
  background-color: var(--color-white);
}
</style>

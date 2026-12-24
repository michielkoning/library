<script lang="ts" setup>
import { computed, nextTick, ref, useId, useTemplateRef, watch } from 'vue'

const props = defineProps<{
  tabs: {
    id: string
    title: string
  }[]
}>()

const id = useId()
const anchor = computed(() => `--${id}`)
const total = computed(() => props.tabs.length)
const selectedId = ref(props.tabs[0]?.id)
const tablist = useTemplateRef('tablist')

watch(
  () => props.tabs.map((tab) => tab.id),
  async (ids, previous) => {
    const focused = tablist.value?.contains(document.activeElement)
    const index = selectedId.value === undefined ? 0 : previous.indexOf(selectedId.value)
    if (selectedId.value === undefined || !ids.includes(selectedId.value)) {
      selectedId.value = ids[Math.min(index, ids.length - 1)]
    }

    // Moving a keyed button can also drop focus, even when its ID survives.
    if (focused && ids.length) {
      await nextTick()
      if (document.activeElement === document.body) {
        tablist.value?.querySelector<HTMLButtonElement>('[aria-selected="true"]')?.focus()
      }
    }
  },
)

function goToTab(index: number) {
  selectedId.value = props.tabs[index]?.id
  // Vue's v-for ref array does not track DOM order after a reorder.
  tablist.value?.querySelectorAll('button')[index]?.focus()
}
</script>

<template>
  <div class="tabs">
    <ul v-if="total" ref="tablist" role="tablist">
      <li v-for="(tab, index) in tabs" :key="tab.id" role="presentation">
        <button
          :id="`tab-${tab.id}-${id}`"
          type="button"
          role="tab"
          :aria-selected="selectedId === tab.id"
          :aria-controls="`panel-${tab.id}-${id}`"
          :tabindex="selectedId === tab.id ? undefined : '-1'"
          @keydown.right.prevent="goToTab((index + 1) % total)"
          @keydown.left.prevent="goToTab((index + total - 1) % total)"
          @keydown.home.prevent="goToTab(0)"
          @keydown.end.prevent="goToTab(total - 1)"
          @click="selectedId = tab.id"
        >
          {{ tab.title }}
        </button>
      </li>
    </ul>
    <div class="panel">
      <div
        v-for="tab in tabs"
        :id="`panel-${tab.id}-${id}`"
        :key="tab.id"
        :aria-labelledby="`tab-${tab.id}-${id}`"
        role="tabpanel"
        :hidden="selectedId !== tab.id"
        tabindex="0"
        :class="{
          active: selectedId === tab.id,
        }"
      >
        <slot :name="tab.id" />
      </div>
    </div>
  </div>
</template>

<style lang="css" scoped>
.tabs {
  margin-block-end: var(--spacing-4);
  container-type: inline-size;
  transition:
    height var(--transition),
    content-visibility var(--transition) allow-discrete;
}

ul {
  display: grid;
  grid-template-columns: repeat(v-bind(total), 1fr);
  padding: 0;
  margin: 0;
  margin-block-end: var(--spacing-4);
  list-style: none outside;
  background-color: var(--color-panel-bg);
  border-block-end: 2px solid var(--color-primary-emphasized);

  &::before {
    position: absolute;
    inset-block-end: anchor(bottom);
    inset-inline-start: anchor(left);
    display: block;
    /* stylelint-disable-next-line declaration-property-value-no-unknown */
    inline-size: anchor-size(inline);
    /* stylelint-disable-next-line declaration-property-value-no-unknown */
    block-size: anchor-size(block);
    position-anchor: v-bind(anchor);
    content: '';
    background: var(--color-primary-solid);
    transition:
      left var(--transition),
      width var(--transition);
  }
}

[role='tab'] {
  position: relative;
  inline-size: 100%;
  padding: var(--spacing-3) var(--spacing-2);
  color: var(--color-panel-fg);
  text-align: center;
  transition: background var(--transition);

  &:hover:not([aria-selected='true']) {
    color: var(--color-primary-fg);
    background-color: var(--color-primary-subtle);
  }

  &[aria-selected='true'] {
    anchor-name: v-bind(anchor);
    color: var(--color-primary-fg);
  }
}

[role='tabpanel'] {
  display: none;
  opacity: 0;
  transition:
    opacity var(--transition-reduced),
    overlay allow-discrete,
    display allow-discrete;

  &.active {
    display: block;
    opacity: 1;
    transition-delay: 0.1s;
  }
}

@starting-style {
  [role='tabpanel'].active {
    opacity: 0;
  }
}
</style>

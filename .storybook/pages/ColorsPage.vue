<script setup lang="ts">
import CenterWrapper from '@/components/CenterWrapper/CenterWrapper.vue'

const groups = [
  {
    title: 'Theme colors',
    names: ['primary', 'accent', 'secondary'],
    tokens: ['contrast', 'fg', 'subtle', 'muted', 'emphasized', 'solid', 'focus-ring', 'border'],
  },
  {
    title: 'Color scales',
    names: ['wdt-red', 'wdt-yellow', 'green', 'blue'],
    tokens: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950],
  },
]
</script>

<template>
  <main>
    <center-wrapper>
      <h1>Colors</h1>
      <section v-for="group in groups" :key="group.title">
        <h2>{{ group.title }}</h2>
        <div v-for="name in group.names" :key="name" class="row">
          <h3>{{ name }}</h3>
          <ul>
            <li v-for="token in group.tokens" :key="token">
              <span :style="{ backgroundColor: `var(--color-${name}-${token})` }" />
              <code>--color-{{ name }}-{{ token }}</code>
            </li>
          </ul>
        </div>
      </section>
    </center-wrapper>
  </main>
</template>

<style scoped>
main {
  padding-block: var(--spacing-8);
  color: var(--color-fg);
  background: var(--color-bg);
}

section {
  padding-block-start: var(--spacing-6);
  margin-block-start: var(--spacing-8);
  border-block-start: 1px solid var(--color-border);
}

.row {
  margin-block-start: var(--spacing-4);
}

h3 {
  font-size: 1rem;
  text-transform: capitalize;
}

ul {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 5rem), 1fr));
  gap: var(--spacing-4) var(--spacing-2);
  list-style: none;
}

span {
  display: block;
  block-size: 4rem;
  margin-block-end: var(--spacing-2);
  border: 1px solid color-mix(in srgb, currentcolor 15%, transparent);
  border-radius: var(--spacing-1);
}

code {
  display: block;
  font-size: 0.75rem;
  overflow-wrap: anywhere;
  user-select: all;
}
</style>

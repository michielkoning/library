<script setup lang="ts">
import AppButton from '@/components/AppButton/AppButton.vue'
import CenterWrapper from '@/components/CenterWrapper/CenterWrapper.vue'

const themes = ['primary', 'accent', 'secondary'] as const
</script>

<template>
  <main>
    <center-wrapper>
      <h1>Buttons</h1>
      <app-button title="Button" loading />
      <section v-for="theme in themes" :key="theme">
        <h2>{{ theme }}</h2>
        <div class="buttons">
          <app-button title="Button" :theme icon="solar:info-circle-bold" />
          <app-button title="Button" variant="subtle" :theme />
          <app-button title="Button" variant="outline" :theme />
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

h2 {
  text-transform: capitalize;
}

.buttons {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-2);
}
</style>

<script lang="ts" setup>
import FormErrorMessage from '../FormErrorMessage/FormErrorMessage.vue'

defineProps<{
  id: string
  title: string
  errorId?: string
  errorMessage?: string
}>()
</script>

<template>
  <div>
    <label :for="id" class="label">
      {{ title }}
    </label>
    <slot />
    <form-error-message :id="errorId" :error-message class="error-message" />
  </div>
</template>

<style lang="css" scoped>
label {
  margin-block-end: var(--spacing-xxs);
  font-weight: var(--font-weight-bold);
}

.error-message {
  margin-block-start: var(--spacing-xxs);
}
</style>

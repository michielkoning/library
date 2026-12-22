<script lang="ts" setup>
import type { ValidationField } from './field'
import { flatErrors } from '@regle/core'
import FormErrorMessage from './FormErrorMessage.vue'
import CheckboxField from './CheckboxField.vue'

defineProps<{
  field: ValidationField<(string | number)[], Parameters<typeof flatErrors>[0]>
  name: string
  title: string
  options: {
    value: string | number
    title: string
  }[]
}>()
</script>

<template>
  <fieldset>
    <legend>{{ title }}</legend>
    <div class="fields">
      <checkbox-field
        v-for="option in options"
        :key="option.value"
        :name
        :field
        :title="option.title"
        :value="option.value"
      />
    </div>
    <form-error-message :error-message="flatErrors(field.$errors)[0]" />
  </fieldset>
</template>

<style lang="css" scoped>
.field {
  display: flex;
  gap: var(--spacing-2);
  align-items: start;

  &:not(:last-child) {
    margin-block-end: var(--spacing-1);
  }
}

input {
  flex: 0 0 auto;
  margin-block-start: 0.25em;
}
</style>

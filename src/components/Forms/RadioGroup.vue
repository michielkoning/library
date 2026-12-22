<script lang="ts" setup>
import { useFieldValue, type ValidationField } from './field'
import { useId } from 'vue'
import FormErrorMessage from './FormErrorMessage.vue'

const props = defineProps<{
  field: ValidationField<string | number>
  name: string
  title: string
  options: {
    value: string | number
    title: string
  }[]
}>()

const id = useId()

const valueModel = useFieldValue(() => props.field)
</script>

<template>
  <fieldset>
    <legend>{{ title }}</legend>
    <div class="fields">
      <div v-for="(option, index) in options" :key="option.value" class="field">
        <input
          :id="`${id}-${index}`"
          v-model="valueModel"
          type="radio"
          :name
          :value="option.value"
          @change="field.$touch()"
        />
        <label :for="`${id}-${index}`">
          {{ option.title }}
        </label>
      </div>
    </div>
    <form-error-message :error-message="field.$errors[0]" />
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
  margin-block-start: 0.2em;
}
</style>

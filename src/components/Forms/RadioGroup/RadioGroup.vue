<script lang="ts" setup>
import { useField } from 'vee-validate'
import { toRefs, useId } from 'vue'
import FormErrorMessage from '../FormErrorMessage/FormErrorMessage.vue'

const props = defineProps<{
  // type: 'directors' | 'authors'
  name: string
  title: string
  options: {
    value: string | number
    title: string
  }[]
}>()

const id = useId()
const errorId = `${id}-error`

const { name } = toRefs(props)

// we don't provide any rules here because we are using form-level validation
// https://vee-validate.logaretm.com/v4/guide/validation#form-level-validation
const { value, handleChange, errorMessage } = useField<string>(name)

const validationListeners = {
  change: handleChange,
}
</script>

<template>
  <fieldset>
    <legend>{{ title }}</legend>
    <div class="fields">
      <div v-for="(option, index) in options" :key="option.value" class="field">
        <input
          :id="`${id}-${index}`"
          type="radio"
          :checked="value === option.value"
          :name
          :value="option.value"
          :aria-describedby="errorMessage ? errorId : undefined"
          :aria-invalid="!!errorMessage"
          v-on="validationListeners"
        />
        <label :for="`${id}-${index}`">
          {{ option.title }}
        </label>
      </div>
    </div>
    <form-error-message :id="errorId" :error-message />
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

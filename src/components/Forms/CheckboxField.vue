<script lang="ts" setup>
import { useFieldValue, type ValidationField } from './field'
import { useId } from 'vue'

const props = defineProps<{
  field: ValidationField<(string | number)[], unknown>
  name: string
  value: string | number
  title: string
}>()

const id = useId()

const valueModel = useFieldValue(() => props.field)
</script>

<template>
  <div class="field">
    <input :id v-model="valueModel" type="checkbox" :name :value="value" @change="field.$touch()" />
    <label :for="id">
      {{ title }}
    </label>
  </div>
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
  margin-block-start: 0.15em;
}
</style>

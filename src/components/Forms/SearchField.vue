<script lang="ts" setup>
import { Icon } from '@iconify/vue'
import { updateText, type TextValidationField } from './field'
import { useId } from 'vue'
import FormField from '@/components/Forms/FormField.vue'

defineProps<{
  title: string
  field: TextValidationField
  name: string
  placeholder?: string
  autocomplete?: AutoFillField
  toolparamdescription: string
}>()

const id = useId()
</script>

<template>
  <form-field :id :title :error-message="field.$errors[0]">
    <div class="field">
      <input
        :id
        :value="field.$value"
        :name
        type="search"
        :autocomplete
        :toolparamdescription
        :placeholder
        :aria-invalid="field.$errors.length ? 'true' : 'false'"
        @input="updateText(field, $event)"
        @blur="field.$touch()"
        @change="updateText(field, $event)"
      />
      <button type="submit">
        <icon icon="solar:minimalistic-magnifer-outline" />
      </button>
    </div>
  </form-field>
</template>

<style lang="css" scoped>
.field {
  position: relative;
}

input {
  padding-inline-end: 3rem;
}

button {
  position: absolute;
  inset: 0 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  aspect-ratio: 1;
}

svg {
  inline-size: 1.5rem;
  block-size: auto;
  aspect-ratio: 1;
  translate: 0 -0.25rem;
}
</style>

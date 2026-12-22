<script lang="ts" setup>
import { updateText, type TextValidationField } from './field'
import { useId } from 'vue'
import FormField from './FormField.vue'

defineProps<{
  title: string
  field: TextValidationField
  name: string
  placeholder?: string
  toolparamdescription: string
}>()

const id = useId()
</script>

<template>
  <form-field :id :title :error-message="field.$errors[0]">
    <textarea
      :id
      :value="field.$value"
      :name
      :placeholder
      :toolparamdescription
      :aria-invalid="field.$errors.length ? 'true' : 'false'"
      @input="updateText(field, $event)"
      @blur="field.$touch()"
      @change="updateText(field, $event)"
    />
  </form-field>
</template>

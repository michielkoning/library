<script lang="ts" setup>
import { updateText, type TextValidationField } from './field'
import { useId, type InputTypeHTMLAttribute } from 'vue'
import FormField from './FormField.vue'

withDefaults(
  defineProps<{
    type?: InputTypeHTMLAttribute
    autocomplete?: AutoFillField
    title: string
    field: TextValidationField
    name: string
    placeholder?: string
    toolparamdescription: string
  }>(),
  {
    autocomplete: undefined,
    type: 'text',
    placeholder: undefined,
  },
)

const id = useId()
</script>

<template>
  <form-field :id :title :error-message="field.$errors[0]">
    <input
      :id
      :value="field.$value"
      :name
      :type
      :autocomplete
      :toolparamdescription
      :placeholder
      :aria-invalid="field.$errors.length ? 'true' : 'false'"
      @input="updateText(field, $event)"
      @blur="field.$touch()"
      @change="updateText(field, $event)"
    />
  </form-field>
</template>

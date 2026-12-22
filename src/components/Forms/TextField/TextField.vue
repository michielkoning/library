<script lang="ts" setup>
import { useField } from 'vee-validate'
import { toRefs, useId, type InputTypeHTMLAttribute } from 'vue'
import FormField from '../FormField/FormField.vue'

const props = withDefaults(
  defineProps<{
    type?: InputTypeHTMLAttribute
    autocomplete?: AutoFillField
    title: string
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
const errorId = `${id}-error`
const { name } = toRefs(props)

// we don't provide any rules here because we are using form-level validation
// https://vee-validate.logaretm.com/v4/guide/validation#form-level-validation
const { value, handleBlur, handleChange, errorMessage } = useField<string>(name, undefined, {
  validateOnValueUpdate: false,
})

const validationListeners = {
  blur: (event: InputEvent) => handleBlur(event, true),
  change: handleChange,
  input: (event: InputEvent) => handleChange(event, !!errorMessage.value),
}
</script>

<template>
  <form-field :id :error-id :title :error-message>
    <input
      :id
      :name
      :type
      :autocomplete
      :value
      :toolparamdescription
      :placeholder
      :aria-describedby="errorMessage ? errorId : undefined"
      :aria-invalid="errorMessage !== undefined ? 'true' : 'false'"
      v-on="validationListeners"
    />
  </form-field>
</template>

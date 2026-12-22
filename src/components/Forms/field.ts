import { computed } from 'vue'

export interface ValidationField<T, Errors = string[]> {
  $value: T | null | undefined
  $errors: Errors
  $touch(): void
}

export function useFieldValue<T>(getField: () => ValidationField<T, unknown>) {
  return computed({
    get: () => getField().$value,
    set: (value: T) => {
      getField().$value = value
    },
  })
}

export interface TextValidationField extends ValidationField<string> {
  readonly $dirty: boolean
  $reset(options: { toInitialState: true; clearExternalErrors: false }): void
}

export function updateText(field: TextValidationField, event: Event) {
  const value = (event.target as HTMLInputElement | HTMLTextAreaElement).value
  if (value !== field.$value) {
    // Regle's default reset would make the last edit the new initial value.
    // Keep the original baseline while deferring new errors until blur/change.
    if (event.type === 'input' && field.$dirty && !field.$errors.length) {
      field.$reset({ toInitialState: true, clearExternalErrors: false })
    }
    field.$value = value
  }
  if (event.type === 'change') field.$touch()
}

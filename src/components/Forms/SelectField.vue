<script lang="ts" setup>
import { useFieldValue, type ValidationField } from './field'
import { useId } from 'vue'
import FormField from './FormField.vue'
import { Icon } from '@iconify/vue'

const props = defineProps<{
  field: ValidationField<string | number>
  name: string
  title: string
  toolparamdescription: string
  options: {
    value?: string | number
    title: string
  }[]
}>()

const id = useId()

const valueModel = useFieldValue(() => props.field)
</script>

<template>
  <form-field :id :title :error-message="field.$errors[0]">
    <select
      :id
      v-model="valueModel"
      :name
      :toolparamdescription
      :aria-invalid="field.$errors.length ? 'true' : 'false'"
      @change="field.$touch()"
    >
      <button>
        <selectedcontent />
        <icon icon="solar:alt-arrow-down-outline" class="icon" />
      </button>
      <option v-for="option in options" :key="option.value" :value="option.value">
        {{ option.title }}
      </option>
    </select>
  </form-field>
</template>

<style lang="css" scoped>
button {
  display: flex;
  gap: var(--spacing-2);
  align-items: center;
  justify-content: space-between;
  inline-size: 100%;
}

.icon {
  flex: 0 0 auto;
  inline-size: 1em;
  aspect-ratio: 0.571;
  transition: rotate var(--transition);
}

select {
  display: flex;
  gap: var(--spacing-2);
  align-items: center;
  justify-content: space-between;
  appearance: base-select;

  &::checkmark {
    display: block;
    inline-size: 1em;
    aspect-ratio: 1.348;
    content: '';
    background: currentcolor;
    clip-path: var(--check);
    fill: currentcolor;
  }

  &::picker-icon {
    display: none;
  }

  &:open {
    .icon {
      rotate: -180deg;
    }
  }

  &[value=''] {
    &::before {
      content: '-';
      opacity: 0;
    }
  }
}

::picker(select) {
  margin-block-start: var(--spacing-1);
  appearance: base-select;
  background-color: var(--color-bg);
  border: 2px solid var(--color-border-inverted);
  opacity: 0;
  transform-origin: top center;
  scale: 0.95;
  translate: 0;
  transition:
    scale var(--transition-reduced),
    opacity var(--transition-reduced),
    overlay var(--transition-reduced) allow-discrete,
    display var(--transition-reduced) allow-discrete;
}

:open::picker(select) {
  opacity: 1;
  scale: 1;
}

@starting-style {
  :open::picker(select) {
    opacity: 0;
    scale: 0.95;
  }
}

option {
  display: flex;
  gap: var(--spacing-2);
  padding: var(--spacing-2);
  color: var(--color-fg);

  &:focus {
    outline: none;
  }

  &:focus,
  &:hover {
    color: var(--color-primary-contrast);
    background-color: var(--color-primary-subtle);
  }

  &:checked {
    color: var(--color-primary-contrast);
    background-color: var(--color-primary-solid);
  }
}
</style>

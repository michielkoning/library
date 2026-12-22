<script lang="ts" setup>
import AppButton from '@/components/AppButton.vue'
import AppNotification from '@/components/AppNotification.vue'
import { ref } from 'vue'

defineProps<{
  buttonTitle: string
  successText: string
  status: 'idle' | 'pending' | 'success' | 'error'
  errors: string[]
  toolname: string
  tooldescription: string
}>()

const emit = defineEmits<{
  (event: 'submit-form'): void
}>()

const touched = ref(false)

const submit = () => {
  touched.value = true
  emit('submit-form')
}
</script>

<template>
  <app-notification v-if="status === 'success'" :title="successText" variant="success" />
  <form v-else method="post" novalidate :toolname :tooldescription @submit.prevent="submit">
    <slot />
    <div aria-live="assertive">
      <app-notification
        v-if="errors.length && touched"
        variant="warning"
        title="Het formulier is niet correct ingevuld"
      >
        <ul>
          <li v-for="(error, index) in errors" :key="index">
            {{ error }}
          </li>
        </ul>
      </app-notification>
    </div>
    <app-button :title="buttonTitle" type="submit" :disabled="status === 'pending'" />
  </form>
</template>

<style lang="css" scoped>
ul {
  padding-inline-start: 0;
  margin: 0;
  list-style: none outside;
}

[aria-live='assertive']:not(:empty) {
  margin-block-start: var(--spacing-4);
}
</style>

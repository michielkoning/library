<script setup lang="ts">
import CenterWrapper from '@/components/CenterWrapper.vue'
import AppForm from '@/components/Forms/AppForm.vue'
import FormFieldset from '@/components/Forms/FormFieldset.vue'
import SelectField from '@/components/Forms/SelectField.vue'
import TextareaField from '@/components/Forms/TextareaField.vue'
import TextField from '@/components/Forms/TextField.vue'
import type { z } from 'zod'
import { schema } from './formSchema'
import { flatErrors } from '@regle/core'
import { useRegleSchema } from '@regle/schemas'
import { computed, ref, type Ref } from 'vue'
import RadioGroup from '@/components/Forms/RadioGroup.vue'
import SearchField from '@/components/Forms/SearchField.vue'
import CheckboxGroup from '@/components/Forms/CheckboxGroup.vue'

type FormValues = z.infer<typeof schema>
const values = ref<z.input<typeof schema>>({
  search: '',
  name: '',
  comment: '',
  select: '',
  email: '',
  radio: 'option 2',
  checkboxes: ['option 1'],
})
const { r$ } = useRegleSchema(values, schema, { autoDirty: false })
const errors = computed(() =>
  flatErrors(r$.$errors, { includePath: true }).map((issue) => issue.message),
)
const submitted = ref<FormValues>()

const status: Ref<'idle' | 'pending' | 'success' | 'error'> = ref('idle')

async function submit() {
  const result = await r$.$validate()
  if (result.valid) onValid(result.data)
}

function onValid(data: FormValues) {
  submitted.value = { ...data, checkboxes: [...data.checkboxes] }
  status.value = 'pending'
  setTimeout(() => {
    status.value = 'success'
  }, 2000)
}
</script>

<template>
  <center-wrapper>
    <app-form
      tooldescription="Form"
      toolname="form"
      :errors
      button-title="Reactie plaatsen"
      success-text="success"
      :status
      @submit-form="submit"
    >
      <form-fieldset title="Adres" :columns="3">
        <search-field
          toolparamdescription="Search"
          name="search"
          :field="r$.search"
          title="Zoeken"
          class="search"
        />
        <text-field
          name="name"
          :field="r$.name"
          title="Name"
          toolparamdescription="Name"
          autocomplete="name"
        />
        <text-field
          name="email"
          :field="r$.email"
          title="Email"
          toolparamdescription="Email"
          type="email"
          autocomplete="email"
        />
        <select-field
          toolparamdescription="Select"
          :options="[
            {
              title: 'Option 1',
              value: 'option 1',
            },
            {
              title: 'Option 2',
              value: 'option 2',
            },
            {
              title: 'Option 3',
              value: 'option 3',
            },
          ]"
          name="select"
          :field="r$.select"
          title="Opties"
        />
        <textarea-field
          toolparamdescription="Comment"
          name="comment"
          :field="r$.comment"
          title="Reactie"
          class="comment"
        />
      </form-fieldset>
      <radio-group
        class="options"
        :options="[
          {
            title: 'Option 1',
            value: 'option 1',
          },
          {
            title: 'Option 2',
            value: 'option 2',
          },
          {
            title: 'Option 3',
            value: 'option 3',
          },
        ]"
        name="radio"
        :field="r$.radio"
        title="Radio opties"
      />
      <checkbox-group
        class="options"
        :options="[
          {
            title: 'Option 1',
            value: 'option 1',
          },
          {
            title: 'Option 2',
            value: 'option 2',
          },
          {
            title: 'Option 3',
            value: 'option 3',
          },
        ]"
        name="checkboxes"
        :field="r$.checkboxes"
        title="Checkboxes"
      />
    </app-form>
    <pre>{{ status === 'success' ? submitted : values }}</pre>
  </center-wrapper>
</template>

<style lang="css" scoped>
.search,
.options,
.comment {
  grid-column: span 3;
}
</style>

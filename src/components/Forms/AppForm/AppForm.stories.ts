import CenterWrapper from '@/components/CenterWrapper/CenterWrapper.vue'
import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { onUnmounted, ref } from 'vue'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { z } from 'zod'
import CheckboxGroup from '../CheckboxGroup/CheckboxGroup.vue'
import FormFieldset from '../FormFieldset/FormFieldset.vue'
import RadioGroup from '../RadioGroup/RadioGroup.vue'
import SearchField from '../SearchField/SearchField.vue'
import SelectField from '../SelectField/SelectField.vue'
import TextareaField from '../TextareaField/TextareaField.vue'
import './full-form.css'
import TextField from '../TextField/TextField.vue'
import AppForm from './AppForm.vue'

const meta = {
  component: AppForm,
} satisfies Meta<typeof AppForm>

export default meta

export const Default: StoryObj<typeof meta> = {
  args: {
    buttonTitle: 'Subscribe',
    successText: 'You are subscribed.',
    status: 'idle',
    errors: {},
    toolname: 'subscribe',
    tooldescription: 'Subscribe to the newsletter',
  },
  render: (args) => ({
    components: { AppForm, TextField },
    setup() {
      const submitted = ref(false)
      const { errors, handleSubmit } = useForm({
        validationSchema: {
          email: (value: string) => /.+@.+/.test(value) || 'Enter a valid email address.',
        },
      })
      const submit = handleSubmit(() => {
        submitted.value = true
      })
      return { args, errors, submit, submitted }
    },
    template: `
    <app-form v-bind="args" :status="submitted ? 'success' : args.status" :errors="errors" @submit-form="submit">
      <text-field name="email" type="email" title="Email address" toolparamdescription="Your email address" />
    </app-form>
  `,
  }),
}

const choices = ['option 1', 'option 2', 'option 3'] as const
const options = choices.map((value, index) => ({ title: `Option ${index + 1}`, value }))
const choice = z.enum([...choices, ''])

export const FullForm: StoryObj<typeof meta> = {
  args: {
    buttonTitle: 'Reactie plaatsen',
    successText: 'success',
    status: 'idle',
    errors: {},
    toolname: 'form',
    tooldescription: 'Form',
  },
  render: (args) => ({
    components: {
      AppForm,
      CenterWrapper,
      CheckboxGroup,
      FormFieldset,
      RadioGroup,
      SearchField,
      SelectField,
      TextareaField,
      TextField,
    },
    setup() {
      const { handleSubmit, errors, values } = useForm({
        name: 'form',
        validationSchema: toTypedSchema(
          z.object({
            search: z.string(),
            name: z.string().min(1, 'Het veld naam is verplicht'),
            comment: z.string(),
            email: z.email({ error: 'Het veld email is niet correct' }),
            select: choice.refine((value) => value !== '', 'Het veld select is verplicht'),
            radio: choice.refine((value) => value !== '', 'Het veld radio is verplicht'),
            checkboxes: z.array(choice).min(1, 'Het veld checkboxes is verplicht'),
          }),
        ),
        initialValues: {
          search: '',
          name: '',
          comment: '',
          select: '',
          email: '',
          radio: 'option 2',
          checkboxes: ['option 1'],
        },
      })
      const status = ref<'pending' | 'success'>()
      let timer: ReturnType<typeof setTimeout>
      const submit = handleSubmit(() => {
        status.value = 'pending'
        timer = setTimeout(() => {
          status.value = 'success'
        }, 2000)
      })
      onUnmounted(() => clearTimeout(timer))
      return { args, errors, options, status, submit, values }
    },
    template: `
      <center-wrapper>
        <app-form v-bind="args" :errors="errors" :status="status ?? args.status" @submit-form="submit">
          <form-fieldset title="Adres" :columns="3">
            <search-field class="story-form-row" name="search" title="Zoeken" toolparamdescription="Search" />
            <text-field name="name" title="Name" toolparamdescription="Name" autocomplete="name" />
            <text-field name="email" type="email" title="Email" toolparamdescription="Email" autocomplete="email" />
            <select-field name="select" title="Opties" toolparamdescription="Select" :options="options" />
            <textarea-field class="story-form-row" name="comment" title="Reactie" toolparamdescription="Comment" />
          </form-fieldset>
          <radio-group name="radio" title="Radio opties" :options="options" />
          <checkbox-group name="checkboxes" title="Checkboxes" :options="options" />
        </app-form>
        <pre>{{ values }}</pre>
      </center-wrapper>
    `,
  }),
}

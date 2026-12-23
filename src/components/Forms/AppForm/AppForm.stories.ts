import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import { useForm } from 'vee-validate'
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

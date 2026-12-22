import { z } from 'zod'

export const schema = z.object({
  search: z.string(),
  name: z.string().min(1, 'Het veld naam is verplicht'),
  comment: z.string(),
  email: z.email({
    error: 'Het veld email is niet correct',
  }),
  select: z.enum(['option 1', 'option 2', 'option 3', '']).refine((val) => val !== '', {
    error: 'Het veld select is verplicht',
  }),
  radio: z.enum(['option 1', 'option 2', 'option 3', '']).refine((val) => val !== '', {
    error: 'Het veld radio is verplicht',
  }),
  checkboxes: z
    .array(z.enum(['option 1', 'option 2', 'option 3', '']))
    .refine((val) => val.length, {
      error: 'Het veld checkboxes is verplicht',
    }),
})

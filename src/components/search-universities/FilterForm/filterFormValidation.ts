import { z } from 'zod'

export const filterFormValidationSchema = z.object({
  name: z.string().nullable(),
  term: z.object({ label: z.string(), value: z.string() }).nullable(),
  location: z.object({ label: z.string(), value: z.string() }).nullable(),
  admission_date: z.object({ label: z.string(), value: z.string() }).nullable()
})

export type FilterFormPayload = z.infer<typeof filterFormValidationSchema>

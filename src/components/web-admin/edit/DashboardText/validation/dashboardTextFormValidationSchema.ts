import { errorMessageForMandatory } from '@/utils/validationUtils'
import { z } from 'zod'

export const dashboardTextFormValidationSchema = z.object({
  description: z
    .string()
    .nonempty(errorMessageForMandatory('Content'))
    .max(2499, 'Content exceeds the allowable length')
})

export type DashboardTextFormPayload = z.infer<typeof dashboardTextFormValidationSchema>

import { z } from 'zod'
import { errorMessageForMandatory } from '@/utils/validationUtils'

export const NewsAddFormValidationSchema = z.object({
  content: z.string().nonempty(errorMessageForMandatory('Content')).max(2499, 'Content exceeds the allowable length')
})

export type NewsAddFormPayload = z.infer<typeof NewsAddFormValidationSchema>

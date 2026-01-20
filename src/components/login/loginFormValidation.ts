import { z } from 'zod'
import { errorMessageForMandatory, errorMessageForValueLen } from '@/utils/validationUtils'

export const loginFormValidationSchema = z.object({
  email: z.string().nonempty(errorMessageForMandatory('Email')).email('Invalid email'),
  password: z.string().nonempty(errorMessageForMandatory('Password')).min(5, errorMessageForValueLen('Password', 5))
})

export type LoginFormPayload = z.infer<typeof loginFormValidationSchema>

import { z } from 'zod'
import { errorMessageForMandatory, errorMessageForValueLen } from '@/utils/validationUtils'

export const resetPasswordFormValidationSchema = z.object({
  email: z.string().nonempty(errorMessageForMandatory('Email')).email('Invalid email')
})

export type ResetPasswordFormPayload = z.infer<typeof resetPasswordFormValidationSchema>

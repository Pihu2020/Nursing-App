import { errorMessageForMandatory } from '@/utils/validationUtils'
import { z } from 'zod'

type Required<T> = {
  [P in keyof T]-?: T[P]
}

export const institutionadminsCreateFormValidationSchema = z.object({
  username: z
    .string({
      required_error: errorMessageForMandatory('User'),
      invalid_type_error: errorMessageForMandatory('User')
    })
    .nonempty(errorMessageForMandatory('User')),

  university_id: z
    .string({
      required_error: errorMessageForMandatory('University'),
      invalid_type_error: errorMessageForMandatory('University')
    })
    .nonempty(errorMessageForMandatory('University'))
})

export type CreateInstitutionAdminFormPayload = Required<z.infer<typeof institutionadminsCreateFormValidationSchema>>

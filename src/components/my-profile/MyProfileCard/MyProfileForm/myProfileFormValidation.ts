import { z } from 'zod'
import { errorMessageForMandatory, errorMessageForValueLen, phoneRegExp } from '@/utils/validationUtils'

export const myProfileFormValidationSchema = z.object({
  first_name: z.string().nonempty(errorMessageForMandatory('First Name')),
  last_name: z.string().nonempty(errorMessageForMandatory('Last Name')),
  program_start_date: z.string().nullable(),
  //z.string({ required_error: errorMessageForMandatory('Anticiparted Start Date') }),
  email: z.string().nonempty(errorMessageForMandatory('Email')).email('Invalid email'),
  phone_number: z.string().nonempty(errorMessageForMandatory('phone_number')).regex(phoneRegExp, 'Invalid Phone Number')
})

export type MyProfileFormPayload = z.infer<typeof myProfileFormValidationSchema>

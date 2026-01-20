import { errorMessageForMandatory, errorMessageForValueLen, phoneRegExp } from '@/utils/validationUtils'
import { z } from 'zod'

export const getUsersUpdateFormValidationSchema = () =>
  z.object({
    first_name: z.string().nonempty(errorMessageForMandatory('First Name')),
    last_name: z.string().nonempty(errorMessageForMandatory('Last Name')),
    role: z.string().nonempty(errorMessageForMandatory('Role')),
    email: z.string().nonempty(errorMessageForMandatory('Email')).email('Invalid email'),
    // password: z
    //   .string()
    //   .nonempty(errorMessageForMandatory('Password'))
    //   .min(8, errorMessageForValueLen('Password', 8))
    //   .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/, {
    //     message: 'Password must contain at least one lowercase letter, one uppercase letter, and one number.'
    //   }),
    // confirm_password: z
    //   .string()
    //   .nonempty(errorMessageForMandatory('Confirm Password'))
    //   .min(5, errorMessageForValueLen('Confirm Password', 5)),
    phone_number: z
      .string()
      .nonempty(errorMessageForMandatory('Phone Number'))
      .regex(phoneRegExp, 'Invalid Phone Number'),
      program_start_date:z.string().nullable()
  })

export type UpdateUserFormPayload = z.infer<ReturnType<typeof getUsersUpdateFormValidationSchema>>

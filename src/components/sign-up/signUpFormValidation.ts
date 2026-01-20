import { z } from 'zod'
import { errorMessageForMandatory, errorMessageForValueLen, phoneRegExp } from '@/utils/validationUtils'

export const signUpFormValidationSchema = z
  .object({
    first_name: z.string().nonempty(errorMessageForMandatory('First Name')),
    last_name: z.string().nonempty(errorMessageForMandatory('Last Name')),
    program_start_date: z.string({ required_error: errorMessageForMandatory('Program Start Date') }),
    email: z.string().nonempty(errorMessageForMandatory('Email')).email('Invalid email'),
    phone_number: z
      .string()
      .nonempty(errorMessageForMandatory('Phone Number'))
      .regex(phoneRegExp, 'Invalid Phone Number'),
    password: z
      .string()
      .nonempty(errorMessageForMandatory('Password'))
      .min(14, errorMessageForValueLen('Password', 14))
      .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{14,}$/, {
        message: 'Password must contain at least one lowercase letter, one uppercase letter, one special character and one number.'
      }),
    confirm_password: z
      .string()
      .nonempty(errorMessageForMandatory('Confirm Password'))
      .min(14, errorMessageForValueLen('Confirm Password', 14)),
      token: z.string().nullable()
  })

  .refine(data => data.password === data.confirm_password, {
    message: 'Passwords don`t match',
    path: ['confirmPassword']
  })

export type SignUpFormPayload = z.infer<typeof signUpFormValidationSchema> & { termsOfUse?: null }

import { z } from 'zod'
import { errorMessageForMandatory } from '@/utils/validationUtils'

export const mainInformationEditFormValidationSchema = z.object({
  name: z.string().nonempty(errorMessageForMandatory('Name')),
  address: z.string().nonempty(errorMessageForMandatory('Address')),
  state: z.string().nonempty(errorMessageForMandatory('State')),
  city: z.string().nonempty(errorMessageForMandatory('City')),
  description: z
    .string()
    .nonempty(errorMessageForMandatory('Description'))
    .max(2499, 'Content exceeds the allowable length'),
  program_distinctives: z.string().nullable(),
  degree_programs: z.string().nullable(),
  admission_date: z.string().nullable(),
  NCLEX_pass_rate: z.string().nullable(),
  contact_information: z.string().nullable(),
  cost: z.string().max(2499, 'Content exceeds the allowable length').nullable(),
  curriculum_plans: z.string().max(2499, 'Content exceeds the allowable length').nullable(),
  admission_requirements: z.string().max(2499, 'Content exceeds the allowable length').nullable(),
  extra_curricular_activities: z.string().max(2499, 'Content exceeds the allowable length').nullable()
})

export type MainInformationFormPayload = z.infer<typeof mainInformationEditFormValidationSchema>

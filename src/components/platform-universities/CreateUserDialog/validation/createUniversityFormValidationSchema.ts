import { errorMessageForMandatory } from '@/utils/validationUtils'
import { z } from 'zod'

export const getUniversitiesCreateFormValidationSchema = () =>
  z.object({
    name: z.string().nonempty(errorMessageForMandatory('Name')),
    address: z.string().nonempty(errorMessageForMandatory('Address')),
    state: z.string().nonempty(errorMessageForMandatory('State')),
    city: z.string().nonempty(errorMessageForMandatory('City')),
    description: z.string().nullable(),
    // description: z
    //   .string()
    //   .nonempty(errorMessageForMandatory('Description'))
    //   .max(2499, 'Content exceeds the allowable length'),
    latitude: z.number({
      required_error: errorMessageForMandatory('Latitude'),
      invalid_type_error: errorMessageForMandatory('Latitude')
    }),
    longitude: z.number({
      required_error: errorMessageForMandatory('Longitude'),
      invalid_type_error: errorMessageForMandatory('Longitude')
    }),
    program_distinctives: z.string().nullable(),
    degree_programs: z.string().nullable(),
    admission_date: z.string().nullable(),
    NCLEX_pass_rate: z.string().nullable(),
    contact_information: z.string().nullable(),
    locations: z.string().nullable(),
    institution_type: z.string().nullable(),
    cost: z.string().max(2499, 'Content exceeds the allowable length').nullable(),
    curriculum_plans: z.string().max(2499, 'Content exceeds the allowable length').nullable(),
    admission_requirements: z.string().max(2499, 'Content exceeds the allowable length').nullable(),
    extra_curricular_activities: z.string().max(2499, 'Content exceeds the allowable length').nullable(),
    admission_date_spring:z.any(),
    admission_date_fall:z.any(),
    admission_date_summer:z.any(),
    degree_programs_2years: z.any(),
    degree_programs_4years: z.any(),
    degree_programs_others: z.any()
  })

export type CreateUniversityFormPayload = z.infer<ReturnType<typeof getUniversitiesCreateFormValidationSchema>>

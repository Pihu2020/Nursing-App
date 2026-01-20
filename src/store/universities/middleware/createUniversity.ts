import { createAsyncThunk } from '@reduxjs/toolkit'
import { AxiosError } from 'axios'
import toast from 'react-hot-toast'
import { universitiesService } from '../universitiesService'
import { CreateUniversityFormPayload } from '@/components/platform-universities/CreateUserDialog/validation/createUniversityFormValidationSchema'

export const createUniversity = createAsyncThunk(
  'universities/createUniversityStatus',
  async (arg: CreateUniversityFormPayload, thunkAPI) => {
    try {
      const payload = {
        name: arg.name,
        address: arg.address,
        state: arg.state,
        city: arg.city,
        latitude: arg.latitude,
        longitude: arg.longitude,
        description: arg.description,
        program_distinctives: arg.program_distinctives,
        degree_programs: arg.degree_programs,
        NCLEX_pass_rate: arg.NCLEX_pass_rate,
        contact_information: arg.contact_information,
        institution_type: arg.institution_type,
        cost: arg.cost,
        locations: arg.locations,
        curriculum_plans: arg.curriculum_plans,
        admission_requirements: arg.admission_requirements,
        extra_curricular_activities: arg.extra_curricular_activities,
        admission_date_spring: Number(arg.admission_date_spring) ,
        admission_date_fall: Number(arg.admission_date_fall),
        admission_date_summer: Number(arg.admission_date_summer),
        degree_programs_2years: Number(arg.degree_programs_2years),
        degree_programs_4years: Number(arg.degree_programs_4years),
        degree_programs_others: Number(arg.degree_programs_others)
      }

      await universitiesService.createUniversity(payload)

      toast.success('University has been successfully created.')
    } catch (err) {
      toast.error('Error during university creation.')

      return thunkAPI.rejectWithValue((err as AxiosError).response?.data)
    }
  }
)

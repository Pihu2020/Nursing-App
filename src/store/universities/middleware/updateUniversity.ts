import { createAsyncThunk } from '@reduxjs/toolkit'
import { AxiosError } from 'axios'
import toast from 'react-hot-toast'
import { universitiesService } from '../universitiesService'
import { CreateUniversityFormPayload } from '@/components/platform-universities/CreateUserDialog/validation/createUniversityFormValidationSchema'
import { RootState } from '@/store'
import { IUniversity } from '../types/IUniversity'
import { MainInformationFormPayload } from '@/components/admin/edit/institution-info/MainInformationFormValidation'

export const updateUniversity = createAsyncThunk(
  'universities/updateUniversitytatus',
  async (arg: CreateUniversityFormPayload | MainInformationFormPayload, thunkAPI) => {
    const state = thunkAPI.getState() as RootState
    const selectedUniversity = state.universities.selectedUniversity as IUniversity
    try {
      const payload = {
        ...selectedUniversity,
        name: arg.name,
        address: arg.address,
        state: arg.state,
        city: arg.city,
        description: arg.description,
        latitude: (arg as CreateUniversityFormPayload).latitude ?? selectedUniversity?.latitude,
        longitude: (arg as CreateUniversityFormPayload).longitude ?? selectedUniversity?.longitude,
        program_distinctives: arg.program_distinctives,
        degree_programs: arg.degree_programs,
        NCLEX_pass_rate: arg.NCLEX_pass_rate,
        contact_information: arg.contact_information,
        locations: (arg as CreateUniversityFormPayload).locations ?? selectedUniversity?.locations ?? null,
        institution_type: (arg as CreateUniversityFormPayload).institution_type ?? selectedUniversity?.institution_type ?? null,
        cost: arg.cost,
        curriculum_plans: arg.curriculum_plans,
        admission_requirements: arg.admission_requirements,
        extra_curricular_activities: arg.extra_curricular_activities,
        admission_date_spring:Number((arg as CreateUniversityFormPayload).admission_date_spring) ,
        admission_date_fall:Number((arg as CreateUniversityFormPayload).admission_date_fall),
        admission_date_summer: Number((arg as CreateUniversityFormPayload).admission_date_summer),
        degree_programs_2years: Number((arg as CreateUniversityFormPayload).degree_programs_2years),
        degree_programs_4years: Number((arg as CreateUniversityFormPayload).degree_programs_4years),
        degree_programs_others: Number((arg as CreateUniversityFormPayload).degree_programs_others)
      }
      await universitiesService.updateUniversity(payload)

      toast.success('Data has been saved')
    } catch (err) {
      toast.error('Data could not be saved due to an error')

      return thunkAPI.rejectWithValue((err as AxiosError).response?.data)
    }
  }
)

import { createAsyncThunk } from '@reduxjs/toolkit'
import { AxiosError } from 'axios'
import toast from 'react-hot-toast'
import { institutionadminsService } from '../institutionadminsService'
import { CreateInstitutionAdminFormPayload } from 'src/components/institutionadmins/InstitutionAdminDialog/validation/createInstitutionAdminFormValidationSchema'
import { RequiredNonNullable } from '@/utils/validationUtils'

export const createInstitutionAdmin = createAsyncThunk(
  'institutionadmins/createInstitutionAdminStatus',
  async (arg: RequiredNonNullable<CreateInstitutionAdminFormPayload>, thunkAPI) => {
    try {
      await institutionadminsService.createInstitutionAdmin(arg)

      toast.success('Data has been saved')
    } catch (err:any) {
      if(err.response.status==400)
      {
        toast.error(err.response.data.detail)
      } else {
      toast.error('Data could not be saved due to an error')
    }
      return thunkAPI.rejectWithValue((err as AxiosError).response?.data)
    }
  }
)

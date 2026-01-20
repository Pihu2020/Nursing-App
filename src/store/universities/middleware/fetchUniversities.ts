import { createAsyncThunk } from '@reduxjs/toolkit'
import { AxiosError } from 'axios'
import toast from 'react-hot-toast'
import { universitiesService } from '../universitiesService'
import { FilterFormPayload } from '@/components/search-universities/FilterForm/filterFormValidation'

export const fetchUniversities = createAsyncThunk(
  'universities/fetchUniverities',
  async (arg: Partial<FilterFormPayload> | undefined, thunkAPI) => {
    try {
      const response = await universitiesService.getUniversities(arg)

      return response
    } catch (err) {
      toast.error('Error during fetch universities')

      return thunkAPI.rejectWithValue((err as AxiosError).response?.data)
    }
  }
)

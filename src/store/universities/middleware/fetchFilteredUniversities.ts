import { createAsyncThunk } from '@reduxjs/toolkit'
import { AxiosError } from 'axios'
import toast from 'react-hot-toast'
import { universitiesService } from '../universitiesService'
import { FilterFormPayload } from '@/components/search-universities/FilterForm/filterFormValidation'

export const fetchFilteredUniversities = createAsyncThunk(
  'universities/fetchFilteredUniverities',
  async (
    arg:
      | {
          name?: string
          term?: string
          location?: string
          admission_date?: string
          page: number
        }
      | undefined,
    thunkAPI
  ) => {
    try {
      const response = await universitiesService.getFiltredUniversities(arg)

      return response
    } catch (err) {
      toast.error('Error during fetch universities')

      return thunkAPI.rejectWithValue((err as AxiosError).response?.data)
    }
  }
)

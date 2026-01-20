import { createAsyncThunk } from '@reduxjs/toolkit'
import { AxiosError } from 'axios'
import toast from 'react-hot-toast'
import { universitiesService } from '@/store/universities/universitiesService'

export const fetchUniversities = createAsyncThunk(
  'institutionadmins/fetchUniverities',
  async (_arg: undefined, thunkAPI) => {
    try {
      const response = await universitiesService.getUniversities()

      return response
    } catch (err) {
      toast.error('Error during fetch universities')

      return thunkAPI.rejectWithValue((err as AxiosError).response?.data)
    }
  }
)

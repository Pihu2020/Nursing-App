import { createAsyncThunk } from '@reduxjs/toolkit'
import { AxiosError } from 'axios'
import toast from 'react-hot-toast'
import { universitiesService } from '../universitiesService'
import { RootState } from '@/store'

export const fetchUniversity = createAsyncThunk(
  'universities/fetchUniverity',
  async (arg: string | undefined, thunkAPI) => {
    try {
      const state = thunkAPI.getState() as RootState
      const selectedUniversityId = state.universities.selectedUniversity?.id!

      const response = await universitiesService.getUniversity(arg ?? selectedUniversityId)

      return response
    } catch (err) {
      toast.error('Error during fetch university')

      return thunkAPI.rejectWithValue((err as AxiosError).response?.data)
    }
  }
)

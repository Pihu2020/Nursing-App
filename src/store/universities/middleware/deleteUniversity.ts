import { createAsyncThunk } from '@reduxjs/toolkit'
import { AxiosError } from 'axios'
import { toast } from 'react-hot-toast'
import { RootState } from '@/store'
import { universitiesService } from '../universitiesService'
import { IUniversity } from '../types/IUniversity'

export const deleteUniversity = createAsyncThunk(
  'universities/deleteUniversityStatus',
  async (_arg: undefined, thunkAPI) => {
    const state = thunkAPI.getState() as RootState
    const universityId = (state.universities.selectedUniversity as IUniversity).id

    try {
      await universitiesService.deleteUniversity({
        university_id: universityId
      })

      toast.success('Data has been deleted')
    } catch (err) {
      toast.error('Data could not be deleted due to an error')

      return thunkAPI.rejectWithValue((err as AxiosError).response?.data)
    }
  }
)

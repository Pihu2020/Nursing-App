import { createAsyncThunk } from '@reduxjs/toolkit'
import { AxiosError } from 'axios'
import toast from 'react-hot-toast'
import { profileService } from '../profileService'

export const fetchInquireUniversity = createAsyncThunk(
  'profile/fetchInquireUniversity',
  async (_arg: undefined, thunkAPI) => {
    try {
      const response = await profileService.getProfileUniversities()

      return response.data.map(el => {
        return { ...el.university, id: el.id }
      })
    } catch (err) {
      toast.error('Error during fetch inquire universities')

      return thunkAPI.rejectWithValue((err as AxiosError).response?.data)
    }
  }
)

import { createAsyncThunk } from '@reduxjs/toolkit'
import { AxiosError } from 'axios'
import toast from 'react-hot-toast'
import { profileService } from '../profileService'

export const fetchAssociatedUniversity = createAsyncThunk(
  'profile/fetchAssociatedUniversityStatus',
  async (_arg: undefined, thunkAPI) => {
    try {
      const associatedUniversityResponse = await profileService.getAssociatedUniversity()

      if (
        associatedUniversityResponse?.data &&
        associatedUniversityResponse.data[0] &&
        associatedUniversityResponse.data[0].university
      ) {
        return associatedUniversityResponse.data[0].university
      }

      return null
    } catch (err) {
      toast.error('Error during fetch associated university')

      return thunkAPI.rejectWithValue((err as AxiosError).response?.data)
    }
  }
)

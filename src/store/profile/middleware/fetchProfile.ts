import { createAsyncThunk } from '@reduxjs/toolkit'
import { AxiosError } from 'axios'
import toast from 'react-hot-toast'
import { profileService } from '../profileService'

export const fetchProfile = createAsyncThunk(
  'profile/fetchProfileStatus',
  async (arg: { fromInit: boolean } | undefined, thunkAPI) => {
    try {
      const response = await profileService.getProfile()

      return response.data
    } catch (err) {
      if (!arg?.fromInit) {
        toast.error('Error during fetch profile')
      }

      return thunkAPI.rejectWithValue((err as AxiosError).response?.data)
    }
  }
)

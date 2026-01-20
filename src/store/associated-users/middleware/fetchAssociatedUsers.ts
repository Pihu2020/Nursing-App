import { createAsyncThunk } from '@reduxjs/toolkit'
import { AxiosError } from 'axios'
import toast from 'react-hot-toast'
import { associatedUsersService } from '../associatedUsersService'
import { RootState } from '@/store'

export const fetchAssociatedUsers = createAsyncThunk(
  'associated-users/fetchAssociatedUsersStatus',
  async (_arg: undefined, thunkAPI) => {
    try {
      const state = thunkAPI.getState() as RootState

      const university_id = state.profile.data.associatedUniversity?.id

      const payload = { university_id: university_id! }
      const response = await associatedUsersService.getAssociatedUsers(payload)

      return response.data
    } catch (err) {
      toast.error('Something went wrong when fetching the data')

      return thunkAPI.rejectWithValue((err as AxiosError).response?.data)
    }
  }
)

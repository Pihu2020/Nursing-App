import { associatedUsersService } from '@/store/associated-users/associatedUsersService'
import { createAsyncThunk } from '@reduxjs/toolkit'
import { AxiosError } from 'axios'
import toast from 'react-hot-toast'

export const fetchAllUsers = createAsyncThunk(
  'institutionadmins/fetchAllUsersStatus',
  async (_arg: undefined, thunkAPI) => {
    try {
      const response = await associatedUsersService.getAllUsers()

      const users = response.data

      return users
    } catch (err) {
      toast.error('Something went wrong when fetching users')

      return thunkAPI.rejectWithValue((err as AxiosError).response?.data)
    }
  }
)

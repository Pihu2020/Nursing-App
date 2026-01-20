import { createAsyncThunk } from '@reduxjs/toolkit'
import { AxiosError } from 'axios'
import { toast } from 'react-hot-toast'
import { RootState } from '@/store'
import { IUser } from '../types/IUser'
import { platformUsersService } from '../platformUsersService'

export const deleteUser = createAsyncThunk(
  'universities/deleteUserStatus',
  async (_arg: undefined, thunkAPI) => {
    try {
      const state = thunkAPI.getState() as RootState
      console.log(state.platformUsers.selectedUser);
       const user_email = (state.platformUsers.selectedUser as IUser).email
      await platformUsersService.deleteUser({
        user_email: user_email
      })

      toast.success('User has been deleted successfully')
    } catch (err) {
      toast.error('Data could not be deleted due to an error')

      return thunkAPI.rejectWithValue((err as AxiosError).response?.data)
    }
  }
)

import { createAsyncThunk } from '@reduxjs/toolkit'
import { AxiosError } from 'axios'
import toast from 'react-hot-toast'
import { CreateUserFormPayload } from '@/components/platform-users/CreateUserDialog/validation/createUserFormValidationSchema'
import { platformUsersService } from '../platformUsersService'

export const createUser = createAsyncThunk(
  'platform-users/createUserStatus',
  async (arg: CreateUserFormPayload, thunkAPI) => {
    try {
      const payload = { ...arg, program_start_date: null }

      await platformUsersService.createUser(payload)

      toast.success('User has been successfully created.')
    } catch (err) {
      toast.error('Error during user creation.')

      return thunkAPI.rejectWithValue((err as AxiosError).response?.data)
    }
  }
)

import { createAsyncThunk } from '@reduxjs/toolkit'
import { AxiosError } from 'axios'
import toast from 'react-hot-toast'
import { RootState } from '@/store'
import { MainInformationFormPayload } from '@/components/admin/edit/institution-info/MainInformationFormValidation'
import { IUser } from '../types/IUser'
import { platformUsersService } from '../platformUsersService'
import { UpdateUserFormPayload } from '@/components/platform-users/CreateUserDialog/validation/updateUserFormValidationSchema'

export const updateUser = createAsyncThunk(
  'universities/updateUserStatus',
  async (arg: UpdateUserFormPayload, thunkAPI) => {
    const state = thunkAPI.getState() as RootState
  //  const selectedUser = state.platformUsers.selectedUser as IUser
    try {
      const payload = {
        ...arg,
        }
      await platformUsersService.updateUser(payload)
      toast.success('User has been updated successfully')
    } catch (err) {
      toast.error('Data could not be updated due to an error')

      return thunkAPI.rejectWithValue((err as AxiosError).response?.data)
    }
  }
)

import { ResetPasswordFormPayload } from '@/components/reset-password/resetPasswordFormValidation'
import { createAsyncThunk } from '@reduxjs/toolkit'
import { AxiosError } from 'axios'
import { authService } from '../authService'
import toast from 'react-hot-toast'

export const resetPassword = createAsyncThunk(
  'auth/resetPasswordStatus',
  async (arg: ResetPasswordFormPayload, thunkAPI) => {
    try {
      await authService.resetPassword(arg)

      toast.success('The password has been successfully reset. Please check your email for instructions.')
    } catch (err) {
      toast.error('Error during password reset.')

      return thunkAPI.rejectWithValue((err as AxiosError).response?.data)
    }
  }
)

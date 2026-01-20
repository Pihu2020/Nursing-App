import { SignUpFormPayload } from '@/components/sign-up/signUpFormValidation'
import { createAsyncThunk } from '@reduxjs/toolkit'
import { authService } from '../authService'
import { AxiosError } from 'axios'
import Router from 'next/router'
import toast from 'react-hot-toast'

export const signUp = createAsyncThunk('auth/signUp', async (arg: SignUpFormPayload, thunkAPI) => {
  try {
    await authService.signUp(arg)

    toast.success('User registered sucessfully. Please check your email for confirmation link.')
    Router.push('/login')
  } catch (err) {
    return thunkAPI.rejectWithValue((err as AxiosError).response?.data)
  }
})

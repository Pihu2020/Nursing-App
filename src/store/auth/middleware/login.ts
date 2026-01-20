import { LoginFormPayload } from '@/components/login/loginFormValidation'
import { createAsyncThunk } from '@reduxjs/toolkit'
import { AxiosError } from 'axios'
import { authService } from '../authService'
import { initAuth } from './initAuth'
import { authSession } from '@/store/utils/axios/AuthSession'

export const login = createAsyncThunk('auth/loginStatus', async (arg: LoginFormPayload, thunkAPI) => {
  try {
    const response = await authService.login(arg)
    authSession.setAccessToken(response.data.access_token)

    await thunkAPI.dispatch(initAuth())
  } catch (err) {
    return thunkAPI.rejectWithValue((err as AxiosError).response?.data)
  }
})

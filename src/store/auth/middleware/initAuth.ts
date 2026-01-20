import { authSession } from '@/store/utils/axios/AuthSession'
import { createAsyncThunk, unwrapResult } from '@reduxjs/toolkit'
import { fetchProfile } from '@/store/profile/middleware/fetchProfile'
import { fetchAssociatedUniversity } from '@/store/profile/middleware/fetchAssociatedUniversity'

export const initAuth = createAsyncThunk('auth/initAuthStatus', async (_arg: undefined, thunkAPI) => {
  try {
    const accessToken = await authSession.getAccessToken()

    if (accessToken) {
      const identityResponse = unwrapResult(await thunkAPI.dispatch(fetchProfile({ fromInit: true })))

      authSession.upsertAuthUser(identityResponse)

      if (identityResponse.role === 'admin' || identityResponse.role === 'recruiter') {
        await thunkAPI.dispatch(fetchAssociatedUniversity())
      }
    }

    return Boolean(accessToken)
  } catch (err) {
    return thunkAPI.rejectWithValue(false)
  }
})

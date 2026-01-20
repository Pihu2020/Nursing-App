import { PayloadAction, createSlice } from '@reduxjs/toolkit'
import { IAuthState } from './types/IAuthState'
import { login } from './middleware/login'
import { initAuth } from './middleware/initAuth'
import { logout } from './middleware/logout'

const initialState: IAuthState = {
  isAuthentified: false,
  isLoadingLogin: false,
  isInitiallyLoading: true,
  isLoadingCreateUser: false,
  isLogoutDialogOpened: false
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    openLogoutDialogAction: (state, action: PayloadAction<{ open: boolean }>) => {
      const { open } = action.payload

      state.isLogoutDialogOpened = open

      return state
    }
  },
  extraReducers: builder => {
    // Login
    builder.addCase(login.pending, state => {
      state.isLoadingLogin = true
    })
    builder.addCase(login.fulfilled, state => {
      state.isLoadingLogin = false
      state.isAuthentified = true
    })
    builder.addCase(login.rejected, state => {
      state.isLoadingLogin = false
    })

    /* Init auth logic */
    builder.addCase(initAuth.fulfilled, (state, actiion) => {
      state.isInitiallyLoading = false
      state.isAuthentified = actiion.payload
    })
    builder.addCase(initAuth.rejected, state => {
      state.isInitiallyLoading = false
      state.isAuthentified = false
    })

    // Logout
    builder.addCase(logout.fulfilled, state => {
      state.isAuthentified = false
      state.isLogoutDialogOpened = false
    })
  }
})

export default authSlice.reducer
export const { openLogoutDialogAction } = authSlice.actions

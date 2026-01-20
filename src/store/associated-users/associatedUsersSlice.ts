import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { IAssociatedUsersState } from './types/IAssociatedUsersState'
import { logout } from '../auth/middleware/logout'

const initialState: IAssociatedUsersState = {}

const associatedUsersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {},

  extraReducers: builder => {
    // Logout
    builder.addCase(logout.fulfilled, state => {
      return initialState
    })
  }
})

export default associatedUsersSlice.reducer

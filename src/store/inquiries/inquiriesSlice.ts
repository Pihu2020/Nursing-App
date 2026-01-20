import { createSlice } from '@reduxjs/toolkit'
import { fetchInquiries } from './middleware/fetchInquiries'

import { IInquiriesState } from './types/IInquiriesState'
import { logout } from '../auth/middleware/logout'

const initialState: IInquiriesState = {
  isLoading: false
}

const inquiriesSlice = createSlice({
  name: 'inquiries',
  initialState,
  reducers: {},

  extraReducers: builder => {
    //  Inquiries Fetch Logic
    builder.addCase(fetchInquiries.pending, state => {
      state.isLoading = true
    })
    builder.addCase(fetchInquiries.fulfilled, (state, action) => {
      state.isLoading = false
    })
    builder.addCase(fetchInquiries.rejected, state => {
      state.isLoading = false
    })

    // Logout
    builder.addCase(logout.fulfilled, state => {
      return initialState
    })
  }
})

export default inquiriesSlice.reducer

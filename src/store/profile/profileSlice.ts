import { createSlice } from '@reduxjs/toolkit'
import { IProfileState } from './types/IProfileState'
import { fetchProfile } from './middleware/fetchProfile'
import { updateProfile } from './middleware/updateProfile'
import { logout } from '../auth/middleware/logout'
import { fetchAssociatedUniversity } from './middleware/fetchAssociatedUniversity'
import { fetchInquireUniversity } from './middleware/fetchInquireUniversities'

const initialState: IProfileState = {
  isLoadingProfile: false,
  isLoadingCourses: false,
  isUpdating: false,
  isEdit: false,
  error: false,
  data: {
    profile: null,
    associatedUniversity: null,
    universityInquires: []
  }
}

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    toggleEdit: state => {
      state.isEdit = !state.isEdit

      return state
    }
  },
  extraReducers: builder => {
    builder.addCase(fetchProfile.pending, (state, payload) => {
      state.isLoadingProfile = true
      state.error = false
    })
    builder.addCase(fetchProfile.fulfilled, (state, action) => {
      state.isLoadingProfile = false
      state.data.profile = action.payload
    })
    builder.addCase(fetchProfile.rejected, state => {
      state.isLoadingProfile = false
      state.error = true
    })

    builder.addCase(fetchAssociatedUniversity.fulfilled, (state, action) => {
      state.data.associatedUniversity = action.payload
    })

    builder.addCase(updateProfile.pending, state => {
      state.isUpdating = true
    })
    builder.addCase(updateProfile.fulfilled, (state, action) => {
      state.isUpdating = false
      state.isEdit = false
    })
    builder.addCase(updateProfile.rejected, state => {
      state.isUpdating = false
    })

    builder.addCase(fetchInquireUniversity.fulfilled, (state, action) => {
      state.isLoadingCourses = false
      state.data.universityInquires = action.payload
    })
    builder.addCase(fetchInquireUniversity.pending, state => {
      state.isLoadingCourses = true
    })
    builder.addCase(fetchInquireUniversity.rejected, state => {
      state.isLoadingCourses = false
      state.error = true
    })

    // Logout
    builder.addCase(logout.fulfilled, state => {
      return initialState
    })
  }
})

export const { toggleEdit } = profileSlice.actions

export default profileSlice.reducer

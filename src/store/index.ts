import { useDispatch } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'

// Redux slices import
import newsSlice from './news/newsSlice'
import authSlice from './auth/authSlice'
import profileSlice from './profile/profileSlice'
import inquiriesSlice from './inquiries/inquiriesSlice'
import universitiesSlice from './universities/universitiesSlice'
import associatedUsersSlice from './associated-users/associatedUsersSlice'
import institutionadminsSlice from './institutionadmins/institutionadminsSlice'
import platformUsersSlice from './platform-users/platformUsersSlice'

export const store = configureStore({
  reducer: {
    news: newsSlice,
    auth: authSlice,
    profile: profileSlice,
    inquiries: inquiriesSlice,
    universities: universitiesSlice,
    platformUsers: platformUsersSlice,
    associatedUsers: associatedUsersSlice,
    institutionadmins: institutionadminsSlice
  }
})

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>

export type AppDispatch = typeof store.dispatch

export const useAppDispatch = () => useDispatch<AppDispatch>()

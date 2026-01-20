import { MyProfileFormPayload } from '@/components/my-profile/MyProfileCard/MyProfileForm/myProfileFormValidation'
import { RootState } from '@/store'
import { createAsyncThunk } from '@reduxjs/toolkit'
import { AxiosError } from 'axios'
import toast from 'react-hot-toast'
import { profileService } from '../profileService'
import { fetchProfile } from './fetchProfile'

export const updateProfile = createAsyncThunk(
  'profile/updateProfileStatus',
  async (arg: MyProfileFormPayload, thunkAPI) => {
    const state = thunkAPI.getState() as RootState
    const profile = state.profile.data.profile!

    const updatedProfile = { ...profile, ...arg }

    try {
      await profileService.updateProfile(updatedProfile)
      await thunkAPI.dispatch(fetchProfile())

      toast.success('Data has been saved')
    } catch (err) {
      toast.error('Data could not be saved due to an error')

      return thunkAPI.rejectWithValue((err as AxiosError).response?.data)
    }
  }
)

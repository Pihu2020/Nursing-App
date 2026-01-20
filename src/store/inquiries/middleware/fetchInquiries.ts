import { createAsyncThunk } from '@reduxjs/toolkit'
import { AxiosError } from 'axios'
import toast from 'react-hot-toast'
import { inquiriesService } from '../inquiriesService'
import { IGetRowsParams } from 'ag-grid-community'
import { RootState } from '@/store'

export const fetchInquiries = createAsyncThunk(
  'inquiries/fetchInquiriesStatus',
  async (arg: IGetRowsParams, thunkAPI) => {
    const state = thunkAPI.getState() as RootState

    const university_id = state.profile.data.associatedUniversity?.id

    try {
      const payload = {
        university_id: university_id!,
        days: arg.filterModel.date.filter as number
      }

      const response = await inquiriesService.getInquiries(payload)

      return response.data
    } catch (err) {
      toast.error('Something went wrong when fetching the data')

      return thunkAPI.rejectWithValue((err as AxiosError).response?.data)
    }
  }
)

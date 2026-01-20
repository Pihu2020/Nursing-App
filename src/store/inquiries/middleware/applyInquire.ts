import { createAsyncThunk } from '@reduxjs/toolkit'
import toast from 'react-hot-toast'
import { AxiosError } from 'axios'
import { inquiriesService } from '../inquiriesService'

export const applyInquire = createAsyncThunk('inquire/api/inquires', async (arg: string, thunkAPI) => {
  try {
    const response = await inquiriesService.applyInquire(arg)

    toast.success('Inquiry applied successfully',{
      id: "inquiry"
    })
    return response
  } catch (err) {
    toast.error('Error during inquiry application')

    return thunkAPI.rejectWithValue((err as AxiosError).response?.data)
  }
})

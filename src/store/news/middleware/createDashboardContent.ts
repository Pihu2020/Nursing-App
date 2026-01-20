import { createAsyncThunk } from '@reduxjs/toolkit'
import { AxiosError } from 'axios'
import toast from 'react-hot-toast'
import { newsService } from '../newsService'

export const createDashboardContent = createAsyncThunk(
  'news/createDashboardContentStatus',
  async (arg: { text_value: string; name: string }, thunkAPI) => {
    try {
      await newsService.createDashboardContent(arg)

      toast.success('Data has been saved')
    } catch (err) {
      toast.error('Data could not be saved due to an error')

      return thunkAPI.rejectWithValue((err as AxiosError).response?.data)
    }
  }
)

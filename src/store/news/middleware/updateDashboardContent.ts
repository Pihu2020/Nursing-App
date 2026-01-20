import { createAsyncThunk } from '@reduxjs/toolkit'
import { AxiosError } from 'axios'
import toast from 'react-hot-toast'
import { newsService } from '../newsService'

export const updateDashboardContent = createAsyncThunk(
  'news/updateDashboardContentStatus',
  async (arg: { text_value: string; name: string; id: string }, thunkAPI) => {
    try {
      await newsService.updateDashboardContent(arg)

      toast.success('Data has been saved')
    } catch (err) {
      toast.error('Data could not be saved due to an error')

      return thunkAPI.rejectWithValue((err as AxiosError).response?.data)
    }
  }
)

import { createAsyncThunk } from '@reduxjs/toolkit'
import { AxiosError } from 'axios'
import toast from 'react-hot-toast'
import { newsService } from '../newsService'
import { universitiesService } from '@/store/universities/universitiesService'

export const fetchDashboardContent = createAsyncThunk(
  'news/fetchDashboardContentStatus',
  async (_arg: undefined, thunkAPI) => {
    try {
      const response = await Promise.all([
        newsService.fetchDashboardContent({ name: 'public_main' }),
        newsService.fetchDashboardContent({ name: 'public_footer' }),
        universitiesService.getMap()
      ])

      const public_main = response[0].data
      const public_footer = response[1].data
      const map = response[2].filter(el => Boolean(el.latitude && el.longitude))

      return { public_main, public_footer, map }
    } catch (err) {
      toast.error('Error during fetch dashboard content')

      return thunkAPI.rejectWithValue((err as AxiosError).response?.data)
    }
  }
)

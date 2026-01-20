import { createAsyncThunk } from '@reduxjs/toolkit'
import { AxiosError } from 'axios'
import toast from 'react-hot-toast'
import { newsService } from '../newsService'

export const fetchNews = createAsyncThunk('news/get-news', async (arg: undefined, thunkAPI) => {
  try {
    const response = await newsService.getNews()

    return response.data
  } catch (err) {
    toast.error('Error during fetch news')

    return thunkAPI.rejectWithValue((err as AxiosError).response?.data)
  }
})

import { createAsyncThunk } from '@reduxjs/toolkit'
import { AxiosError } from 'axios'
import toast from 'react-hot-toast'
import { newsService } from '../newsService'

export const deleteNews = createAsyncThunk('news/deleteNews', async (arg: string, thunkAPI) => {
  try {
    const response = await newsService.deleteNews(arg)

    toast.success('News deleted succesfully')
    return response.data
  } catch (err) {
    toast.error('Error during fetch dashboard content')

    return thunkAPI.rejectWithValue((err as AxiosError).response?.data)
  }
})

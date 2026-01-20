import { createAsyncThunk } from '@reduxjs/toolkit'
import { AxiosError } from 'axios'
import toast from 'react-hot-toast'
import { newsService } from '../newsService'

export const addNews = createAsyncThunk('news/addNew', async (arg: { text: string }, thunkAPI) => {
  try {
    const response = await newsService.addNews(arg)

    toast.success('News added succesfully')
    return response.data
  } catch (err) {
    toast.error('Error during news creation')

    return thunkAPI.rejectWithValue((err as AxiosError).response?.data)
  }
})

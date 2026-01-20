// import { createAsyncThunk } from '@reduxjs/toolkit'
// import { AxiosError } from 'axios'
// import toast from 'react-hot-toast'
// import { universitiesService } from '../universitiesService'

// export const fetchDegrees = createAsyncThunk('universities/fetchDegreesStatus', async (_arg: undefined, thunkAPI) => {
//   try {
//     const response = await universitiesService.getDegrees()

//     return response
//   } catch (err) {
//     toast.error('Error during fetch terms and degrees')

//     return thunkAPI.rejectWithValue((err as AxiosError).response?.data)
//   }
// })

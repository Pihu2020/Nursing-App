import { createAsyncThunk } from '@reduxjs/toolkit'
import { AxiosError } from 'axios'
import toast from 'react-hot-toast'
import { platformUsersService } from '../platformUsersService'
import { IGetRowsParams } from 'ag-grid-community'

export const fetchPlatformUsers = createAsyncThunk(
  'platform-users/fetchPlatformUsersStatus',
  async (arg: IGetRowsParams, thunkAPI) => {
    try {
      const role = arg.filterModel?.role?.filter

      const payload = {
        role,
        offset: String(arg.startRow)
      }

      const response = await platformUsersService.getPlatformUsers(payload)

      return response.data
    } catch (err) {
      toast.error('Something went wrong when fetching the data')

      return thunkAPI.rejectWithValue((err as AxiosError).response?.data)
    }
  }
)

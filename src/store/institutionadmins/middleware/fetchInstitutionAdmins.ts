import { createAsyncThunk } from '@reduxjs/toolkit'
import { AxiosError } from 'axios'
import toast from 'react-hot-toast'
import { institutionadminsService } from '../institutionadminsService'
import { IGetRowsParams } from 'ag-grid-community'

export const fetchInstitutionAdmins = createAsyncThunk(
  'institutionadmins/fetchInstitutionAdminsStatus',
  async (arg: IGetRowsParams, thunkAPI) => {
    try {
      const payload = {
        offset: arg.startRow
      }

      const response = await institutionadminsService.getInstitutionAdmins(payload)

      return response.data
    } catch (err) {
      toast.error('Something went wrong when fetching the data')

      return thunkAPI.rejectWithValue((err as AxiosError).response?.data)
    }
  }
)
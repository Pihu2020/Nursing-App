import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { fetchInstitutionAdmins } from './middleware/fetchInstitutionAdmins'
import { createInstitutionAdmin } from './middleware/createInstitutionAdmin'
import { IInstitutionAdminsState } from './types/IInstitutionAdminsState'
import { fetchAllUsers } from './middleware/fetchAllUsers'
import { fetchUniversities } from './middleware/fetchUniversities'
import { logout } from '../auth/middleware/logout'

const initialState: IInstitutionAdminsState = {
  allUsers: [],
  allUniversities: [],
  isLoading: false,
  isLoadingAllUsers: false,
  isLoadingCreate: false,
  isLoadingAllUniversities: false,
  openAddInstitutionAdminDialog: false
}

const institutionadminsSlice = createSlice({
  name: 'institutionadmins',
  initialState,
  reducers: {
    openAddInstitutionAdminDialogAction: (state, action: PayloadAction<{ open: boolean }>) => {
      const { open } = action.payload

      state.openAddInstitutionAdminDialog = open

      return state
    }
  },

  extraReducers: builder => {
    //  InstitutionAdmins Fetch Logic
    builder.addCase(fetchInstitutionAdmins.pending, state => {
      state.isLoading = true
    })
    builder.addCase(fetchInstitutionAdmins.fulfilled, (state, action) => {
      state.isLoading = false
    })
    builder.addCase(fetchInstitutionAdmins.rejected, state => {
      state.isLoading = false
    })

    //  InstitutionAdmin Create Logic
    builder.addCase(createInstitutionAdmin.pending, state => {
      state.isLoadingCreate = true
    })
    builder.addCase(createInstitutionAdmin.fulfilled, state => {
      state.isLoadingCreate = false
      state.openAddInstitutionAdminDialog = false
    })
    builder.addCase(createInstitutionAdmin.rejected, state => {
      state.isLoadingCreate = false
      state.openAddInstitutionAdminDialog = false
    })

    // Fetching users
    builder.addCase(fetchAllUsers.pending, state => {
      state.isLoadingAllUsers = true
      state.allUsers = []
    })
    builder.addCase(fetchAllUsers.fulfilled, (state, action) => {
      state.isLoadingAllUsers = false
      state.allUsers = action.payload
    })
    builder.addCase(fetchAllUsers.rejected, state => {
      state.isLoadingAllUsers = false
    })

    // Fetching universities
    builder.addCase(fetchUniversities.pending, state => {
      state.isLoadingAllUniversities = true
      state.allUniversities = []
    })
    builder.addCase(fetchUniversities.fulfilled, (state, action) => {
      state.isLoadingAllUniversities = false
      state.allUniversities = action.payload
    })
    builder.addCase(fetchUniversities.rejected, state => {
      state.isLoadingAllUniversities = false
    })

    // Logout
    builder.addCase(logout.fulfilled, state => {
      return initialState
    })
  }
})

// Action creators are generated for each case reducer function
export const { openAddInstitutionAdminDialogAction } = institutionadminsSlice.actions

export default institutionadminsSlice.reducer

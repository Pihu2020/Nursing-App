
import { PayloadAction, createSlice } from '@reduxjs/toolkit'
import { fetchPlatformUsers } from './middleware/fetchPlatformUsers'

import { IPlatformUsersState } from './types/IPlatformUsersState'
import { createUser } from './middleware/createUser'
import { logout } from '../auth/middleware/logout'
import { IUser } from './types/IUser'
import { updateUser } from './middleware/updateUser'
import { deleteUser } from './middleware/deleteUser'

const initialState: IPlatformUsersState = {
  isLoading: false,
  isLoadingCreateUser: false,
  openCreateUserDialog: false,
  openDeleteUserDialog:false,
  selectedUser: null,
  dialogType: null,
}

const platformUsersSlice = createSlice({
  name: 'platformUsers',
  initialState,
  reducers: {
    openCreateUserDialogAction: (state, action: PayloadAction<{ open: boolean }>) => {
      const { open } = action.payload

      state.openCreateUserDialog = open
      state.dialogType = open ? 'create' : null
      return state
    },
    openDeleteUserDialogAction: (state, action: PayloadAction<{ open: boolean; user?: IUser }>) => {
      const { open, user } = action.payload
      state.openDeleteUserDialog = open
      state.selectedUser = open ? user! : null
      return state
    },
    openUpdateUserDialogAction: (state, action: PayloadAction<{ open: boolean; user?: IUser }>) => {
      const { open, user } = action.payload

      state.openCreateUserDialog = open
      state.selectedUser = open ? user! : null
      state.dialogType = open ? 'update' : null

      return state
    },
  },

  extraReducers: builder => {
    //  PlatformUsers Fetch Logic
    builder.addCase(fetchPlatformUsers.pending, state => {
      state.isLoading = true
    })
    builder.addCase(fetchPlatformUsers.fulfilled, (state, action) => {
      state.isLoading = false
    })
    builder.addCase(fetchPlatformUsers.rejected, state => {
      state.isLoading = false
    })

    // Create user
    builder.addCase(createUser.pending, state => {
      state.isLoadingCreateUser = true
    })
    builder.addCase(createUser.fulfilled, state => {
      state.isLoadingCreateUser = false
      state.openCreateUserDialog = false
    })
    builder.addCase(createUser.rejected, state => {
      state.isLoadingCreateUser = false
      state.openCreateUserDialog = false
    })

     // Update User
     builder.addCase(updateUser.pending, state => {
      state.isLoadingCreateUser = true
    })
    builder.addCase(updateUser.fulfilled, state => {
      state.isLoadingCreateUser = false
      state.openCreateUserDialog = false
      state.selectedUser = null
    })
    builder.addCase(updateUser.rejected, state => {
      state.isLoadingCreateUser = false
      state.openCreateUserDialog = false
      state.selectedUser = null
    })

    //  User Delete Logic
    builder.addCase(deleteUser.pending, state => {
      state.isLoadingCreateUser = true
    })
    builder.addCase(deleteUser.fulfilled, state => {
      state.selectedUser = null
      state.openDeleteUserDialog = false
      state.isLoadingCreateUser = false
    })
    builder.addCase(deleteUser.rejected, state => {
      state.selectedUser = null
      state.openDeleteUserDialog = false
      state.isLoadingCreateUser = false
    })


    // Logout
    builder.addCase(logout.fulfilled, state => {
      return initialState
    })
  }
})

export const { openCreateUserDialogAction,openDeleteUserDialogAction,openUpdateUserDialogAction } = platformUsersSlice.actions

export default platformUsersSlice.reducer

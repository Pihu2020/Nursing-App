import { IUser } from "./IUser"

export interface IPlatformUsersState {
  isLoading: boolean
  isLoadingCreateUser: boolean
  openCreateUserDialog: boolean
  openDeleteUserDialog: boolean
  selectedUser: IUser | null
  dialogType: 'create' | 'update' | null
}

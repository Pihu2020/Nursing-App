import { IUniversity } from '@/store/universities/types/IUniversity'
import { IUser } from '@/store/platform-users/types/IUser'

export interface IInstitutionAdminsState {
  isLoading: boolean
  isLoadingCreate: boolean
  isLoadingAllUsers: boolean
  isLoadingAllUniversities: boolean
  openAddInstitutionAdminDialog: boolean
  allUsers: IUser[]
  allUniversities: IUniversity[]
}

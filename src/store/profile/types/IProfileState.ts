import { IProfile } from './IProfile'
import { IUniversity } from '@/store/universities/types/IUniversity'

export interface IProfileState {
  isLoadingProfile: boolean
  isLoadingCourses: boolean
  isUpdating: boolean
  isEdit: boolean
  error: boolean
  data: {
    profile: IProfile | null
    associatedUniversity: IUniversity | null
    universityInquires: IUniversity[]
  }
}

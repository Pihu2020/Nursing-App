import { IUniversity } from '@/store/universities/types/IUniversity'
import { IUser } from '@/store/platform-users/types/IUser'

export interface IInstitutionAdmin {
  university: IUniversity
  user: Omit<IUser, 'id'>
}

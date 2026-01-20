import { IUser } from '@/store/platform-users/types/IUser'
import { IUniversity } from '@/store/universities/types/IUniversity'

export interface IAssociatedUser {
  university: IUniversity
  user: IUser
}

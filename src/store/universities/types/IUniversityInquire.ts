import { IUser } from '@/store/platform-users/types/IUser'
import { IUniversity } from './IUniversity'

export interface IUniversityInquire {
  date: Date
  user: IUser
  university: IUniversity
  id: string
}

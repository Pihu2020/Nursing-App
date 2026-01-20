import { IUser } from '@/store/platform-users/types/IUser'
import { IUniversity } from '@/store/universities/types/IUniversity'

export interface IInquiry {
  date: string
  id: string
  user: IUser
  university: IUniversity
}
